"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionerFactory = void 0;
const questioner_js_1 = require("./questioner.js");
const mbti_questioner_js_1 = require("./mbti-questioner.js");
const system_design_questioner_js_1 = require("./system-design-questioner.js");
const devops_questioner_js_1 = require("./devops-questioner.js");
const agile_questioner_js_1 = require("./agile-questioner.js");
const security_questioner_js_1 = require("./security-questioner.js");
const dsa_questioner_js_1 = require("./dsa-questioner.js");
const frontend_questioner_js_1 = require("./frontend-questioner.js");
const code_quality_questioner_js_1 = require("./code-quality-questioner.js");
const clean_code_book_questioner_js_1 = require("./clean-code-book-questioner.js");
const software_testing_questioner_js_1 = require("./software-testing-questioner.js");
const work_style_questioner_js_1 = require("./work-style-questioner.js");
const leadership_questioner_js_1 = require("./leadership-questioner.js");
const folklore_questioner_js_1 = require("./folklore-questioner.js");
const grade_the_claim_questioner_js_1 = require("./grade-the-claim-questioner.js");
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
        if (questionerType === 'dsa')
            return new dsa_questioner_js_1.DSAQuestioner();
        if (questionerType === 'frontend')
            return new frontend_questioner_js_1.FrontendQuestioner();
        if (questionerType === 'code-quality')
            return new code_quality_questioner_js_1.CodeQualityQuestioner();
        if (questionerType === 'clean-code-book')
            return new clean_code_book_questioner_js_1.CleanCodeBookQuestioner();
        if (questionerType === 'software-testing')
            return new software_testing_questioner_js_1.SoftwareTestingQuestioner();
        if (questionerType === 'work-style')
            return new work_style_questioner_js_1.WorkStyleQuestioner();
        if (questionerType === 'leadership')
            return new leadership_questioner_js_1.LeadershipQuestioner();
        if (questionerType === 'folklore')
            return new folklore_questioner_js_1.FolkloreQuestioner();
        if (questionerType === 'grade-the-claim')
            return new grade_the_claim_questioner_js_1.GradeTheClaimQuestioner();
        return new questioner_js_1.Questioner();
    }
}
exports.QuestionerFactory = QuestionerFactory;
