"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TieredQuestioner = void 0;
const question_js_1 = require("./question.js");
class TieredQuestioner {
    easy = [];
    medium = [];
    hard = [];
    extreme = [];
    currentQuestionIdxOrdering = 0;
    currentQuestion;
    currentQuestionDifficulty = 'hard';
    categoryLabels;
    totalQuestionsNeeded = 10;
    randIdx = [
        [0, 1, 2, 3, 4, 5],
        [0, 1, 2, 3, 5, 4],
        [0, 1, 2, 4, 3, 5],
        [0, 1, 2, 5, 3, 4],
        [0, 2, 1, 3, 4, 5],
        [0, 2, 1, 4, 3, 5],
        [0, 2, 1, 5, 3, 4],
        [0, 3, 1, 2, 4, 5],
        [0, 3, 1, 4, 2, 5],
        [0, 3, 1, 5, 2, 4],
        [0, 4, 1, 2, 3, 5],
        [0, 4, 1, 3, 2, 5],
        [0, 4, 1, 5, 2, 3],
        [0, 5, 1, 2, 3, 4],
        [0, 5, 1, 3, 2, 4],
        [0, 5, 1, 4, 2, 3],
        [1, 0, 2, 3, 4, 5],
        [1, 0, 2, 4, 3, 5],
        [1, 0, 2, 5, 3, 4],
        [1, 3, 0, 2, 4, 5],
        [1, 3, 0, 4, 2, 5],
        [1, 3, 0, 5, 2, 4],
        [1, 4, 0, 2, 3, 5],
        [1, 4, 0, 3, 2, 5],
        [1, 4, 0, 5, 2, 3],
        [1, 5, 0, 2, 3, 4],
        [1, 5, 0, 3, 2, 4],
        [1, 5, 0, 4, 2, 3]
    ];
    constructor(easyRaw, mediumRaw, hardRaw, extremeRaw, categoryLabels) {
        this.categoryLabels = categoryLabels;
        const numberOfQuestions = Math.min(easyRaw.length, mediumRaw.length, hardRaw.length, extremeRaw.length, 160);
        this.easy = this.loadQuestions(easyRaw, 100, numberOfQuestions);
        this.medium = this.loadQuestions(mediumRaw, 200, numberOfQuestions);
        this.hard = this.loadQuestions(hardRaw, 300, numberOfQuestions);
        this.extreme = this.loadQuestions(extremeRaw, 400, numberOfQuestions);
    }
    loadQuestions(rawList, defaultMmr, limit) {
        return rawList.slice(0, limit).map(raw => new question_js_1.Question(raw.question, [raw.a, raw.b, raw.c, raw.d, raw.e, raw.f], raw.mmr ?? defaultMmr, raw.tags ?? []));
    }
    displayQuestionAndAnswers() {
        const diff = this.currentQuestionDifficulty;
        const hasSixAnswers = diff === 'hard' || diff === 'extreme';
        if (hasSixAnswers) {
            this.currentQuestionIdxOrdering = Math.floor(Math.random() * 28);
        }
        else {
            const fourAnswerOrderings = [0, 1, 2, 3, 4, 5, 6, 7, 10, 13, 16, 17, 18, 19, 22];
            this.currentQuestionIdxOrdering = fourAnswerOrderings[Math.floor(Math.random() * fourAnswerOrderings.length)];
        }
        let arr;
        if (diff === 'easy')
            arr = this.easy;
        else if (diff === 'medium')
            arr = this.medium;
        else if (diff === 'hard')
            arr = this.hard;
        else
            arr = this.extreme;
        if (arr.length === 0)
            return ['', '', '', '', '', '', ''];
        const randQuestionIdx = Math.floor(Math.random() * arr.length);
        this.currentQuestion = arr[randQuestionIdx];
        arr.splice(randQuestionIdx, 1);
        const idxs = this.randIdx[this.currentQuestionIdxOrdering];
        const q = this.currentQuestion;
        return [
            q.message(),
            q.answer(idxs[0]),
            q.answer(idxs[1]),
            q.answer(idxs[2]),
            q.answer(idxs[3]),
            q.answer(idxs[4]),
            q.answer(idxs[5])
        ];
    }
    displayCategory() {
        return this.categoryLabels[this.currentQuestionDifficulty];
    }
    getCurrentCategory() {
        return this.currentQuestionDifficulty;
    }
    getAnswerCount() {
        const d = this.currentQuestionDifficulty;
        return (d === 'hard' || d === 'extreme') ? 6 : 4;
    }
    onAnswerResult(consecutiveCorrect, consecutiveWrong) {
        let resetCorrect = false;
        let resetWrong = false;
        if (consecutiveCorrect >= 2) {
            if (this.currentQuestionDifficulty === 'easy')
                this.currentQuestionDifficulty = 'medium';
            else if (this.currentQuestionDifficulty === 'medium')
                this.currentQuestionDifficulty = 'hard';
            else if (this.currentQuestionDifficulty === 'hard')
                this.currentQuestionDifficulty = 'extreme';
            resetCorrect = true;
        }
        else if (consecutiveWrong >= 3) {
            if (this.currentQuestionDifficulty === 'extreme')
                this.currentQuestionDifficulty = 'hard';
            else if (this.currentQuestionDifficulty === 'hard')
                this.currentQuestionDifficulty = 'medium';
            else if (this.currentQuestionDifficulty === 'medium')
                this.currentQuestionDifficulty = 'easy';
            resetWrong = true;
        }
        return { resetCorrect, resetWrong };
    }
    answer(guess) {
        const guessedOriginalIndex = this.randIdx[this.currentQuestionIdxOrdering][guess];
        if (guessedOriginalIndex === 2)
            return { isCorrect: true, partialCredit: 1.0 };
        if (guessedOriginalIndex === 3)
            return { isCorrect: false, partialCredit: 0.5 };
        return { isCorrect: false, partialCredit: 0 };
    }
    getCurrentQuestionMmr() { return this.currentQuestion?.mmr?.() ?? 100; }
    getCurrentQuestionTags() { return this.currentQuestion?.tags?.() ?? []; }
    getCurrentQuestion() { return this.currentQuestion; }
    getCurrentAnswerOrdering() { return this.randIdx[this.currentQuestionIdxOrdering]; }
    getPersonalityType() { return null; }
    getPersonalityScores() { return null; }
}
exports.TieredQuestioner = TieredQuestioner;
