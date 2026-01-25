"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Questioner = void 0;
const question_1 = require("./question");
const easy_1 = __importDefault(require("./general_questions/easy"));
const medium_1 = __importDefault(require("./general_questions/medium"));
const hard_1 = __importDefault(require("./general_questions/hard"));
const extreme_1 = __importDefault(require("./general_questions/extreme"));
// entity, has behaviour
class Questioner {
    easy = new Array();
    medium = new Array();
    hard = new Array();
    extreme = new Array();
    currentQuestionIdxOrdering = 0;
    currentQuestion;
    constructor() {
        let numberOfQuestions = 200;
        for (let i = 0; i < numberOfQuestions; i++) {
            this.easy.push(new question_1.Question(easy_1.default[i].question, [easy_1.default[i].a, easy_1.default[i].b, easy_1.default[i].c, easy_1.default[i].d], easy_1.default[i].mmr || 100, easy_1.default[i].tags || []));
            this.medium.push(new question_1.Question(medium_1.default[i].question, [medium_1.default[i].a, medium_1.default[i].b, medium_1.default[i].c, medium_1.default[i].d], medium_1.default[i].mmr || 200, medium_1.default[i].tags || []));
            this.hard.push(new question_1.Question(hard_1.default[i].question, [hard_1.default[i].a, hard_1.default[i].b, hard_1.default[i].c, hard_1.default[i].d], hard_1.default[i].mmr || 300, hard_1.default[i].tags || []));
            this.extreme.push(new question_1.Question(extreme_1.default[i].question, [extreme_1.default[i].a, extreme_1.default[i].b, extreme_1.default[i].c, extreme_1.default[i].d], extreme_1.default[i].mmr || 400, extreme_1.default[i].tags || []));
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
            return "The category is Easy";
        }
        if (playerBoardPosition % 4 === 1) {
            return "The category is Medium";
        }
        if (playerBoardPosition % 4 === 2) {
            return "The category is Hard";
        }
        if (playerBoardPosition % 4 === 3) {
            return "The category is Extreme";
        }
        return "";
    }
    answer(guess) {
        return 2 === this.randIdx[this.currentQuestionIdxOrdering][guess];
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
}
exports.Questioner = Questioner;
