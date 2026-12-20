import { describe, it, expect } from 'vitest';
import { QuestionerFactory } from '../src/questioners/questioner-factory.js';
import { Questioner } from '../src/questioners/questioner.js';
import { MBTIQuestioner } from '../src/questioners/mbti-questioner.js';
import { SystemDesignQuestioner } from '../src/questioners/system-design-questioner.js';
import { DevOpsQuestioner } from '../src/questioners/devops-questioner.js';
import { AgileQuestioner } from '../src/questioners/agile-questioner.js';
import { SecurityQuestioner } from '../src/questioners/security-questioner.js';

import { FrontendQuestioner } from '../src/questioners/frontend-questioner.js';
import { CodeQualityQuestioner } from '../src/questioners/code-quality-questioner.js';
import { SoftwareTestingQuestioner } from '../src/questioners/software-testing-questioner.js';
import { WorkStyleQuestioner } from '../src/questioners/work-style-questioner.js';
import { LeadershipQuestioner } from '../src/questioners/leadership-questioner.js';
import { FolkloreQuestioner } from '../src/questioners/folklore-questioner.js';
import { GradeTheClaimQuestioner } from '../src/questioners/grade-the-claim-questioner.js';
import { DatabasesQuestioner } from '../src/questioners/databases-questioner.js';
import { ApiDesignQuestioner } from '../src/questioners/api-design-questioner.js';
import { ConcurrencyQuestioner } from '../src/questioners/concurrency-questioner.js';
import { ObservabilityQuestioner } from '../src/questioners/observability-questioner.js';
import { LLMFundamentalsQuestioner } from '../src/questioners/llm-fundamentals-questioner.js';
import { AIWorkflowQuestioner } from '../src/questioners/ai-workflow-questioner.js';
import { PromptingQuestioner } from '../src/questioners/prompting-questioner.js';
import { ContextRetrievalQuestioner } from '../src/questioners/context-retrieval-questioner.js';
import { LLMEvaluationQuestioner } from '../src/questioners/llm-evaluation-questioner.js';
import { LLMApisQuestioner } from '../src/questioners/llm-apis-questioner.js';
import { AICodeReviewQuestioner } from '../src/questioners/ai-code-review-questioner.js';
import { AIGovernanceQuestioner } from '../src/questioners/ai-governance-questioner.js';
import { AgenticCodingQuestioner } from '../src/questioners/agentic-coding-questioner.js';
import { VibeCodingQuestioner } from '../src/questioners/vibe-coding-questioner.js';
import { AgentSpecsQuestioner } from '../src/questioners/agent-specs-questioner.js';
import { PilotDeliveryQuestioner } from '../src/questioners/pilot-delivery-questioner.js';
import { SolutionScopingQuestioner } from '../src/questioners/solution-scoping-questioner.js';
import { CustomerDiscoveryQuestioner } from '../src/questioners/customer-discovery-questioner.js';
import { SystemsIntegrationQuestioner } from '../src/questioners/systems-integration-questioner.js';
import { AISecurityQuestioner } from '../src/questioners/ai-security-questioner.js';

