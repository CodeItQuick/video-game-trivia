"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Questioner = void 0;
const question_js_1 = require("./question.js");
// entity, has behaviour
class Questioner {
    pop = new Array();
    science = new Array();
    sports = new Array();
    rock = new Array();
    constructor() {
        for (let i = 0; i < 500; i++) {
            this.pop.push(new question_js_1.Question("Pop Question " + i, ['a', 'b', 'c', 'd']));
            this.science.push(new question_js_1.Question("Science Question " + i, ['a', 'b', 'c', 'd']));
            this.sports.push(new question_js_1.Question("Sports Question " + i, ['a', 'b', 'c', 'd']));
            this.rock.push(new question_js_1.Question("Rock Question " + i, ['a', 'b', 'c', 'd']));
        }
    }
    displayQuestionAndAnswers(playerBoardPosition) {
        if (playerBoardPosition % 4 === 0) {
            const question = this.pop.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
        if (playerBoardPosition % 4 === 1) {
            const question = this.science.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
        if (playerBoardPosition % 4 === 2) {
            const question = this.sports.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
        if (playerBoardPosition % 4 === 3) {
            const question = this.rock.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
    }
    displayCategory(playerBoardPosition) {
        if (playerBoardPosition % 4 === 0) {
            return "The category is Pop";
        }
        if (playerBoardPosition % 4 === 1) {
            return "The category is Science";
        }
        if (playerBoardPosition % 4 === 2) {
            return "The category is Sports";
        }
        if (playerBoardPosition % 4 === 3) {
            return "The category is Rock";
        }
        return "";
    }
}
exports.Questioner = Questioner;
