import { TieredQuestioner } from './tiered-questioner.js';
import concurrentNoviceQuestions from '../concurrency-questions/concurrent-novice.js';
import concurrentDeveloperQuestions from '../concurrency-questions/concurrent-developer.js';
import systemsEngineerQuestions from '../concurrency-questions/systems-engineer.js';
import principalSystemsEngineerQuestions from '../concurrency-questions/principal-systems-engineer.js';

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