describe('QuestionerFactory', () => {
    it('creates a Questioner for developer type', () => {
        const q = QuestionerFactory.create('developer');
        expect(q).toBeInstanceOf(Questioner);
    });

    it('creates an MBTIQuestioner for mbti type', () => {
        const q = QuestionerFactory.create('mbti');
        expect(q).toBeInstanceOf(MBTIQuestioner);
    });

    it('creates a Questioner for unknown types', () => {
        const q = QuestionerFactory.create('unknown-type');
        expect(q).toBeInstanceOf(Questioner);
    });

    it.each([
        ['developer', 10],
        ['mbti', 24],
        ['system-design', 10],
        ['devops', 10],
        ['agile', 10],
        ['frontend', 10],
        ['code-quality', 10],
        ['software-testing', 10],
        ['work-style', 99],
        ['leadership', 24],
        ['folklore', 10],
        ['grade-the-claim', 10],
    ])('%s questioner has totalQuestionsNeeded of %i', (questionerType, needed) => {
        const questioner = QuestionerFactory.create(questionerType);
        expect(questioner.totalQuestionsNeeded).toBe(needed);
    });

    it('creates a SystemDesignQuestioner for system-design type', () => {
        const q = QuestionerFactory.create('system-design');
        expect(q).toBeInstanceOf(SystemDesignQuestioner);
    });

    it('creates a DevOpsQuestioner for devops type', () => {
        const q = QuestionerFactory.create('devops');
        expect(q).toBeInstanceOf(DevOpsQuestioner);
    });

    it('creates an AgileQuestioner for agile type', () => {
        const q = QuestionerFactory.create('agile');
        expect(q).toBeInstanceOf(AgileQuestioner);
    });

    it('creates a SecurityQuestioner for questionerType "security"', () => {
        const questioner = QuestionerFactory.create('security');
        expect(questioner).toBeInstanceOf(SecurityQuestioner);
    });

    it('creates a FrontendQuestioner for frontend type', () => {
        const q = QuestionerFactory.create('frontend');
        expect(q).toBeInstanceOf(FrontendQuestioner);
    });

    it('creates different SecurityQuestioner instances each time', () => {
        const q1 = QuestionerFactory.create('security');
        const q2 = QuestionerFactory.create('security');
        expect(q1).not.toBe(q2);
    });

    it('creates a CodeQualityQuestioner for code-quality type', () => {
        const q = QuestionerFactory.create('code-quality');
        expect(q).toBeInstanceOf(CodeQualityQuestioner);
    });

    it('creates a SoftwareTestingQuestioner for software-testing type', () => {
        const q = QuestionerFactory.create('software-testing');
        expect(q).toBeInstanceOf(SoftwareTestingQuestioner);
    });

    it('creates a WorkStyleQuestioner for work-style type', () => {
        const q = QuestionerFactory.create('work-style');
        expect(q).toBeInstanceOf(WorkStyleQuestioner);
    });

    it('creates a LeadershipQuestioner for leadership type', () => {
        const q = QuestionerFactory.create('leadership');
        expect(q).toBeInstanceOf(LeadershipQuestioner);
    });

    it('creates a FolkloreQuestioner for folklore type', () => {
        const q = QuestionerFactory.create('folklore');
        expect(q).toBeInstanceOf(FolkloreQuestioner);
    });

    it('creates a GradeTheClaimQuestioner for grade-the-claim type', () => {
        const q = QuestionerFactory.create('grade-the-claim');
        expect(q).toBeInstanceOf(GradeTheClaimQuestioner);
    });


    it('creates a DatabasesQuestioner for databases type', () => {
        const questioner = QuestionerFactory.create('databases');
        expect(questioner).toBeInstanceOf(DatabasesQuestioner);
    });

    it('creates an ApiDesignQuestioner for api-design type', () => {
        const questioner = QuestionerFactory.create('api-design');
        expect(questioner).toBeInstanceOf(ApiDesignQuestioner);
    });

    it('creates a ConcurrencyQuestioner for concurrency type', () => {
        const questioner = QuestionerFactory.create('concurrency');
        expect(questioner).toBeInstanceOf(ConcurrencyQuestioner);
    });

    it('creates an ObservabilityQuestioner for observability type', () => {
        const questioner = QuestionerFactory.create('observability');
        expect(questioner).toBeInstanceOf(ObservabilityQuestioner);
    });

    it('gives each of the four new banks a ten-question sitting', () => {
        const newBanks = ['databases', 'api-design', 'concurrency', 'observability'];
        const lengthByBank = newBanks.map((type): [string, number] => {
            const questioner = QuestionerFactory.create(type);
            return [type, questioner.totalQuestionsNeeded];
        });
        const sittingLengths = Object.fromEntries(lengthByBank);

        expect(sittingLengths).toEqual({ databases: 10, 'api-design': 10, concurrency: 10, observability: 10 });
    });
});

