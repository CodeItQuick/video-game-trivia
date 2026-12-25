#!/usr/bin/env node
// Fails the domain build on a blocking defect that this branch adds. QUIZ-1240.
//
//     node domain/scripts/check-changes.mjs [--root <repository>]
//
// It compares the working folder with the merge base of origin/main, or of the ref in
// QUESTIONS_BASE. It runs the rules on the questions that changed, the skill check when a question
// skill changed, and the tests and the measure of the rules when a rule changed. An Error exits 1,
// and a Warning only prints. A question that did not change is not checked. It exits 2 when it
// cannot compare.
//
// Rules QQ027, QQ028, QQ031 and QQ037 ask for an objective, the rationales, an approved explanation and
// the technical depth. They only print here, and `npm run questions:check -- --changed` fails on them.
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { changedBankFolders, changedFiles, defaultReference, mergeBase } from './bank-history.mjs';
import { isRuleChanged, skillsToCheck } from './changes.mjs';

const SCRIPTS = path.dirname(fileURLToPath(import.meta.url));
const DOMAIN = path.join(SCRIPTS, '..');
const SKILL_CHECK = path.join(DOMAIN, '../.claude/skills/sharpening-quiz-questions/scripts/validate-question-skills.mjs');

function isPassed(title, command, cwd = process.cwd()) {
    console.log(`\n${title}`);
    return spawnSync(process.execPath, command, { stdio: 'inherit', cwd }).status === 0;
}

function main() {
    const { values } = parseArgs({ options: { root: { type: 'string' } } });
    const root = path.resolve(values.root ?? path.join(DOMAIN, '..'));
    const reference = defaultReference(root);
    const commit = mergeBase(root, reference);
    const files = changedFiles(root, commit);
    const skills = skillsToCheck(files);
    const results = [];

    if (changedBankFolders(root, commit).length > 0) {
        results.push(isPassed(`The rules on the questions that changed since ${reference}`, [path.join(SCRIPTS, 'question-rules.mjs'), '--root', root, '--since', reference]));
        const intentCheck = ['node_modules/ts-node/dist/bin.js', '--transpile-only', '--project', 'scripts/tsconfig.json', 'scripts/check-questions.ts', '--root', root, '--since', reference];
        // It gives work that the author still has, so its result does not count.
        isPassed('The intent and the explanation of those questions. This part does not fail the build', intentCheck, DOMAIN);
    }
    if (skills.length > 0) {
        results.push(isPassed(`The changed question skills: ${skills.join(', ')}`, [SKILL_CHECK, '--root', root, ...skills]));
    }
    if (isRuleChanged(files)) {
        results.push(
            isPassed('The tests of the rules', [path.join(DOMAIN, 'node_modules/vitest/vitest.mjs'), 'run', 'tests/question-rules'], DOMAIN),
            isPassed('The measure of the rules', [path.join(SCRIPTS, 'measure-rules.mjs')]),
        );
    }
    console.log(`\n${results.length} check(s) of the changes since ${reference}, ${results.filter(one => !one).length} failed`);
    return results.every(Boolean) ? 0 : 1;
}

try {
    process.exitCode = main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
