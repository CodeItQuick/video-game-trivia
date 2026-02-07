"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MBTIQuestioner = void 0;
const question_1 = require("./question");
const extraversion_1 = __importDefault(require("./dev_personality_questions/extraversion"));
const introversion_1 = __importDefault(require("./dev_personality_questions/introversion"));
const sensing_1 = __importDefault(require("./dev_personality_questions/sensing"));
const intuition_1 = __importDefault(require("./dev_personality_questions/intuition"));
const thinking_1 = __importDefault(require("./dev_personality_questions/thinking"));
const feeling_1 = __importDefault(require("./dev_personality_questions/feeling"));
const judging_1 = __importDefault(require("./dev_personality_questions/judging"));
const perceiving_1 = __importDefault(require("./dev_personality_questions/perceiving"));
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
    constructor() {
        this.loadQuestions();
    }
    loadQuestions() {
        // Load Extraversion questions
        for (const q of extraversion_1.default) {
            this.eQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }
        // Load Introversion questions
        for (const q of introversion_1.default) {
            this.iQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }
        // Load Sensing questions
        for (const q of sensing_1.default) {
            this.sQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }
        // Load Intuition questions
        for (const q of intuition_1.default) {
            this.nQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }
        // Load Thinking questions
        for (const q of thinking_1.default) {
            this.tQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }
        // Load Feeling questions
        for (const q of feeling_1.default) {
            this.fQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }
        // Load Judging questions
        for (const q of judging_1.default) {
            this.jQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }
        // Load Perceiving questions
        for (const q of perceiving_1.default) {
            this.pQuestions.push(new question_1.Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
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
        this.currentQuestionIdxOrdering = randIdxOrdering;
        // Select next category ensuring equal distribution
        const category = this.selectNextCategory();
        this.currentCategory = category;
        const question = this.getQuestionFromCategory(category);
        if (!question) {
            return undefined;
        }
        this.currentQuestion = question;
        return [
            question.message(),
            question.answer(this.randIdx[this.currentQuestionIdxOrdering][0]),
            question.answer(this.randIdx[this.currentQuestionIdxOrdering][1]),
            question.answer(this.randIdx[this.currentQuestionIdxOrdering][2]),
            question.answer(this.randIdx[this.currentQuestionIdxOrdering][3])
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
        const correctIndex = 2; // 'c' is always the correct answer originally
        const guessedOriginalIndex = this.randIdx[this.currentQuestionIdxOrdering][guess];
        if (guessedOriginalIndex === correctIndex) {
            // Fully correct
            return { isCorrect: true, partialCredit: 1.0 };
        }
        else if (guessedOriginalIndex === 3) {
            // Answer 'd' is 50% correct
            return { isCorrect: false, partialCredit: 0.5 };
        }
        else {
            // Answers 'a' and 'b' are wrong
            return { isCorrect: false, partialCredit: 0 };
        }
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
        return this.randIdx[this.currentQuestionIdxOrdering];
    }
    /**
     * Get the distribution of questions asked so far
     */
    getQuestionDistribution() {
        return { ...this.questionCounts };
    }
    /**
     * Calculate MBTI type based on question responses
     * This would track answers and determine the personality type
     */
    calculateMBTIType() {
        // This will be implemented to track which dimension the user leans towards
        // For now, return a placeholder
        const eVsI = this.questionCounts.E > this.questionCounts.I ? 'E' : 'I';
        const sVsN = this.questionCounts.S > this.questionCounts.N ? 'S' : 'N';
        const tVsF = this.questionCounts.T > this.questionCounts.F ? 'T' : 'F';
        const jVsP = this.questionCounts.J > this.questionCounts.P ? 'J' : 'P';
        return `${eVsI}${sVsN}${tVsF}${jVsP}`;
    }
}
exports.MBTIQuestioner = MBTIQuestioner;
