import { TieredQuestioner } from './tiered-questioner.js';
import juniorTesterQuestions from '../software-testing-questions/junior-tester.js';
import midTesterQuestions from '../software-testing-questions/mid-tester.js';
import seniorTesterQuestions from '../software-testing-questions/senior-tester.js';
import staffTesterQuestions from '../software-testing-questions/staff-tester.js';
import { TESTING_CATEGORIES } from '../software-testing-questions/testing-categories.js';

export class SoftwareTestingQuestioner extends TieredQuestioner {
    /**
    QUIZ-159. The subcategories a sitting can be drafted from. A bank that
    declares them offers these and not its descriptive tags, which is what
    makes the picker a choice between six things rather than thirty.
    */
    readonly categories: readonly string[] = TESTING_CATEGORIES;

    constructor() {
        super(juniorTesterQuestions, midTesterQuestions, seniorTesterQuestions, staffTesterQuestions, {
            easy:    'The category is Software Testing (Junior Tester)',
            medium:  'The category is Software Testing (QA Engineer)',
            hard:    'The category is Software Testing (Senior Tester)',
            extreme: 'The category is Software Testing (Staff Tester)'
        }, 'software_testing');
    }
}