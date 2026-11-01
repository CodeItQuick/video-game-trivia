import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../ai_code_review_questions/junior.js';
import midQuestions from '../ai_code_review_questions/mid.js';
import seniorQuestions from '../ai_code_review_questions/senior.js';
import staffQuestions from '../ai_code_review_questions/staff.js';
import { AI_CODE_REVIEW_CATEGORIES } from '../ai_code_review_questions/ai-code-review-categories.js';

export class AICodeReviewQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = AI_CODE_REVIEW_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Reviewing AI-Generated Code (Junior AI Code Reviewer)',
            medium:  'The category is Reviewing AI-Generated Code (Mid-level AI Code Reviewer)',
            hard:    'The category is Reviewing AI-Generated Code (Senior AI Code Reviewer)',
            extreme: 'The category is Reviewing AI-Generated Code (Staff AI Code Reviewer)'
        });
    }
}
