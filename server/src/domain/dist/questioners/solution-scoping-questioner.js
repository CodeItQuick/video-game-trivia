"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SolutionScopingQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../solution-scoping-questions/junior.js"));
const mid_js_1 = __importDefault(require("../solution-scoping-questions/mid.js"));
const senior_js_1 = __importDefault(require("../solution-scoping-questions/senior.js"));
const staff_js_1 = __importDefault(require("../solution-scoping-questions/staff.js"));
const solution_scoping_categories_js_1 = require("../solution-scoping-questions/solution-scoping-categories.js");
class SolutionScopingQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = solution_scoping_categories_js_1.SOLUTION_SCOPING_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Solution Scoping (Junior Scoping Engineer)',
            medium: 'The category is Solution Scoping (Mid-level Scoping Engineer)',
            hard: 'The category is Solution Scoping (Senior Scoping Engineer)',
            extreme: 'The category is Solution Scoping (Staff Scoping Engineer)'
        }, 'solution_scoping');
    }
}
exports.SolutionScopingQuestioner = SolutionScopingQuestioner;
