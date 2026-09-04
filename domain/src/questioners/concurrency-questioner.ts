import { TieredQuestioner } from './tiered-questioner.js';
import concurrentNoviceQuestions from '../concurrency_questions/concurrent_novice.js';
import concurrentDeveloperQuestions from '../concurrency_questions/concurrent_developer.js';
import systemsEngineerQuestions from '../concurrency_questions/systems_engineer.js';
import principalSystemsEngineerQuestions from '../concurrency_questions/principal_systems_engineer.js';

export class ConcurrencyQuestioner extends TieredQuestioner {
    constructor() {
        super(concurrentNoviceQuestions, concurrentDeveloperQuestions, systemsEngineerQuestions, principalSystemsEngineerQuestions, {
            easy:    'The category is Concurrency (Application Developer)',
            medium:  'The category is Concurrency (Concurrent Developer)',
            hard:    'The category is Concurrency (Systems Engineer)',
            extreme: 'The category is Concurrency (Principal Systems Engineer)'
        });
    }
}
