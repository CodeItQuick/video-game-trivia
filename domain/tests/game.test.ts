import {describe, expect, it} from 'vitest';
import {GameRunner} from '../src/game-runner.js';
import {Game} from "../src/game.js";
import {ConsoleWrapper} from "../src/consoleWrapper.js";
import {Question} from "../src/question";
import {Turn} from "../src/turn";
import {Questioner} from "../src/questioner";

const runner = {
    names: [] as string[],
    numPlayers: [] as number[],
    answers: [] as number[],
    rockQuestions: [] as Question[],
    scienceQuestions: [] as Question[],
    sportsQuestions: [] as Question[],
    popQuestions: [] as Question[],
    promptNames(_numberOfPlayers: number){
        return this.names;
    },
    promptNumber(_lowerBound: number, _upperBound: number, _queryName: string){
        return this.numPlayers.shift() || 1;
    },
    promptAnswer(_lowerBound: number, _upperBound: number, _queryName: string){
        return this.answers.shift() || 3;
    },
    promptQuestion(category: string) {
        if (category === 'pop') {
            return this.popQuestions.shift() || new Question('', ['a', 'b', 'c', 'd']);
        }
        if (category === 'science') {
            return this.scienceQuestions.shift() || new Question('', ['a', 'b', 'c', 'd']);
        }
        if (category === 'sports') {
            return this.sportsQuestions.shift() || new Question('', ['a', 'b', 'c', 'd']);
        }
        if (category === 'rock') {
            return this.rockQuestions.shift() || new Question('', ['a', 'b', 'c', 'd']);
        }

        return new Question('', ['a', 'b', 'c', 'd']);
    }
};

