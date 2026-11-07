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

    it('developer questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('developer');
        expect(q.totalQuestionsNeeded).toBe(10);
    });

    it('mbti questioner has totalQuestionsNeeded of 24', () => {
        const q = QuestionerFactory.create('mbti');
        expect(q.totalQuestionsNeeded).toBe(24);
    });

    it('creates a SystemDesignQuestioner for system-design type', () => {
        const q = QuestionerFactory.create('system-design');
        expect(q).toBeInstanceOf(SystemDesignQuestioner);
    });

    it('system-design questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('system-design');
        expect(q.totalQuestionsNeeded).toBe(10);
    });

    it('creates a DevOpsQuestioner for devops type', () => {
        const q = QuestionerFactory.create('devops');
        expect(q).toBeInstanceOf(DevOpsQuestioner);
    });

    it('devops questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('devops');
        expect(q.totalQuestionsNeeded).toBe(10);
    });

    it('creates an AgileQuestioner for agile type', () => {
        const q = QuestionerFactory.create('agile');
        expect(q).toBeInstanceOf(AgileQuestioner);
    });

    it('agile questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('agile');
        expect(q.totalQuestionsNeeded).toBe(10);
    });

    it('creates a SecurityQuestioner for questionerType "security"', () => {
        const questioner = QuestionerFactory.create('security');
        expect(questioner).toBeInstanceOf(SecurityQuestioner);
    });

    it('creates a FrontendQuestioner for frontend type', () => {
        const q = QuestionerFactory.create('frontend');
        expect(q).toBeInstanceOf(FrontendQuestioner);
    });

    it('frontend questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('frontend');
        expect(q.totalQuestionsNeeded).toBe(10);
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

    it('code-quality questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('code-quality');
        expect(q.totalQuestionsNeeded).toBe(10);
    });

    it('creates a SoftwareTestingQuestioner for software-testing type', () => {
        const q = QuestionerFactory.create('software-testing');
        expect(q).toBeInstanceOf(SoftwareTestingQuestioner);
    });

    it('software-testing questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('software-testing');
        expect(q.totalQuestionsNeeded).toBe(10);
    });
    it('creates a WorkStyleQuestioner for work-style type', () => {
        const q = QuestionerFactory.create('work-style');
        expect(q).toBeInstanceOf(WorkStyleQuestioner);
    });

    it('work-style questioner has totalQuestionsNeeded of 99', () => {
        const q = QuestionerFactory.create('work-style');
        expect(q.totalQuestionsNeeded).toBe(99);
    });

    it('creates a LeadershipQuestioner for leadership type', () => {
        const q = QuestionerFactory.create('leadership');
        expect(q).toBeInstanceOf(LeadershipQuestioner);
    });

    it('leadership questioner has totalQuestionsNeeded of 24', () => {
        const q = QuestionerFactory.create('leadership');
        expect(q.totalQuestionsNeeded).toBe(24);
    });

    it('creates a FolkloreQuestioner for folklore type', () => {
        const q = QuestionerFactory.create('folklore');
        expect(q).toBeInstanceOf(FolkloreQuestioner);
    });

    it('folklore questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('folklore');
        expect(q.totalQuestionsNeeded).toBe(10);
    });

    it('creates a GradeTheClaimQuestioner for grade-the-claim type', () => {
        const q = QuestionerFactory.create('grade-the-claim');
        expect(q).toBeInstanceOf(GradeTheClaimQuestioner);
    });

    it('grade-the-claim questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('grade-the-claim');
        expect(q.totalQuestionsNeeded).toBe(10);
    });

    it('creates a DatabasesQuestioner for databases type', () => {
        expect(QuestionerFactory.create('databases')).toBeInstanceOf(DatabasesQuestioner);
    });

    it('creates an ApiDesignQuestioner for api-design type', () => {
        expect(QuestionerFactory.create('api-design')).toBeInstanceOf(ApiDesignQuestioner);
    });

    it('creates a ConcurrencyQuestioner for concurrency type', () => {
        expect(QuestionerFactory.create('concurrency')).toBeInstanceOf(ConcurrencyQuestioner);
    });

    it('creates an ObservabilityQuestioner for observability type', () => {
        expect(QuestionerFactory.create('observability')).toBeInstanceOf(ObservabilityQuestioner);
    });

    it('gives each of the four new banks a ten-question sitting', () => {
        const sittingLengths = Object.fromEntries(['databases', 'api-design', 'concurrency', 'observability']
            .map(type => [type, QuestionerFactory.create(type).totalQuestionsNeeded]));

        expect(sittingLengths).toEqual({ databases: 10, 'api-design': 10, concurrency: 10, observability: 10 });
    });
});

