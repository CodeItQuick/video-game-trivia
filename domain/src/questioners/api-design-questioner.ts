import { TieredQuestioner } from './tiered-questioner.js';
import apiConsumerQuestions from '../api_design_questions/api_consumer.js';
import apiDeveloperQuestions from '../api_design_questions/api_developer.js';
import apiDesignerQuestions from '../api_design_questions/api_designer.js';
import principalApiArchitectQuestions from '../api_design_questions/principal_api_architect.js';

export class ApiDesignQuestioner extends TieredQuestioner {
    constructor() {
        super(apiConsumerQuestions, apiDeveloperQuestions, apiDesignerQuestions, principalApiArchitectQuestions, {
            easy:    'The category is APIs & HTTP (API Consumer)',
            medium:  'The category is APIs & HTTP (API Developer)',
            hard:    'The category is APIs & HTTP (API Designer)',
            extreme: 'The category is APIs & HTTP (Principal API Architect)'
        });
    }
}
