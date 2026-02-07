"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CelebrityMBTIQuestioner = void 0;
const question_1 = require("./question");
const extraversion_1 = __importDefault(require("./celebrity_personality_questions/extraversion"));
const introversion_1 = __importDefault(require("./celebrity_personality_questions/introversion"));
const sensing_1 = __importDefault(require("./celebrity_personality_questions/sensing"));
const intuition_1 = __importDefault(require("./celebrity_personality_questions/intuition"));
const thinking_1 = __importDefault(require("./celebrity_personality_questions/thinking"));
const feeling_1 = __importDefault(require("./celebrity_personality_questions/feeling"));
const judging_1 = __importDefault(require("./celebrity_personality_questions/judging"));
const perceiving_1 = __importDefault(require("./celebrity_personality_questions/perceiving"));
class CelebrityMBTIQuestioner {
    eQuestions = [];
    iQuestions = [];
    sQuestions = [];
    nQuestions = [];
    tQuestions = [];
    fQuestions = [];
    jQuestions = [];
    pQuestions = [];
    currentQuestionIdxOrdering = 0;
    currentQuestion;
    currentCategory;
    questionCounts = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    dimensionRotation = 0;
    randIdx = [[0, 1, 2, 3], [0, 1, 3, 2], [0, 2, 1, 3], [0, 2, 3, 1], [0, 3, 1, 2], [0, 3, 2, 1], [1, 0, 2, 3], [1, 0, 3, 2], [1, 2, 0, 3], [1, 2, 3, 0], [1, 3, 0, 2], [1, 3, 2, 0], [2, 0, 1, 3], [2, 0, 3, 1], [2, 1, 0, 3], [2, 1, 3, 0], [2, 3, 0, 1], [2, 3, 1, 0], [3, 0, 1, 2], [3, 0, 2, 1], [3, 1, 0, 2], [3, 1, 2, 0], [3, 2, 0, 1], [3, 2, 1, 0]];
    constructor() {
        for (const q of extraversion_1.default)
            this.eQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        for (const q of introversion_1.default)
            this.iQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        for (const q of sensing_1.default)
            this.sQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        for (const q of intuition_1.default)
            this.nQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        for (const q of thinking_1.default)
            this.tQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        for (const q of feeling_1.default)
            this.fQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        for (const q of judging_1.default)
            this.jQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        for (const q of perceiving_1.default)
            this.pQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
    }
    selectNextCategory() {
        let categoryPair;
        switch (this.dimensionRotation % 4) {
            case 0:
                categoryPair = ['E', 'I'];
                break;
            case 1:
                categoryPair = ['S', 'N'];
                break;
            case 2:
                categoryPair = ['T', 'F'];
                break;
            case 3:
                categoryPair = ['J', 'P'];
                break;
            default: categoryPair = ['E', 'I'];
        }
        this.dimensionRotation++;
        const [option1, option2] = categoryPair;
        if (this.questionCounts[option1] <= this.questionCounts[option2]) {
            this.questionCounts[option1]++;
            return option1;
        }
        else {
            this.questionCounts[option2]++;
            return option2;
        }
    }
    getQuestionFromCategory(category) {
        const pools = { E: this.eQuestions, I: this.iQuestions, S: this.sQuestions, N: this.nQuestions, T: this.tQuestions, F: this.fQuestions, J: this.jQuestions, P: this.pQuestions };
        const pool = pools[category];
        if (pool.length === 0)
            return undefined;
        const idx = Math.floor(Math.random() * pool.length);
        return pool.splice(idx, 1)[0];
    }
    displayQuestionAndAnswers(randIdxOrdering = 0) {
        this.currentQuestionIdxOrdering = randIdxOrdering;
        this.currentCategory = this.selectNextCategory();
        const question = this.getQuestionFromCategory(this.currentCategory);
        if (!question)
            return undefined;
        this.currentQuestion = question;
        return [question.message(), question.answer(this.randIdx[randIdxOrdering][0]), question.answer(this.randIdx[randIdxOrdering][1]), question.answer(this.randIdx[randIdxOrdering][2]), question.answer(this.randIdx[randIdxOrdering][3])];
    }
    displayCategory() {
        const names = { 'E': 'Extraversion', 'I': 'Introversion', 'S': 'Sensing', 'N': 'Intuition', 'T': 'Thinking', 'F': 'Feeling', 'J': 'Judging', 'P': 'Perceiving' };
        return `Celebrity MBTI: ${names[this.currentCategory || 'E']}`;
    }
    answer(guess) {
        const guessedIdx = this.randIdx[this.currentQuestionIdxOrdering][guess];
        if (guessedIdx === 2)
            return { isCorrect: true, partialCredit: 1.0 };
        if (guessedIdx === 3)
            return { isCorrect: false, partialCredit: 0.5 };
        return { isCorrect: false, partialCredit: 0 };
    }
    getCurrentQuestionMmr() { return this.currentQuestion?.mmr() || 100; }
    getCurrentQuestionTags() { return this.currentQuestion?.tags() || []; }
    getCurrentQuestion() { return this.currentQuestion; }
    getCurrentAnswerOrdering() { return this.randIdx[this.currentQuestionIdxOrdering]; }
    getQuestionDistribution() { return { ...this.questionCounts }; }
}
exports.CelebrityMBTIQuestioner = CelebrityMBTIQuestioner;
