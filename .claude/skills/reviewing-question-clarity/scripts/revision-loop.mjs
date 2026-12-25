// Keeps the record of a question that is revised and reviewed again, and stops it. QUIZ-1234.
//
//   node .claude/skills/reviewing-question-clarity/scripts/revision-loop.mjs --start <review folder> --position <n> --bank <bank file> --out <loop folder>
//   node .claude/skills/reviewing-question-clarity/scripts/revision-loop.mjs <loop folder>
//
// The first form needs a verdict of `reword` or `replace`. It writes original.ts, which is the
// question that the loop compares each draft with, and findings-1.json for the author.
//
// The second form reads each draft in order: draft-<n>.ts, responses-<n>.json and the review
// folder draft-<n>/. It writes loop-results.json, and findings-<n+1>.json after a failed draft.
// It says `accepted`, `try-again` or `for-the-user`. No form changes the bank file.
//
// It exits 1 when a file is missing or does not fit, and that is not a failed draft.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { checkBanks, loadRules } from '../../../../domain/scripts/question-rules/engine.mjs';
import { explanationKeyOf } from '../../../../domain/scripts/checks/explanation-check.ts';
import { placed, readBankFile, wordsOf } from '../../../../domain/scripts/read-bank.mjs';
import { schemaProblems } from './review-schema.mjs';
import { compareScores } from './score-reviews.mjs';
import { verdictFolder } from './verdict-reviews.mjs';

const REPOSITORY = fileURLToPath(new URL('../../../../', import.meta.url));
export const MOST_DRAFTS = 3;
// The fields of the intent that a revision keeps. The wrong answers can change, and so can their rationale.
const KEPT = ['learningObjective', 'assessmentType', 'requiredKnowledge', 'essentialContext', 'evidenceClaimIds'];
// The author adds these to an old question that does not state them, so a draft keeps only what the original states.
const KEPT_WHEN_STATED = ['needsSoftwareKnowledge', 'reasoning', 'depthException'];

const text = { type: 'string', minLength: 1 };
export const RESPONSES_SCHEMA = {
    type: 'object',
    properties: {
        responses: {
            type: 'array',
            items: { type: 'object', properties: { finding: text, action: { type: 'string', enum: ['changed', 'not-changed'] }, explanation: text } },
        },
        context: { type: 'array', items: { type: 'object', properties: { fact: text, words: text } } },
    },
};

const readJson = file => JSON.parse(readFileSync(file, 'utf8'));
const save = (file, value) => writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
const inRepository = file => relative(REPOSITORY, file).replaceAll('\\', '/');

/** Each defect that the author has to answer, with an id. */
export function findingsOf({ critical, improvements }) {
    const all = [...critical.map(one => `Critical, ${one.kind}: ${one.reason}`), ...improvements];
    return all.map((finding, index) => ({ id: `F${index + 1}`, finding }));
}

/** The problems of the author's answers to the findings. Each finding has one answer. */
export function responseProblems(given, findings) {
    const problems = schemaProblems(RESPONSES_SCHEMA, given, 'responses');
    if (problems.length > 0) return problems;
    const answered = given.responses.map(one => one.finding);
    return [
        ...findings.filter(one => answered.filter(id => id === one.id).length !== 1).map(one => `the finding ${one.id} does not have exactly one response`),
        ...answered.filter(id => !findings.some(one => one.id === id)).map(id => `a response names '${id}', which is no finding`),
    ];
}

/** The necessary facts that the author does not show in the words of the draft. */
export function contextProblems({ context }, facts, { setup = '', question }) {
    return [
        ...facts.filter(fact => !context.some(one => one.fact === fact)).map(fact => `context does not say where the draft states '${fact}'`),
        ...context.filter(({ words }) => ![setup, question].some(part => part.includes(words))).map(({ words }) => `context quotes '${words}', and the draft does not say that`),
    ];
}

/** The fields of the intent that a draft changed, and may not. */
export const changedIntent = (original, draft) => [...KEPT, ...KEPT_WHEN_STATED.filter(name => original.intent?.[name] !== undefined)]
    .filter(name => JSON.stringify(original.intent?.[name]) !== JSON.stringify(draft.intent?.[name]));

/** The defects of a verdict by name: a critical kind, or a dimension of the rubric. */
function defectsByName({ critical }, { dimensions }) {
    const lost = dimensions.filter(one => !one.isUnmeasured && one.points < one.of);
    return new Map([...critical.map(one => [one.kind, one.reason]), ...lost.map(one => [one.name, one.reasons.join(' ')])]);
}

/**
 * What a draft resolved, kept and introduced. A dimension that loses more points than before
 * counts as introduced. A kept one holds both reasons, because the defect can be another one.
 */
