import { TieredQuestioner } from './tiered-questioner.js';
import juniorDeveloperQuestions from '../dsa_questions/junior_developer.js';
import softwareEngineerQuestions from '../dsa_questions/software_engineer.js';
import seniorEngineerQuestions from '../dsa_questions/senior_engineer.js';
import principalEngineerQuestions from '../dsa_questions/principal_engineer.js';

export class DSAQuestioner extends TieredQuestioner {
    constructor() {
        super(juniorDeveloperQuestions, softwareEngineerQuestions, seniorEngineerQuestions, principalEngineerQuestions, {
            easy:    'The category is Data Structures & Algorithms (Junior Developer)',
            medium:  'The category is Data Structures & Algorithms (Software Engineer)',
            hard:    'The category is Data Structures & Algorithms (Senior Engineer)',
            extreme: 'The category is Data Structures & Algorithms (Principal Engineer)'
        });
    }
}
