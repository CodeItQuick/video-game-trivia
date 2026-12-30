import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../context-retrieval-questions/junior.js';
import midQuestions from '../context-retrieval-questions/mid.js';
import seniorQuestions from '../context-retrieval-questions/senior.js';
import staffQuestions from '../context-retrieval-questions/staff.js';
import { CONTEXT_RETRIEVAL_CATEGORIES } from '../context-retrieval-questions/context-retrieval-categories.js';

export class ContextRetrievalQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = CONTEXT_RETRIEVAL_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Context & Retrieval (Junior Retrieval Engineer)',
            medium:  'The category is Context & Retrieval (Mid-level Retrieval Engineer)',
            hard:    'The category is Context & Retrieval (Senior Retrieval Engineer)',
            extreme: 'The category is Context & Retrieval (Staff Retrieval Engineer)'
        }, 'context_retrieval');
    }
}
