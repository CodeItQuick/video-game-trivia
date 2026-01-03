import {Question} from "./question.js";

// entity, has behaviour
export class Questioner {
    private pop: Array<Question> = new Array<Question>()
    private science: Array<Question> = new Array<Question>()
    private sports: Array<Question> = new Array<Question>()
    private rock: Array<Question> = new Array<Question>()

    constructor() {
        for (let i = 0; i < 500; i++) {
            this.pop.push(new Question("Pop Question " + i, ['a', 'b', 'c', 'd']));
            this.science.push(new Question("Science Question " + i, ['a', 'b', 'c', 'd']));
            this.sports.push(new Question("Sports Question " + i, ['a', 'b', 'c', 'd']));
            this.rock.push(new Question("Rock Question " + i, ['a', 'b', 'c', 'd']));
        }
    }

    public displayQuestionAndAnswers(playerBoardPosition: number):
        [string | undefined, string | undefined, string | undefined, string | undefined, string | undefined] | undefined {
        if (playerBoardPosition % 4 === 0) {
            const question = this.pop.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
        if (playerBoardPosition % 4 === 1) {
            const question = this.science.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
        if (playerBoardPosition % 4 === 2) {
            const question = this.sports.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
        if (playerBoardPosition % 4 === 3) {
            const question = this.rock.shift();
            return [question?.message(), question?.answer(0), question?.answer(1), question?.answer(2), question?.answer(3)];
        }
    }

    public displayCategory(playerBoardPosition: number) {
        if (playerBoardPosition % 4 === 0) {
            return "The category is Pop";
        }
        if (playerBoardPosition % 4 === 1) {
            return "The category is Science";
        }
        if (playerBoardPosition % 4 === 2) {
            return "The category is Sports";
        }
        if (playerBoardPosition % 4 === 3) {
            return "The category is Rock";
        }
        return "";
    }
}