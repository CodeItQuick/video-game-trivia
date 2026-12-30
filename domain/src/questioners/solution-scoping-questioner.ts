import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../solution-scoping-questions/junior.js';
import midQuestions from '../solution-scoping-questions/mid.js';
import seniorQuestions from '../solution-scoping-questions/senior.js';
import staffQuestions from '../solution-scoping-questions/staff.js';
import { SOLUTION_SCOPING_CATEGORIES } from '../solution-scoping-questions/solution-scoping-categories.js';

export class SolutionScopingQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = SOLUTION_SCOPING_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Solution Scoping (Junior Scoping Engineer)',
            medium:  'The category is Solution Scoping (Mid-level Scoping Engineer)',
            hard:    'The category is Solution Scoping (Senior Scoping Engineer)',
            extreme: 'The category is Solution Scoping (Staff Scoping Engineer)'
        }, 'solution_scoping');
    }
}
