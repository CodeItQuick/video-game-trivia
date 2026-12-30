import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../ai-governance-questions/junior.js';
import midQuestions from '../ai-governance-questions/mid.js';
import seniorQuestions from '../ai-governance-questions/senior.js';
import staffQuestions from '../ai-governance-questions/staff.js';
import { AI_GOVERNANCE_CATEGORIES } from '../ai-governance-questions/ai-governance-categories.js';

export class AIGovernanceQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = AI_GOVERNANCE_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Responsible AI (Junior AI Steward)',
            medium:  'The category is Responsible AI (Mid-level AI Steward)',
            hard:    'The category is Responsible AI (Senior AI Steward)',
            extreme: 'The category is Responsible AI (Staff AI Steward)'
        }, 'ai_governance');
    }
}
