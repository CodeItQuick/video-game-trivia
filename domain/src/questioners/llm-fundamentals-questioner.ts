import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../llm-fundamentals-questions/junior.js';
import midQuestions from '../llm-fundamentals-questions/mid.js';
import seniorQuestions from '../llm-fundamentals-questions/senior.js';
import staffQuestions from '../llm-fundamentals-questions/staff.js';
import { LLM_FUNDAMENTALS_CATEGORIES } from '../llm-fundamentals-questions/llm-fundamentals-categories.js';

export class LLMFundamentalsQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = LLM_FUNDAMENTALS_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is How LLMs Work (Junior LLM Practitioner)',
            medium:  'The category is How LLMs Work (Mid-level LLM Practitioner)',
            hard:    'The category is How LLMs Work (Senior LLM Practitioner)',
            extreme: 'The category is How LLMs Work (Staff LLM Practitioner)'
        }, 'llm_fundamentals');
    }
}
