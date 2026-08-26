"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Question = void 0;
// value type
class Question {
    _message;
    _answers;
    _mmr;
    _tags;
    _explanation;
    _citations;
    constructor(message, answers, mmr = 100, tags = [], explanation = '', citations = []) {
        this._message = message;
        this._answers = answers;
        this._mmr = mmr;
        this._tags = tags;
        this._explanation = explanation;
        this._citations = citations;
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
    explanation() {
        return this._explanation;
    }
    /** The researched claims behind this question. Empty for most questions. */
    citations() {
        return [...this._citations];
    }
}
exports.Question = Question;
