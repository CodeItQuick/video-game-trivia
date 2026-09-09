import { TieredQuestioner } from './tiered-questioner.js';
import codeReviewerQuestions from '../code_quality_questions/code_reviewer.js';
import cleanCoderQuestions from '../code_quality_questions/clean_coder.js';
import softwareCraftspersonQuestions from '../code_quality_questions/software_craftsperson.js';
import principalEngineerQuestions from '../code_quality_questions/principal_engineer.js';
import { CODE_QUALITY_CATEGORIES } from '../code_quality_questions/code-quality-categories.js';

export class CodeQualityQuestioner extends TieredQuestioner {
    /**
     * QUIZ-210. The subcategories a sitting can be drafted from. A bank that
     * declares them offers these and not its descriptive tags, which is what
     * makes the picker a choice between five things rather than eleven
     * accidents.
     */
    readonly categories: readonly string[] = CODE_QUALITY_CATEGORIES;

    constructor() {
        super(codeReviewerQuestions, cleanCoderQuestions, softwareCraftspersonQuestions, principalEngineerQuestions, {
            easy:    'The category is Code Quality (Code Reviewer)',
            medium:  'The category is Code Quality (Clean Coder)',
            hard:    'The category is Code Quality (Software Craftsperson)',
            extreme: 'The category is Code Quality (Principal Engineer)'
        });
    }
}
