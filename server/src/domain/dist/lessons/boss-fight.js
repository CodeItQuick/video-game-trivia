"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.lessonBanks = void 0;
exports.bossQuestions = bossQuestions;
const junior_js_1 = __importDefault(require("../agentic-coding-questions/junior.js"));
const mid_js_1 = __importDefault(require("../agentic-coding-questions/mid.js"));
const senior_js_1 = __importDefault(require("../agentic-coding-questions/senior.js"));
const staff_js_1 = __importDefault(require("../agentic-coding-questions/staff.js"));
const junior_js_2 = __importDefault(require("../prompting-questions/junior.js"));
const mid_js_2 = __importDefault(require("../prompting-questions/mid.js"));
const senior_js_2 = __importDefault(require("../prompting-questions/senior.js"));
const staff_js_2 = __importDefault(require("../prompting-questions/staff.js"));
const junior_js_3 = __importDefault(require("../llm-evaluation-questions/junior.js"));
const mid_js_3 = __importDefault(require("../llm-evaluation-questions/mid.js"));
const senior_js_3 = __importDefault(require("../llm-evaluation-questions/senior.js"));
const staff_js_3 = __importDefault(require("../llm-evaluation-questions/staff.js"));
const junior_js_4 = __importDefault(require("../llm-fundamentals-questions/junior.js"));
const mid_js_4 = __importDefault(require("../llm-fundamentals-questions/mid.js"));
const senior_js_4 = __importDefault(require("../llm-fundamentals-questions/senior.js"));
const staff_js_4 = __importDefault(require("../llm-fundamentals-questions/staff.js"));
const junior_js_5 = __importDefault(require("../context-retrieval-questions/junior.js"));
const mid_js_5 = __importDefault(require("../context-retrieval-questions/mid.js"));
const senior_js_5 = __importDefault(require("../context-retrieval-questions/senior.js"));
const staff_js_5 = __importDefault(require("../context-retrieval-questions/staff.js"));
const junior_js_6 = __importDefault(require("../vibe-coding-questions/junior.js"));
const mid_js_6 = __importDefault(require("../vibe-coding-questions/mid.js"));
const senior_js_6 = __importDefault(require("../vibe-coding-questions/senior.js"));
const staff_js_6 = __importDefault(require("../vibe-coding-questions/staff.js"));
const junior_js_7 = __importDefault(require("../agent-specs-questions/junior.js"));
const mid_js_7 = __importDefault(require("../agent-specs-questions/mid.js"));
const senior_js_7 = __importDefault(require("../agent-specs-questions/senior.js"));
const staff_js_7 = __importDefault(require("../agent-specs-questions/staff.js"));
const junior_js_8 = __importDefault(require("../llm-apis-questions/junior.js"));
const mid_js_8 = __importDefault(require("../llm-apis-questions/mid.js"));
const senior_js_8 = __importDefault(require("../llm-apis-questions/senior.js"));
const staff_js_8 = __importDefault(require("../llm-apis-questions/staff.js"));
const junior_js_9 = __importDefault(require("../ai-workflow-questions/junior.js"));
const mid_js_9 = __importDefault(require("../ai-workflow-questions/mid.js"));
const senior_js_9 = __importDefault(require("../ai-workflow-questions/senior.js"));
const staff_js_9 = __importDefault(require("../ai-workflow-questions/staff.js"));
const junior_js_10 = __importDefault(require("../ai-code-review-questions/junior.js"));
const mid_js_10 = __importDefault(require("../ai-code-review-questions/mid.js"));
const senior_js_10 = __importDefault(require("../ai-code-review-questions/senior.js"));
const staff_js_10 = __importDefault(require("../ai-code-review-questions/staff.js"));
const junior_js_11 = __importDefault(require("../customer-discovery-questions/junior.js"));
const mid_js_11 = __importDefault(require("../customer-discovery-questions/mid.js"));
const senior_js_11 = __importDefault(require("../customer-discovery-questions/senior.js"));
const staff_js_11 = __importDefault(require("../customer-discovery-questions/staff.js"));
const junior_js_12 = __importDefault(require("../pilot-delivery-questions/junior.js"));
const mid_js_12 = __importDefault(require("../pilot-delivery-questions/mid.js"));
const senior_js_12 = __importDefault(require("../pilot-delivery-questions/senior.js"));
const staff_js_12 = __importDefault(require("../pilot-delivery-questions/staff.js"));
const junior_js_13 = __importDefault(require("../solution-scoping-questions/junior.js"));
const mid_js_13 = __importDefault(require("../solution-scoping-questions/mid.js"));
const senior_js_13 = __importDefault(require("../solution-scoping-questions/senior.js"));
const staff_js_13 = __importDefault(require("../solution-scoping-questions/staff.js"));
const junior_js_14 = __importDefault(require("../systems-integration-questions/junior.js"));
const mid_js_14 = __importDefault(require("../systems-integration-questions/mid.js"));
const senior_js_14 = __importDefault(require("../systems-integration-questions/senior.js"));
const staff_js_14 = __importDefault(require("../systems-integration-questions/staff.js"));
const junior_js_15 = __importDefault(require("../ai-security-questions/junior.js"));
const mid_js_15 = __importDefault(require("../ai-security-questions/mid.js"));
const senior_js_15 = __importDefault(require("../ai-security-questions/senior.js"));
const staff_js_15 = __importDefault(require("../ai-security-questions/staff.js"));
const BOSS_QUESTIONS = 5;
const PROVE_QUESTIONS = 3;
/**
The banks of each area that has lessons, every tier in one list.
*/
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
    customer_discovery: [...junior_js_11.default, ...mid_js_11.default, ...senior_js_11.default, ...staff_js_11.default],
    pilot_delivery: [...junior_js_12.default, ...mid_js_12.default, ...senior_js_12.default, ...staff_js_12.default],
    solution_scoping: [...junior_js_13.default, ...mid_js_13.default, ...senior_js_13.default, ...staff_js_13.default],
    systems_integration: [...junior_js_14.default, ...mid_js_14.default, ...senior_js_14.default, ...staff_js_14.default],
    ai_security: [...junior_js_15.default, ...mid_js_15.default, ...senior_js_15.default, ...staff_js_15.default],
};
/**
Where the right answer stands in each round. The id of the lesson picks the start, so a
fight looks the same on each visit, and two rounds in a row never share a place. QUIZ-1427.
*/
const PLACES = [2, 0, 3, 1];
function placeOf(lessonId, round) {
    const codeSum = [...lessonId].reduce((sum, character) => sum + character.codePointAt(0), 0);
    const place = PLACES[(codeSum + round) % PLACES.length];
    return place;
}
/**
Up to five bank questions whose citation keys a claim of the lesson in its area. Each claim
gets one question before any claim gets a second. The wrong options are sorted, and the right
answer, which a bank always stores as `c`, goes among them at the place of its round.
A lesson with `prove` asks three, about those claims only. QUIZ-1410.
*/
function bossQuestions(lesson, citations, bank) {
    const isKeyedTo = (raw, claimId) => {
        const stemCitations = citations[raw.question] ?? [];
        const isKeyed = stemCitations.some(c => c.claimId === claimId && c.role === 'key' && c.area === lesson.area);
        return isKeyed;
    };
    const [askedClaimIds, limit] = 'prove' in lesson
        ? [lesson.prove, PROVE_QUESTIONS]
        : [lesson.claimIds, BOSS_QUESTIONS];
    const byClaim = askedClaimIds.map(claimId => {
        const keyedToClaim = bank.filter(raw => {
            const isKeyedToClaim = isKeyedTo(raw, claimId);
            return isKeyedToClaim;
        });
        const claimQuestions = keyedToClaim.map(raw => ({ raw, claimId }));
        return claimQuestions;
    });
    const picked = [];
    const hasRoundToPick = (round) => picked.length < limit && byClaim.some(list => list.length > round);
    for (let round = 0; hasRoundToPick(round); round++) {
        for (const list of byClaim) {
            const candidate = list[round];
            const canPick = candidate && picked.length < limit && picked.every(p => p.raw !== candidate.raw);
            if (canPick) {
                picked.push(candidate);
            }
        }
    }
    const bossQuestionList = picked.map(({ raw, claimId }, round) => {
        const options = [raw.a, raw.b, raw.e];
        options.sort((x, y) => {
            const order = x.localeCompare(y);
            return order;
        });
        const answer = placeOf(lesson.id, round);
        options.splice(answer, 0, raw.c);
        return {
            claimId,
            setup: raw.setup ?? '',
            question: raw.question,
            options,
            answer,
            explanation: raw.explanation ?? '',
        };
    });
    return bossQuestionList;
}
