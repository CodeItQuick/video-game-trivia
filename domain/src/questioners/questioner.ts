import { TieredQuestioner } from './tiered-questioner.js';
import easyQuestions from '../dev_questions/junior_dev.js';
import mediumQuestions from '../dev_questions/mid_level_dev.js';
import hardQuestions from '../dev_questions/senior_dev.js';
import extremeQuestions from '../dev_questions/staff_dev.js';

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
