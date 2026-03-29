"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionerFactory = void 0;
const questioner_js_1 = require("./questioner.js");
const mbti_questioner_js_1 = require("./mbti-questioner.js");
class QuestionerFactory {
    static create(questionerType) {
        if (questionerType === 'mbti')
            return new mbti_questioner_js_1.MBTIQuestioner();
        return new questioner_js_1.Questioner();
    }
}
exports.QuestionerFactory = QuestionerFactory;
