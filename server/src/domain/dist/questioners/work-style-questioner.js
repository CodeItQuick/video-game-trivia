"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkStyleQuestioner = void 0;
exports.interleaveByFactor = interleaveByFactor;
const question_js_1 = require("../question.js");
const index_js_1 = require("../work-style-questions/index.js");
const work_style_question_js_1 = require("../work-style-questions/work-style-question.js");
// A five-point Likert scale: guess index 0-4 maps to weight 1-5.
const LIKERT_SCALE_LABELS = [
    'Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'
];
const LIKERT_OPTION_COUNT = LIKERT_SCALE_LABELS.length;
const LOWEST_WEIGHT = 1;
const HIGHEST_WEIGHT = LIKERT_OPTION_COUNT;
// Question stores a fixed six-answer tuple; a five-point scale leaves the
// last slot empty.
const LIKERT_ANSWERS = [...LIKERT_SCALE_LABELS, ''];
const EMPTY_DISPLAY = ['', '', '', '', '', '', ''];
// An 11-question factor scores 11 (all opposed) to 55 (all in favour).
const MIN_RAW_FACTOR_SCORE = work_style_question_js_1.QUESTIONS_PER_FACTOR * LOWEST_WEIGHT;
const MAX_RAW_FACTOR_SCORE = work_style_question_js_1.QUESTIONS_PER_FACTOR * HIGHEST_WEIGHT;
/**
Returns a shuffled copy of the input, leaving the input untouched.
*/
function shuffled(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
        const randomPosition = Math.random() * (index + 1);
        const swapIndex = Math.floor(randomPosition);
        const held = copy[index];
        copy[index] = copy[swapIndex];
        copy[swapIndex] = held;
    }
    return copy;
}
/**
Orders the whole bank into round-robin factor order, so a candidate never
sees two questions from the same factor in a row and cannot pattern-match a
factor and answer to a perceived ideal. The factor order is reshuffled each
round so the sequence is not identical between sittings.

The input is read but never mutated — the per-factor lists are fresh arrays.

Consecutive-factor collisions can only occur at a round boundary, so a round
whose first factor equals the previous round's last factor is rotated by one.
*/
function interleaveByFactor(bank) {
    const remaining = new Map();
    for (const factor of work_style_question_js_1.WORK_STYLE_FACTORS) {
        const ofFactor = bank.filter(question => question.factor === factor);
        const shuffledOfFactor = shuffled(ofFactor);
        remaining.set(factor, shuffledOfFactor);
    }
    const ordered = [];
    for (let round = 0; round < work_style_question_js_1.QUESTIONS_PER_FACTOR; round++) {
        const factorOrder = shuffled(work_style_question_js_1.WORK_STYLE_FACTORS);
        const previousFactor = ordered.at(-1)?.factor;
        if (factorOrder[0] === previousFactor) {
            const firstFactor = factorOrder.shift();
            factorOrder.push(firstFactor);
        }
        // Every factor pool holds exactly QUESTIONS_PER_FACTOR questions and the
        // loop runs that many rounds, so each shift yields one. A guard here
        // would be a branch no execution can take.
        for (const factor of factorOrder) {
            const pool = remaining.get(factor);
            const nextQuestion = pool.shift();
            ordered.push(nextQuestion);
        }
    }
    return ordered;
}
/**
A nine-factor work-style survey. Every candidate answers the whole bank —
all QUESTIONS_PER_FACTOR questions from each of the nine factors — so scores
are directly comparable between sittings; only the order varies.

Unlike the technical quizzes there is no correct answer and no MMR: every
answer is weighted 1-5 and accumulated into its factor's raw score, then
normalised to 0-100 for display.
*/
class WorkStyleQuestioner {
    drawn;
    nextQuestionIndex = 0;
    currentQuestion;
    rawScores;
    totalQuestionsNeeded = work_style_question_js_1.QUESTIONS_PER_FACTOR * work_style_question_js_1.WORK_STYLE_FACTORS.length;
    constructor() {
        const interleaved = interleaveByFactor(index_js_1.workStyleBank);
        this.drawn = interleaved.map(raw => {
            const question = new question_js_1.Question(raw.question, LIKERT_ANSWERS, 0, [raw.factor]);
            return { question, factor: raw.factor, reverseScored: raw.reverseScored };
        });
        const zeroScores = work_style_question_js_1.WORK_STYLE_FACTORS.map(factor => [factor, 0]);
        this.rawScores = Object.fromEntries(zeroScores);
    }
    displayQuestionAndAnswers() {
        const next = this.drawn[this.nextQuestionIndex];
        if (!next) {
            return [...EMPTY_DISPLAY];
        }
        this.nextQuestionIndex++;
        this.currentQuestion = next;
        const questionAndAnswers = [
            next.question.message(),
            next.question.answer(0) ?? '',
            next.question.answer(1) ?? '',
            next.question.answer(2) ?? '',
            next.question.answer(3) ?? '',
            next.question.answer(4) ?? '',
            '', // the sixth answer slot is unused by a five-point scale
        ];
        return questionAndAnswers;
    }
    displayCategory() {
        const factor = this.currentQuestion?.factor;
        return factor ? `Work Style: ${work_style_question_js_1.WORK_STYLE_FACTOR_LABELS[factor]}` : 'Work Style';
    }
    /**
    Records the answer against its factor. Guess 0-4 maps to weight 1-5;
    reverse-scored questions are inverted so agreement counts against the
    factor. Partial credit is never zero, so every answer advances the game
    through Player.addPartialCredit rather than the penalty path.
    
    The guess is clamped to the scale: callers upstream validate against the
    six-answer multiple-choice range, which is wider than this scale, and an
    out-of-range weight would push a factor past its maximum raw score.
    */
    answer(guess) {
        const nonNegativeGuess = Math.max(guess, 0);
        const lastOption = LIKERT_OPTION_COUNT - 1;
        const selected = Math.min(nonNegativeGuess, lastOption);
        const weight = selected + LOWEST_WEIGHT;
        if (this.currentQuestion) {
            const effectiveWeight = this.currentQuestion.reverseScored
                ? LOWEST_WEIGHT + HIGHEST_WEIGHT - weight
                : weight;
            this.rawScores[this.currentQuestion.factor] += effectiveWeight;
        }
        return { isCorrect: false, partialCredit: weight / HIGHEST_WEIGHT };
    }
    onAnswerResult() {
        return { resetCorrect: false, resetWrong: false };
    }
    getCurrentQuestion() {
        return this.currentQuestion?.question;
    }
    // A survey moves no MMR. Note this cannot delegate to Question.mmr()
    // because the existing `|| 100` fallback treats a zero MMR as missing.
    getCurrentQuestionMmr() {
        return 0;
    }
    // Reads the Question's own tags rather than the wrapper's factor. The two
    // hold the same value, and Statistics records the Question's, so a single
    // reader keeps them from drifting apart. QUIZ-057.
    getCurrentQuestionTags() {
        const tags = this.currentQuestion?.question.tags();
        return tags ?? [];
    }
    // Answers are never shuffled — the Likert order carries the meaning.
    getCurrentAnswerOrdering() {
        const naturalOrdering = LIKERT_SCALE_LABELS.map((_label, index) => index);
        return naturalOrdering;
    }
    getCurrentCategory() {
        const factor = this.currentQuestion?.factor;
        return factor ? work_style_question_js_1.WORK_STYLE_FACTOR_LABELS[factor] : '';
    }
    getAnswerCount() {
        return LIKERT_OPTION_COUNT;
    }
    getPersonalityType() {
        const scores = this.getPersonalityScores();
        if (!scores) {
            return undefined;
        }
        let strongest = work_style_question_js_1.WORK_STYLE_FACTORS[0];
        for (const factor of work_style_question_js_1.WORK_STYLE_FACTORS) {
            const factorScore = scores[factor] ?? 0;
            const strongestScore = scores[strongest] ?? 0;
            if (factorScore > strongestScore) {
                strongest = factor;
            }
        }
        return work_style_question_js_1.WORK_STYLE_FACTOR_LABELS[strongest];
    }
    /**
    The nine-factor profile, each normalised from its raw 3-15 range to
    0-100 so factors are comparable regardless of which questions were drawn.
    */
    getPersonalityScores() {
        const range = MAX_RAW_FACTOR_SCORE - MIN_RAW_FACTOR_SCORE;
        const scores = work_style_question_js_1.WORK_STYLE_FACTORS.map((factor) => {
            const percentage = ((this.rawScores[factor] - MIN_RAW_FACTOR_SCORE) / range) * 100;
            const score = Math.round(percentage);
            return [factor, score];
        });
        const scoresByFactor = Object.fromEntries(scores);
        return scoresByFactor;
    }
    // --- Test and presentation helpers ---
    getCurrentFactor() {
        return this.currentQuestion?.factor;
    }
    isCurrentQuestionReverseScored() {
        return this.currentQuestion?.reverseScored ?? false;
    }
    getDrawnQuestionTexts() {
        const questionTexts = this.drawn.map(drawn => {
            const questionText = drawn.question.message();
            return questionText;
        });
        return questionTexts;
    }
}
exports.WorkStyleQuestioner = WorkStyleQuestioner;
