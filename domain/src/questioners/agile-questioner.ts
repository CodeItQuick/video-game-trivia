import { TieredQuestioner } from './tiered-questioner.js';
import teamMemberQuestions from '../agile-questions/team-member.js';
import scrumMasterQuestions from '../agile-questions/scrum-master.js';
import agileCoachQuestions from '../agile-questions/agile-coach.js';
import enterpriseCoachQuestions from '../agile-questions/enterprise-coach.js';
import { AGILE_CATEGORIES } from '../agile-questions/agile-categories.js';

export class AgileQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = AGILE_CATEGORIES;

    constructor() {
        super(teamMemberQuestions, scrumMasterQuestions, agileCoachQuestions, enterpriseCoachQuestions, {
            easy:    'The category is Agile & Team Practices (Team Member)',
            medium:  'The category is Agile & Team Practices (Scrum Master)',
            hard:    'The category is Agile & Team Practices (Agile Coach)',
            extreme: 'The category is Agile & Team Practices (Enterprise Coach)'
        }, 'agile');
    }
}
