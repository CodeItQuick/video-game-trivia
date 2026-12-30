"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AICodeReviewQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../ai-code-review-questions/junior.js"));
const mid_js_1 = __importDefault(require("../ai-code-review-questions/mid.js"));
const senior_js_1 = __importDefault(require("../ai-code-review-questions/senior.js"));
const staff_js_1 = __importDefault(require("../ai-code-review-questions/staff.js"));
const ai_code_review_categories_js_1 = require("../ai-code-review-questions/ai-code-review-categories.js");
class AICodeReviewQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = ai_code_review_categories_js_1.AI_CODE_REVIEW_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Reviewing AI-Generated Code (Junior AI Code Reviewer)',
            medium: 'The category is Reviewing AI-Generated Code (Mid-level AI Code Reviewer)',
            hard: 'The category is Reviewing AI-Generated Code (Senior AI Code Reviewer)',
            extreme: 'The category is Reviewing AI-Generated Code (Staff AI Code Reviewer)'
        }, 'ai_code_review');
    }
}
exports.AICodeReviewQuestioner = AICodeReviewQuestioner;
