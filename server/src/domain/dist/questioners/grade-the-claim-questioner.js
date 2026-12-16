"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GradeTheClaimQuestioner = exports.GRADE_LADDER = void 0;
exports.creditFor = creditFor;
exports.gradeQuestions = gradeQuestions;
const question_js_1 = require("../question.js");
const folklore_questioner_js_1 = require("./folklore-questioner.js");
/**
Grade the claim. QUIZ-081.

One claim, and the player says how well the evidence supports it. Reading a
grade is the skill the ledgers are for: an LLM states a contested finding in
the same voice as a replicated one, and so does a confident colleague.
*/
/**
The ladder the grades sit on, weakest evidence last. A neighbour on this
ladder is a near miss; two apart is a different belief about the evidence.
*/
exports.GRADE_LADDER = ['strong', 'moderate', 'contested', 'folklore'];
/**
`unsupported` and `retired` are never offered, per the rubric: the first has
no evidence to grade and the second was withdrawn, so both would ask the
player to guess a bookkeeping state rather than read evidence.
*/
const OFFERED = exports.GRADE_LADDER;
const GRADE_LABELS = {
    strong: 'Strong: replicated, and the finding holds',
    moderate: 'Moderate: measured once or narrowly',
    contested: 'Contested: the studies disagree',
    folklore: 'Folklore: widely repeated, never shown'
};
/**
Half credit for a neighbouring grade, none for anything further.
*/
function creditFor(guessed, actual) {
    const guessedRung = exports.GRADE_LADDER.indexOf(guessed);
    const actualRung = exports.GRADE_LADDER.indexOf(actual);
    const signedDistance = guessedRung - actualRung;
    const distance = Math.abs(signedDistance);
    if (distance === 0) {
        return 1;
    }
    return distance === 1 ? 0.5 : 0;
}
function shuffled(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
        const randomPosition = Math.random() * (index + 1);
        const swap = Math.floor(randomPosition);
        const held = copy[index];
        copy[index] = copy[swap];
        copy[swap] = held;
    }
    return copy;
}
/**
One question per claim the rubric allows to be graded.
*/
function gradeQuestions() {
    const claims = (0, folklore_questioner_js_1.gradedClaims)();
    const offered = claims.filter(claim => {
        const isOffered = OFFERED.includes(claim.grade);
        return isOffered;
    });
    const questions = offered.map(claim => gradeQuestion(claim));
    return questions;
}
function gradeQuestion(claim) {
    // The true grade sits in slot 2, which is what Game reads as correct, and
    // the other three fill the displayed slots around it.
    const others = OFFERED.filter(grade => grade !== claim.grade);
    const area = (0, folklore_questioner_js_1.areaLabel)(claim.area);
    const stem = `How well does the evidence support this ${area} claim?`;
    const tags = [area, 'evidence grading'];
    const boundary = claim.boundary || 'The ledger records no boundary for this one.';
    const explanation = `Graded ${claim.grade}. ${boundary}`;
    const question = new question_js_1.Question(stem, [
        GRADE_LABELS[others[0]],
        GRADE_LABELS[others[1]],
        GRADE_LABELS[claim.grade],
        '',
        GRADE_LABELS[others[2]],
        ''
    ], 100, tags, explanation, [claim], claim.claim);
    return question;
}
function interleavedGradeQuestions() {
    const questions = gradeQuestions();
    const interleavedQuestions = (0, folklore_questioner_js_1.interleaveByArea)(questions);
    return interleavedQuestions;
}
class GradeTheClaimQuestioner {
    // Interleaved by area for the reason QUIZ-080 gives: the stems differ
    // only by area, and a repeated stem reads as the same question twice.
    questions = interleavedGradeQuestions();
    currentQuestion;
    currentGrades = [];
    currentOrdering = [0, 1, 2, 4];
    totalQuestionsNeeded = 10;
    displayQuestionAndAnswers() {
        const next = this.questions.shift();
        if (!next) {
            return ['', '', '', '', '', '', ''];
        }
        this.currentQuestion = next;
        const displayed = shuffled([0, 1, 2, 4]);
        this.currentOrdering = displayed;
        this.currentGrades = displayed.map(slot => {
            const answer = next.answer(slot);
            const grade = gradeOf(answer);
            return grade;
        });
        const questionAndAnswers = [
            next.message(),
            next.answer(displayed[0]),
            next.answer(displayed[1]),
            next.answer(displayed[2]),
            next.answer(displayed[3]),
            '',
            ''
        ];
        return questionAndAnswers;
    }
    displayCategory() {
        const category = this.getCurrentCategory();
        return `The category is ${category}`;
    }
    getCurrentCategory() {
        const tags = this.currentQuestion?.tags();
        return tags?.[0] ?? 'Evidence';
    }
    /**
    A neighbouring grade earns half credit. Calling `moderate` a `strong`
    misreads how far a finding generalises; calling folklore `strong` is a
    different mistake, and the score says so.
    */
    answer(guess) {
        const actual = this.currentGrades[this.currentOrdering.indexOf(2)];
        const guessed = this.currentGrades[guess];
        if (!actual || !guessed) {
            return { isCorrect: false, partialCredit: 0 };
        }
        const credit = creditFor(guessed, actual);
        return { isCorrect: credit === 1, partialCredit: credit };
    }
    /**
    No tiers: a claim is as hard to grade as its evidence made it.
    */
    onAnswerResult() {
        return { resetCorrect: false, resetWrong: false };
    }
    getAnswerCount() { return 4; }
    getCurrentQuestion() { return this.currentQuestion; }
    getCurrentQuestionMmr() {
        const mmr = this.currentQuestion?.mmr();
        return mmr ?? 100;
    }
    getCurrentQuestionTags() {
        const tags = this.currentQuestion?.tags();
        return tags ?? [];
    }
    getCurrentAnswerOrdering() { return this.currentOrdering; }
    getPersonalityType() { return; }
    getPersonalityScores() { return; }
    /**
    Every question it holds. QUIZ-885: `topTierMmrFor` reads this.
    */
    allQuestions() { return [...this.questions]; }
}
exports.GradeTheClaimQuestioner = GradeTheClaimQuestioner;
/**
The grade an offered option stands for, read back off its label.
*/
function gradeOf(label) {
    const found = OFFERED.find(grade => GRADE_LABELS[grade] === label);
    return found ?? 'folklore';
}
