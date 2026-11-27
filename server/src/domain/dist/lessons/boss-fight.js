"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.lessonBanks = void 0;
exports.bossQuestions = bossQuestions;
const junior_js_1 = __importDefault(require("../agentic_coding_questions/junior.js"));
const mid_js_1 = __importDefault(require("../agentic_coding_questions/mid.js"));
const senior_js_1 = __importDefault(require("../agentic_coding_questions/senior.js"));
const staff_js_1 = __importDefault(require("../agentic_coding_questions/staff.js"));
const junior_js_2 = __importDefault(require("../prompting_questions/junior.js"));
const mid_js_2 = __importDefault(require("../prompting_questions/mid.js"));
const senior_js_2 = __importDefault(require("../prompting_questions/senior.js"));
const staff_js_2 = __importDefault(require("../prompting_questions/staff.js"));
const junior_js_3 = __importDefault(require("../llm_evaluation_questions/junior.js"));
const mid_js_3 = __importDefault(require("../llm_evaluation_questions/mid.js"));
const senior_js_3 = __importDefault(require("../llm_evaluation_questions/senior.js"));
const staff_js_3 = __importDefault(require("../llm_evaluation_questions/staff.js"));
const junior_js_4 = __importDefault(require("../llm_fundamentals_questions/junior.js"));
const mid_js_4 = __importDefault(require("../llm_fundamentals_questions/mid.js"));
const senior_js_4 = __importDefault(require("../llm_fundamentals_questions/senior.js"));
const staff_js_4 = __importDefault(require("../llm_fundamentals_questions/staff.js"));
const junior_js_5 = __importDefault(require("../context_retrieval_questions/junior.js"));
const mid_js_5 = __importDefault(require("../context_retrieval_questions/mid.js"));
const senior_js_5 = __importDefault(require("../context_retrieval_questions/senior.js"));
const staff_js_5 = __importDefault(require("../context_retrieval_questions/staff.js"));
const junior_js_6 = __importDefault(require("../vibe_coding_questions/junior.js"));
const mid_js_6 = __importDefault(require("../vibe_coding_questions/mid.js"));
const senior_js_6 = __importDefault(require("../vibe_coding_questions/senior.js"));
const staff_js_6 = __importDefault(require("../vibe_coding_questions/staff.js"));
const junior_js_7 = __importDefault(require("../agent_specs_questions/junior.js"));
const mid_js_7 = __importDefault(require("../agent_specs_questions/mid.js"));
const senior_js_7 = __importDefault(require("../agent_specs_questions/senior.js"));
const staff_js_7 = __importDefault(require("../agent_specs_questions/staff.js"));
const junior_js_8 = __importDefault(require("../llm_apis_questions/junior.js"));
const mid_js_8 = __importDefault(require("../llm_apis_questions/mid.js"));
const senior_js_8 = __importDefault(require("../llm_apis_questions/senior.js"));
const staff_js_8 = __importDefault(require("../llm_apis_questions/staff.js"));
const junior_js_9 = __importDefault(require("../ai_workflow_questions/junior.js"));
const mid_js_9 = __importDefault(require("../ai_workflow_questions/mid.js"));
const senior_js_9 = __importDefault(require("../ai_workflow_questions/senior.js"));
const staff_js_9 = __importDefault(require("../ai_workflow_questions/staff.js"));
const junior_js_10 = __importDefault(require("../ai_code_review_questions/junior.js"));
const mid_js_10 = __importDefault(require("../ai_code_review_questions/mid.js"));
const senior_js_10 = __importDefault(require("../ai_code_review_questions/senior.js"));
const staff_js_10 = __importDefault(require("../ai_code_review_questions/staff.js"));
const BOSS_QUESTIONS = 5;
/** The banks of each area that has lessons, every tier in one list. */
exports.lessonBanks = {
    agentic_coding: [...junior_js_1.default, ...mid_js_1.default, ...senior_js_1.default, ...staff_js_1.default],
    prompting: [...junior_js_2.default, ...mid_js_2.default, ...senior_js_2.default, ...staff_js_2.default],
    llm_evaluation: [...junior_js_3.default, ...mid_js_3.default, ...senior_js_3.default, ...staff_js_3.default],
    llm_fundamentals: [...junior_js_4.default, ...mid_js_4.default, ...senior_js_4.default, ...staff_js_4.default],
    context_retrieval: [...junior_js_5.default, ...mid_js_5.default, ...senior_js_5.default, ...staff_js_5.default],
    vibe_coding: [...junior_js_6.default, ...mid_js_6.default, ...senior_js_6.default, ...staff_js_6.default],
    agent_specs: [...junior_js_7.default, ...mid_js_7.default, ...senior_js_7.default, ...staff_js_7.default],
    llm_apis: [...junior_js_8.default, ...mid_js_8.default, ...senior_js_8.default, ...staff_js_8.default],
    ai_workflow: [...junior_js_9.default, ...mid_js_9.default, ...senior_js_9.default, ...staff_js_9.default],
    ai_code_review: [...junior_js_10.default, ...mid_js_10.default, ...senior_js_10.default, ...staff_js_10.default],
};
/**
 * Up to five bank questions whose citation keys a claim of the lesson in its area. Each claim
 * gets one question before any claim gets a second. The options are sorted, so the right answer,
 * which a bank always stores as `c`, does not sit in one place.
 */
function bossQuestions(lesson, citations, bank) {
    const keyed = (raw, claimId) => (citations[raw.question] ?? []).some(c => c.claimId === claimId && c.role === 'key' && c.area === lesson.area);
    const byClaim = lesson.claimIds.map(claimId => bank.filter(raw => keyed(raw, claimId)).map(raw => ({ raw, claimId })));
    const picked = [];
    for (let round = 0; picked.length < BOSS_QUESTIONS && byClaim.some(list => list.length > round); round++) {
        for (const candidate of byClaim.map(list => list[round])) {
            if (candidate && picked.length < BOSS_QUESTIONS && !picked.some(p => p.raw === candidate.raw))
                picked.push(candidate);
        }
    }
    return picked.map(({ raw, claimId }) => {
        const options = [raw.a, raw.b, raw.c, raw.e].sort((x, y) => x.localeCompare(y));
        return {
            claimId,
            setup: raw.setup ?? '',
            question: raw.question,
            options,
            answer: options.indexOf(raw.c),
            explanation: raw.explanation ?? '',
        };
    });
}
