import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../ai_security_questions/junior.js';
import midQuestions from '../ai_security_questions/mid.js';
import seniorQuestions from '../ai_security_questions/senior.js';
import staffQuestions from '../ai_security_questions/staff.js';
import { AI_SECURITY_CATEGORIES } from '../ai_security_questions/ai-security-categories.js';

export class AISecurityQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = AI_SECURITY_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is AI Security (Junior AI Security Engineer)',
            medium:  'The category is AI Security (Mid-level AI Security Engineer)',
            hard:    'The category is AI Security (Senior AI Security Engineer)',
            extreme: 'The category is AI Security (Staff AI Security Engineer)'
        });
    }
}
