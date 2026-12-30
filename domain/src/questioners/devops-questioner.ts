import { TieredQuestioner } from './tiered-questioner.js';
import rookieQuestions from '../devops-questions/rookie.js';
import sreQuestions from '../devops-questions/sre.js';
import platformQuestions from '../devops-questions/platform.js';
import staffQuestions from '../devops-questions/staff.js';
import { DEVOPS_CATEGORIES } from '../devops-questions/devops-categories.js';

export class DevOpsQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = DEVOPS_CATEGORIES;

    constructor() {
        super(rookieQuestions, sreQuestions, platformQuestions, staffQuestions, {
            easy:    'The category is DevOps (Rookie)',
            medium:  'The category is DevOps (SRE)',
            hard:    'The category is DevOps (Platform Engineer)',
            extreme: 'The category is DevOps (Staff Platform Engineer)'
        }, 'devops');
    }
}
