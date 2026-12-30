import { TieredQuestioner } from './tiered-questioner.js';
import codeReviewerQuestions from '../code-quality-questions/code-reviewer.js';
import cleanCoderQuestions from '../code-quality-questions/clean-coder.js';
import softwareCraftspersonQuestions from '../code-quality-questions/software-craftsperson.js';
import principalEngineerQuestions from '../code-quality-questions/principal-engineer.js';
import { CODE_QUALITY_CATEGORIES } from '../code-quality-questions/code-quality-categories.js';

export class CodeQualityQuestioner extends TieredQuestioner {
    /**
    QUIZ-210. The subcategories a sitting can be drafted from. A bank that
    declares them offers these and not its descriptive tags, which is what
    makes the picker a choice between five things rather than eleven
    accidents.
    */
    readonly categories: readonly string[] = CODE_QUALITY_CATEGORIES;

    constructor() {
        super(codeReviewerQuestions, cleanCoderQuestions, softwareCraftspersonQuestions, principalEngineerQuestions, {
            easy:    'The category is Code Quality (Code Reviewer)',
            medium:  'The category is Code Quality (Clean Coder)',
            hard:    'The category is Code Quality (Software Craftsperson)',
            extreme: 'The category is Code Quality (Principal Engineer)'
        }, 'code_quality');
    }
}
