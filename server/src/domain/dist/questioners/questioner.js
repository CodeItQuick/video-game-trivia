"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Questioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_developer_js_1 = __importDefault(require("../dev-questions/junior-developer.js"));
const mid_level_developer_js_1 = __importDefault(require("../dev-questions/mid-level-developer.js"));
const senior_developer_js_1 = __importDefault(require("../dev-questions/senior-developer.js"));
const staff_developer_js_1 = __importDefault(require("../dev-questions/staff-developer.js"));
class Questioner extends tiered_questioner_js_1.TieredQuestioner {
    constructor() {
        super(junior_developer_js_1.default, mid_level_developer_js_1.default, senior_developer_js_1.default, staff_developer_js_1.default, {
            easy: 'The category is Junior Developer',
            medium: 'The category is Mid-Level Developer',
            hard: 'The category is Senior Developer',
            extreme: 'The category is Staff Developer'
        });
    }
}
exports.Questioner = Questioner;
