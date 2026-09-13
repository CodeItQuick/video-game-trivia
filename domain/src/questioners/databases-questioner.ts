import { TieredQuestioner } from './tiered-questioner.js';
import applicationDeveloperQuestions from '../databases_questions/application_developer.js';
import backendEngineerQuestions from '../databases_questions/backend_engineer.js';
import databaseEngineerQuestions from '../databases_questions/database_engineer.js';
import principalDataEngineerQuestions from '../databases_questions/principal_data_engineer.js';
import { DATABASES_CATEGORIES } from '../databases_questions/databases-categories.js';

export class DatabasesQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = DATABASES_CATEGORIES;

    constructor() {
        super(applicationDeveloperQuestions, backendEngineerQuestions, databaseEngineerQuestions, principalDataEngineerQuestions, {
            easy:    'The category is Databases & SQL (Application Developer)',
            medium:  'The category is Databases & SQL (Backend Engineer)',
            hard:    'The category is Databases & SQL (Database Engineer)',
            extreme: 'The category is Databases & SQL (Principal Data Engineer)'
        });
    }
}
