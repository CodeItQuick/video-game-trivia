"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIGovernanceQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../ai-governance-questions/junior.js"));
const mid_js_1 = __importDefault(require("../ai-governance-questions/mid.js"));
const senior_js_1 = __importDefault(require("../ai-governance-questions/senior.js"));
const staff_js_1 = __importDefault(require("../ai-governance-questions/staff.js"));
const ai_governance_categories_js_1 = require("../ai-governance-questions/ai-governance-categories.js");
class AIGovernanceQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = ai_governance_categories_js_1.AI_GOVERNANCE_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Responsible AI (Junior AI Steward)',
            medium: 'The category is Responsible AI (Mid-level AI Steward)',
            hard: 'The category is Responsible AI (Senior AI Steward)',
            extreme: 'The category is Responsible AI (Staff AI Steward)'
        }, 'ai_governance');
    }
}
exports.AIGovernanceQuestioner = AIGovernanceQuestioner;
