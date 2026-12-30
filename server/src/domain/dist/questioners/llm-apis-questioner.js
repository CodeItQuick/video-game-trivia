"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LLMApisQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../llm-apis-questions/junior.js"));
const mid_js_1 = __importDefault(require("../llm-apis-questions/mid.js"));
const senior_js_1 = __importDefault(require("../llm-apis-questions/senior.js"));
const staff_js_1 = __importDefault(require("../llm-apis-questions/staff.js"));
const llm_apis_categories_js_1 = require("../llm-apis-questions/llm-apis-categories.js");
class LLMApisQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = llm_apis_categories_js_1.LLM_APIS_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Building on LLM APIs (Junior LLM Integrator)',
            medium: 'The category is Building on LLM APIs (Mid-level LLM Integrator)',
            hard: 'The category is Building on LLM APIs (Senior LLM Integrator)',
            extreme: 'The category is Building on LLM APIs (Staff LLM Integrator)'
        }, 'llm_apis');
    }
}
exports.LLMApisQuestioner = LLMApisQuestioner;
