import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../llm-evaluation-questions/junior.js';
import midQuestions from '../llm-evaluation-questions/mid.js';
import seniorQuestions from '../llm-evaluation-questions/senior.js';
import staffQuestions from '../llm-evaluation-questions/staff.js';
import { LLM_EVALUATION_CATEGORIES } from '../llm-evaluation-questions/llm-evaluation-categories.js';

export class LLMEvaluationQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = LLM_EVALUATION_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Evaluating LLM Output (Junior Eval Engineer)',
            medium:  'The category is Evaluating LLM Output (Mid-level Eval Engineer)',
            hard:    'The category is Evaluating LLM Output (Senior Eval Engineer)',
            extreme: 'The category is Evaluating LLM Output (Staff Eval Engineer)'
        }, 'llm_evaluation');
    }
}
