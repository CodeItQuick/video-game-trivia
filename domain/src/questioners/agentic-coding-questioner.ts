import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../agentic-coding-questions/junior.js';
import midQuestions from '../agentic-coding-questions/mid.js';
import seniorQuestions from '../agentic-coding-questions/senior.js';
import staffQuestions from '../agentic-coding-questions/staff.js';
import { AGENTIC_CODING_CATEGORIES } from '../agentic-coding-questions/agentic-coding-categories.js';

export class AgenticCodingQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = AGENTIC_CODING_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Agents & Tool Use (Junior Agent Builder)',
            medium:  'The category is Agents & Tool Use (Mid-level Agent Builder)',
            hard:    'The category is Agents & Tool Use (Senior Agent Builder)',
            extreme: 'The category is Agents & Tool Use (Staff Agent Builder)'
        }, 'agentic_coding');
    }
}
