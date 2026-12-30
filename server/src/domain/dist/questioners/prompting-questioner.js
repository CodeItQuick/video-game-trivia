"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PromptingQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../prompting-questions/junior.js"));
const mid_js_1 = __importDefault(require("../prompting-questions/mid.js"));
const senior_js_1 = __importDefault(require("../prompting-questions/senior.js"));
const staff_js_1 = __importDefault(require("../prompting-questions/staff.js"));
const prompting_categories_js_1 = require("../prompting-questions/prompting-categories.js");
class PromptingQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = prompting_categories_js_1.PROMPTING_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Prompting (Junior Prompt Writer)',
            medium: 'The category is Prompting (Mid-level Prompt Writer)',
            hard: 'The category is Prompting (Senior Prompt Writer)',
            extreme: 'The category is Prompting (Staff Prompt Writer)'
        }, 'prompting');
    }
}
exports.PromptingQuestioner = PromptingQuestioner;
