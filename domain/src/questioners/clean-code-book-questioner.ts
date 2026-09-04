import { TieredQuestioner } from './tiered-questioner.js';
import cleanCodeReaderQuestions from '../clean_code_questions/reader.js';
import cleanCodePractitionerQuestions from '../clean_code_questions/practitioner.js';
import cleanCodeReviewerQuestions from '../clean_code_questions/reviewer.js';
import cleanCodeArchitectQuestions from '../clean_code_questions/architect.js';

export class CleanCodeBookQuestioner extends TieredQuestioner {
    constructor() {
        super(cleanCodeReaderQuestions, cleanCodePractitionerQuestions, cleanCodeReviewerQuestions, cleanCodeArchitectQuestions, {
            easy:    'The category is Clean Code, the book (Reader)',
            medium:  'The category is Clean Code, the book (Practitioner)',
            hard:    'The category is Clean Code, the book (Reviewer)',
            extreme: 'The category is Clean Code, the book (Architect)'
        });
    }
}
