"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AISecurityQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../ai-security-questions/junior.js"));
const mid_js_1 = __importDefault(require("../ai-security-questions/mid.js"));
const senior_js_1 = __importDefault(require("../ai-security-questions/senior.js"));
const staff_js_1 = __importDefault(require("../ai-security-questions/staff.js"));
const ai_security_categories_js_1 = require("../ai-security-questions/ai-security-categories.js");
class AISecurityQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = ai_security_categories_js_1.AI_SECURITY_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is AI Security (Junior AI Security Engineer)',
            medium: 'The category is AI Security (Mid-level AI Security Engineer)',
            hard: 'The category is AI Security (Senior AI Security Engineer)',
            extreme: 'The category is AI Security (Staff AI Security Engineer)'
        }, 'ai_security');
    }
}
exports.AISecurityQuestioner = AISecurityQuestioner;
