"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CleanCodeBookQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const reader_js_1 = __importDefault(require("../clean_code_questions/reader.js"));
const practitioner_js_1 = __importDefault(require("../clean_code_questions/practitioner.js"));
const reviewer_js_1 = __importDefault(require("../clean_code_questions/reviewer.js"));
const architect_js_1 = __importDefault(require("../clean_code_questions/architect.js"));
class CleanCodeBookQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    constructor() {
        super(reader_js_1.default, practitioner_js_1.default, reviewer_js_1.default, architect_js_1.default, {
            easy: 'The category is Clean Code, the book (Reader)',
            medium: 'The category is Clean Code, the book (Practitioner)',
            hard: 'The category is Clean Code, the book (Reviewer)',
            extreme: 'The category is Clean Code, the book (Architect)'
        });
    }
}
exports.CleanCodeBookQuestioner = CleanCodeBookQuestioner;
