import type { RawQuestion } from '../questioners/tiered-questioner.js';
import type { Lesson } from './lesson.js';
import type { Citations } from './lesson-view.js';
import juniorAgentic from '../agentic_coding_questions/junior.js';
import midAgentic from '../agentic_coding_questions/mid.js';
import seniorAgentic from '../agentic_coding_questions/senior.js';
import staffAgentic from '../agentic_coding_questions/staff.js';
import juniorPrompting from '../prompting_questions/junior.js';
import midPrompting from '../prompting_questions/mid.js';
import seniorPrompting from '../prompting_questions/senior.js';
import staffPrompting from '../prompting_questions/staff.js';
import juniorEvaluation from '../llm_evaluation_questions/junior.js';
import midEvaluation from '../llm_evaluation_questions/mid.js';
import seniorEvaluation from '../llm_evaluation_questions/senior.js';
import staffEvaluation from '../llm_evaluation_questions/staff.js';
import juniorFundamentals from '../llm_fundamentals_questions/junior.js';
import midFundamentals from '../llm_fundamentals_questions/mid.js';
import seniorFundamentals from '../llm_fundamentals_questions/senior.js';
import staffFundamentals from '../llm_fundamentals_questions/staff.js';
import juniorRetrieval from '../context_retrieval_questions/junior.js';
import midRetrieval from '../context_retrieval_questions/mid.js';
import seniorRetrieval from '../context_retrieval_questions/senior.js';
import staffRetrieval from '../context_retrieval_questions/staff.js';
import juniorVibe from '../vibe_coding_questions/junior.js';
import midVibe from '../vibe_coding_questions/mid.js';
import seniorVibe from '../vibe_coding_questions/senior.js';
import staffVibe from '../vibe_coding_questions/staff.js';
import juniorSpecs from '../agent_specs_questions/junior.js';
import midSpecs from '../agent_specs_questions/mid.js';
import seniorSpecs from '../agent_specs_questions/senior.js';
import staffSpecs from '../agent_specs_questions/staff.js';
import juniorApis from '../llm_apis_questions/junior.js';
import midApis from '../llm_apis_questions/mid.js';
import seniorApis from '../llm_apis_questions/senior.js';
import staffApis from '../llm_apis_questions/staff.js';
import juniorWorkflow from '../ai_workflow_questions/junior.js';
import midWorkflow from '../ai_workflow_questions/mid.js';
import seniorWorkflow from '../ai_workflow_questions/senior.js';
import staffWorkflow from '../ai_workflow_questions/staff.js';
import juniorReview from '../ai_code_review_questions/junior.js';
import midReview from '../ai_code_review_questions/mid.js';
import seniorReview from '../ai_code_review_questions/senior.js';
import staffReview from '../ai_code_review_questions/staff.js';

/** A bank question as the boss fight shows it. `answer` indexes `options`. QUIZ-600. */
export type BossQuestion = {
    claimId: string;
    setup: string;
    question: string;
    options: string[];
    answer: number;
    explanation: string;
};

const BOSS_QUESTIONS = 5;

/** The banks of each area that has lessons, every tier in one list. */
export const lessonBanks: Readonly<Record<string, readonly RawQuestion[]>> = {
    agentic_coding: [...juniorAgentic, ...midAgentic, ...seniorAgentic, ...staffAgentic],
    prompting: [...juniorPrompting, ...midPrompting, ...seniorPrompting, ...staffPrompting],
    llm_evaluation: [...juniorEvaluation, ...midEvaluation, ...seniorEvaluation, ...staffEvaluation],
    llm_fundamentals: [...juniorFundamentals, ...midFundamentals, ...seniorFundamentals, ...staffFundamentals],
    context_retrieval: [...juniorRetrieval, ...midRetrieval, ...seniorRetrieval, ...staffRetrieval],
    vibe_coding: [...juniorVibe, ...midVibe, ...seniorVibe, ...staffVibe],
    agent_specs: [...juniorSpecs, ...midSpecs, ...seniorSpecs, ...staffSpecs],
    llm_apis: [...juniorApis, ...midApis, ...seniorApis, ...staffApis],
    ai_workflow: [...juniorWorkflow, ...midWorkflow, ...seniorWorkflow, ...staffWorkflow],
    ai_code_review: [...juniorReview, ...midReview, ...seniorReview, ...staffReview],
};

/**
 * Up to five bank questions whose citation keys a claim of the lesson in its area. Each claim
 * gets one question before any claim gets a second. The options are sorted, so the right answer,
 * which a bank always stores as `c`, does not sit in one place.
 */
export function bossQuestions(lesson: Lesson, citations: Citations, bank: readonly RawQuestion[]): BossQuestion[] {
    const keyed = (raw: RawQuestion, claimId: string) =>
        (citations[raw.question] ?? []).some(c => c.claimId === claimId && c.role === 'key' && c.area === lesson.area);
    const byClaim = lesson.claimIds.map(claimId => bank.filter(raw => keyed(raw, claimId)).map(raw => ({ raw, claimId })));

    const picked: { raw: RawQuestion; claimId: string }[] = [];
    for (let round = 0; picked.length < BOSS_QUESTIONS && byClaim.some(list => list.length > round); round++) {
        for (const candidate of byClaim.map(list => list[round])) {
            if (candidate && picked.length < BOSS_QUESTIONS && !picked.some(p => p.raw === candidate.raw)) picked.push(candidate);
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
