import { TieredQuestioner } from './tiered-questioner.js';
import easyQuestions from '../dev-questions/junior-dev.js';
import mediumQuestions from '../dev-questions/mid-level-dev.js';
import hardQuestions from '../dev-questions/senior-dev.js';
import extremeQuestions from '../dev-questions/staff-dev.js';

export class Questioner extends TieredQuestioner {
    constructor() {
        super(easyQuestions, mediumQuestions, hardQuestions, extremeQuestions, {
            easy:    'The category is Junior Developer',
            medium:  'The category is Mid-Level Developer',
            hard:    'The category is Senior Developer',
            extreme: 'The category is Staff Developer'
        });
    }
}
