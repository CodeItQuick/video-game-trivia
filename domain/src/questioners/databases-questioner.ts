import { TieredQuestioner } from './tiered-questioner.js';
import applicationDeveloperQuestions from '../databases-questions/application-developer.js';
import backendEngineerQuestions from '../databases-questions/backend-engineer.js';
import databaseEngineerQuestions from '../databases-questions/database-engineer.js';
import principalDataEngineerQuestions from '../databases-questions/principal-data-engineer.js';
import { DATABASES_CATEGORIES } from '../databases-questions/databases-categories.js';

export class DatabasesQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = DATABASES_CATEGORIES;

    constructor() {
        super(applicationDeveloperQuestions, backendEngineerQuestions, databaseEngineerQuestions, principalDataEngineerQuestions, {
            easy:    'The category is Databases & SQL (Application Developer)',
            medium:  'The category is Databases & SQL (Backend Engineer)',
            hard:    'The category is Databases & SQL (Database Engineer)',
            extreme: 'The category is Databases & SQL (Principal Data Engineer)'
        }, 'databases');
    }
}
