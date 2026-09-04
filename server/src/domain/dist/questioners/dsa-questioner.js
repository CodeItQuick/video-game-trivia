"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DSAQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_developer_js_1 = __importDefault(require("../dsa_questions/junior_developer.js"));
const software_engineer_js_1 = __importDefault(require("../dsa_questions/software_engineer.js"));
const senior_engineer_js_1 = __importDefault(require("../dsa_questions/senior_engineer.js"));
const principal_engineer_js_1 = __importDefault(require("../dsa_questions/principal_engineer.js"));
class DSAQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    constructor() {
        super(junior_developer_js_1.default, software_engineer_js_1.default, senior_engineer_js_1.default, principal_engineer_js_1.default, {
            easy: 'The category is Data Structures & Algorithms (Junior Developer)',
            medium: 'The category is Data Structures & Algorithms (Software Engineer)',
            hard: 'The category is Data Structures & Algorithms (Senior Engineer)',
            extreme: 'The category is Data Structures & Algorithms (Principal Engineer)'
        });
    }
}
exports.DSAQuestioner = DSAQuestioner;
