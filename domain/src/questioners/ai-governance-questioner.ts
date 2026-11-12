import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../ai_governance_questions/junior.js';
import midQuestions from '../ai_governance_questions/mid.js';
import seniorQuestions from '../ai_governance_questions/senior.js';
import staffQuestions from '../ai_governance_questions/staff.js';
import { AI_GOVERNANCE_CATEGORIES } from '../ai_governance_questions/ai-governance-categories.js';

export class AIGovernanceQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = AI_GOVERNANCE_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Responsible AI (Junior AI Steward)',
            medium:  'The category is Responsible AI (Mid-level AI Steward)',
            hard:    'The category is Responsible AI (Senior AI Steward)',
            extreme: 'The category is Responsible AI (Staff AI Steward)'
        });
    }
}
