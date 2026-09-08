import { TieredQuestioner } from './tiered-questioner.js';
import architectQuestions from '../system_design_questions/architect.js';
import principalQuestions from '../system_design_questions/principal.js';
import staffQuestions from '../system_design_questions/staff.js';
import distinguishedQuestions from '../system_design_questions/distinguished.js';
import { SYSTEM_DESIGN_CATEGORIES } from '../system_design_questions/system-design-categories.js';

export class SystemDesignQuestioner extends TieredQuestioner {
    /**
     * QUIZ-178. The subcategories a sitting can be drafted from. A bank that
     * declares them offers these and not its descriptive tags, which is what
     * makes the picker a choice between five things rather than six accidents.
     */
    readonly categories: readonly string[] = SYSTEM_DESIGN_CATEGORIES;

    constructor() {
        super(architectQuestions, principalQuestions, staffQuestions, distinguishedQuestions, {
            easy:    'The category is System Design (Architect)',
            medium:  'The category is System Design (Principal)',
            hard:    'The category is System Design (Staff)',
            extreme: 'The category is System Design (Distinguished)'
        });
    }
}