describe('The test environment', () => {
    it('should pass', () => {
        expect(true).to.be.true;
    });

    it("should access game", function () {
        expect(GameRunner).to.not.be.undefined;
    });

    it("should run a successful game", async () => {
        const consoleWrapper = new ConsoleWrapper()
        runner.names = ["Jeff", "Evan", "Chet"]
        runner.numPlayers = [3];
        runner.answers = [4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3];
        runner.rockQuestions = [] as Question[];
        runner.scienceQuestions = [] as Question[];
        runner.sportsQuestions = [] as Question[];
        runner.popQuestions = [] as Question[];

        const [gameRunner, game] = await GameRunner.main(consoleWrapper, runner);
        await GameRunner.createNewGame(gameRunner, game);
        for (let i = 0; i < runner.answers.length; i++) {
            await GameRunner.takeTurnsIn(game, gameRunner);
        }

        const messages = consoleWrapper.getMessages()
        expect(consoleWrapper.getMessages()[messages.length - 1]).to.include("now has 6 Gold Coins.")
    })

    it('when player added game should record player number', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(consoleWrapper);

        game.add("Chet");

        expect(consoleWrapper.getMessages()[0]).to.be.eq("Chet was added");
        expect(consoleWrapper.getMessages()[1]).to.be.eq("They are player number 1");
    });

    for (const rollNumber of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) {
        const categories = ["Pop", "Science", "Sports", "Rock"]
        it(`when one player game rolled a ${rollNumber} should return new location is ${rollNumber} with ${categories[rollNumber % 4]} Question`, () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet")
            game.attemptPenaltyBoxEscape(rollNumber);
            game.askQuestion()
            game.correctAnswer();

            game.movePlayer(rollNumber);

            expect(consoleWrapper.getMessages()[0]).to.be.eq("Chet was added");
            expect(consoleWrapper.getMessages()[1]).to.be.eq("They are player number 1");
            expect(consoleWrapper.getMessages()[2]).to.be.eq("Chet is the current player");
            expect(consoleWrapper.getMessages()[3]).to.be.eq("false");
            expect(consoleWrapper.getMessages()[4]).to.be.eq(`The category is Easy`);
            // expect(consoleWrapper.getMessages()[5]).to.be.eq(`Easy Question 0`);
            expect(consoleWrapper.getMessages()[6]).to.be.eq(`Answer was correct!!!!`);
            expect(consoleWrapper.getMessages()[7]).to.be.eq(`Chet now has 1 Gold Coins.`);
            expect(consoleWrapper.getMessages()[8]).to.be.eq(`They have rolled a ${rollNumber}`);
            expect(consoleWrapper.getMessages()[9]).to.be.eq(`Chet's new location is ${rollNumber}`);
        });
    }

    for (const rollNumber of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) {
        it(`when two player game rolled a ${rollNumber} should change player category give second player gold coins`, () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            game.add("Pat");
            game.askQuestion();
            game.correctAnswer();
            game.currentPlayerWon();
            game.rotatePlayer()
            game.askQuestion();

            game.correctAnswer();

            expect(consoleWrapper.getMessages()[9]).to.be.eq(`false`);
            expect(consoleWrapper.getMessages()[10]).to.be.eq(`The category is Easy`);
            // expect(consoleWrapper.getMessages()[11]).to.be.eq(`Easy Question 1`);
            expect(consoleWrapper.getMessages()[12]).to.be.eq("Answer was correct!!!!");
            expect(consoleWrapper.getMessages()[13]).to.be.eq("Pat now has 1 Gold Coins.");
        });
    }

    it('when one player game after game roll wrongAnswer should put player in jail and not move them', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(consoleWrapper);
        game.add("Chet");
        game.add("Pat");
        game.askQuestion();
        game.wrongAnswer();
        const winner = game.currentPlayerWon()

        game.rotatePlayer();

        expect(consoleWrapper.getMessages()[7]).to.be.eq("Question was incorrectly answered");
        expect(consoleWrapper.getMessages()[8]).to.be.eq("Chet was sent to the penalty box");
        expect(winner).to.eq(false);
    });


    it('when two player game after game roll wrongAnswer should put player in jail and not move them', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(consoleWrapper);
        game.add("Chet")
        game.add("Pat")
        game.askQuestion();
        game.wrongAnswer();
        game.currentPlayerWon();
        game.rotatePlayer();
        game.askQuestion();
        game.wrongAnswer();
        const winner = game.currentPlayerWon()
        game.rotatePlayer();

        game.attemptPenaltyBoxEscape(1);

        expect(consoleWrapper.getMessages()[14]).to.be.eq("Chet is the current player");
        expect(consoleWrapper.getMessages()[15]).to.be.eq("Chet is not getting out of the penalty box");
        expect(winner).to.eq(false);
    });

    it('when one player game after game roll wasCorrectlyAnswered should give player Gold Coins', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(consoleWrapper);
        game.add("Chet")
        game.attemptPenaltyBoxEscape(1);
        game.askQuestion();
        game.correctAnswer();

        game.currentPlayerWon();

        expect(consoleWrapper.getMessages()[6]).to.be.eq("Answer was correct!!!!");
        expect(consoleWrapper.getMessages()[7]).to.be.eq("Chet now has 1 Gold Coins.");

    });
    it('when two player game after game roll wasCorrectlyAnswered should give player Gold Coins', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(consoleWrapper);
        game.add("Chet")
        game.add("Pat")
        game.wrongAnswer();
        game.rotatePlayer();

        game.correctAnswer();
        const winner = game.currentPlayerWon()

        expect(consoleWrapper.getMessages()[6]).to.be.eq("Answer was correct!!!!");
        expect(consoleWrapper.getMessages()[7]).to.be.eq("Pat now has 1 Gold Coins.");
        expect(winner).to.eq(false);
    });
    it('when one player game after enough correct answers should end game', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(consoleWrapper);
        game.add("Chet");
        game.correctAnswer();
        game.rotatePlayer();
        game.correctAnswer();
        game.rotatePlayer();
        game.correctAnswer();
        game.rotatePlayer();
        game.correctAnswer();
        game.rotatePlayer();
        game.correctAnswer();
        game.rotatePlayer();

        game.correctAnswer();
        const winner = game.currentPlayerWon();

        expect(winner).to.eq(true);
    });
    it('should randomize the question answers when prompted for display', () => {
        const questioner = new Questioner();

        const question = questioner
            .displayQuestionAndAnswers(0, 0);

        expect(question[0]).to.eq("What’s the max team size in a standard Dota 2 match?");
        expect(question[1]).to.eq("4");
        expect(question[2]).to.eq("6");
        expect(question[3]).to.eq("5");
        expect(question[4]).to.eq("3");
    })
    it('should randomize the question answers when prompted for display', () => {
        const questioner = new Questioner();

        const question = questioner
            .displayQuestionAndAnswers(0, 1);

        expect(question[0]).to.eq("What’s the max team size in a standard Dota 2 match?");
        expect(question[1]).to.eq("4");
        expect(question[2]).to.eq("6");
        expect(question[3]).to.eq("3");
        expect(question[4]).to.eq("5");
    })
    it('when randomized the question answers when prompted for display should know the answer', () => {
        const questioner = new Questioner();
        questioner
            .displayQuestionAndAnswers(0, 1);

        const answer = questioner.answer(3);

        expect(answer).to.eq(true);
    })
    it('when not randomized the question answers when prompted for display should know the answer', () => {
        const questioner = new Questioner();
        questioner
            .displayQuestionAndAnswers(0, 0);

        const answer = questioner.answer(2);

        expect(answer).to.eq(true);
    })
    it('when not randomized the question answers when prompted for display should know when wrong', () => {
        const questioner = new Questioner();
        questioner
            .displayQuestionAndAnswers(0, 0);

        const answer = questioner.answer(0);

        expect(answer).to.eq(false);
    })
});
