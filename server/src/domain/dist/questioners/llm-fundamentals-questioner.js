"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LLMFundamentalsQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../llm-fundamentals-questions/junior.js"));
const mid_js_1 = __importDefault(require("../llm-fundamentals-questions/mid.js"));
const senior_js_1 = __importDefault(require("../llm-fundamentals-questions/senior.js"));
const staff_js_1 = __importDefault(require("../llm-fundamentals-questions/staff.js"));
const llm_fundamentals_categories_js_1 = require("../llm-fundamentals-questions/llm-fundamentals-categories.js");
class LLMFundamentalsQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = llm_fundamentals_categories_js_1.LLM_FUNDAMENTALS_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is How LLMs Work (Junior LLM Practitioner)',
            medium: 'The category is How LLMs Work (Mid-level LLM Practitioner)',
            hard: 'The category is How LLMs Work (Senior LLM Practitioner)',
            extreme: 'The category is How LLMs Work (Staff LLM Practitioner)'
        }, 'llm_fundamentals');
    }
}
exports.LLMFundamentalsQuestioner = LLMFundamentalsQuestioner;
