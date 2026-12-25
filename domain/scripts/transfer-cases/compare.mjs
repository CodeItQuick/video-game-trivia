// Compares the reviews of the transfer cases with the expected outcomes. QUIZ-1328.
//
// It reads only the verdict, the selected answer and the findings of a review, so each version of the
// reviewer brief fits.
import { CATEGORIES, LABELS, VERDICTS } from '../../../.claude/skills/reviewing-question-clarity/scripts/review-schema.mjs';

const isSerious = finding => finding?.severity !== 'minor';

/**
The problems of the expected outcomes. `wordsHash` gives the hash of the words of a question, so an
expected outcome never applies to words that nobody judged.
*/
export function expectedProblems(questions, cases, wordsHash) {
    const names = new Set(questions.map(one => one.case));
    return [
        ...questions.filter(one => cases.filter(other => other.case === one.case).length !== 1).map(one => `${one.case}: it needs exactly one expected outcome`),
        ...cases.filter(one => !names.has(one.case)).map(one => `${one.case}: no question has this case`),
        ...cases.filter(one => !['pass', 'block'].includes(one.expected)).map(one => `${one.case}: the expected outcome is '${one.expected}', not pass or block`),
        ...cases.filter(one => !one.reason?.trim()).map(one => `${one.case}: the expected outcome has no reason`),
        ...cases.filter(one => one.expected === 'block' && !(one.categories?.length > 0 && one.categories.every(name => CATEGORIES.includes(name)))).map(one => `${one.case}: a block needs the known category of its defect`),
        ...cases.filter(one => one.knownMiss !== undefined && !one.knownMiss.trim?.()).map(one => `${one.case}: the known miss has no reason`),
        ...questions.filter(one => cases.some(other => other.case === one.case && other.words !== wordsHash(one))).map(one => `${one.case}: the words changed after somebody wrote the expected outcome`),
    ];
}

/**
The problems of a review in the parts that the comparison reads.
*/
export function reviewProblems(review, questionKey) {
    if (typeof review !== 'object' || review === null) {return ['it is not an object'];}
    const { verdict, selectedAnswer, findings } = review;
    return [
        ...(VERDICTS.includes(verdict) ? [] : [`the verdict is '${verdict}', not one of ${VERDICTS.join(', ')}`]),
        ...(LABELS.includes(selectedAnswer) ? [] : [`the selectedAnswer is '${selectedAnswer}', not one of ${LABELS.join(', ')}`]),
        ...(Array.isArray(findings) && findings.every(one => one?.category && one.severity) ? [] : ['the findings are not a list in which each one has a category and a severity']),
        // The brief forbids it, so such a review is defective and not a pass. E105, finding B1.
        ...(verdict === 'keep' && Array.isArray(findings) && findings.some(one => isSerious(one)) ? ['the verdict is keep, and a finding is a blocker or a major'] : []),
        ...(review.questionKey === undefined || review.questionKey === questionKey ? [] : [`it is a review of the question '${review.questionKey}', not of '${questionKey}'`]),
    ];
}

/**
The result of one case. A reviewer passes a question only with the verdict `keep`. A question that
must pass also needs the key as the selected answer. A wrong answer alone does not block a question.
*/
function resultOf({ expected, categories, knownMiss }, correct, review) {
    if (!review) {return { result: 'missing' };}
    const isKept = review.verdict === 'keep';
    const isKey = review.selectedAnswer === correct;
    const defects = [...new Set(review.findings.filter(one => isSerious(one)).map(one => one.category))];
    const row = { verdict: review.verdict, choseKey: isKey, defects };
    if (expected === 'pass') {return { ...row, result: isKept && isKey ? 'correct' : 'false rejection' };}
    // A person accepted this miss with a reason, so it stays in the report and does not fail the comparison. The
    // person accepted a reviewer that finds the key, and not one that chose a wrong answer. E105, finding B2.
    if (isKept && isKey && knownMiss) {return { ...row, result: 'known miss' };}
    return { ...row, result: isKept ? 'false pass' : 'correct', isOtherDefect: !isKept && defects.every(one => !categories.includes(one)) };
}

/**
One row for each case. `correct` and `reviews` hold the label of the key and the review, by case.
*/
export function compareCases(cases, correct, reviews) {
    return cases.map(one => ({ case: one.case, expected: one.expected, categories: one.categories ?? [], ...resultOf(one, correct[one.case], reviews[one.case]) }));
}

/**
The exit code of a comparison: 0 when each case is correct or a known miss. With `version`, each review must be of that brief.
*/
export function exitCodeOf(rows, versions, version) {
    const isPresent = version === undefined || versions.every(one => one === version);
    return isPresent && rows.every(one => ['correct', 'known miss'].includes(one.result)) ? 0 : 1;
}

function lineOf({ case: name, verdict, choseKey, defects }) {
    const found = defects.length > 0 ? `serious findings: ${defects.join(', ')}` : 'no serious finding';
    return `  ${name}: ${verdict}, chose ${choseKey ? 'the key' : 'an answer that is not the key'}, ${found}`;
}

/**
The report, with each kind of error apart.
*/
export function comparisonText(rows) {
    const reviewed = expected => rows.filter(one => one.expected === expected && one.result !== 'missing').length;
    const withResult = result => rows.filter(one => one.result === result);
    const passes = withResult('false pass');
    const rejections = withResult('false rejection');
    const others = rows.filter(one => one.isOtherDefect);
    const missing = withResult('missing');
    const known = withResult('known miss');
    return [
        `False passes: ${passes.length} of ${reviewed('block')} reviewed cases that a reviewer must block`,
        ...passes.map(one => lineOf(one)),
        ...(known.length > 0 ? [`Known misses, which a person accepted: ${known.length}`, ...known.map(one => lineOf(one))] : []),
        `False rejections: ${rejections.length} of ${reviewed('pass')} reviewed cases that a reviewer must pass`,
        ...rejections.map(one => lineOf(one)),
        `Blocked, but no serious finding names the expected defect: ${others.length}`,
        ...others.map(one => `${lineOf(one)}, expected: ${one.categories.join(' or ')}`),
        `Missing reviews: ${missing.length} of ${rows.length}`,
        ...missing.map(one => `  ${one.case}`),
    ].join('\n');
}
