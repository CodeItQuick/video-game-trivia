"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LLMEvaluationQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../llm-evaluation-questions/junior.js"));
const mid_js_1 = __importDefault(require("../llm-evaluation-questions/mid.js"));
const senior_js_1 = __importDefault(require("../llm-evaluation-questions/senior.js"));
const staff_js_1 = __importDefault(require("../llm-evaluation-questions/staff.js"));
const llm_evaluation_categories_js_1 = require("../llm-evaluation-questions/llm-evaluation-categories.js");
class LLMEvaluationQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = llm_evaluation_categories_js_1.LLM_EVALUATION_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Evaluating LLM Output (Junior Eval Engineer)',
            medium: 'The category is Evaluating LLM Output (Mid-level Eval Engineer)',
            hard: 'The category is Evaluating LLM Output (Senior Eval Engineer)',
            extreme: 'The category is Evaluating LLM Output (Staff Eval Engineer)'
        }, 'llm_evaluation');
    }
}
exports.LLMEvaluationQuestioner = LLMEvaluationQuestioner;
