import { TieredQuestioner } from './tiered-questioner.js';
import onCallDeveloperQuestions from '../observability_questions/on_call_developer.js';
import serviceOwnerQuestions from '../observability_questions/service_owner.js';
import sreQuestions from '../observability_questions/sre.js';
import principalSreQuestions from '../observability_questions/principal_sre.js';

export class ObservabilityQuestioner extends TieredQuestioner {
    constructor() {
        super(onCallDeveloperQuestions, serviceOwnerQuestions, sreQuestions, principalSreQuestions, {
            easy:    'The category is Observability (On-Call Developer)',
            medium:  'The category is Observability (Service Owner)',
            hard:    'The category is Observability (Site Reliability Engineer)',
            extreme: 'The category is Observability (Principal SRE)'
        });
    }
}
