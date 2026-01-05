"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Questioner = void 0;
const question_js_1 = require("./question.js");
const easy_1 = __importDefault(require("./easy"));
const medium_1 = __importDefault(require("./medium"));
const hard_1 = __importDefault(require("./hard"));
const extreme_1 = __importDefault(require("./extreme"));
// entity, has behaviour
class Questioner {
    easy = new Array();
    medium = new Array();
    hard = new Array();
    extreme = new Array();
    constructor() {
        for (let i = 0; i < 10; i++) {
            this.easy.push(new question_js_1.Question(easy_1.default[0].question, [easy_1.default[0].a, easy_1.default[0].b, easy_1.default[0].c, easy_1.default[0].d]));
            this.medium.push(new question_js_1.Question(medium_1.default[0].question, [medium_1.default[0].a, medium_1.default[0].b, medium_1.default[0].c, medium_1.default[0].d]));
            this.hard.push(new question_js_1.Question(hard_1.default[0].question, [hard_1.default[0].a, hard_1.default[0].b, hard_1.default[0].c, hard_1.default[0].d]));
            this.extreme.push(new question_js_1.Question(extreme_1.default[0].question, [extreme_1.default[0].a, extreme_1.default[0].b, extreme_1.default[0].c, extreme_1.default[0].d]));
        }
        for (let i = 10; i < 500; i++) {
            this.easy.push(new question_js_1.Question("Easy Question " + i, ['a', 'b', 'c', 'd']));
            this.medium.push(new question_js_1.Question("Medium Question " + i, ['a', 'b', 'c', 'd']));
            this.hard.push(new question_js_1.Question("Hard Question " + i, ['a', 'b', 'c', 'd']));
            this.extreme.push(new question_js_1.Question("Extreme Question " + i, ['a', 'b', 'c', 'd']));
        }
    }
    displayQuestionAndAnswers(playerBoardPosition) {
        if (playerBoardPosition % 4 === 0) {
            const question = this.easy.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
        if (playerBoardPosition % 4 === 1) {
            const question = this.medium.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
        if (playerBoardPosition % 4 === 2) {
            const question = this.hard.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
        if (playerBoardPosition % 4 === 3) {
            const question = this.extreme.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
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
}
exports.Questioner = Questioner;
