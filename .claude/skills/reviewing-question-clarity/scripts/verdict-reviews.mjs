// Gives each reviewed question one next step: keep, reword, replace or escalate. QUIZ-1233.
//
//   node .claude/skills/reviewing-question-clarity/scripts/verdict-reviews.mjs <review folder> [...] [--scope <folder>]
//
// The score decides, by the bands of docs/question-quality/rubric.json. A confirmed critical
// defect overrides it, because a question with 92 points and two correct answers is not a good
// question. One blind review does not confirm such a defect: two reviews, an investigation, a
// review that sees the evidence, or a rule does. A serious finding on the words or on extra text also
// overrides the score: such a question keeps 88 points, and it is still hard to read. The user decided
// this on 2026-12-25 (QUIZ-1342).
//
// It writes verdicts.json to each folder. It exits 1 when a question has no verdict yet, because
// a review is missing. No count of words and no silent rule gives a verdict.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { loadRules } from '../../../../domain/scripts/question-rules/engine.mjs';
import { readRecorded, secondReviewReasons } from './reveal-reviews.mjs';
import { scoreFolder } from './score-reviews.mjs';

const RUBRIC_FILE = fileURLToPath(new URL('../../../../docs/question-quality/rubric.json', import.meta.url));
export const RUBRIC = JSON.parse(readFileSync(RUBRIC_FILE, 'utf8'));

// The critical defects, and the least that each one asks for. `replace` is for a defect of the
// key itself, which new words do not remove.
export const CRITICAL = {
    'two-defensible-answers': 'reword',
    'no-defensible-answer': 'reword',
    'key-is-wrong': 'replace',
    'context-missing': 'reword',
    'hidden-study-result': 'reword',
    'answer-given-away': 'reword',
    'evidence-contradicts-key': 'replace',
    'research-misstated': 'reword',
    'numeric-ranges-overlap': 'reword',
    'explanation-contradicts-key': 'reword',
    'premise-not-disclosed': 'reword',
    'different-objective': 'reword',
};
const OF_FAILURE = {
    'second-answer': 'two-defensible-answers',
    'no-answer': 'no-defensible-answer',
    'assumption-missing': 'context-missing',
    'comparison-undecided': 'context-missing',
    'study-result-hidden': 'hidden-study-result',
    'answer-given-away': 'answer-given-away',
};
const OF_CAUSE = {
    'two-defensible-answers': 'two-defensible-answers',
    'factual-defect': 'key-is-wrong',
    'fact-missing': 'context-missing',
    'evidence-unknown-to-reviewer': 'hidden-study-result',
    'answer-given-away': 'answer-given-away',
};

const readJson = file => JSON.parse(readFileSync(file, 'utf8'));
const readResults = file => (existsSync(file) ? readJson(file).results : []);

/** The defects that two blind reviews agree on, or that an investigation found. */
function blockedDefects({ status, first, second, investigation }) {
    if (status !== 'blocked') return [];
    const kind = OF_CAUSE[investigation?.cause];
    if (kind) return [{ kind, reason: `Investigation: ${investigation.explanation} Fix: ${investigation.fix}` }];
    return [...first.contextFailures, ...second.contextFailures].map(one => ({ kind: OF_FAILURE[one.reason], reason: `Both blind reviews fail the question. ${one.text} Resolved by: ${one.resolvedBy}` }));
}

function scopeDefects({ flags, overstated = [] }) {
    const outside = flags.map(one => ({
        kind: one.aspect === 'direction' && one.standing === 'different' ? 'evidence-contradicts-key' : 'research-misstated',
        reason: `The ${one.aspect} is ${one.standing}: ${one.explanation} Fix: ${one.suggestedFix}`,
    }));
    return [...outside, ...overstated.map(one => ({ kind: 'research-misstated', reason: `The ${one.kind} is overstated: ${one.explanation} Fix: ${one.suggestedFix}` }))];
}

function explanationDefects({ failures }) {
    // The four checks that block an explanation in explanation-reviews.mjs. An invented cause is a premise that only the
    // explanation gives. E105, finding F2.
    const kinds = {
        'agrees-with-key': 'explanation-contradicts-key', 'agrees-with-text': 'explanation-contradicts-key',
        'adds-no-premise': 'premise-not-disclosed', 'adds-no-cause': 'premise-not-disclosed',
    };
    return failures.filter(one => kinds[one.check]).map(one => ({ kind: kinds[one.check], reason: `${one.reason} Fix: ${one.suggestedFix}` }));
}

function objectiveDefects({ flags }) {
    // The agent of this review judges `research-trivia` from the text itself, so it confirms the defect.
    const kinds = { 'different-concept': 'different-objective', 'research-trivia': 'hidden-study-result' };
    return flags.filter(one => kinds[one.kind]).map(one => ({ kind: kinds[one.kind], reason: `${one.explanation} Fix: ${one.suggestedFix}` }));
}

/** The answers of a blind question whose numeric ranges overlap, by rule QQ002. */
export async function overlapDefects({ setup, question, answers }, { slots }) {
    const [rule] = await loadRules(['QQ002']);
    const options = Object.fromEntries(answers.map(one => [slots[one.label], one.text]));
    return rule.checkQuestion({ setup, question, options }, rule.settings).map(one => ({ kind: 'numeric-ranges-overlap', reason: `QQ002: ${one.message}` }));
}

/**
 * The verdict of one question, or `missing`: the review that must come first. `second`, `scope`,
 * `objective` and `explanation` are the rows of the later reviews, where they exist.
 */