describe('the llm-fundamentals questioner, E24', () => {
    it('creates a LLMFundamentalsQuestioner for llm-fundamentals type', () => {
        expect(QuestionerFactory.create('llm-fundamentals')).toBeInstanceOf(LLMFundamentalsQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        expect(QuestionerFactory.create('llm-fundamentals').totalQuestionsNeeded).toBe(10);
    });
});

describe('the ai-workflow questioner, E24', () => {
    it('creates a AIWorkflowQuestioner for ai-workflow type', () => {
        expect(QuestionerFactory.create('ai-workflow')).toBeInstanceOf(AIWorkflowQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        expect(QuestionerFactory.create('ai-workflow').totalQuestionsNeeded).toBe(10);
    });
});

describe('the prompting questioner, E24', () => {
    it('creates a PromptingQuestioner for prompting type', () => {
        expect(QuestionerFactory.create('prompting')).toBeInstanceOf(PromptingQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        expect(QuestionerFactory.create('prompting').totalQuestionsNeeded).toBe(10);
    });
});

describe('the context-retrieval questioner, E24', () => {
    it('creates a ContextRetrievalQuestioner for context-retrieval type', () => {
        expect(QuestionerFactory.create('context-retrieval')).toBeInstanceOf(ContextRetrievalQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        expect(QuestionerFactory.create('context-retrieval').totalQuestionsNeeded).toBe(10);
    });
});

describe('the llm-evaluation questioner, E24', () => {
    it('creates a LLMEvaluationQuestioner for llm-evaluation type', () => {
        expect(QuestionerFactory.create('llm-evaluation')).toBeInstanceOf(LLMEvaluationQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        expect(QuestionerFactory.create('llm-evaluation').totalQuestionsNeeded).toBe(10);
    });
});

describe('the llm-apis questioner, E24', () => {
    it('creates a LLMApisQuestioner for llm-apis type', () => {
        expect(QuestionerFactory.create('llm-apis')).toBeInstanceOf(LLMApisQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        expect(QuestionerFactory.create('llm-apis').totalQuestionsNeeded).toBe(10);
    });
});

describe('the ai-code-review questioner, E24', () => {
    it('creates a AICodeReviewQuestioner for ai-code-review type', () => {
        expect(QuestionerFactory.create('ai-code-review')).toBeInstanceOf(AICodeReviewQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        expect(QuestionerFactory.create('ai-code-review').totalQuestionsNeeded).toBe(10);
    });
});

describe('the ai-governance questioner, E24', () => {
    it('creates a AIGovernanceQuestioner for ai-governance type', () => {
        expect(QuestionerFactory.create('ai-governance')).toBeInstanceOf(AIGovernanceQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        expect(QuestionerFactory.create('ai-governance').totalQuestionsNeeded).toBe(10);
    });
});

describe('the agentic-coding questioner, E24', () => {
    it('creates a AgenticCodingQuestioner for agentic-coding type', () => {
        expect(QuestionerFactory.create('agentic-coding')).toBeInstanceOf(AgenticCodingQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        expect(QuestionerFactory.create('agentic-coding').totalQuestionsNeeded).toBe(10);
    });
});

describe('the ai-security questioner, E24', () => {
    it('creates a AISecurityQuestioner for ai-security type', () => {
        expect(QuestionerFactory.create('ai-security')).toBeInstanceOf(AISecurityQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        expect(QuestionerFactory.create('ai-security').totalQuestionsNeeded).toBe(10);
    });
});

describe('the vibe-coding questioner, E25', () => {
    it('creates a VibeCodingQuestioner for vibe-coding type', () => {
        expect(QuestionerFactory.create('vibe-coding')).toBeInstanceOf(VibeCodingQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        expect(QuestionerFactory.create('vibe-coding').totalQuestionsNeeded).toBe(10);
    });
});

describe('the agent-specs questioner, E25', () => {
    it('creates a AgentSpecsQuestioner for agent-specs type', () => {
        expect(QuestionerFactory.create('agent-specs')).toBeInstanceOf(AgentSpecsQuestioner);
    });

    it('gives the bank a ten-question sitting', () => {
        expect(QuestionerFactory.create('agent-specs').totalQuestionsNeeded).toBe(10);
    });
});
