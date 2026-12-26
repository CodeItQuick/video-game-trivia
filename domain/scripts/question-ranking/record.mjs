// The record of one question: each metric of section 12 of docs/question-quality/e106-acceptance-criteria.md. QUIZ-1346.
//
// `measured` holds numbers that a script counts, `stated` holds what the author wrote, and `judged` holds
// what a blind reviewer said. A value of `undefined` is unknown, because nobody measured, stated or judged
// it, and the JSON shows it as `null`. An empty list or a 0 is a result: somebody looked, and found nothing.
import { createRequire } from 'node:module';
import { DISPLAYED, proseWords, totalWords } from '../../../.claude/skills/sharpening-quiz-questions/scripts/word-budgets.mjs';
import { gradeOfQuestion, hasWrittenReason, limitsPassed, tierOfQuestion } from '../question-report/measure.mjs';

const { DIFFICULTY_OF_TIER } = createRequire(import.meta.url)('../../../server/src/domain/dist/question-intent.js');
const LEVELS = Object.values(DIFFICULTY_OF_TIER);

const rounded = value => Number(value.toFixed(1));

function measuredOf(question) {
    const answers = DISPLAYED.map(slot => proseWords(question.options[slot]));
    return {
        setupWords: proseWords(question.setup),
        totalWords: totalWords(question),
        meanAnswerWords: rounded(answers.reduce((sum, one) => sum + one, 0) / answers.length),
        readingGrade: gradeOfQuestion(question),
        limitsPassed: limitsPassed(question),
    };
}

function statedOf(question) {
    const { intent = {} } = question;
    return {
        difficulty: DIFFICULTY_OF_TIER[tierOfQuestion(question)],
        learningObjective: intent.learningObjective,
        needsSoftwareKnowledge: intent.needsSoftwareKnowledge,
        reasoning: intent.reasoning,
        requiredKnowledge: intent.requiredKnowledge,
        depthException: intent.depthException,
        distractorsWithReason: intent.distractors?.length,
    };
}

/**
The judgments of a blind review. `row` is the row of the question in results.json, or undefined with no review.
A brief before `reviewer-brief-9` did not ask for the second group, so an absent answer is unknown there.
*/
function judgedOf(row) {
    const { judged } = row ?? {};
    return {
        defensibleAnswers: row?.defensibleCount,
        // A minor finding is a wish, and not a wrong answer that nobody believes.
        distractorsArePlausible: row?.seriousCategories && !row.seriousCategories.includes('distractor-quality'),
        difficulty: judged?.difficulty,
        readingEffort: judged?.readingEffort,
        developerFindsAnswer: judged?.developerFindsAnswer,
        outsiderFindsAnswer: judged?.outsiderFindsAnswer,
        assumedKnowledge: judged && row.assumedKnowledge,
        answerLeaks: judged && row.contextFailures.filter(one => one.reason === 'answer-given-away').map(one => one.text),
        unnecessaryContext: judged?.removableSentences.map(one => one.quote),
    };
}

/**
The reasons that a question takes much effort to read. A limit with a written reason in word-budgets.json is no reason.
*/
function effortReasons(question, measured, judged) {
    const isLong = measured.limitsPassed.length > 0 && !hasWrittenReason(question);
    return [
        ...(isLong ? [`${measured.totalWords} words, and past the word limit of: ${measured.limitsPassed.join(', ')}`] : []),
        ...(judged.readingEffort === 'high' ? ['the reviewer judged the reading effort high'] : []),
    ];
}

/**
The technical depth: `low` with its reasons, `enough`, or `unknown` when neither a reviewer nor the author gave it.
A written exception excuses recall and general knowledge. It does not excuse a level below the tier.
*/
function depthOf(stated, judged) {
    const isBelowTier = judged.difficulty !== undefined && stated.difficulty !== undefined && LEVELS.indexOf(judged.difficulty) < LEVELS.indexOf(stated.difficulty);
    const excusable = [
        ...(judged.outsiderFindsAnswer ? ['the reviewer says that a reader with no software knowledge finds the answer'] : []),
        ...(stated.needsSoftwareKnowledge === false ? ['the intent says that it needs no software knowledge'] : []),
        ...(stated.reasoning === 'recall' ? ['the intent asks only for recall'] : []),
    ];
    const reasons = [
        ...(isBelowTier ? [`the reviewer judged ${judged.difficulty}, and its tier is ${stated.difficulty}`] : []),
        ...(stated.depthException === undefined ? excusable : []),
    ];
    if (reasons.length > 0) {return { level: 'low', reasons };}
    const isStated = stated.needsSoftwareKnowledge !== undefined && stated.reasoning !== undefined;
    return { level: isStated || judged.difficulty !== undefined ? 'enough' : 'unknown', reasons };
}

/**
The metrics of a question, with its reading effort and its technical depth. `row` is its row of results.json, if a review read its present words.
*/
export function recordOf(question, row) {
    const measured = measuredOf(question);
    const stated = statedOf(question);
    const judged = judgedOf(row);
    const reasons = effortReasons(question, measured, judged);
    return { measured, stated, judged, effort: { isHigh: reasons.length > 0, reasons }, depth: depthOf(stated, judged) };
}
