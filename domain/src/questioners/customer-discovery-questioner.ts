import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../customer-discovery-questions/junior.js';
import midQuestions from '../customer-discovery-questions/mid.js';
import seniorQuestions from '../customer-discovery-questions/senior.js';
import staffQuestions from '../customer-discovery-questions/staff.js';
import { CUSTOMER_DISCOVERY_CATEGORIES } from '../customer-discovery-questions/customer-discovery-categories.js';

export class CustomerDiscoveryQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = CUSTOMER_DISCOVERY_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Customer Discovery (Junior Discovery Engineer)',
            medium:  'The category is Customer Discovery (Mid-level Discovery Engineer)',
            hard:    'The category is Customer Discovery (Senior Discovery Engineer)',
            extreme: 'The category is Customer Discovery (Staff Discovery Engineer)'
        }, 'customer_discovery');
    }
}