export function verdictOf({ row, score, second, scope, objective, explanation, overlaps = [] }, { bands, dimensions, kept }) {
    const { position, questionKey } = row;
    const reasons = secondReviewReasons(row);
    if (reasons.length > 0 && !second) return { position, questionKey, missing: `a second blind review, because ${reasons.join(', ')}` };
    if (second?.status === 'to-investigate') return { position, questionKey, missing: `an investigation, because ${second.conflicts.join('; ')}` };

    const critical = [
        ...(second ? blockedDefects(second) : []),
        ...(scope ? scopeDefects(scope) : []),
        ...overlaps,
        ...(explanation ? explanationDefects(explanation) : []),
        ...(objective ? objectiveDefects(objective) : []),
    ];
    const isOpen = second?.status === 'for-the-user';
    const byScore = score.score >= bands.keepWithImprovements ? 'keep' : score.score >= bands.reword ? 'reword' : 'replace';
    // The points and not the findings of the row, because a cleared conflict already removed the rejected claims.
    const { name: clarity } = dimensions.find(one => one.categories.includes('comprehension'));
    const isHardToRead = score.dimensions.some(one => one.name === clarity && one.points < one.of * kept.minor);
    const asked = [byScore, ...(isHardToRead ? ['reword'] : []), ...critical.map(one => CRITICAL[one.kind])];
    const worst = ['replace', 'reword', 'keep'].find(one => asked.includes(one));
    const verdict = isOpen ? 'escalate' : worst;

    const lost = score.dimensions.filter(one => one.points < one.of).flatMap(one => one.reasons.map(reason => `${one.name}: ${reason}`));
    // The author reads the improvements, and a difference from the intent takes no points. QUIZ-1342.
    const againstIntent = row.intentFindings.map(one => `Against the intent, ${one.about}: ${one.explanation} Fix: ${one.recommendation}`);
    const why = [
        `The score is ${score.score} of 100, and that gives ${byScore}${byScore === 'keep' && score.score < bands.keep ? ' with small improvements' : ''}.`,
        ...(critical.length > 0 ? [`${byScore === worst ? 'It also has a critical defect' : 'A critical defect overrides the score'}: ${[...new Set(critical.map(one => one.kind))].join(', ')}.`] : []),
        ...(isHardToRead && byScore === 'keep' ? [`A serious finding on "${clarity}" overrides the score.`] : []),
        ...(isOpen ? [`The user decides, because the investigation did not: ${second.investigation.explanation}`] : []),
        ...(second?.status === 'cleared' ? [`An investigation cleared the conflict, so the rejected claims take no points: ${second.investigation.explanation}`] : []),
        ...(row.verdict === verdict ? [] : [`The blind reviewer said ${row.verdict}.`]),
    ];
    const notReviewed = Object.entries({ evidence: scope, objective, explanation }).filter(([, one]) => !one).map(([name]) => name);
    return { position, questionKey, score: score.score, verdict, why: why.join(' '), critical, improvements: [...lost, ...againstIntent], notReviewed };
}

/** The verdicts of a review folder, or the problems. */
export async function verdictFolder(folder, scopeFolder) {
    const { problems, record, seconds } = scoreFolder(folder, RUBRIC, scopeFolder);
    if (problems.length > 0) return { problems };
    const { blind, key, rows } = readRecorded(folder);
    const files = {
        scope: join(scopeFolder ?? join(folder, 'scope'), 'scope-results.json'),
        objective: join(folder, 'objective-results.json'),
        explanation: join(folder, 'explanation-results.json'),
    };
    const results = Object.fromEntries(Object.entries(files).map(([name, file]) => [name, readResults(file)]));
    const verdicts = [];
    for (const row of rows) {
        const same = one => one.questionKey === row.questionKey;
        // A later run of the explanation review adds a row for the new text, so the last one counts.
        const later = Object.fromEntries(Object.entries(results).map(([name, all]) => [name, all.findLast(same)]));
        const overlaps = await overlapDefects(blind.questions.find(same), key.questions.find(same));
        verdicts.push(verdictOf({ row, score: record.scores.find(same), second: seconds.find(same), ...later, overlaps }, RUBRIC));
    }
    const { bank, file, rubricVersion, promptVersion } = record;
    return { problems: [], scores: record, record: { bank, file, rubricVersion, promptVersion, verdicts } };
}

function print(folder, { verdicts }) {
    console.log(folder);
    for (const one of verdicts) {
        if (one.missing) {
            console.log(`  #${one.position}  no verdict yet. It needs ${one.missing}.`);
            continue;
        }
        console.log(`  #${one.position}  ${one.verdict}  ${one.why}`);
        for (const { kind, reason } of one.critical) console.log(`      critical, ${kind}: ${reason}`);
        for (const reason of one.improvements) console.log(`      - ${reason}`);
        if (one.notReviewed.length > 0) console.log(`      Not reviewed: ${one.notReviewed.join(', ')}`);
    }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const { values, positionals } = parseArgs({ allowPositionals: true, options: { scope: { type: 'string' } } });
    if (positionals.length === 0 || (values.scope && positionals.length > 1)) {
        console.error('usage: node verdict-reviews.mjs <review folder> [...] [--scope <folder>], with one review folder for --scope');
        process.exit(1);
    }
    for (const folder of positionals) {
        const { problems, record } = await verdictFolder(resolve(folder), values.scope && resolve(values.scope));
        for (const problem of problems) console.error(problem);
        if (problems.length > 0 || record.verdicts.some(one => one.missing)) process.exitCode = 1;
        if (problems.length > 0) continue;
        writeFileSync(join(folder, 'verdicts.json'), `${JSON.stringify(record, null, 2)}\n`);
        print(folder, record);
    }
}
