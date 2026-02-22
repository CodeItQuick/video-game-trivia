"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MBTIQuestioner = void 0;
const question_1 = require("./question");
const intro_extra_questions_1 = __importDefault(require("./dev_personality_questions/intro_extra_questions"));
const intuition_sensing_questions_1 = __importDefault(require("./dev_personality_questions/intuition_sensing_questions"));
const feeling_thinking_questions_1 = __importDefault(require("./dev_personality_questions/feeling_thinking_questions"));
const judging_perceiving_questions_1 = __importDefault(require("./dev_personality_questions/judging_perceiving_questions"));
/**
 * MBTI Questioner that distributes questions equally across all 4 MBTI dimensions:
 * - E/I (Extraversion/Introversion)
 * - S/N (Sensing/Intuition)
 * - T/F (Thinking/Feeling)
 * - J/P (Judging/Perceiving)
 */
class MBTIQuestioner {
    eQuestions = new Array(); // Extraversion questions
    iQuestions = new Array(); // Introversion questions
    sQuestions = new Array(); // Sensing questions
    nQuestions = new Array(); // Intuition questions
    tQuestions = new Array(); // Thinking questions
    fQuestions = new Array(); // Feeling questions
    jQuestions = new Array(); // Judging questions
    pQuestions = new Array(); // Perceiving questions
    currentQuestionIdxOrdering = 0;
    currentQuestion;
    currentCategory;
    // Track question counts for equal distribution
    questionCounts = {
        E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0
    };
    // Track which dimension pairs we've asked from (to ensure rotation)
    dimensionRotation = 0; // 0 = E/I, 1 = S/N, 2 = T/F, 3 = J/P
    // Track MBTI dimension scores
    // Positive scores indicate: Extraversion, Intuition, Thinking, Judging
    // Negative scores indicate: Introversion, Sensing, Feeling, Perceiving
    mbtiScores = {
        EI: 0, // Extraversion (+) vs Introversion (-)
        NS: 0, // Intuition (+) vs Sensing (-)
        TF: 0, // Thinking (+) vs Feeling (-)
        JP: 0 // Judging (+) vs Perceiving (-)
    };
    constructor() {
        this.loadQuestions();
    }
    loadQuestions() {
        // Standard answers for Likert scale: Mostly Disagree, Slightly Disagree, Slightly Agree, Mostly Agree
        const standardAnswers = [
            'Mostly Disagree',
            'Slightly Disagree',
            'Slightly Agree',
            'Mostly Agree', '', ''
        ];
        // Load Introversion/Extraversion questions
        for (const q of intro_extra_questions_1.default) {
            const question = new question_1.Question(q.question, standardAnswers, 100, q.tags);
            // Check tags to determine if it's an extraversion or introversion question
            if (q.tags.includes('extraversion')) {
                this.eQuestions.push(question);
            }
            else if (q.tags.includes('introversion')) {
                this.iQuestions.push(question);
            }
        }
        // Load Intuition/Sensing questions
        for (const q of intuition_sensing_questions_1.default) {
            const question = new question_1.Question(q.question, standardAnswers, 100, q.tags);
            if (q.tags.includes('intuition')) {
                this.nQuestions.push(question);
            }
            else if (q.tags.includes('sensing')) {
                this.sQuestions.push(question);
            }
        }
        // Load Thinking/Feeling questions
        for (const q of feeling_thinking_questions_1.default) {
            const question = new question_1.Question(q.question, standardAnswers, 100, q.tags);
            if (q.tags.includes('thinking')) {
                this.tQuestions.push(question);
            }
            else if (q.tags.includes('feeling')) {
                this.fQuestions.push(question);
            }
        }
        // Load Judging/Perceiving questions
        for (const q of judging_perceiving_questions_1.default) {
            const question = new question_1.Question(q.question, standardAnswers, 100, q.tags);
            if (q.tags.includes('judging')) {
                this.jQuestions.push(question);
            }
            else if (q.tags.includes('perceiving')) {
                this.pQuestions.push(question);
            }
        }
    }
    randIdx = [
        [0, 1, 2, 3],
        [0, 1, 3, 2],
        [0, 2, 1, 3],
        [0, 2, 3, 1],
        [0, 3, 1, 2],
        [0, 3, 2, 1],
        [1, 0, 2, 3],
        [1, 0, 3, 2],
        [1, 2, 0, 3],
        [1, 2, 3, 0],
        [1, 3, 0, 2],
        [1, 3, 2, 0],
        [2, 0, 1, 3],
        [2, 0, 3, 1],
        [2, 1, 0, 3],
        [2, 1, 3, 0],
        [2, 3, 0, 1],
        [2, 3, 1, 0],
        [3, 0, 1, 2],
        [3, 0, 2, 1],
        [3, 1, 0, 2],
        [3, 1, 2, 0],
        [3, 2, 0, 1],
        [3, 2, 1, 0]
    ];
    /**
     * Selects the next category to ask from, ensuring equal distribution
     * across all 4 MBTI dimensions (E/I, S/N, T/F, J/P)
     */
    selectNextCategory() {
        // Rotate through the 4 dimension pairs
        let categoryPair;
        switch (this.dimensionRotation % 4) {
            case 0:
                categoryPair = ['E', 'I'];
                break;
            case 1:
                categoryPair = ['S', 'N'];
                break;
            case 2:
                categoryPair = ['T', 'F'];
                break;
            case 3:
                categoryPair = ['J', 'P'];
                break;
            default:
                categoryPair = ['E', 'I'];
        }
        this.dimensionRotation++;
        // Within the pair, choose the one with fewer questions asked
        const [option1, option2] = categoryPair;
        if (this.questionCounts[option1] <= this.questionCounts[option2]) {
            this.questionCounts[option1]++;
            return option1;
        }
        else {
            this.questionCounts[option2]++;
            return option2;
        }
    }
    /**
     * Get a question from the specified category
     */
    getQuestionFromCategory(category) {
        let questionPool;
        switch (category) {
            case 'E':
                questionPool = this.eQuestions;
                break;
            case 'I':
                questionPool = this.iQuestions;
                break;
            case 'S':
                questionPool = this.sQuestions;
                break;
            case 'N':
                questionPool = this.nQuestions;
                break;
            case 'T':
                questionPool = this.tQuestions;
                break;
            case 'F':
                questionPool = this.fQuestions;
                break;
            case 'J':
                questionPool = this.jQuestions;
                break;
            case 'P':
                questionPool = this.pQuestions;
                break;
        }
        if (questionPool.length === 0) {
            return undefined;
        }
        const randQuestionIdx = Math.floor(Math.random() * questionPool.length);
        const question = questionPool[randQuestionIdx];
        questionPool.splice(randQuestionIdx, 1);
        return question;
    }
    displayQuestionAndAnswers(randIdxOrdering = 0) {
        // For MBTI, we don't randomize answers since the order matters (Likert scale)
        this.currentQuestionIdxOrdering = 0;
        // Select next category ensuring equal distribution
        const category = this.selectNextCategory();
        this.currentCategory = category;
        const question = this.getQuestionFromCategory(category);
        if (!question) {
            return ["", "", "", "", "", "", ""];
        }
        this.currentQuestion = question;
        // Return answers in order (0, 1, 2, 3, 4, 5) - for MBTI, only first four are meaningful
        return [
            question.message() || "",
            question.answer(0) || "",
            question.answer(1) || "",
            question.answer(2) || "",
            question.answer(3) || "",
            question.answer(4) || "",
            question.answer(5) || ""
        ];
    }
    displayCategory() {
        if (!this.currentCategory) {
            return "MBTI Question";
        }
        const categoryNames = {
            'E': 'Extraversion',
            'I': 'Introversion',
            'S': 'Sensing',
            'N': 'Intuition',
            'T': 'Thinking',
            'F': 'Feeling',
            'J': 'Judging',
            'P': 'Perceiving'
        };
        return `MBTI: ${categoryNames[this.currentCategory]}`;
    }
    answer(guess) {
        // Map answer indices to scores: 0 = -3, 1 = -1, 2 = +1, 3 = +3
        const answerScores = [-3, -1, 1, 3];
        const score = answerScores[guess];
        // Update MBTI scores based on current category
        if (this.currentCategory) {
            switch (this.currentCategory) {
                case 'E':
                    this.mbtiScores.EI += score; // Positive = more Extraversion
                    break;
                case 'I':
                    this.mbtiScores.EI -= score; // Negative = more Introversion
                    break;
                case 'N':
                    this.mbtiScores.NS += score; // Positive = more Intuition
                    break;
                case 'S':
                    this.mbtiScores.NS -= score; // Negative = more Sensing
                    break;
                case 'T':
                    this.mbtiScores.TF += score; // Positive = more Thinking
                    break;
                case 'F':
                    this.mbtiScores.TF -= score; // Negative = more Feeling
                    break;
                case 'J':
                    this.mbtiScores.JP += score; // Positive = more Judging
                    break;
                case 'P':
                    this.mbtiScores.JP -= score; // Negative = more Perceiving
                    break;
            }
        }
        // For compatibility, we still return isCorrect and partialCredit
        // In MBTI context, there's no "correct" answer, so we calculate based on agreement level
        const partialCredit = (score + 3) / 6; // Normalize -3 to +3 into 0 to 1
        const isCorrect = guess >= 2; // Answers 2 and 3 (agree) considered "correct" for compatibility
        return { isCorrect, partialCredit };
    }
    getCurrentQuestionMmr() {
        return this.currentQuestion?.mmr() || 100;
    }
    getCurrentQuestionTags() {
        return this.currentQuestion?.tags() || [];
    }
    getCurrentQuestion() {
        return this.currentQuestion;
    }
    getCurrentAnswerOrdering() {
        // MBTI questions are not randomized - always return natural order
        return [0, 1, 2, 3, 4, 5];
    }
    /**
     * Get the distribution of questions asked so far
     */
    getQuestionDistribution() {
        return { ...this.questionCounts };
    }
    /**
     * Get the raw MBTI dimension scores
     * Positive scores indicate: Extraversion, Intuition, Thinking, Judging
     * Negative scores indicate: Introversion, Sensing, Feeling, Perceiving
     */
    getMBTIScores() {
        return { ...this.mbtiScores };
    }
    /**
     * Calculate MBTI type based on accumulated scores from question responses
     */
    calculateMBTIType() {
        const eVsI = this.mbtiScores.EI >= 0 ? 'E' : 'I';
        const nVsS = this.mbtiScores.NS >= 0 ? 'N' : 'S';
        const tVsF = this.mbtiScores.TF >= 0 ? 'T' : 'F';
        const jVsP = this.mbtiScores.JP >= 0 ? 'J' : 'P';
        return `${eVsI}${nVsS}${tVsF}${jVsP}`;
    }
}
exports.MBTIQuestioner = MBTIQuestioner;
