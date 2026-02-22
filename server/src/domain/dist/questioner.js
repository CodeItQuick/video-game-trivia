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
        for (let i = 0; i < numberOfQuestions; i++) {
            if (junior_dev_1.default[i]) {
                this.easy.push(new question_1.Question(junior_dev_1.default[i].question, [junior_dev_1.default[i].a, junior_dev_1.default[i].b, junior_dev_1.default[i].c, junior_dev_1.default[i].d, junior_dev_1.default[i].e, junior_dev_1.default[i].f], junior_dev_1.default[i].mmr ?? 100, junior_dev_1.default[i].tags ?? []));
            }
            if (mid_level_dev_1.default[i]) {
                this.medium.push(new question_1.Question(mid_level_dev_1.default[i].question, [mid_level_dev_1.default[i].a, mid_level_dev_1.default[i].b, mid_level_dev_1.default[i].c, mid_level_dev_1.default[i].d, mid_level_dev_1.default[i].e, mid_level_dev_1.default[i].f], mid_level_dev_1.default[i].mmr ?? 200, mid_level_dev_1.default[i].tags ?? []));
            }
            if (senior_dev_1.default[i]) {
                this.hard.push(new question_1.Question(senior_dev_1.default[i].question, [senior_dev_1.default[i].a, senior_dev_1.default[i].b, senior_dev_1.default[i].c, senior_dev_1.default[i].d, senior_dev_1.default[i].e, senior_dev_1.default[i].f], senior_dev_1.default[i].mmr ?? 300, senior_dev_1.default[i].tags ?? []));
            }
            if (staff_dev_1.default[i]) {
                this.extreme.push(new question_1.Question(staff_dev_1.default[i].question, [staff_dev_1.default[i].a, staff_dev_1.default[i].b, staff_dev_1.default[i].c, staff_dev_1.default[i].d, staff_dev_1.default[i].e, staff_dev_1.default[i].f], staff_dev_1.default[i].mmr ?? 400, staff_dev_1.default[i].tags ?? []));
            }
        }
    }
    displayQuestionAndAnswers(playerBoardPosition, randIdxOrdering = 0) {
        this.currentQuestionIdxOrdering = randIdxOrdering;
        let question;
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
        question = arr[randQuestionIdx];
        this.currentQuestion = question;
        arr.splice(randQuestionIdx, 1);
        const idxs = this.randIdx[this.currentQuestionIdxOrdering];
        return [
            question && question.message() || "",
            question && question.answer(idxs[0]) || "",
            question && question.answer(idxs[1]) || "",
            question && question.answer(idxs[2]) || "",
            question && question.answer(idxs[3]) || "",
            question && question.answer(idxs[4]) || "",
            question && question.answer(idxs[5]) || ""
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
        else if (guessedOriginalIndex === 4 || guessedOriginalIndex === 5) {
            return { isCorrect: false, partialCredit: 0 };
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
