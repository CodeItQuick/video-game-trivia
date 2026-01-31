import {describe, expect, it} from 'vitest';
import {GameRunner} from '../src/game-runner.js';
import {Game} from "../src/game.js";
import {ConsoleWrapper} from "../src/consoleWrapper.js";
import {Question} from "../src/question";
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
        runner.answers = [4, 3, 3, 3, 3, 3, 3, 3];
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
        expect(consoleWrapper.getMessages()[messages.length - 1]).to.include("correct answers")
    })

    it('when player added game should record player number', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(consoleWrapper);

        game.add("Chet");

        expect(consoleWrapper.getMessages()[0]).to.be.eq("Chet was added");
        expect(consoleWrapper.getMessages()[1]).to.be.eq("They are player number 1");
    });

    for (const rollNumber of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) {
        const categories = ["Junior Developer", "Mid-Level Developer", "Senior Developer", "Staff Developer"]
        it(`when one player game rolled a ${rollNumber} should return new location is ${rollNumber} with ${categories[rollNumber % 4]} Question`, () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet")
            game.rotatePlayer();
            game.askQuestion()
            game.correctAnswer();

            game.movePlayer(rollNumber);

            expect(consoleWrapper.getMessages()[0]).to.be.eq("Chet was added");
            expect(consoleWrapper.getMessages()[1]).to.be.eq("They are player number 1");
            expect(consoleWrapper.getMessages()[2]).to.be.eq(`The category is Junior Developer`);
            // expect(consoleWrapper.getMessages()[3]).to.be.eq(`Easy Question 0`);
            expect(consoleWrapper.getMessages()[4]).to.be.eq(`Answer was correct!!!!`);
            expect(consoleWrapper.getMessages()[5]).to.include(`Chet now has 1/1 correct answers`);
            expect(consoleWrapper.getMessages()[5]).to.include(`MMR:`);
            expect(consoleWrapper.getMessages()[6]).to.be.eq(`They have rolled a ${rollNumber}`);
            expect(consoleWrapper.getMessages()[7]).to.be.eq(`Chet's new location is ${rollNumber}`);
        });
    }

    for (const rollNumber of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) {
        it(`when two player game rolled a ${rollNumber} should change player category give second player correct answer credit`, () => {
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

            // expect(consoleWrapper.getMessages()[9]).to.be.eq(`false`);
            expect(consoleWrapper.getMessages()[8]).to.be.eq(`The category is Junior Developer`);
            // expect(consoleWrapper.getMessages()[9]).to.be.eq(`Easy Question 1`);
            expect(consoleWrapper.getMessages()[10]).to.be.eq("Answer was correct!!!!");
            expect(consoleWrapper.getMessages()[11]).to.include("Pat now has 1/1 correct answers");
            expect(consoleWrapper.getMessages()[11]).to.include("MMR:");
        });
    }

    it('when one player game after game roll wrongAnswer should deduct MMR penalty', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(consoleWrapper);
        game.add("Chet");
        game.add("Pat");
        game.askQuestion();
        game.wrongAnswer();
        const winner = game.currentPlayerWon()

        game.rotatePlayer();

        expect(consoleWrapper.getMessages()[6]).to.be.eq("Question was incorrectly answered");
        expect(consoleWrapper.getMessages()[7]).to.include("lost");
        expect(consoleWrapper.getMessages()[7]).to.include("MMR");
        expect(winner).to.eq(false);
    });


    it('when two player game after game roll wrongAnswer should deduct MMR penalty', () => {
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

        expect(consoleWrapper.getMessages()[10]).to.be.eq("Question was incorrectly answered");
        expect(consoleWrapper.getMessages()[11]).to.include("lost");
        expect(consoleWrapper.getMessages()[11]).to.include("MMR");
        expect(winner).to.eq(false);
    });

    it('when one player game after game roll wasCorrectlyAnswered should give player MMR', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(consoleWrapper);
        game.add("Chet")
        game.rotatePlayer();
        game.askQuestion();
        game.correctAnswer();

        game.currentPlayerWon();

        expect(consoleWrapper.getMessages()[4]).to.be.eq("Answer was correct!!!!");
        expect(consoleWrapper.getMessages()[5]).to.include("Chet now has 1/1 correct answers");
        expect(consoleWrapper.getMessages()[5]).to.include("MMR:");

    });
    it('when two player game after game roll wasCorrectlyAnswered should give player MMR', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(consoleWrapper);
        game.add("Chet")
        game.add("Pat")
        game.askQuestion();
        game.wrongAnswer();
        game.rotatePlayer();
        game.askQuestion();

        game.correctAnswer();
        const winner = game.currentPlayerWon()

        expect(consoleWrapper.getMessages()[10]).to.be.eq("Answer was correct!!!!");
        expect(consoleWrapper.getMessages()[11]).to.include("Pat now has 1/1 correct answers");
        expect(consoleWrapper.getMessages()[11]).to.include("MMR:");
        expect(winner).to.eq(false);
    });
    it('when one player game after 10 total questions answered should end game', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(consoleWrapper);
        game.add("Chet");

        // Answer 10 questions total (mix of correct and wrong)
        for (let i = 0; i < 7; i++) {
            game.askQuestion();
            game.correctAnswer();
        }
        for (let i = 0; i < 3; i++) {
            game.askQuestion();
            game.wrongAnswer();
        }

        const winner = game.currentPlayerWon();

        expect(winner).to.eq(true);
    });
    it('should randomize the question answers when prompted for display', () => {
        const questioner = new Questioner();

        const question = questioner
            .displayQuestionAndAnswers(0, 1);

        expect(question[0].length).to.be.at.least(5);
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

    describe('MMR calculation tests', () => {
        it('should award correct MMR when player answers correctly', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            game.askQuestion();
            game.correctAnswer();

            const currentPlayer = game.currentPlayer();
            const startingMmr = 2000;

            // MMR should have increased from 2000
            expect(currentPlayer?.mmr).to.be.greaterThan(startingMmr);
            // Junior developer questions range from 40-80 MMR
            expect(currentPlayer?.mmr).to.be.at.least(startingMmr + 40);
            expect(currentPlayer?.mmr).to.be.at.most(startingMmr + 80);
        });

        it('should deduct 50% MMR penalty when player answers incorrectly', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            game.askQuestion();
            game.wrongAnswer();

            const currentPlayer = game.currentPlayer();
            const startingMmr = 2000;
            expect(currentPlayer?.mmr).to.be.lessThan(startingMmr);
            // Penalty is 50% of question MMR (40-80), so 20-40 penalty
            expect(currentPlayer?.mmr).to.be.at.least(startingMmr - 40);
            expect(currentPlayer?.mmr).to.be.at.most(startingMmr - 20);
        });

        it('should award different MMR for different difficulty questions', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            const currentPlayer = game.currentPlayer();
            const startingMmr = currentPlayer?.mmr || 2000;
            game.movePlayer(0);
            game.askQuestion();
            game.correctAnswer();
            const mmrAfterEasy = currentPlayer?.mmr || 2000;

            const easyGain = mmrAfterEasy - startingMmr;

            game.movePlayer(1);
            game.askQuestion();
            game.correctAnswer();
            const mmrAfterMedium = currentPlayer?.mmr || 2000;

            const mediumGain = mmrAfterMedium - mmrAfterEasy;

            // Mid-level questions should award more than junior (145-185 vs 40-80)
            expect(mediumGain).to.be.greaterThan(easyGain);
        });
        it('should accumulate MMR correctly over multiple correct answers', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            game.rotatePlayer();

            const currentPlayer = game.currentPlayer();
            const startingMmr = 2000;

            // Answer 3 questions correctly
            for (let i = 0; i < 3; i++) {
                game.askQuestion();
                game.correctAnswer();
            }

            const finalMmr = currentPlayer?.mmr || 2000;

            // Should have gained MMR from all 3 questions
            expect(finalMmr).to.be.greaterThan(startingMmr);
            // Junior developer questions: minimum gain: 3 * 40 = 120, maximum gain: 3 * 80 = 240
            expect(finalMmr).to.be.at.least(startingMmr + 120);
            expect(finalMmr).to.be.at.most(startingMmr + 240);
        });

        it('should track correct answers count independently of MMR', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            game.rotatePlayer();

            const currentPlayer = game.currentPlayer();

            // Answer 2 correctly, 1 incorrectly
            game.askQuestion();
            game.correctAnswer();
            game.askQuestion();
            game.correctAnswer();
            game.askQuestion();
            game.wrongAnswer();

            // Correct answers should only count the correct ones
            expect(currentPlayer?.correctAnswers).to.eq(2);

            // MMR should reflect gains and penalty
            expect(currentPlayer?.mmr).to.be.greaterThan(2000);
        });

        it('should handle extreme difficulty questions with higher MMR values', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");

            const currentPlayer = game.currentPlayer();
            const startingMmr = 2000;

            // Move to position 3 (staff developer difficulty)
            game.movePlayer(3);
            game.askQuestion();
            game.correctAnswer();

            const mmrAfterExtreme = currentPlayer?.mmr || 2000;
            const extremeGain = mmrAfterExtreme - startingMmr;

            // Staff developer questions should award significantly more (350-385 MMR range)
            expect(extremeGain).to.be.at.least(350);
            expect(extremeGain).to.be.at.most(385);
        });
    });
});

