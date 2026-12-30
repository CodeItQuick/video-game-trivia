"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIWorkflowQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../ai-workflow-questions/junior.js"));
const mid_js_1 = __importDefault(require("../ai-workflow-questions/mid.js"));
const senior_js_1 = __importDefault(require("../ai-workflow-questions/senior.js"));
const staff_js_1 = __importDefault(require("../ai-workflow-questions/staff.js"));
const ai_workflow_categories_js_1 = require("../ai-workflow-questions/ai-workflow-categories.js");
class AIWorkflowQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = ai_workflow_categories_js_1.AI_WORKFLOW_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is AI-Assisted Workflow (Junior AI Pair Programmer)',
            medium: 'The category is AI-Assisted Workflow (Mid-level AI Pair Programmer)',
            hard: 'The category is AI-Assisted Workflow (Senior AI Pair Programmer)',
            extreme: 'The category is AI-Assisted Workflow (Staff AI Pair Programmer)'
        }, 'ai_workflow');
    }
}
exports.AIWorkflowQuestioner = AIWorkflowQuestioner;
