import {Question} from "./question";
import easyQuestions from "./dev_questions/junior_dev";
import mediumQuestions from "./dev_questions/mid_level_dev";
import hardQuestions from "./dev_questions/senior_dev";
import extremeQuestions from "./dev_questions/staff_dev";

// entity, has behaviour
export class Questioner {
    private easy: Array<Question> = new Array<Question>()
    private medium: Array<Question> = new Array<Question>()
    private hard: Array<Question> = new Array<Question>()
    private extreme: Array<Question> = new Array<Question>()
    private currentQuestionIdxOrdering: number = 0;
    private currentQuestion: Question | undefined;

    constructor() {
        let numberOfQuestions = 160;
        for (let i = 0; i < numberOfQuestions; i++) {
            this.easy.push(new Question(easyQuestions[i].question, [easyQuestions[i].a, easyQuestions[i].b, easyQuestions[i].c, easyQuestions[i].d], easyQuestions[i].mmr || 100, easyQuestions[i].tags || []));
            this.medium.push(new Question(mediumQuestions[i].question, [mediumQuestions[i].a, mediumQuestions[i].b, mediumQuestions[i].c, mediumQuestions[i].d], mediumQuestions[i].mmr || 200, mediumQuestions[i].tags || []));
            this.hard.push(new Question(hardQuestions[i].question, [hardQuestions[i].a, hardQuestions[i].b, hardQuestions[i].c, hardQuestions[i].d], hardQuestions[i].mmr || 300, hardQuestions[i].tags || []));
            this.extreme.push(new Question(extremeQuestions[i].question, [extremeQuestions[i].a, extremeQuestions[i].b, extremeQuestions[i].c, extremeQuestions[i].d], extremeQuestions[i].mmr || 400, extremeQuestions[i].tags || []));
        }
        // for (let i = numberOfQuestions; i < 500; i++) {
        //     this.easy.push(new Question("Easy Question " + i, ['a', 'b', 'c', 'd']));
        //     this.medium.push(new Question("Medium Question " + i, ['a', 'b', 'c', 'd']));
        //     this.hard.push(new Question("Hard Question " + i, ['a', 'b', 'c', 'd']));
        //     this.extreme.push(new Question("Extreme Question " + i, ['a', 'b', 'c', 'd']));
        // }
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

    public displayQuestionAndAnswers(playerBoardPosition: number, randIdxOrdering: number = 0):
        [string | undefined, string | undefined, string | undefined, string | undefined, string | undefined] | undefined {
        this.currentQuestionIdxOrdering = randIdxOrdering;
        if (playerBoardPosition % 4 === 0) {
            const randQuestionIdx = Math.floor(Math.random() * (this.easy.length - 1))
            const question = this.easy[randQuestionIdx];
            this.currentQuestion = question;
            this.easy.splice(randQuestionIdx, 1);
            return [question?.message(), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][0]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][1]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][2]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][3])];
        }
        if (playerBoardPosition % 4 === 1) {
            const randQuestionIdx = Math.floor(Math.random() * (this.medium.length - 1))
            const question = this.medium[randQuestionIdx];
            this.currentQuestion = question;
            this.medium.splice(randQuestionIdx, 1);
            return [question?.message(), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][0]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][1]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][2]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][3])];
        }
        if (playerBoardPosition % 4 === 2) {
            const randQuestionIdx = Math.floor(Math.random() * (this.hard.length - 1))
            const question = this.hard[randQuestionIdx];
            this.currentQuestion = question;
            this.hard.splice(randQuestionIdx, 1);
            return [question?.message(), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][0]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][1]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][2]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][3])];
        }
        if (playerBoardPosition % 4 === 3) {
            const randQuestionIdx = Math.floor(Math.random() * (this.extreme.length - 1))
            const question = this.extreme[randQuestionIdx];
            this.currentQuestion = question;
            this.extreme.splice(randQuestionIdx, 1);
            return [question?.message(), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][0]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][1]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][2]), question?.answer(this.randIdx[this.currentQuestionIdxOrdering][3])];
        }
    }

    public displayCategory(playerBoardPosition: number) {
        if (playerBoardPosition % 4 === 0) {
            return "The category is Junior Developer";
        }
        if (playerBoardPosition % 4 === 1) {
            return "The category is Mid-Level Developer";
        }
        if (playerBoardPosition % 4 === 2) {
            return "The category is Senior Developer";
        }
        if (playerBoardPosition % 4 === 3) {
            return "The category is Staff Developer";
        }
        return "";
    }
    answer(guess: number): { isCorrect: boolean; partialCredit: number } {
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
}