export function defectChanges(before, after) {
    const then = defectsByName(before.verdict, before.score);
    const now = defectsByName(after.verdict, after.score);
    const pointsOf = ({ score }, name) => score.dimensions.find(one => one.name === name)?.points;
    const isIntroduced = name => !then.has(name) || pointsOf(after, name) < pointsOf(before, name);
    const pick = (from, isPicked) => [...from].filter(([name]) => isPicked(name)).map(([defect, reason]) => ({ defect, reason }));
    return {
        resolved: pick(then, name => !now.has(name)),
        kept: pick(now, name => !isIntroduced(name)).map(one => ({ ...one, reasonBefore: then.get(one.defect) })),
        introduced: pick(now, isIntroduced),
    };
}

/**
 * The reasons that a draft is not accepted. `scores` holds the points of both versions, without
 * a dimension that one side did not measure. A lower score never replaces the original.
 */
export function failuresOf({ intent, errors, verdict, scores, explanation }) {
    return [
        ...intent.map(name => `the draft changed ${name} of the intent`),
        ...errors.map(one => `${one.rule} ${one.field}: ${one.message}`),
        ...(verdict.verdict === 'keep' ? [] : [`the verdict is ${verdict.verdict}: ${verdict.why}`]),
        ...(scores.after >= scores.before ? [] : [`the score fell from ${scores.before} to ${scores.after} of ${scores.of}`]),
        ...(explanation.status === 'approved' ? [] : explanation.failures.map(one => `the explanation fails ${one.check}: ${one.reason} Fix: ${one.suggestedFix}`)),
    ];
}

/** `accepted`, `try-again` or `for-the-user`, from the results of the drafts in order. */
export function statusOf(drafts) {
    if (drafts.some(one => one.failures.length === 0)) return 'accepted';
    if (drafts.length >= MOST_DRAFTS || drafts.some(one => one.verdict === 'escalate')) return 'for-the-user';
    return 'try-again';
}

function fail(lines) {
    for (const line of lines) console.error(line);
    process.exit(1);
}

/** The score and the verdict of one question. Position 1 lets two folders be compared. */
async function judged(folder, position) {
    const { problems, scores, record } = await verdictFolder(folder);
    if (problems.length > 0) fail(problems);
    const verdict = record.verdicts.find(one => one.position === position);
    if (!verdict) fail([`${folder}: holds no question ${position}`]);
    if (verdict.missing) fail([`${folder} #${position}: has no verdict yet. It needs ${verdict.missing}.`]);
    const score = { ...scores.scores.find(one => one.position === position), position: 1 };
    return { verdict, score, scores: { ...scores, scores: [score] } };
}

/** Stops when a review file shows other words than the question. The question key leaves out the setup. */
function sameWords(folder, position, raw) {
    const entryOf = name => readJson(join(folder, name)).questions.find(one => one.position === position);
    const { slots } = entryOf('key.json');
    const answersOf = one => one.answers ? Object.fromEntries(one.answers.map(({ label, text: words }) => [slots[label], words]))
        : { c: one.correctAnswer, a: one.wrongAnswers[0], b: one.wrongAnswers[1], e: one.wrongAnswers[2] };
    const shown = ['blind.json', join('scope', 'scope.json'), 'objectives.json'].filter(name => existsSync(join(folder, name)));
    const other = shown.filter(name => entryOf(name) && wordsOf({ ...entryOf(name), ...answersOf(entryOf(name)) }) !== wordsOf(raw));
    if (other.length > 0) fail(other.map(name => `${join(folder, name)}: holds other words than the question. Review the present words.`));
}

function readOne(file) {
    if (!existsSync(file)) fail([`${file}: does not exist`]);
    const { questions } = readBankFile(file);
    if (questions.length !== 1) fail([`${file}: holds ${questions.length} questions, and not one`]);
    return questions[0];
}

async function start(reviewFolder, position, bankFile, folder) {
    if (existsSync(join(folder, 'loop.json'))) fail([`${folder}: holds a loop already. Use a new folder.`]);
    const { verdict } = await judged(reviewFolder, position);
    if (!['reword', 'replace'].includes(verdict.verdict)) fail([`#${position}: the verdict is ${verdict.verdict}, so nothing is to revise`]);
    const raw = readBankFile(bankFile).questions[position - 1];
    if (!raw) fail([`${bankFile}: holds no question ${position}`]);
    sameWords(reviewFolder, position, raw);
    if (!raw.intent) fail([`${bankFile} #${position}: has no intent. Write it from the present words first, so that the loop can keep the objective.`]);
    if (!raw.intent.evidenceClaimIds?.length) fail([`${bankFile} #${position}: names no claim in its intent, so no draft can pass the evidence check. Add the claim first.`]);
    mkdirSync(folder, { recursive: true });
    save(join(folder, 'loop.json'), { bankFile: inRepository(bankFile), position, reviewFolder: inRepository(reviewFolder) });
    const original = { source: `${inRepository(bankFile)}#${position}`, ...raw };
    writeFileSync(join(folder, 'original.ts'), `const original = [${JSON.stringify(original, null, 4)}];\n\nexport default original;\n`);
    save(join(folder, 'findings-1.json'), findingsOf(verdict));
    console.log(`${findingsOf(verdict).length} finding(s) for the author in ${join(folder, 'findings-1.json')}`);
}

