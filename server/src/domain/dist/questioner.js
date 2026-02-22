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
    easy = [];
    medium = [];
    hard = [];
    extreme = [];
    currentQuestionIdxOrdering = 0;
    currentQuestion;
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
    constructor() {
        const numberOfQuestions = Math.min(junior_dev_1.default.length, mid_level_dev_1.default.length, senior_dev_1.default.length, staff_dev_1.default.length, 160);
        this.easy = this.loadQuestions(junior_dev_1.default, 100, numberOfQuestions);
        this.medium = this.loadQuestions(mid_level_dev_1.default, 200, numberOfQuestions);
        this.hard = this.loadQuestions(senior_dev_1.default, 300, numberOfQuestions);
        this.extreme = this.loadQuestions(staff_dev_1.default, 400, numberOfQuestions);
    }
    loadQuestions(rawList, defaultMmr, limit) {
        return rawList.slice(0, limit).map(raw => this.toQuestion(raw, defaultMmr));
    }
    toQuestion(raw, defaultMmr) {
        return new question_1.Question(raw.question, [raw.a, raw.b, raw.c, raw.d, raw.e, raw.f], raw.mmr ?? defaultMmr, raw.tags ?? []);
    }
    displayQuestionAndAnswers(playerBoardPosition, randIdxOrdering = 0) {
        this.currentQuestionIdxOrdering = randIdxOrdering;
        let arr;
        if (playerBoardPosition % 4 === 0)
            arr = this.easy;
        else if (playerBoardPosition % 4 === 1)
            arr = this.medium;
        else if (playerBoardPosition % 4 === 2)
            arr = this.hard;
        else
            arr = this.extreme;
        if (arr.length === 0) {
            return ["", "", "", "", "", "", ""];
        }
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
    displayCategory(playerBoardPosition) {
        switch (playerBoardPosition % 4) {
            case 0: return "The category is Junior Developer";
            case 1: return "The category is Mid-Level Developer";
            case 2: return "The category is Senior Developer";
            case 3: return "The category is Staff Developer";
            default: return "";
        }
    }
    answer(guess) {
        const correctIndex = 2;
        const guessedOriginalIndex = this.randIdx[this.currentQuestionIdxOrdering][guess];
        if (guessedOriginalIndex === correctIndex) {
            return { isCorrect: true, partialCredit: 1.0 };
        }
        else if (guessedOriginalIndex === 3) {
            return { isCorrect: false, partialCredit: 0.5 };
        }
        else {
            return { isCorrect: false, partialCredit: 0 };
        }
    }
    getCurrentQuestionMmr() {
        return this.currentQuestion?.mmr?.() ?? 100;
    }
    getCurrentQuestionTags() {
        return this.currentQuestion?.tags?.() ?? [];
    }
    getCurrentQuestion() {
        return this.currentQuestion;
    }
    getCurrentAnswerOrdering() {
        return this.randIdx[this.currentQuestionIdxOrdering];
    }
}
exports.Questioner = Questioner;
