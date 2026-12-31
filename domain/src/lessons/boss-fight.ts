import type { RawQuestion } from '../questioners/tiered-questioner.js';
import type { Lesson } from './lesson.js';
import type { Citations } from './lesson-view.js';
import juniorAgentic from '../agentic-coding-questions/junior.js';
import midAgentic from '../agentic-coding-questions/mid.js';
import seniorAgentic from '../agentic-coding-questions/senior.js';
import staffAgentic from '../agentic-coding-questions/staff.js';
import juniorPrompting from '../prompting-questions/junior.js';
import midPrompting from '../prompting-questions/mid.js';
import seniorPrompting from '../prompting-questions/senior.js';
import staffPrompting from '../prompting-questions/staff.js';
import juniorEvaluation from '../llm-evaluation-questions/junior.js';
import midEvaluation from '../llm-evaluation-questions/mid.js';
import seniorEvaluation from '../llm-evaluation-questions/senior.js';
import staffEvaluation from '../llm-evaluation-questions/staff.js';
import juniorFundamentals from '../llm-fundamentals-questions/junior.js';
import midFundamentals from '../llm-fundamentals-questions/mid.js';
import seniorFundamentals from '../llm-fundamentals-questions/senior.js';
import staffFundamentals from '../llm-fundamentals-questions/staff.js';
import juniorRetrieval from '../context-retrieval-questions/junior.js';
import midRetrieval from '../context-retrieval-questions/mid.js';
import seniorRetrieval from '../context-retrieval-questions/senior.js';
import staffRetrieval from '../context-retrieval-questions/staff.js';
import juniorVibe from '../vibe-coding-questions/junior.js';
import midVibe from '../vibe-coding-questions/mid.js';
import seniorVibe from '../vibe-coding-questions/senior.js';
import staffVibe from '../vibe-coding-questions/staff.js';
import juniorSpecs from '../agent-specs-questions/junior.js';
import midSpecs from '../agent-specs-questions/mid.js';
import seniorSpecs from '../agent-specs-questions/senior.js';
import staffSpecs from '../agent-specs-questions/staff.js';
import juniorApis from '../llm-apis-questions/junior.js';
import midApis from '../llm-apis-questions/mid.js';
import seniorApis from '../llm-apis-questions/senior.js';
import staffApis from '../llm-apis-questions/staff.js';
import juniorWorkflow from '../ai-workflow-questions/junior.js';
import midWorkflow from '../ai-workflow-questions/mid.js';
import seniorWorkflow from '../ai-workflow-questions/senior.js';
import staffWorkflow from '../ai-workflow-questions/staff.js';
import juniorReview from '../ai-code-review-questions/junior.js';
import midReview from '../ai-code-review-questions/mid.js';
import seniorReview from '../ai-code-review-questions/senior.js';
import staffReview from '../ai-code-review-questions/staff.js';
import juniorDiscovery from '../customer-discovery-questions/junior.js';
import midDiscovery from '../customer-discovery-questions/mid.js';
import seniorDiscovery from '../customer-discovery-questions/senior.js';
import staffDiscovery from '../customer-discovery-questions/staff.js';
import juniorPilot from '../pilot-delivery-questions/junior.js';
import midPilot from '../pilot-delivery-questions/mid.js';
import seniorPilot from '../pilot-delivery-questions/senior.js';
import staffPilot from '../pilot-delivery-questions/staff.js';
import juniorScoping from '../solution-scoping-questions/junior.js';
import midScoping from '../solution-scoping-questions/mid.js';
import seniorScoping from '../solution-scoping-questions/senior.js';
import staffScoping from '../solution-scoping-questions/staff.js';
import juniorIntegration from '../systems-integration-questions/junior.js';
import midIntegration from '../systems-integration-questions/mid.js';
import seniorIntegration from '../systems-integration-questions/senior.js';
import staffIntegration from '../systems-integration-questions/staff.js';
import juniorAISecurity from '../ai-security-questions/junior.js';
import midAISecurity from '../ai-security-questions/mid.js';
import seniorAISecurity from '../ai-security-questions/senior.js';
import staffAISecurity from '../ai-security-questions/staff.js';

/**
A bank question as the boss fight shows it. `answer` indexes `options`. QUIZ-600.
*/
export type BossQuestion = {
    claimId: string;
    setup: string;
    question: string;
    options: string[];
    answer: number;
    explanation: string;
};

const BOSS_QUESTIONS = 5;
const PROVE_QUESTIONS = 3;

/**
The banks of each area that has lessons, every tier in one list.
*/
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
    customer_discovery: [...juniorDiscovery, ...midDiscovery, ...seniorDiscovery, ...staffDiscovery],
    pilot_delivery: [...juniorPilot, ...midPilot, ...seniorPilot, ...staffPilot],
    solution_scoping: [...juniorScoping, ...midScoping, ...seniorScoping, ...staffScoping],
    systems_integration: [...juniorIntegration, ...midIntegration, ...seniorIntegration, ...staffIntegration],
    ai_security: [...juniorAISecurity, ...midAISecurity, ...seniorAISecurity, ...staffAISecurity],
};

/**
Where the right answer stands in each round. The id of the lesson picks the start, so a
fight looks the same on each visit, and two rounds in a row never share a place. QUIZ-1427.
*/
const PLACES = [2, 0, 3, 1];

function placeOf(lessonId: string, round: number): number {
    const codeSum = [...lessonId].reduce((sum, character) => sum + character.codePointAt(0)!, 0);
    const place = PLACES[(codeSum + round) % PLACES.length]!;
    return place;
}

/**
Up to five bank questions whose citation keys a claim of the lesson in its area. Each claim
gets one question before any claim gets a second. The wrong options are sorted, and the right
answer, which a bank always stores as `c`, goes among them at the place of its round.
A lesson with `prove` asks three, about those claims only. QUIZ-1410.
*/
export function bossQuestions(lesson: Lesson, citations: Citations, bank: readonly RawQuestion[]): BossQuestion[] {
    const isKeyedTo = (raw: RawQuestion, claimId: string) => {
        const stemCitations = citations[raw.question] ?? [];
        const isKeyed = stemCitations.some(c => c.claimId === claimId && c.role === 'key' && c.area === lesson.area);
        return isKeyed;
    };
    const [askedClaimIds, limit] = 'prove' in lesson
        ? [lesson.prove, PROVE_QUESTIONS] as const
        : [lesson.claimIds, BOSS_QUESTIONS] as const;
    const byClaim = askedClaimIds.map(claimId => {
        const keyedToClaim = bank.filter(raw => {
            const isKeyedToClaim = isKeyedTo(raw, claimId);
            return isKeyedToClaim;
        });
        const claimQuestions = keyedToClaim.map(raw => ({ raw, claimId }));
        return claimQuestions;
    });

    const picked: { raw: RawQuestion; claimId: string }[] = [];
    const hasRoundToPick = (round: number) => picked.length < limit && byClaim.some(list => list.length > round);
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
