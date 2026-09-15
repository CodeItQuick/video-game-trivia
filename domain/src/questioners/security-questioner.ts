import { TieredQuestioner } from './tiered-questioner.js';
import securityAnalystQuestions from '../security_questions/security_analyst.js';
import penetrationTesterQuestions from '../security_questions/penetration_tester.js';
import securityEngineerQuestions from '../security_questions/security_engineer.js';
import cisoQuestions from '../security_questions/ciso.js';
import { SECURITY_CATEGORIES } from '../security_questions/security-categories.js';

export class SecurityQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = SECURITY_CATEGORIES;

    constructor() {
        super(securityAnalystQuestions, penetrationTesterQuestions, securityEngineerQuestions, cisoQuestions, {
            easy:    'The category is Security Awareness (Security Analyst)',
            medium:  'The category is Security Awareness (Penetration Tester)',
            hard:    'The category is Security Awareness (Security Engineer)',
            extreme: 'The category is Security Awareness (CISO)'
        });
    }
}
