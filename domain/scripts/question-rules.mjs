#!/usr/bin/env node
// Runs the question rules on one question, a file, a folder or all banks. QUIZ-1215.
//
//     node domain/scripts/question-rules.mjs [target ...] [--since <git ref>] [--rule QQ001,QQ008] [--json]
//
// A target is a bank file, a folder, or one question such as rookie.ts#3. With no
// target, the command checks each bank. With `--since`, it checks only the questions
// that are new or changed since the branch left that ref. A change to any field counts, because
// the rules read the explanation and the format too.
//
// It exits 1 when an Error is present, 0 for a Warning or a Review only, and 2 when it
// cannot run. Plain Node runs it, with no build and no node_modules. No rule calls an
// LLM. To add a rule, read question-rules/README.md.
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { mergeBase, questionsAt } from './bank-history.mjs';
import { checkBanks, loadRules } from './question-rules/engine.mjs';
import { bankFolders, readBanks } from './read-bank.mjs';

const REPOSITORY = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const ONE_QUESTION = /^(.+\.ts)#(\d+)$/;

/**
The banks of one target. `isAsked` tells the questions to report from the others, which
a rule on a whole bank still reads.
*/
function banksOf(target) {
    const [, file, position] = ONE_QUESTION.exec(target) ?? [];
    const { banks, surveys } = readBanks(file ?? target);
    const questions = banks.flatMap(one => one.questions);
    const isAsked = one => position === undefined || one.index === Number(position);
    if (surveys.length === 0 && questions.every(one => !isAsked(one))) {throw new Error(`${target} holds no question`);}
    return { questions, surveys, isAsked };
}

function changedSince(root, gitReference, questions) {
    const commit = mergeBase(root, gitReference);
    const byFile = Map.groupBy(questions, one => one.file);
    const changed = [...byFile].flatMap(([file, now]) => {
        const base = questionsAt(root, commit, path.resolve(file), now.map(one => one.raw));
        const baseTexts = new Set(base.map(raw => JSON.stringify(raw)));
        return now.filter(one => !baseTexts.has(JSON.stringify(one.raw)));
    });
    return new Set(changed);
}

const placeOf = one => `${path.resolve(one.file)}#${one.index}`;

function textOf({ questionCount, issues, reports, surveys }) {
    const lines = issues.map(one => {
        const accepted = one.accepted ? ` (accepted: ${one.accepted})` : '';
        return `${one.rule} ${one.severity}  ${one.file} #${one.index} ${one.field}: ${one.message}${accepted}`;
    });
    for (const [rule, values] of Object.entries(reports)) {
        lines.push(`\n${rule} report`, ...Object.entries(values).map(([name, value]) => `  ${name}: ${value}`));
    }
    const surveyFolders = [...new Set(surveys.map(file => path.posix.dirname(file)))];
    if (surveys.length > 0) {lines.push(`\nNot checked, because a survey has no key: ${surveys.length} file(s) of ${surveyFolders.join(', ')}`);}
    const open = issues.filter(one => !one.accepted);
    const byRule = Map.groupBy(open, one => `${one.rule} ${one.severity}`);
    const counts = [...byRule].map(([name, all]) => `${name}: ${all.length}`).toSorted((one, two) => one.localeCompare(two));
    const summary = `${questionCount} question(s) checked, ${open.length} issue(s), ${issues.length - open.length} accepted`;
    return [...lines, '', ...counts, summary].join('\n');
}

async function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: { since: { type: 'string' }, rule: { type: 'string' }, json: { type: 'boolean' }, root: { type: 'string' } },
    });
    const root = path.resolve(values.root ?? REPOSITORY);
    const rules = await loadRules(values.rule?.split(','));
    const targets = (positionals.length > 0 ? positionals : bankFolders(root)).map(target => banksOf(target));
    // Two targets can hold the same question, such as a file and its folder.
    const all = new Map(targets.flatMap(one => one.questions).map(one => [placeOf(one), one])).values().toArray();
    const askedPlaces = new Set(targets.flatMap(one => one.questions.filter(question => one.isAsked(question)).map(question => placeOf(question))));
    const changed = values.since === undefined ? undefined : changedSince(root, values.since, all);
    const asked = new Set(all.filter(one => askedPlaces.has(placeOf(one)) && (changed?.has(one) ?? true)));

    const pathInRepository = file => path.relative(root, path.resolve(file)).replaceAll('\\', '/');
    const result = {
        questionCount: asked.size,
        ...checkBanks(rules, all, { isAsked: one => asked.has(one), pathInRepository }),
        surveys: [...new Set(targets.flatMap(one => one.surveys.map(file => pathInRepository(file))))],
    };
    console.log(values.json ? JSON.stringify(result, undefined, 2) : textOf(result));
    return result.issues.some(one => one.severity === 'Error' && !one.accepted) ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    try {
        process.exitCode = await main();
    } catch (error) {
        console.error(error.message);
        process.exitCode = 2;
    }
}
