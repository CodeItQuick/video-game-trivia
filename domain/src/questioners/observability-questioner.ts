import { TieredQuestioner } from './tiered-questioner.js';
import onCallDeveloperQuestions from '../observability-questions/on-call-developer.js';
import serviceOwnerQuestions from '../observability-questions/service-owner.js';
import sreQuestions from '../observability-questions/sre.js';
import principalSreQuestions from '../observability-questions/principal-sre.js';
import { OBSERVABILITY_CATEGORIES } from '../observability-questions/observability-categories.js';

export class ObservabilityQuestioner extends TieredQuestioner {
    /**
    QUIZ-192. The subcategories a sitting can be drafted from. A bank that
    declares them offers these and not its descriptive tags, which is what
    makes the picker a choice between six things rather than fifteen
    accidents.
    */
    readonly categories: readonly string[] = OBSERVABILITY_CATEGORIES;

    constructor() {
        super(onCallDeveloperQuestions, serviceOwnerQuestions, sreQuestions, principalSreQuestions, {
            easy:    'The category is Observability (On-Call Developer)',
            medium:  'The category is Observability (Service Owner)',
            hard:    'The category is Observability (Site Reliability Engineer)',
            extreme: 'The category is Observability (Principal SRE)'
        }, 'observability');
    }
}
