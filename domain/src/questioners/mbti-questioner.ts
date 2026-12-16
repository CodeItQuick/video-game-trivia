import {Question} from "../question";
import introExtraversionQuestions from "../dev-personality-questions/intro-extra-questions";
import intuitionSensingQuestions from "../dev-personality-questions/intuition-sensing-questions";
import feelingThinkingQuestions from "../dev-personality-questions/feeling-thinking-questions";
import judgingPerceivingQuestions from "../dev-personality-questions/judging-perceiving-questions";
import {IQuestioner} from "./questioner-interface.js";

type MbtiLetter = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

/**
MBTI Questioner that distributes questions equally across all 4 MBTI dimensions:
- E/I (Extraversion/Introversion)
- S/N (Sensing/Intuition)
- T/F (Thinking/Feeling)
- J/P (Judging/Perceiving)
*/
export class MBTIQuestioner implements IQuestioner {
    private eQuestions: Array<Question> = new Array<Question>(); // Extraversion questions
    private iQuestions: Array<Question> = new Array<Question>(); // Introversion questions
    private sQuestions: Array<Question> = new Array<Question>(); // Sensing questions
    private nQuestions: Array<Question> = new Array<Question>(); // Intuition questions
    private tQuestions: Array<Question> = new Array<Question>(); // Thinking questions
    private fQuestions: Array<Question> = new Array<Question>(); // Feeling questions
    private jQuestions: Array<Question> = new Array<Question>(); // Judging questions
    private pQuestions: Array<Question> = new Array<Question>(); // Perceiving questions

    
    private currentQuestion: Question | undefined;
    private currentCategory: MbtiLetter | undefined;

    // Track question counts for equal distribution
    private questionCounts = {
        E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0
    };

    // Track which dimension pairs we've asked from (to ensure rotation)
    private dimensionRotation = 0; // 0 = E/I, 1 = S/N, 2 = T/F, 3 = J/P

    // Track MBTI dimension scores
    // Positive scores indicate: Extraversion, Intuition, Thinking, Judging
    // Negative scores indicate: Introversion, Sensing, Feeling, Perceiving
    private mbtiScores = {
        EI: 0, // Extraversion (+) vs Introversion (-)
        NS: 0, // Intuition (+) vs Sensing (-)
        TF: 0, // Thinking (+) vs Feeling (-)
        JP: 0  // Judging (+) vs Perceiving (-)
    };

    readonly totalQuestionsNeeded = 24;

    constructor() {
        const standardAnswers: [string, string, string, string, string, string] = [
            'Mostly Disagree', 'Slightly Disagree', 'Slightly Agree', 'Mostly Agree', '', ''
        ];

        const tagToPool: Record<string, Question[]> = {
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
            introExtraversionQuestions,
            intuitionSensingQuestions,
            feelingThinkingQuestions,
            judgingPerceivingQuestions,
        ];

        for (const source of allSources) {
            for (const q of source) {
                const question = new Question(q.question, standardAnswers, 100, q.tags);
                const matchedTag = q.tags.find(tag => {
                    const hasPool = Object.hasOwn(tagToPool, tag);
                    return hasPool;
                });
                if (matchedTag) {tagToPool[matchedTag].push(question);}
            }
        }
    }

    /**
    Selects the next category to ask from, ensuring equal distribution
    across all 4 MBTI dimensions (E/I, S/N, T/F, J/P)
    */
    private selectNextCategory(): MbtiLetter {
        const dimensionPairs: [string, string][] = [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']];
        const [option1, option2] = dimensionPairs[this.dimensionRotation % 4] as [MbtiLetter, MbtiLetter];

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
    private getQuestionFromCategory(category: MbtiLetter): Question | undefined {
        const categoryToPool: Record<string, Question[]> = {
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

    public displayQuestionAndAnswers():
        [string, string, string, string, string, string, string] {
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
        const questionAndAnswers: [string, string, string, string, string, string, string] = [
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
        const answerScores = [-3, -1, 1, 3];
        const score = answerScores[guess];

        if (this.currentCategory) {
            const categoryDimension: Record<string, keyof typeof this.mbtiScores> = {
                E: 'EI', I: 'EI', N: 'NS', S: 'NS', T: 'TF', F: 'TF', J: 'JP', P: 'JP'
            };
            const categorySign: Record<string, number> = {
                E: 1, I: -1, N: 1, S: -1, T: 1, F: -1, J: 1, P: -1
            };
            const dimension = categoryDimension[this.currentCategory];
            this.mbtiScores[dimension] += categorySign[this.currentCategory] * score;
        }

        const partialCredit = (score + 3) / 6;
        const isCorrect = guess >= 2;

        return { isCorrect, partialCredit };
    }

    public getCurrentQuestionMmr(): number {
        const mmr = this.currentQuestion?.mmr();
        return mmr || 100;
    }

    public getCurrentQuestionTags(): string[] {
        const tags = this.currentQuestion?.tags();
        return tags || [];
    }

    public getCurrentQuestion(): Question | undefined {
        return this.currentQuestion;
    }

    public getCurrentAnswerOrdering(): number[] {
        // MBTI questions are not randomized - always return natural order
        return [0, 1, 2, 3, 4, 5];
    }

    public getCurrentCategory(): string {
        if (!this.currentCategory) {return '';}
        const categoryNames: Record<string, string> = {
            E: 'Extraversion', I: 'Introversion',
            S: 'Sensing',      N: 'Intuition',
            T: 'Thinking',     F: 'Feeling',
            J: 'Judging',      P: 'Perceiving'
        };
        return categoryNames[this.currentCategory] ?? '';
    }

    public getAnswerCount(): number {
        return 4;
    }

    public onAnswerResult(): { resetCorrect: boolean; resetWrong: boolean } {
        return { resetCorrect: false, resetWrong: false };
    }

    public getPersonalityType(): string | undefined {
        const mbtiType = this.calculateMBTIType();
        return mbtiType;
    }

    public getPersonalityScores(): Record<string, number> | undefined {
        const mbtiScores = this.getMBTIScores();
        return mbtiScores;
    }

    /**
    Get the raw MBTI dimension scores
    Positive scores indicate: Extraversion, Intuition, Thinking, Judging
    Negative scores indicate: Introversion, Sensing, Feeling, Perceiving
    */
    public getMBTIScores(): { EI: number; NS: number; TF: number; JP: number } {
        return { ...this.mbtiScores };
    }

    /**
    Calculate MBTI type based on accumulated scores from question responses
    */
    public calculateMBTIType(): string {
        const eVsI = this.mbtiScores.EI >= 0 ? 'E' : 'I';
        const nVsS = this.mbtiScores.NS >= 0 ? 'N' : 'S';
        const tVsF = this.mbtiScores.TF >= 0 ? 'T' : 'F';
        const jVsP = this.mbtiScores.JP >= 0 ? 'J' : 'P';

        return `${eVsI}${nVsS}${tVsF}${jVsP}`;
    }

    /**
    Every question of the eight letter pools. QUIZ-885: `topTierMmrFor` reads this.
    */
    public allQuestions(): Question[] {
        return [
            ...this.eQuestions, ...this.iQuestions, ...this.sQuestions, ...this.nQuestions,
            ...this.tQuestions, ...this.fQuestions, ...this.jQuestions, ...this.pQuestions,
        ];
    }
}
