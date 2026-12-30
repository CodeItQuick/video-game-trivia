import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../ai-code-review-questions/junior.js';
import midQuestions from '../ai-code-review-questions/mid.js';
import seniorQuestions from '../ai-code-review-questions/senior.js';
import staffQuestions from '../ai-code-review-questions/staff.js';
import { AI_CODE_REVIEW_CATEGORIES } from '../ai-code-review-questions/ai-code-review-categories.js';

export class AICodeReviewQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = AI_CODE_REVIEW_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Reviewing AI-Generated Code (Junior AI Code Reviewer)',
            medium:  'The category is Reviewing AI-Generated Code (Mid-level AI Code Reviewer)',
            hard:    'The category is Reviewing AI-Generated Code (Senior AI Code Reviewer)',
            extreme: 'The category is Reviewing AI-Generated Code (Staff AI Code Reviewer)'
        }, 'ai_code_review');
    }
}
