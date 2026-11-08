import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../agentic_coding_questions/junior.js';
import midQuestions from '../agentic_coding_questions/mid.js';
import seniorQuestions from '../agentic_coding_questions/senior.js';
import staffQuestions from '../agentic_coding_questions/staff.js';
import { AGENTIC_CODING_CATEGORIES } from '../agentic_coding_questions/agentic-coding-categories.js';

export class AgenticCodingQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = AGENTIC_CODING_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Agents & Tool Use (Junior Agent Builder)',
            medium:  'The category is Agents & Tool Use (Mid-level Agent Builder)',
            hard:    'The category is Agents & Tool Use (Senior Agent Builder)',
            extreme: 'The category is Agents & Tool Use (Staff Agent Builder)'
        });
    }
}
