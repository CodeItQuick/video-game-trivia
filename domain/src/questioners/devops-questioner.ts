import { TieredQuestioner } from './tiered-questioner.js';
import rookieQuestions from '../devops_questions/rookie.js';
import sreQuestions from '../devops_questions/sre.js';
import platformQuestions from '../devops_questions/platform.js';
import staffQuestions from '../devops_questions/staff.js';
import { DEVOPS_CATEGORIES } from '../devops_questions/devops-categories.js';

export class DevOpsQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = DEVOPS_CATEGORIES;

    constructor() {
        super(rookieQuestions, sreQuestions, platformQuestions, staffQuestions, {
            easy:    'The category is DevOps (Rookie)',
            medium:  'The category is DevOps (SRE)',
            hard:    'The category is DevOps (Platform Engineer)',
            extreme: 'The category is DevOps (Staff Platform Engineer)'
        });
    }
}
