import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../ai-workflow-questions/junior.js';
import midQuestions from '../ai-workflow-questions/mid.js';
import seniorQuestions from '../ai-workflow-questions/senior.js';
import staffQuestions from '../ai-workflow-questions/staff.js';
import { AI_WORKFLOW_CATEGORIES } from '../ai-workflow-questions/ai-workflow-categories.js';

export class AIWorkflowQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = AI_WORKFLOW_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is AI-Assisted Workflow (Junior AI Pair Programmer)',
            medium:  'The category is AI-Assisted Workflow (Mid-level AI Pair Programmer)',
            hard:    'The category is AI-Assisted Workflow (Senior AI Pair Programmer)',
            extreme: 'The category is AI-Assisted Workflow (Staff AI Pair Programmer)'
        }, 'ai_workflow');
    }
}
