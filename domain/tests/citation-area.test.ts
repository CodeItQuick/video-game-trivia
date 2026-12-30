import { describe, expect, it } from 'vitest';

import { QuestionerFactory } from '../src/questioners/questioner-factory.js';
import { TieredQuestioner } from '../src/questioners/tiered-questioner.js';

const questionsOf = (questionerType: string) => {
    const questioner = QuestionerFactory.create(questionerType) as TieredQuestioner;
    const questions = questioner.allQuestions();
    return questions;
};

const citedAreasOf = (questionerType: string) => {
    const questions = questionsOf(questionerType);
    const citations = questions.flatMap(question => question.citations());
    const areas = citations.map(citation => citation.area);
    const uniqueAreas = new Set(areas);
    return [...uniqueAreas];
};

const SHARED_TEXT = 'What should you check first?';

const areasCitedForSharedText = (questionerType: string) => {
    const questions = questionsOf(questionerType);
    const question = questions.find(candidate => candidate.message() === SHARED_TEXT);
    const citations = question!.citations();
    const areas = citations.map(citation => citation.area);
    return areas;
};

// QUIZ-247. Citations are found by question text, and two banks can share one.
describe('the research area of a citation', () => {
    it.each([
        ['agent-specs', 'agent_specs'],
        ['agentic-coding', 'agentic_coding'],
        ['agile', 'agile'],
        ['ai-code-review', 'ai_code_review'],
        ['ai-governance', 'ai_governance'],
        ['ai-security', 'ai_security'],
        ['ai-workflow', 'ai_workflow'],
        ['api-design', 'api_design'],
        ['code-quality', 'code_quality'],
        ['concurrency', 'concurrency'],
        ['context-retrieval', 'context_retrieval'],
        ['customer-discovery', 'customer_discovery'],
        ['databases', 'databases'],
        ['devops', 'devops'],
        ['frontend', 'frontend'],
        ['llm-apis', 'llm_apis'],
        ['llm-evaluation', 'llm_evaluation'],
        ['llm-fundamentals', 'llm_fundamentals'],
        ['observability', 'observability'],
        ['pilot-delivery', 'pilot_delivery'],
        ['prompting', 'prompting'],
        ['security', 'security'],
        ['software-testing', 'software_testing'],
        ['solution-scoping', 'solution_scoping'],
        ['system-design', 'system_design'],
        ['systems-integration', 'systems_integration'],
        ['vibe-coding', 'vibe_coding'],
    ])('is the bank\'s own for every question of %s', (questionerType, area) => {
        const citedAreas = citedAreasOf(questionerType);

        expect(citedAreas).toEqual([area]);
    });

    it('is none for the developer bank, which has no research', () => {
        const citedAreas = citedAreasOf('developer');

        expect(citedAreas).toEqual([]);
    });

    it('stays with each bank when two banks share a question text', () => {
        const testingAreas = areasCitedForSharedText('software-testing');
        const designAreas = areasCitedForSharedText('system-design');

        expect(testingAreas).toEqual(['software_testing']);
        expect(designAreas).toEqual(['system_design']);
    });
});
