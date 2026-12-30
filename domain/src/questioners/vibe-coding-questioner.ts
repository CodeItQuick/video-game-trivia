import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../vibe-coding-questions/junior.js';
import midQuestions from '../vibe-coding-questions/mid.js';
import seniorQuestions from '../vibe-coding-questions/senior.js';
import staffQuestions from '../vibe-coding-questions/staff.js';
import { VIBE_CODING_CATEGORIES } from '../vibe-coding-questions/vibe-coding-categories.js';

export class VibeCodingQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = VIBE_CODING_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Vibe Coding (Junior Vibe Coder)',
            medium:  'The category is Vibe Coding (Mid-level Vibe Coder)',
            hard:    'The category is Vibe Coding (Senior Vibe Coder)',
            extreme: 'The category is Vibe Coding (Staff Vibe Coder)'
        }, 'vibe_coding');
    }
}
