import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../llm_apis_questions/junior.js';
import midQuestions from '../llm_apis_questions/mid.js';
import seniorQuestions from '../llm_apis_questions/senior.js';
import staffQuestions from '../llm_apis_questions/staff.js';
import { LLM_APIS_CATEGORIES } from '../llm_apis_questions/llm-apis-categories.js';

export class LLMApisQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = LLM_APIS_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Building on LLM APIs (Junior LLM Integrator)',
            medium:  'The category is Building on LLM APIs (Mid-level LLM Integrator)',
            hard:    'The category is Building on LLM APIs (Senior LLM Integrator)',
            extreme: 'The category is Building on LLM APIs (Staff LLM Integrator)'
        });
    }
}
