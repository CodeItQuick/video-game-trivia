import { TieredQuestioner } from './tiered-questioner.js';
import architectQuestions from '../system-design-questions/architect.js';
import principalQuestions from '../system-design-questions/principal.js';
import staffQuestions from '../system-design-questions/staff.js';
import distinguishedQuestions from '../system-design-questions/distinguished.js';
import { SYSTEM_DESIGN_CATEGORIES } from '../system-design-questions/system-design-categories.js';

export class SystemDesignQuestioner extends TieredQuestioner {
    /**
    QUIZ-178. The subcategories a sitting can be drafted from. A bank that
    declares them offers these and not its descriptive tags, which is what
    makes the picker a choice between five things rather than six accidents.
    */
    readonly categories: readonly string[] = SYSTEM_DESIGN_CATEGORIES;

    constructor() {
        super(architectQuestions, principalQuestions, staffQuestions, distinguishedQuestions, {
            easy:    'The category is System Design (Architect)',
            medium:  'The category is System Design (Principal)',
            hard:    'The category is System Design (Staff)',
            extreme: 'The category is System Design (Distinguished)'
        }, 'system_design');
    }
}
