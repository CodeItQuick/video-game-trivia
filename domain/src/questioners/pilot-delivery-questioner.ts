import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../pilot-delivery-questions/junior.js';
import midQuestions from '../pilot-delivery-questions/mid.js';
import seniorQuestions from '../pilot-delivery-questions/senior.js';
import staffQuestions from '../pilot-delivery-questions/staff.js';
import { PILOT_DELIVERY_CATEGORIES } from '../pilot-delivery-questions/pilot-delivery-categories.js';

export class PilotDeliveryQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = PILOT_DELIVERY_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Pilots & Handover (Junior Delivery Engineer)',
            medium:  'The category is Pilots & Handover (Mid-level Delivery Engineer)',
            hard:    'The category is Pilots & Handover (Senior Delivery Engineer)',
            extreme: 'The category is Pilots & Handover (Staff Delivery Engineer)'
        }, 'pilot_delivery');
    }
}
