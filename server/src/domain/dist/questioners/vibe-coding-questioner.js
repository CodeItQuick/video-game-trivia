"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VibeCodingQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../vibe-coding-questions/junior.js"));
const mid_js_1 = __importDefault(require("../vibe-coding-questions/mid.js"));
const senior_js_1 = __importDefault(require("../vibe-coding-questions/senior.js"));
const staff_js_1 = __importDefault(require("../vibe-coding-questions/staff.js"));
const vibe_coding_categories_js_1 = require("../vibe-coding-questions/vibe-coding-categories.js");
class VibeCodingQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = vibe_coding_categories_js_1.VIBE_CODING_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Vibe Coding (Junior Vibe Coder)',
            medium: 'The category is Vibe Coding (Mid-level Vibe Coder)',
            hard: 'The category is Vibe Coding (Senior Vibe Coder)',
            extreme: 'The category is Vibe Coding (Staff Vibe Coder)'
        }, 'vibe_coding');
    }
}
exports.VibeCodingQuestioner = VibeCodingQuestioner;