async function draftResult(folder, number, original, before) {
    const draftFile = join(folder, `draft-${number}.ts`);
    const draft = readOne(draftFile);
    const reviews = join(folder, `draft-${number}`);
    const responses = join(folder, `responses-${number}.json`);
    if (!existsSync(responses)) fail([`${responses}: does not exist`]);
    const given = readJson(responses);
    const unanswered = responseProblems(given, readJson(join(folder, `findings-${number}.json`)));
    const wrong = unanswered.length > 0 ? unanswered : contextProblems(given, original.intent.essentialContext, draft);
    if (wrong.length > 0) fail(wrong.map(one => `${responses}: ${one}`));

    const after = await judged(reviews, 1);
    sameWords(reviews, 1, draft);
    if (after.verdict.notReviewed.length > 0) fail(after.verdict.notReviewed.map(name => `${reviews}: has no review of the ${name}`));
    const { problems, changes } = compareScores(before.scores, after.scores);
    if (problems.length > 0) fail(problems);

    const questions = placed(draftFile, [draft]);
    const { issues } = checkBanks(await loadRules(), questions, { isAsked: () => true, pathInRepository: inRepository });
    const [{ before: earlier, after: later, of }] = changes;
    const explanation = readJson(join(reviews, 'explanation-results.json')).results.findLast(one => one.explanationKey === explanationKeyOf(draft));
    if (!explanation) fail([`${reviews}: has no review of the present explanation`]);
    const failures = failuresOf({
        intent: changedIntent(original, draft),
        errors: issues.filter(one => one.severity === 'Error' && !one.accepted),
        verdict: after.verdict,
        scores: { before: earlier, after: later, of },
        explanation,
    });
    return { result: { draft: number, before: earlier, after: later, of, verdict: after.verdict.verdict, failures, ...defectChanges(before, after) }, after };
}

async function check(folder) {
    if (!existsSync(join(folder, 'loop.json'))) fail([`${folder}: holds no loop. Use --start first.`]);
    const loop = readJson(join(folder, 'loop.json'));
    const original = readOne(join(folder, 'original.ts'));
    const before = await judged(join(REPOSITORY, loop.reviewFolder), loop.position);
    sameWords(join(REPOSITORY, loop.reviewFolder), loop.position, original);
    if (existsSync(join(folder, `draft-${MOST_DRAFTS + 1}.ts`))) fail([`${folder}: holds more than ${MOST_DRAFTS} drafts, and the loop stops there`]);
    const drafts = [];
    let last;
    for (let number = 1; number <= MOST_DRAFTS && existsSync(join(folder, `draft-${number}.ts`)) && statusOf(drafts) === 'try-again'; number += 1) {
        const { result, after } = await draftResult(folder, number, original, before);
        drafts.push(result);
        last = after;
    }
    if (drafts.length === 0) fail([`${folder}: holds no draft-1.ts`]);
    const status = statusOf(drafts);
    save(join(folder, 'loop-results.json'), { ...loop, status, drafts });
    for (const one of drafts) {
        console.log(`draft ${one.draft}: ${one.before} to ${one.after} of ${one.of}, ${one.verdict}`);
        for (const reason of one.failures) console.log(`      not accepted: ${reason}`);
        for (const name of ['resolved', 'kept', 'introduced']) console.log(`      ${name}: ${one[name].map(defect => defect.defect).join(', ') || 'none'}`);
    }
    console.log(status);
    if (status === 'try-again') {
        const failures = drafts.at(-1).failures.filter(reason => !reason.startsWith('the verdict is'));
        save(join(folder, `findings-${drafts.length + 1}.json`), findingsOf({ critical: last.verdict.critical, improvements: [...failures, ...last.verdict.improvements] }));
    }
    if (status === 'accepted') console.log(`Copy the question of draft-${drafts.length}.ts to ${loop.bankFile} #${loop.position}, without its source.`);
    if (status === 'for-the-user') console.log(`${loop.bankFile} #${loop.position} stays as it is. Give the user ${folder}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const { values, positionals } = parseArgs({ allowPositionals: true, options: { start: { type: 'string' }, position: { type: 'string' }, bank: { type: 'string' }, out: { type: 'string' } } });
    const { start: reviewFolder, position, bank, out } = values;
    if (reviewFolder && position && bank && out) await start(resolve(reviewFolder), Number(position), resolve(bank), resolve(out));
    else if (!reviewFolder && positionals.length === 1) await check(resolve(positionals[0]));
    else fail(['usage: node revision-loop.mjs --start <review folder> --position <n> --bank <bank file> --out <loop folder>, or node revision-loop.mjs <loop folder>']);
}