describe('the llm-fundamentals questioner, E24', () => {
    it('creates a LLMFundamentalsQuestioner for llm-fundamentals type', () => {
        const questioner = QuestionerFactory.create('llm-fundamentals');
        expect(questioner).toBeInstanceOf(LLMFundamentalsQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('llm-fundamentals');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the ai-workflow questioner, E24', () => {
    it('creates a AIWorkflowQuestioner for ai-workflow type', () => {
        const questioner = QuestionerFactory.create('ai-workflow');
        expect(questioner).toBeInstanceOf(AIWorkflowQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('ai-workflow');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the prompting questioner, E24', () => {
    it('creates a PromptingQuestioner for prompting type', () => {
        const questioner = QuestionerFactory.create('prompting');
        expect(questioner).toBeInstanceOf(PromptingQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('prompting');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the context-retrieval questioner, E24', () => {
    it('creates a ContextRetrievalQuestioner for context-retrieval type', () => {
        const questioner = QuestionerFactory.create('context-retrieval');
        expect(questioner).toBeInstanceOf(ContextRetrievalQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('context-retrieval');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the llm-evaluation questioner, E24', () => {
    it('creates a LLMEvaluationQuestioner for llm-evaluation type', () => {
        const questioner = QuestionerFactory.create('llm-evaluation');
        expect(questioner).toBeInstanceOf(LLMEvaluationQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('llm-evaluation');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the llm-apis questioner, E24', () => {
    it('creates a LLMApisQuestioner for llm-apis type', () => {
        const questioner = QuestionerFactory.create('llm-apis');
        expect(questioner).toBeInstanceOf(LLMApisQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('llm-apis');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the ai-code-review questioner, E24', () => {
    it('creates a AICodeReviewQuestioner for ai-code-review type', () => {
        const questioner = QuestionerFactory.create('ai-code-review');
        expect(questioner).toBeInstanceOf(AICodeReviewQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('ai-code-review');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the ai-governance questioner, E24', () => {
    it('creates a AIGovernanceQuestioner for ai-governance type', () => {
        const questioner = QuestionerFactory.create('ai-governance');
        expect(questioner).toBeInstanceOf(AIGovernanceQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('ai-governance');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the agentic-coding questioner, E24', () => {
    it('creates a AgenticCodingQuestioner for agentic-coding type', () => {
        const questioner = QuestionerFactory.create('agentic-coding');
        expect(questioner).toBeInstanceOf(AgenticCodingQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('agentic-coding');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the ai-security questioner, E24', () => {
    it('creates a AISecurityQuestioner for ai-security type', () => {
        const questioner = QuestionerFactory.create('ai-security');
        expect(questioner).toBeInstanceOf(AISecurityQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('ai-security');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the vibe-coding questioner, E25', () => {
    it('creates a VibeCodingQuestioner for vibe-coding type', () => {
        const questioner = QuestionerFactory.create('vibe-coding');
        expect(questioner).toBeInstanceOf(VibeCodingQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('vibe-coding');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the agent-specs questioner, E25', () => {
    it('creates a AgentSpecsQuestioner for agent-specs type', () => {
        const questioner = QuestionerFactory.create('agent-specs');
        expect(questioner).toBeInstanceOf(AgentSpecsQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('agent-specs');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the systems-integration questioner, QUIZ-986', () => {
    it('creates a SystemsIntegrationQuestioner for systems-integration type', () => {
        const questioner = QuestionerFactory.create('systems-integration');
        expect(questioner).toBeInstanceOf(SystemsIntegrationQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('systems-integration');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the customer-discovery questioner, QUIZ-982', () => {
    it('creates a CustomerDiscoveryQuestioner for customer-discovery type', () => {
        const questioner = QuestionerFactory.create('customer-discovery');
        expect(questioner).toBeInstanceOf(CustomerDiscoveryQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('customer-discovery');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the solution-scoping questioner, QUIZ-984', () => {
    it('creates a SolutionScopingQuestioner for solution-scoping type', () => {
        const questioner = QuestionerFactory.create('solution-scoping');
        expect(questioner).toBeInstanceOf(SolutionScopingQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('solution-scoping');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});

describe('the pilot-delivery questioner, QUIZ-988', () => {
    it('creates a PilotDeliveryQuestioner for pilot-delivery type', () => {
        const questioner = QuestionerFactory.create('pilot-delivery');
        expect(questioner).toBeInstanceOf(PilotDeliveryQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        const questioner = QuestionerFactory.create('pilot-delivery');
        expect(questioner.totalQuestionsNeeded).toBe(10);
    });
});
