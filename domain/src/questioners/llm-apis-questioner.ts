import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../llm-apis-questions/junior.js';
import midQuestions from '../llm-apis-questions/mid.js';
import seniorQuestions from '../llm-apis-questions/senior.js';
import staffQuestions from '../llm-apis-questions/staff.js';
import { LLM_APIS_CATEGORIES } from '../llm-apis-questions/llm-apis-categories.js';

export class LLMApisQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = LLM_APIS_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Building on LLM APIs (Junior LLM Integrator)',
            medium:  'The category is Building on LLM APIs (Mid-level LLM Integrator)',
            hard:    'The category is Building on LLM APIs (Senior LLM Integrator)',
            extreme: 'The category is Building on LLM APIs (Staff LLM Integrator)'
        }, 'llm_apis');
    }
}
