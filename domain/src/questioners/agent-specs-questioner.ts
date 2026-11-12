import { TieredQuestioner } from './tiered-questioner.js';
import juniorQuestions from '../agent_specs_questions/junior.js';
import midQuestions from '../agent_specs_questions/mid.js';
import seniorQuestions from '../agent_specs_questions/senior.js';
import staffQuestions from '../agent_specs_questions/staff.js';
import { AGENT_SPECS_CATEGORIES } from '../agent_specs_questions/agent-specs-categories.js';

export class AgentSpecsQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = AGENT_SPECS_CATEGORIES;

    constructor() {
        super(juniorQuestions, midQuestions, seniorQuestions, staffQuestions, {
            easy:    'The category is Agent Specs & Planning (Junior Agent Planner)',
            medium:  'The category is Agent Specs & Planning (Mid-level Agent Planner)',
            hard:    'The category is Agent Specs & Planning (Senior Agent Planner)',
            extreme: 'The category is Agent Specs & Planning (Staff Agent Planner)'
        });
    }
}
