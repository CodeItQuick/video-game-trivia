import { TieredQuestioner } from './tiered-questioner.js';
import teamMemberQuestions from '../agile_questions/team_member.js';
import scrumMasterQuestions from '../agile_questions/scrum_master.js';
import agileCoachQuestions from '../agile_questions/agile_coach.js';
import enterpriseCoachQuestions from '../agile_questions/enterprise_coach.js';

export class AgileQuestioner extends TieredQuestioner {
    constructor() {
        super(teamMemberQuestions, scrumMasterQuestions, agileCoachQuestions, enterpriseCoachQuestions, {
            easy:    'The category is Agile & Team Practices (Team Member)',
            medium:  'The category is Agile & Team Practices (Scrum Master)',
            hard:    'The category is Agile & Team Practices (Agile Coach)',
            extreme: 'The category is Agile & Team Practices (Enterprise Coach)'
        });
    }
}
