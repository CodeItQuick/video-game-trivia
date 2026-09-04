import { TieredQuestioner } from './tiered-questioner.js';
import uiDeveloperQuestions from '../frontend_questions/ui_developer.js';
import frontendDeveloperQuestions from '../frontend_questions/frontend_developer.js';
import seniorFrontendQuestions from '../frontend_questions/senior_frontend.js';
import principalFrontendQuestions from '../frontend_questions/principal_frontend.js';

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
