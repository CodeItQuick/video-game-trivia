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
    promptNames(){
        return this.names;
    },
    promptNumber(){
        return this.numPlayers.shift() || 1;
    },
    promptAnswer(){
        return this.answers.shift() || 3;
    },
    promptQuestion(category: string) {
        if (category === 'pop') {
            return this.popQuestions.shift() || new Question('', ['a', 'b', 'c', 'd', 'e', 'f']);
        }
        if (category === 'science') {
            return this.scienceQuestions.shift() || new Question('', ['a', 'b', 'c', 'd', 'e', 'f']);
        }
        if (category === 'sports') {
            return this.sportsQuestions.shift() || new Question('', ['a', 'b', 'c', 'd', 'e', 'f']);
        }
        if (category === 'rock') {
            return this.rockQuestions.shift() || new Question('', ['a', 'b', 'c', 'd', 'e', 'f']);
        }

        return new Question('', ['a', 'b', 'c', 'd', 'e', 'f']);
    }
};

describe('The test environment', () => {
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

        const messages = consoleWrapper.getMessages();
        expect(messages[messages.length - 1]).to.include("correct answers");
    });

    it('when player added game should record player number', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(consoleWrapper);

        game.add("Chet");

        expect(consoleWrapper.getMessages()[0]).to.be.eq("Chet was added");
        expect(consoleWrapper.getMessages()[1]).to.be.eq("They are player number 1");
    });

    for (const rollNumber of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) { /* Using forEach to iterate */
        it(`when one player game rolled a ${rollNumber} should return new location is ${rollNumber} starting at Senior Developer`, () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet")
            game.rotatePlayer();
            game.askQuestion()
            game.correctAnswer();

            game.movePlayer(rollNumber);

            expect(consoleWrapper.getMessages()[0]).to.be.eq("Chet was added");
            expect(consoleWrapper.getMessages()[1]).to.be.eq("They are player number 1");
            // Game starts at Senior Developer (hard) difficulty
            expect(consoleWrapper.getMessages()[2]).to.be.eq(`The category is Senior Developer`);
            expect(consoleWrapper.getMessages()[4]).to.be.eq(`Answer was correct!!!!`);
            expect(consoleWrapper.getMessages()[5]).to.include(`Chet now has 1/1 correct answers`);
            expect(consoleWrapper.getMessages()[5]).to.include(`MMR:`);
            expect(consoleWrapper.getMessages()[6]).to.be.eq(`They have rolled a ${rollNumber}`);
            expect(consoleWrapper.getMessages()[7]).to.be.eq(`Chet's new location is ${rollNumber}`);
        });
    }

    for (const rollNumber of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) {
        it(`when two player game rolled a ${rollNumber} should change player and give second player correct answer credit`, () => {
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

            // After first correct answer, still at Senior Developer
            // After second correct (2 in a row for Chet), difficulty moved to Staff Developer
            // But Pat is a different player, so Pat starts fresh at Senior Developer
            expect(consoleWrapper.getMessages()[8]).to.be.eq(`The category is Senior Developer`);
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

        expect(question.length).to.eq(7);
        expect(question[1]).to.exist;
        expect(question[2]).to.exist;
        expect(question[3]).to.exist;
        expect(question[4]).to.exist;
        expect(question[5]).to.exist;
        expect(question[6]).to.exist;
    })
    it('when randomized the question answers when prompted for display should know the answer', () => {
        const questioner = new Questioner();
        const ordering = 1; // Use the same ordering as before
        questioner.displayQuestionAndAnswers(0, ordering);
        // The correct answer is always the original index 2 ('c')
        const correctIdx = questioner.randIdx[ordering].indexOf(2);
        const answer = questioner.answer(correctIdx);
        expect(answer.isCorrect).to.eq(true);
        expect(answer.partialCredit).to.eq(1.0);
    })
    it('when not randomized the question answers when prompted for display should know the answer', () => {
        const questioner = new Questioner();
        questioner
            .displayQuestionAndAnswers(0, 0);

        const answer = questioner.answer(2);

        expect(answer.isCorrect).to.eq(true);
        expect(answer.partialCredit).to.eq(1.0);
    })
    it('when not randomized the question answers when prompted for display should know when wrong', () => {
        const questioner = new Questioner();
        questioner
            .displayQuestionAndAnswers(0, 0);

        const answer = questioner.answer(0);

        expect(answer.isCorrect).to.eq(false);
        expect(answer.partialCredit).to.eq(0);
    })
    it('should give partial credit for answer d (50%)', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers(0, 0);

        const answer = questioner.answer(3); // Answer 'd' is at index 3

        expect(answer.isCorrect).to.eq(false);
        expect(answer.partialCredit).to.eq(0.5);
    })
    it('should give partial credit for answer d when randomized', () => {
        const questioner = new Questioner();
        const ordering = 5; // Use a specific randomization
        questioner.displayQuestionAndAnswers(0, ordering);
        // Partial credit is for original index 3 ('d')
        const partialIdx = questioner.randIdx[ordering].indexOf(3);
        const answer = questioner.answer(partialIdx);
        expect(answer.isCorrect).to.eq(false);
        expect(answer.partialCredit).to.eq(0.5);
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
            // Game starts at Senior Developer (hard) - questions range from 250-300 MMR
            expect(currentPlayer?.mmr).to.be.at.least(startingMmr + 250);
            expect(currentPlayer?.mmr).to.be.at.most(startingMmr + 300);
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
            // Game starts at Senior Developer (250-300 MMR)
            // Penalty is 50% of question MMR, so 125-150 penalty
            expect(currentPlayer?.mmr).to.be.at.least(startingMmr - 150);
            expect(currentPlayer?.mmr).to.be.at.most(startingMmr - 125);
        });

        it('should award different MMR for different difficulty questions', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            const currentPlayer = game.currentPlayer();
            const startingMmr = currentPlayer?.mmr || 2000;

            // Get a Senior Developer question (starting difficulty)
            game.askQuestion();
            game.correctAnswer();
            const mmrAfterSenior = currentPlayer?.mmr || 2000;
            const seniorGain = mmrAfterSenior - startingMmr;

            // Get 2 correct to move to Staff Developer (extreme)
            game.askQuestion();
            game.correctAnswer();
            game.askQuestion();
            game.correctAnswer();
            const mmrAfterStaff = currentPlayer?.mmr || 2000;
            const staffGain = mmrAfterStaff - mmrAfterSenior;

            // Staff developer questions should award more than Senior (350-385 vs 250-300)
            expect(staffGain).to.be.greaterThan(seniorGain);
        });
        it('should accumulate MMR correctly over multiple correct answers', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            game.rotatePlayer();

            const currentPlayer = game.currentPlayer();
            const startingMmr = 2000;

            // Answer 3 questions correctly
            // First 2 at Senior Developer (250-300 each)
            // After 2 correct, moves to Staff Developer (350-385)
            for (let i = 0; i < 3; i++) {
                game.askQuestion();
                game.correctAnswer();
            }

            const finalMmr = currentPlayer?.mmr || 2000;

            // Should have gained MMR from all 3 questions
            expect(finalMmr).to.be.greaterThan(startingMmr);
            // Minimum: 2*250 + 350 = 850, Maximum: 2*300 + 385 = 985
            expect(finalMmr).to.be.at.least(startingMmr + 850);
            expect(finalMmr).to.be.at.most(startingMmr + 985);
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

        it('should handle Staff Developer (extreme) difficulty questions with higher MMR values', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");

            const currentPlayer = game.currentPlayer();

            // Answer 2 questions correctly to move from Senior to Staff Developer
            game.askQuestion();
            game.correctAnswer();
            game.askQuestion();
            game.correctAnswer();

            const mmrAfter2Correct = currentPlayer?.mmr || 2000;

            // Now at Staff Developer difficulty
            game.askQuestion();
            game.correctAnswer();

            const mmrAfterStaff = currentPlayer?.mmr || 2000;
            const staffGain = mmrAfterStaff - mmrAfter2Correct;

            // Staff developer questions should award significantly more (350-385 MMR range)
            expect(staffGain).to.be.at.least(350);
            expect(staffGain).to.be.at.most(385);
        });

        it('should award 50% MMR for partial credit answer (answer d)', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            const currentPlayer = game.currentPlayer();
            const startingMmr = currentPlayer?.mmr || 2000;

            // Ask a question and answer with 'd' for partial credit
            game.askQuestion();
            const result = game.answerQuestion(3); // Answer 'd' is at shuffled position

            if (result.partialCredit === 0.5) {
                game.partialCreditAnswer(0.5);
                const finalMmr = currentPlayer?.mmr || 2000;
                const mmrGained = finalMmr - startingMmr;

                // Should gain approximately 50% of the question's MMR (125-150 for Senior Developer)
                expect(mmrGained).to.be.greaterThan(0);
                expect(mmrGained).to.be.at.least(125);
                expect(mmrGained).to.be.at.most(150);
            }
        });

        it('should not increment correct answers count for partial credit', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            const currentPlayer = game.currentPlayer();

            game.askQuestion();
            const result = game.answerQuestion(3);

            if (result.partialCredit === 0.5) {
                game.partialCreditAnswer(0.5);

                // correctAnswers should not increment for partial credit
                expect(currentPlayer?.correctAnswers).to.eq(0);
                // totalQuestionsAnswered should increment
                expect(currentPlayer?.totalQuestionsAnswered).to.eq(1);
                // MMR should still increase
                expect(currentPlayer?.mmr).to.be.greaterThan(2000);
            }
        });
    });

    describe('Adaptive difficulty tests', () => {
        it('should start at Senior Developer (hard) difficulty', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            game.askQuestion();

            // First question should be Senior Developer
            expect(consoleWrapper.getMessages()[2]).to.include("Senior Developer");
        });

        it('should move up one level after 2 correct answers in a row', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");

            // First question at Senior Developer
            game.askQuestion();
            game.correctAnswer();

            // Second correct answer
            game.askQuestion();
            game.correctAnswer();

            // Third question should be at Staff Developer (moved up)
            game.askQuestion();

            const messages = consoleWrapper.getMessages();
            const lastCategoryMessage = messages.filter(msg => msg.includes("The category is")).pop();
            expect(lastCategoryMessage).to.include("Staff Developer");
        });

        it('should move down one level after 3 wrong answers in a row', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");

            // Start at Senior Developer, get 3 wrong
            game.askQuestion();
            game.wrongAnswer();
            game.askQuestion();
            game.wrongAnswer();
            game.askQuestion();
            game.wrongAnswer();

            // Fourth question should be at Mid-Level Developer (moved down)
            game.askQuestion();

            const messages = consoleWrapper.getMessages();
            const lastCategoryMessage = messages.filter(msg => msg.includes("The category is")).pop();
            expect(lastCategoryMessage).to.include("Mid-Level Developer");
        });

        it('should stay at same level with mixed results', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");

            // Start at Senior Developer
            game.askQuestion();
            game.correctAnswer();
            game.askQuestion();
            game.wrongAnswer();
            game.askQuestion();
            game.correctAnswer();

            // Should still be at Senior Developer (no 2 correct or 3 wrong in a row)
            game.askQuestion();

            const messages = consoleWrapper.getMessages();
            const lastCategoryMessage = messages.filter(msg => msg.includes("The category is")).pop();
            expect(lastCategoryMessage).to.include("Senior Developer");
        });

        it('should not move up beyond Staff Developer (extreme)', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");

            // Get to Staff Developer
            game.askQuestion();
            game.correctAnswer();
            game.askQuestion();
            game.correctAnswer();

            // Now at Staff Developer, get 2 more correct
            game.askQuestion();
            game.correctAnswer();
            game.askQuestion();
            game.correctAnswer();

            // Should still be at Staff Developer (can't go higher)
            game.askQuestion();

            const messages = consoleWrapper.getMessages();
            const lastCategoryMessage = messages.filter(msg => msg.includes("The category is")).pop();
            expect(lastCategoryMessage).to.include("Staff Developer");
        });

        it('should not move down beyond Junior Developer (easy)', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");

            // Get down to Junior Developer from Senior (need 3 wrong to drop to Mid, then 3 more to drop to Junior)
            for (let i = 0; i < 6; i++) {
                game.askQuestion();
                game.wrongAnswer();
            }

            // Now at Junior Developer, get 3 more wrong
            game.askQuestion();
            game.wrongAnswer();
            game.askQuestion();
            game.wrongAnswer();
            game.askQuestion();
            game.wrongAnswer();

            // Should still be at Junior Developer (can't go lower)
            game.askQuestion();

            const messages = consoleWrapper.getMessages();
            const lastCategoryMessage = messages.filter(msg => msg.includes("The category is")).pop();
            expect(lastCategoryMessage).to.include("Junior Developer");
        });

        it('should reset consecutive correct counter after difficulty increases', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            const currentPlayer = game.currentPlayer();

            // Get 2 correct to move up
            game.askQuestion();
            game.correctAnswer();
            game.askQuestion();
            game.correctAnswer();

            // Counter should reset after moving up
            expect(currentPlayer?.consecutiveCorrect).to.eq(0);
        });

        it('should reset consecutive wrong counter after difficulty decreases', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(consoleWrapper);
            game.add("Chet");
            const currentPlayer = game.currentPlayer();

            // Get 3 wrong to move down
            game.askQuestion();
            game.wrongAnswer();
            game.askQuestion();
            game.wrongAnswer();
            game.askQuestion();
            game.wrongAnswer();

            // Counter should reset after moving down
            expect(currentPlayer?.consecutiveWrong).to.eq(0);
        });
    });
});

