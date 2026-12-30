"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SoftwareTestingQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_tester_js_1 = __importDefault(require("../software-testing-questions/junior-tester.js"));
const mid_tester_js_1 = __importDefault(require("../software-testing-questions/mid-tester.js"));
const senior_tester_js_1 = __importDefault(require("../software-testing-questions/senior-tester.js"));
const staff_tester_js_1 = __importDefault(require("../software-testing-questions/staff-tester.js"));
const testing_categories_js_1 = require("../software-testing-questions/testing-categories.js");
class SoftwareTestingQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    /**
    QUIZ-159. The subcategories a sitting can be drafted from. A bank that
    declares them offers these and not its descriptive tags, which is what
    makes the picker a choice between six things rather than thirty.
    */
    categories = testing_categories_js_1.TESTING_CATEGORIES;
    constructor() {
        super(junior_tester_js_1.default, mid_tester_js_1.default, senior_tester_js_1.default, staff_tester_js_1.default, {
            easy: 'The category is Software Testing (Junior Tester)',
            medium: 'The category is Software Testing (QA Engineer)',
            hard: 'The category is Software Testing (Senior Tester)',
            extreme: 'The category is Software Testing (Staff Tester)'
        }, 'software_testing');
    }
}
exports.SoftwareTestingQuestioner = SoftwareTestingQuestioner;
