"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContextRetrievalQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../context-retrieval-questions/junior.js"));
const mid_js_1 = __importDefault(require("../context-retrieval-questions/mid.js"));
const senior_js_1 = __importDefault(require("../context-retrieval-questions/senior.js"));
const staff_js_1 = __importDefault(require("../context-retrieval-questions/staff.js"));
const context_retrieval_categories_js_1 = require("../context-retrieval-questions/context-retrieval-categories.js");
class ContextRetrievalQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = context_retrieval_categories_js_1.CONTEXT_RETRIEVAL_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Context & Retrieval (Junior Retrieval Engineer)',
            medium: 'The category is Context & Retrieval (Mid-level Retrieval Engineer)',
            hard: 'The category is Context & Retrieval (Senior Retrieval Engineer)',
            extreme: 'The category is Context & Retrieval (Staff Retrieval Engineer)'
        }, 'context_retrieval');
    }
}
exports.ContextRetrievalQuestioner = ContextRetrievalQuestioner;
