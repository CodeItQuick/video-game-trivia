"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Questioner = void 0;
const question_js_1 = require("./question.js");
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
    constructor() {
        let numberOfQuestions = 55;
        for (let i = 0; i < numberOfQuestions; i++) {
            this.easy.push(new question_js_1.Question(easy_1.default[i].question, [easy_1.default[i].a, easy_1.default[i].b, easy_1.default[i].c, easy_1.default[i].d]));
            this.medium.push(new question_js_1.Question(medium_1.default[i].question, [medium_1.default[i].a, medium_1.default[i].b, medium_1.default[i].c, medium_1.default[i].d]));
            this.hard.push(new question_js_1.Question(hard_1.default[i].question, [hard_1.default[i].a, hard_1.default[i].b, hard_1.default[i].c, hard_1.default[i].d]));
            this.extreme.push(new question_js_1.Question(extreme_1.default[i].question, [extreme_1.default[i].a, extreme_1.default[i].b, extreme_1.default[i].c, extreme_1.default[i].d]));
        }
        for (let i = numberOfQuestions; i < 500; i++) {
            this.easy.push(new question_js_1.Question("Easy Question " + i, ['a', 'b', 'c', 'd']));
            this.medium.push(new question_js_1.Question("Medium Question " + i, ['a', 'b', 'c', 'd']));
            this.hard.push(new question_js_1.Question("Hard Question " + i, ['a', 'b', 'c', 'd']));
            this.extreme.push(new question_js_1.Question("Extreme Question " + i, ['a', 'b', 'c', 'd']));
        }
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
        const randIdx = this.randIdx[this.currentQuestionIdxOrdering];
        if (playerBoardPosition % 4 === 0) {
            const question = this.easy.shift();
            return [question?.message(), question?.answer(randIdx[0]), question?.answer(randIdx[1]), question?.answer(randIdx[2]), question?.answer(randIdx[3])];
        }
        if (playerBoardPosition % 4 === 1) {
            const question = this.medium.shift();
            return [question?.message(), question?.answer(randIdx[0]), question?.answer(randIdx[1]), question?.answer(randIdx[2]), question?.answer(randIdx[3])];
        }
        if (playerBoardPosition % 4 === 2) {
            const question = this.hard.shift();
            return [question?.message(), question?.answer(randIdx[0]), question?.answer(randIdx[1]), question?.answer(randIdx[2]), question?.answer(randIdx[3])];
        }
        if (playerBoardPosition % 4 === 3) {
            const question = this.extreme.shift();
            return [question?.message(), question?.answer(randIdx[0]), question?.answer(randIdx[1]), question?.answer(randIdx[2]), question?.answer(randIdx[3])];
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
}
exports.Questioner = Questioner;
