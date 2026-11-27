import { TieredQuestioner } from './tiered-questioner.js';
import uiDeveloperQuestions from '../frontend-questions/ui-developer.js';
import frontendDeveloperQuestions from '../frontend-questions/frontend-developer.js';
import seniorFrontendQuestions from '../frontend-questions/senior-frontend.js';
import principalFrontendQuestions from '../frontend-questions/principal-frontend.js';

export class FrontendQuestioner extends TieredQuestioner {
    constructor() {
        super(uiDeveloperQuestions, frontendDeveloperQuestions, seniorFrontendQuestions, principalFrontendQuestions, {
            easy:    'The category is Frontend Specialisation (UI Developer)',
            medium:  'The category is Frontend Specialisation (Frontend Developer)',
            hard:    'The category is Frontend Specialisation (Senior Frontend Engineer)',
            extreme: 'The category is Frontend Specialisation (Principal Frontend Engineer)'
        });
    }
}
