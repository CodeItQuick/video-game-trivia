"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MBTIQuestioner = void 0;
const question_1 = require("../question");
const intro_extra_questions_1 = __importDefault(require("../dev-personality-questions/intro-extra-questions"));
const intuition_sensing_questions_1 = __importDefault(require("../dev-personality-questions/intuition-sensing-questions"));
const feeling_thinking_questions_1 = __importDefault(require("../dev-personality-questions/feeling-thinking-questions"));
const judging_perceiving_questions_1 = __importDefault(require("../dev-personality-questions/judging-perceiving-questions"));
/**
MBTI Questioner that distributes questions equally across all 4 MBTI dimensions:
- E/I (Extraversion/Introversion)
- S/N (Sensing/Intuition)
- T/F (Thinking/Feeling)
- J/P (Judging/Perceiving)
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
    totalQuestionsNeeded = 24;
    constructor() {
        const standardAnswers = [
            'Mostly Disagree', 'Slightly Disagree', 'Slightly Agree', 'Mostly Agree', '', ''
        ];
        const tagToPool = {
            extraversion: this.eQuestions,
            introversion: this.iQuestions,
            intuition: this.nQuestions,
            sensing: this.sQuestions,
            thinking: this.tQuestions,
            feeling: this.fQuestions,
            judging: this.jQuestions,
            perceiving: this.pQuestions,
        };
        const allSources = [
            intro_extra_questions_1.default,
            intuition_sensing_questions_1.default,
            feeling_thinking_questions_1.default,
            judging_perceiving_questions_1.default,
        ];
        for (const source of allSources) {
            for (const q of source) {
                const question = new question_1.Question(q.question, standardAnswers, 100, q.tags);
                const matchedTag = q.tags.find(tag => {
                    const hasPool = Object.hasOwn(tagToPool, tag);
                    return hasPool;
                });
                if (matchedTag) {
                    tagToPool[matchedTag].push(question);
                }
            }
        }
    }
    /**
    Selects the next category to ask from, ensuring equal distribution
    across all 4 MBTI dimensions (E/I, S/N, T/F, J/P)
    */
    selectNextCategory() {
        const dimensionPairs = [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']];
        const [option1, option2] = dimensionPairs[this.dimensionRotation % 4];
        this.dimensionRotation++;
        if (this.questionCounts[option1] <= this.questionCounts[option2]) {
            this.questionCounts[option1]++;
            return option1;
        }
        this.questionCounts[option2]++;
        return option2;
    }
    /**
    Get a question from the specified category
    */
    getQuestionFromCategory(category) {
        const categoryToPool = {
            E: this.eQuestions, I: this.iQuestions,
            S: this.sQuestions, N: this.nQuestions,
            T: this.tQuestions, F: this.fQuestions,
            J: this.jQuestions, P: this.pQuestions,
        };
        const questionPool = categoryToPool[category];
        if (questionPool.length === 0) {
            return undefined;
        }
        const randomPosition = Math.random() * questionPool.length;
        const randomQuestionIndex = Math.floor(randomPosition);
        const question = questionPool[randomQuestionIndex];
        questionPool.splice(randomQuestionIndex, 1);
        return question;
    }
    displayQuestionAndAnswers() {
        // For MBTI, we don't randomize answers since the order matters (Likert scale)
        // Select next category ensuring equal distribution
        const category = this.selectNextCategory();
        this.currentCategory = category;
        const question = this.getQuestionFromCategory(category);
        if (!question) {
            return ["", "", "", "", "", "", ""];
        }
        this.currentQuestion = question;
        // Return answers in order (0, 1, 2, 3, 4, 5) - for MBTI, only first four are meaningful
        const questionAndAnswers = [
            question.message() || "",
            question.answer(0) || "",
            question.answer(1) || "",
            question.answer(2) || "",
            question.answer(3) || "",
            question.answer(4) || "",
            question.answer(5) || ""
        ];
        return questionAndAnswers;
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
        const answerScores = [-3, -1, 1, 3];
        const score = answerScores[guess];
        if (this.currentCategory) {
            const categoryDimension = {
                E: 'EI', I: 'EI', N: 'NS', S: 'NS', T: 'TF', F: 'TF', J: 'JP', P: 'JP'
            };
            const categorySign = {
                E: 1, I: -1, N: 1, S: -1, T: 1, F: -1, J: 1, P: -1
            };
            const dimension = categoryDimension[this.currentCategory];
            this.mbtiScores[dimension] += categorySign[this.currentCategory] * score;
        }
        const partialCredit = (score + 3) / 6;
        const isCorrect = guess >= 2;
        return { isCorrect, partialCredit };
    }
    getCurrentQuestionMmr() {
        const mmr = this.currentQuestion?.mmr();
        return mmr || 100;
    }
    getCurrentQuestionTags() {
        const tags = this.currentQuestion?.tags();
        return tags || [];
    }
    getCurrentQuestion() {
        return this.currentQuestion;
    }
    getCurrentAnswerOrdering() {
        // MBTI questions are not randomized - always return natural order
        return [0, 1, 2, 3, 4, 5];
    }
    getCurrentCategory() {
        if (!this.currentCategory) {
            return '';
        }
        const categoryNames = {
            E: 'Extraversion', I: 'Introversion',
            S: 'Sensing', N: 'Intuition',
            T: 'Thinking', F: 'Feeling',
            J: 'Judging', P: 'Perceiving'
        };
        return categoryNames[this.currentCategory] ?? '';
    }
    getAnswerCount() {
        return 4;
    }
    onAnswerResult() {
        return { resetCorrect: false, resetWrong: false };
    }
    getPersonalityType() {
        const mbtiType = this.calculateMBTIType();
        return mbtiType;
    }
    getPersonalityScores() {
        const mbtiScores = this.getMBTIScores();
        return mbtiScores;
    }
    /**
    Get the raw MBTI dimension scores
    Positive scores indicate: Extraversion, Intuition, Thinking, Judging
    Negative scores indicate: Introversion, Sensing, Feeling, Perceiving
    */
    getMBTIScores() {
        return { ...this.mbtiScores };
    }
    /**
    Calculate MBTI type based on accumulated scores from question responses
    */
    calculateMBTIType() {
        const eVsI = this.mbtiScores.EI >= 0 ? 'E' : 'I';
        const nVsS = this.mbtiScores.NS >= 0 ? 'N' : 'S';
        const tVsF = this.mbtiScores.TF >= 0 ? 'T' : 'F';
        const jVsP = this.mbtiScores.JP >= 0 ? 'J' : 'P';
        return `${eVsI}${nVsS}${tVsF}${jVsP}`;
    }
    /**
    Every question of the eight letter pools. QUIZ-885: `topTierMmrFor` reads this.
    */
    allQuestions() {
        return [
            ...this.eQuestions, ...this.iQuestions, ...this.sQuestions, ...this.nQuestions,
            ...this.tQuestions, ...this.fQuestions, ...this.jQuestions, ...this.pQuestions,
        ];
    }
}
exports.MBTIQuestioner = MBTIQuestioner;
