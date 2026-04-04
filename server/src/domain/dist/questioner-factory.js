"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionerFactory = void 0;
const questioner_js_1 = require("./questioner.js");
const mbti_questioner_js_1 = require("./mbti-questioner.js");
const system_design_questioner_js_1 = require("./system-design-questioner.js");
class QuestionerFactory {
    static create(questionerType) {
        if (questionerType === 'mbti')
            return new mbti_questioner_js_1.MBTIQuestioner();
        if (questionerType === 'system-design')
            return new system_design_questioner_js_1.SystemDesignQuestioner();
        return new questioner_js_1.Questioner();
    }
}
exports.QuestionerFactory = QuestionerFactory;
