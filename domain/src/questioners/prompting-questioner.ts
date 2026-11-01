import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../prompting_questions/junior.js';
import midQuestions from '../prompting_questions/mid.js';
import seniorQuestions from '../prompting_questions/senior.js';
import staffQuestions from '../prompting_questions/staff.js';
import { PROMPTING_CATEGORIES } from '../prompting_questions/prompting-categories.js';

export class PromptingQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = PROMPTING_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Prompting (Junior Prompt Writer)',
            medium:  'The category is Prompting (Mid-level Prompt Writer)',
            hard:    'The category is Prompting (Senior Prompt Writer)',
            extreme: 'The category is Prompting (Staff Prompt Writer)'
        });
    }
}
