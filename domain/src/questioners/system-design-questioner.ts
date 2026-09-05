import { TieredQuestioner } from './tiered-questioner.js';
import architectQuestions from '../system_design_questions/architect.js';
import principalQuestions from '../system_design_questions/principal.js';
import staffQuestions from '../system_design_questions/staff.js';
import distinguishedQuestions from '../system_design_questions/distinguished.js';

export class SystemDesignQuestioner extends TieredQuestioner {
    constructor() {
        super(architectQuestions, principalQuestions, staffQuestions, distinguishedQuestions, {
            easy:    'The category is System Design (Architect)',
            medium:  'The category is System Design (Principal)',
            hard:    'The category is System Design (Staff)',
            extreme: 'The category is System Design (Distinguished)'
        });
    }
}
