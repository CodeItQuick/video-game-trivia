"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Question = void 0;
// value type
class Question {
    _message;
    _answers;
    constructor(message, answers) {
        this._message = message;
        this._answers = answers;
    }
    message() {
        return this._message;
    }
    answer(index) {
        return this._answers[index];
    }
}
exports.Question = Question;
