import { TieredQuestioner } from './tiered-questioner.js';
import apiConsumerQuestions from '../api-design-questions/api-consumer.js';
import apiDeveloperQuestions from '../api-design-questions/api-developer.js';
import apiDesignerQuestions from '../api-design-questions/api-designer.js';
import principalApiArchitectQuestions from '../api-design-questions/principal-api-architect.js';
import { API_DESIGN_CATEGORIES } from '../api-design-questions/api-design-categories.js';

export class ApiDesignQuestioner extends TieredQuestioner {
    readonly categories: readonly string[] = API_DESIGN_CATEGORIES;

    constructor() {
        super(apiConsumerQuestions, apiDeveloperQuestions, apiDesignerQuestions, principalApiArchitectQuestions, {
            easy:    'The category is APIs & HTTP (API Consumer)',
            medium:  'The category is APIs & HTTP (API Developer)',
            hard:    'The category is APIs & HTTP (API Designer)',
            extreme: 'The category is APIs & HTTP (Principal API Architect)'
        }, 'api_design');
    }
}
