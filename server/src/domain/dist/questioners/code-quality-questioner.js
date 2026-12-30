"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodeQualityQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const code_reviewer_js_1 = __importDefault(require("../code-quality-questions/code-reviewer.js"));
const clean_coder_js_1 = __importDefault(require("../code-quality-questions/clean-coder.js"));
const software_craftsperson_js_1 = __importDefault(require("../code-quality-questions/software-craftsperson.js"));
const principal_engineer_js_1 = __importDefault(require("../code-quality-questions/principal-engineer.js"));
const code_quality_categories_js_1 = require("../code-quality-questions/code-quality-categories.js");
class CodeQualityQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    /**
    QUIZ-210. The subcategories a sitting can be drafted from. A bank that
    declares them offers these and not its descriptive tags, which is what
    makes the picker a choice between five things rather than eleven
    accidents.
    */
    categories = code_quality_categories_js_1.CODE_QUALITY_CATEGORIES;
    constructor() {
        super(code_reviewer_js_1.default, clean_coder_js_1.default, software_craftsperson_js_1.default, principal_engineer_js_1.default, {
            easy: 'The category is Code Quality (Code Reviewer)',
            medium: 'The category is Code Quality (Clean Coder)',
            hard: 'The category is Code Quality (Software Craftsperson)',
            extreme: 'The category is Code Quality (Principal Engineer)'
        }, 'code_quality');
    }
}
exports.CodeQualityQuestioner = CodeQualityQuestioner;
