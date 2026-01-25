"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Question = void 0;
// value type
class Question {
    _message;
    _answers;
    _mmr;
    _tags;
    constructor(message, answers, mmr = 100, tags = []) {
        this._message = message;
        this._answers = answers;
        this._mmr = mmr;
        this._tags = tags;
    }
    message() {
        return this._message;
    }
    answer(index) {
        return this._answers[index];
    }
    mmr() {
        return this._mmr;
    }
    tags() {
        return [...this._tags];
    }
}
exports.Question = Question;
