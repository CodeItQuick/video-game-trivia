"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Questioner = void 0;
const question_1 = require("./question");
const junior_dev_1 = __importDefault(require("./dev_questions/junior_dev"));
const mid_level_dev_1 = __importDefault(require("./dev_questions/mid_level_dev"));
const senior_dev_1 = __importDefault(require("./dev_questions/senior_dev"));
const staff_dev_1 = __importDefault(require("./dev_questions/staff_dev"));
// entity, has behaviour
class Questioner {
    easy = new Array();
    medium = new Array();
    hard = new Array();
    extreme = new Array();
    currentQuestionIdxOrdering = 0;
    currentQuestion;
    constructor() {
        let numberOfQuestions = 160;
        for (let i = 0; i < numberOfQuestions; i++) {
            this.easy.push(new question_1.Question(junior_dev_1.default[i].question, [junior_dev_1.default[i].a, junior_dev_1.default[i].b, junior_dev_1.default[i].c, junior_dev_1.default[i].d], junior_dev_1.default[i].mmr || 100, junior_dev_1.default[i].tags || []));
            this.medium.push(new question_1.Question(mid_level_dev_1.default[i].question, [mid_level_dev_1.default[i].a, mid_level_dev_1.default[i].b, mid_level_dev_1.default[i].c, mid_level_dev_1.default[i].d], mid_level_dev_1.default[i].mmr || 200, mid_level_dev_1.default[i].tags || []));
            this.hard.push(new question_1.Question(senior_dev_1.default[i].question, [senior_dev_1.default[i].a, senior_dev_1.default[i].b, senior_dev_1.default[i].c, senior_dev_1.default[i].d], senior_dev_1.default[i].mmr || 300, senior_dev_1.default[i].tags || []));
            this.extreme.push(new question_1.Question(staff_dev_1.default[i].question, [staff_dev_1.default[i].a, staff_dev_1.default[i].b, staff_dev_1.default[i].c, staff_dev_1.default[i].d], staff_dev_1.default[i].mmr || 400, staff_dev_1.default[i].tags || []));
        }
        // for (let i = numberOfQuestions; i < 500; i++) {
        //     this.easy.push(new Question("Easy Question " + i, ['a', 'b', 'c', 'd']));
        //     this.medium.push(new Question("Medium Question " + i, ['a', 'b', 'c', 'd']));
        //     this.hard.push(new Question("Hard Question " + i, ['a', 'b', 'c', 'd']));
        //     this.extreme.push(new Question("Extreme Question " + i, ['a', 'b', 'c', 'd']));
        // }
    }
    randIdx = [
        [0, 1, 2, 3],
        [0, 1, 3, 2],
        [0, 2, 1, 3],
        [0, 2, 3, 1],
        [0, 3, 1, 2],
        [0, 3, 2, 1],
        [1, 0, 2, 3],
        [1, 0, 3, 2],
        [1, 2, 0, 3],
        [1, 2, 3, 0],
        [1, 3, 0, 2],
        [1, 3, 2, 0],
        [2, 0, 1, 3],
        [2, 0, 3, 1],
        [2, 1, 0, 3],
        [2, 1, 3, 0],
        [2, 3, 0, 1],
        [2, 3, 1, 0],
        [3, 0, 1, 2],
        [3, 0, 2, 1],
        [3, 1, 0, 2],
        [3, 1, 2, 0],
        [3, 2, 0, 1],
        [3, 2, 1, 0]
    ];
    displayQuestionAndAnswers(playerBoardPosition, randIdxOrdering = 0) {
        this.currentQuestionIdxOrdering = randIdxOrdering;
        if (playerBoardPosition % 4 === 0) {
            const randQuestionIdx = Math.floor(Math.random() * (this.easy.length - 1));
            const question = this.easy[randQuestionIdx];
            this.currentQuestion = question;
            this.easy.splice(randQuestionIdx, 1);
            return [question?.message(), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][0]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][1]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][2]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][3])];
        }
        if (playerBoardPosition % 4 === 1) {
            const randQuestionIdx = Math.floor(Math.random() * (this.medium.length - 1));
            const question = this.medium[randQuestionIdx];
            this.currentQuestion = question;
            this.medium.splice(randQuestionIdx, 1);
            return [question?.message(), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][0]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][1]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][2]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][3])];
        }
        if (playerBoardPosition % 4 === 2) {
            const randQuestionIdx = Math.floor(Math.random() * (this.hard.length - 1));
            const question = this.hard[randQuestionIdx];
            this.currentQuestion = question;
            this.hard.splice(randQuestionIdx, 1);
            return [question?.message(), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][0]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][1]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][2]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][3])];
        }
        if (playerBoardPosition % 4 === 3) {
            const randQuestionIdx = Math.floor(Math.random() * (this.extreme.length - 1));
            const question = this.extreme[randQuestionIdx];
            this.currentQuestion = question;
            this.extreme.splice(randQuestionIdx, 1);
            return [question?.message(), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][0]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][1]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][2]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][3])];
        }
    }
    displayCategory(playerBoardPosition) {
        if (playerBoardPosition % 4 === 0) {
            return "The category is Junior Developer";
        }
        if (playerBoardPosition % 4 === 1) {
            return "The category is Mid-Level Developer";
        }
        if (playerBoardPosition % 4 === 2) {
            return "The category is Senior Developer";
        }
        if (playerBoardPosition % 4 === 3) {
            return "The category is Staff Developer";
        }
        return "";
    }
    answer(guess) {
        const correctIndex = 2; // 'c' is always the correct answer originally
        const guessedOriginalIndex = this.randIdx[this.currentQuestionIdxOrdering][guess];
        if (guessedOriginalIndex === correctIndex) {
            // Fully correct
            return { isCorrect: true, partialCredit: 1.0 };
        }
        else if (guessedOriginalIndex === 3) {
            // Answer 'd' is 50% correct
            return { isCorrect: false, partialCredit: 0.5 };
        }
        else {
            // Answers 'a' and 'b' are wrong
            return { isCorrect: false, partialCredit: 0 };
        }
    }
    getCurrentQuestionMmr() {
        return this.currentQuestion?.mmr() || 100;
    }
    getCurrentQuestionTags() {
        return this.currentQuestion?.tags() || [];
    }
    getCurrentQuestion() {
        return this.currentQuestion;
    }
    getCurrentAnswerOrdering() {
        return this.randIdx[this.currentQuestionIdxOrdering];
    }
}
exports.Questioner = Questioner;
