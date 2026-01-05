import {Question} from "./question.js";
import easyQuestions from "./easy";
import mediumQuestions from "./medium";
import hardQuestions from "./hard";
import extremeQuestions from "./extreme";

// entity, has behaviour
export class Questioner {
    private easy: Array<Question> = new Array<Question>()
    private medium: Array<Question> = new Array<Question>()
    private hard: Array<Question> = new Array<Question>()
    private extreme: Array<Question> = new Array<Question>()

    constructor() {
        for (let i = 0; i < 10; i++) {
            this.easy.push(new Question(easyQuestions[0].question, [easyQuestions[0].a, easyQuestions[0].b, easyQuestions[0].c, easyQuestions[0].d]));
            this.medium.push(new Question(mediumQuestions[0].question, [mediumQuestions[0].a, mediumQuestions[0].b, mediumQuestions[0].c, mediumQuestions[0].d]));
            this.hard.push(new Question(hardQuestions[0].question, [hardQuestions[0].a, hardQuestions[0].b, hardQuestions[0].c, hardQuestions[0].d]));
            this.extreme.push(new Question(extremeQuestions[0].question, [extremeQuestions[0].a, extremeQuestions[0].b, extremeQuestions[0].c, extremeQuestions[0].d]));
        }
        for (let i = 10; i < 500; i++) {
            this.easy.push(new Question("Easy Question " + i, ['a', 'b', 'c', 'd']));
            this.medium.push(new Question("Medium Question " + i, ['a', 'b', 'c', 'd']));
            this.hard.push(new Question("Hard Question " + i, ['a', 'b', 'c', 'd']));
            this.extreme.push(new Question("Extreme Question " + i, ['a', 'b', 'c', 'd']));
        }
    }

    public displayQuestionAndAnswers(playerBoardPosition: number):
        [string | undefined, string | undefined, string | undefined, string | undefined, string | undefined] | undefined {
        if (playerBoardPosition % 4 === 0) {
            const question = this.easy.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
        if (playerBoardPosition % 4 === 1) {
            const question = this.medium.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
        if (playerBoardPosition % 4 === 2) {
            const question = this.hard.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
        if (playerBoardPosition % 4 === 3) {
            const question = this.extreme.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
    }

    public displayCategory(playerBoardPosition: number) {
        if (playerBoardPosition % 4 === 0) {
            return "The category is Easy";
        }
        if (playerBoardPosition % 4 === 1) {
            return "The category is Medium";
        }
        if (playerBoardPosition % 4 === 2) {
            return "The category is Hard";
        }
        if (playerBoardPosition % 4 === 3) {
            return "The category is Extreme";
        }
        return "";
    }
}