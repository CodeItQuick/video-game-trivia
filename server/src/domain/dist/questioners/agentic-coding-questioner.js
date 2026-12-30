"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgenticCodingQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../agentic-coding-questions/junior.js"));
const mid_js_1 = __importDefault(require("../agentic-coding-questions/mid.js"));
const senior_js_1 = __importDefault(require("../agentic-coding-questions/senior.js"));
const staff_js_1 = __importDefault(require("../agentic-coding-questions/staff.js"));
const agentic_coding_categories_js_1 = require("../agentic-coding-questions/agentic-coding-categories.js");
class AgenticCodingQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = agentic_coding_categories_js_1.AGENTIC_CODING_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Agents & Tool Use (Junior Agent Builder)',
            medium: 'The category is Agents & Tool Use (Mid-level Agent Builder)',
            hard: 'The category is Agents & Tool Use (Senior Agent Builder)',
            extreme: 'The category is Agents & Tool Use (Staff Agent Builder)'
        }, 'agentic_coding');
    }
}
exports.AgenticCodingQuestioner = AgenticCodingQuestioner;
