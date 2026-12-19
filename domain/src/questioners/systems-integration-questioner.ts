import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../systems-integration-questions/junior.js';
import midQuestions from '../systems-integration-questions/mid.js';
import seniorQuestions from '../systems-integration-questions/senior.js';
import staffQuestions from '../systems-integration-questions/staff.js';

export class SystemsIntegrationQuestioner extends TieredQuestioner {
    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Systems Integration (Junior Integration Engineer)',
            medium:  'The category is Systems Integration (Mid-level Integration Engineer)',
            hard:    'The category is Systems Integration (Senior Integration Engineer)',
            extreme: 'The category is Systems Integration (Staff Integration Engineer)'
        });
    }
}
