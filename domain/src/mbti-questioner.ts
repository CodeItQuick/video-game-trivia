import {Question} from "./question";
import extraversionQuestions from "./dev_personality_questions/extraversion";
import introversionQuestions from "./dev_personality_questions/introversion";
import sensingQuestions from "./dev_personality_questions/sensing";
import intuitionQuestions from "./dev_personality_questions/intuition";
import thinkingQuestions from "./dev_personality_questions/thinking";
import feelingQuestions from "./dev_personality_questions/feeling";
import judgingQuestions from "./dev_personality_questions/judging";
import perceivingQuestions from "./dev_personality_questions/perceiving";

/**
 * MBTI Questioner that distributes questions equally across all 4 MBTI dimensions:
 * - E/I (Extraversion/Introversion)
 * - S/N (Sensing/Intuition)
 * - T/F (Thinking/Feeling)
 * - J/P (Judging/Perceiving)
 */
export class MBTIQuestioner {
    private eQuestions: Array<Question> = new Array<Question>(); // Extraversion questions
    private iQuestions: Array<Question> = new Array<Question>(); // Introversion questions
    private sQuestions: Array<Question> = new Array<Question>(); // Sensing questions
    private nQuestions: Array<Question> = new Array<Question>(); // Intuition questions
    private tQuestions: Array<Question> = new Array<Question>(); // Thinking questions
    private fQuestions: Array<Question> = new Array<Question>(); // Feeling questions
    private jQuestions: Array<Question> = new Array<Question>(); // Judging questions
    private pQuestions: Array<Question> = new Array<Question>(); // Perceiving questions

    private currentQuestionIdxOrdering: number = 0;
    private currentQuestion: Question | undefined;
    private currentCategory: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P' | undefined;

    // Track question counts for equal distribution
    private questionCounts = {
        E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0
    };

    // Track which dimension pairs we've asked from (to ensure rotation)
    private dimensionRotation = 0; // 0 = E/I, 1 = S/N, 2 = T/F, 3 = J/P

    constructor() {
        this.loadQuestions();
    }

    private loadQuestions(): void {
        // Load Extraversion questions
        for (const q of extraversionQuestions) {
            this.eQuestions.push(new Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }

        // Load Introversion questions
        for (const q of introversionQuestions) {
            this.iQuestions.push(new Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }

        // Load Sensing questions
        for (const q of sensingQuestions) {
            this.sQuestions.push(new Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }

        // Load Intuition questions
        for (const q of intuitionQuestions) {
            this.nQuestions.push(new Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }

        // Load Thinking questions
        for (const q of thinkingQuestions) {
            this.tQuestions.push(new Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }

        // Load Feeling questions
        for (const q of feelingQuestions) {
            this.fQuestions.push(new Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }

        // Load Judging questions
        for (const q of judgingQuestions) {
            this.jQuestions.push(new Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }

        // Load Perceiving questions
        for (const q of perceivingQuestions) {
            this.pQuestions.push(new Question(q.question, [q.a, q.b, q.c, q.d], q.mmr, q.tags));
        }
    }

    private randIdx = [
        [0,1,2,3],
        [0,1,3,2],
        [0,2,1,3],
        [0,2,3,1],
        [0,3,1,2],
        [0,3,2,1],
        [1,0,2,3],
        [1,0,3,2],
        [1,2,0,3],
        [1,2,3,0],
        [1,3,0,2],
        [1,3,2,0],
        [2,0,1,3],
        [2,0,3,1],
        [2,1,0,3],
        [2,1,3,0],
        [2,3,0,1],
        [2,3,1,0],
        [3,0,1,2],
        [3,0,2,1],
        [3,1,0,2],
        [3,1,2,0],
        [3,2,0,1],
        [3,2,1,0]
    ];

    /**
     * Selects the next category to ask from, ensuring equal distribution
     * across all 4 MBTI dimensions (E/I, S/N, T/F, J/P)
     */
    private selectNextCategory(): 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P' {
        // Rotate through the 4 dimension pairs
        let categoryPair: ('E' | 'I')[] | ('S' | 'N')[] | ('T' | 'F')[] | ('J' | 'P')[];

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
        } else {
            this.questionCounts[option2]++;
            return option2;
        }
    }

    /**
     * Get a question from the specified category
     */
    private getQuestionFromCategory(category: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P'): Question | undefined {
        let questionPool: Array<Question>;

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

    public displayQuestionAndAnswers(randIdxOrdering: number = 0):
        [string | undefined, string | undefined, string | undefined, string | undefined, string | undefined] | undefined {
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

    public displayCategory(): string {
        if (!this.currentCategory) {
            return "MBTI Question";
        }

        const categoryNames: Record<string, string> = {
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

    public answer(guess: number): { isCorrect: boolean; partialCredit: number } {
        const correctIndex = 2; // 'c' is always the correct answer originally
        const guessedOriginalIndex = this.randIdx[this.currentQuestionIdxOrdering][guess];

        if (guessedOriginalIndex === correctIndex) {
            // Fully correct
            return { isCorrect: true, partialCredit: 1.0 };
        } else if (guessedOriginalIndex === 3) {
            // Answer 'd' is 50% correct
            return { isCorrect: false, partialCredit: 0.5 };
        } else {
            // Answers 'a' and 'b' are wrong
            return { isCorrect: false, partialCredit: 0 };
        }
    }

    public getCurrentQuestionMmr(): number {
        return this.currentQuestion?.mmr() || 100;
    }

    public getCurrentQuestionTags(): string[] {
        return this.currentQuestion?.tags() || [];
    }

    public getCurrentQuestion(): Question | undefined {
        return this.currentQuestion;
    }

    public getCurrentAnswerOrdering(): number[] {
        return this.randIdx[this.currentQuestionIdxOrdering];
    }

    /**
     * Get the distribution of questions asked so far
     */
    public getQuestionDistribution(): Record<string, number> {
        return { ...this.questionCounts };
    }

    /**
     * Calculate MBTI type based on question responses
     * This would track answers and determine the personality type
     */
    public calculateMBTIType(): string {
        // This will be implemented to track which dimension the user leans towards
        // For now, return a placeholder
        const eVsI = this.questionCounts.E > this.questionCounts.I ? 'E' : 'I';
        const sVsN = this.questionCounts.S > this.questionCounts.N ? 'S' : 'N';
        const tVsF = this.questionCounts.T > this.questionCounts.F ? 'T' : 'F';
        const jVsP = this.questionCounts.J > this.questionCounts.P ? 'J' : 'P';

        return `${eVsI}${sVsN}${tVsF}${jVsP}`;
    }
}
