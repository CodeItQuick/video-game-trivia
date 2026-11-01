import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../vibe_coding_questions/junior.js';
import midQuestions from '../vibe_coding_questions/mid.js';
import seniorQuestions from '../vibe_coding_questions/senior.js';
import staffQuestions from '../vibe_coding_questions/staff.js';

export class VibeCodingQuestioner extends TieredQuestioner {
    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Vibe Coding (Junior Vibe Coder)',
            medium:  'The category is Vibe Coding (Mid-level Vibe Coder)',
            hard:    'The category is Vibe Coding (Senior Vibe Coder)',
            extreme: 'The category is Vibe Coding (Staff Vibe Coder)'
        });
    }
}
