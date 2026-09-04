"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrontendQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const ui_developer_js_1 = __importDefault(require("../frontend_questions/ui_developer.js"));
const frontend_developer_js_1 = __importDefault(require("../frontend_questions/frontend_developer.js"));
const senior_frontend_js_1 = __importDefault(require("../frontend_questions/senior_frontend.js"));
const principal_frontend_js_1 = __importDefault(require("../frontend_questions/principal_frontend.js"));
class FrontendQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    constructor() {
        super(ui_developer_js_1.default, frontend_developer_js_1.default, senior_frontend_js_1.default, principal_frontend_js_1.default, {
            easy: 'The category is Frontend Specialisation (UI Developer)',
            medium: 'The category is Frontend Specialisation (Frontend Developer)',
            hard: 'The category is Frontend Specialisation (Senior Frontend Engineer)',
            extreme: 'The category is Frontend Specialisation (Principal Frontend Engineer)'
        });
    }
}
exports.FrontendQuestioner = FrontendQuestioner;
