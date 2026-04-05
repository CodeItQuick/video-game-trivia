"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionerFactory = void 0;
const questioner_js_1 = require("./questioner.js");
const mbti_questioner_js_1 = require("./mbti-questioner.js");
const system_design_questioner_js_1 = require("./system-design-questioner.js");
const devops_questioner_js_1 = require("./devops-questioner.js");
const agile_questioner_js_1 = require("./agile-questioner.js");
const security_questioner_js_1 = require("./security-questioner.js");
class QuestionerFactory {
    static create(questionerType) {
        if (questionerType === 'mbti')
            return new mbti_questioner_js_1.MBTIQuestioner();
        if (questionerType === 'system-design')
            return new system_design_questioner_js_1.SystemDesignQuestioner();
        if (questionerType === 'devops')
            return new devops_questioner_js_1.DevOpsQuestioner();
        if (questionerType === 'agile')
            return new agile_questioner_js_1.AgileQuestioner();
        if (questionerType === 'security')
            return new security_questioner_js_1.SecurityQuestioner();
        return new questioner_js_1.Questioner();
    }
}
exports.QuestionerFactory = QuestionerFactory;
