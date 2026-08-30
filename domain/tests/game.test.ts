import {describe, expect, it} from 'vitest';
import {GameRunner} from '../src/game-runner.js';
import {Game} from "../src/game.js";
import {ConsoleWrapper} from "../src/consoleWrapper.js";
import {Question} from "../src/question";
import {Questioner} from "../src/questioner";
import {MBTIQuestioner} from "../src/mbti-questioner.js";
import {TieredQuestioner} from "../src/tiered-questioner.js";
import seniorTesterQuestions from "../src/software_testing_questions/senior_tester.js";
import {
    answerCorrectly,
    answerWrongly,
    askUntilCited,
    CLIMB_TO_STAFF,
    indicesOtherThan,
    mmrOf,
    takeTurns,
} from "./support/games.js";

const runner = {
    names: [] as string[],
    numPlayers: [] as number[],
    answers: [] as number[],
    promptNames(){
        return this.names;
    },
    promptNumber(){
        return this.numPlayers.shift() || 1;
    },
    promptAnswer(){
        return this.answers.shift() || 3;
    },
    promptQuestion() {
        return new Question('', ['a', 'b', 'c', 'd', 'e', 'f']);
    }
};

describe('The test environment', () => {
    it("should run a successful game", async () => {
        const consoleWrapper = new ConsoleWrapper()
        runner.names = ["Dan", "Evan", "Chet"]
        runner.numPlayers = [3];
        runner.answers = [4, 3, 3, 3, 3, 3, 3, 3];

        const [gameRunner, game] = await GameRunner.main(consoleWrapper, runner);
        await GameRunner.createNewGame(gameRunner, game);
        await takeTurns(game, gameRunner, runner.answers.length);

        const messages = consoleWrapper.getMessages();
        expect(messages.some(m => m.includes("correct answers"))).to.eq(true);
    });

    it('when player added game should record player number', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(new Questioner(), consoleWrapper);

        game.add("Chet");

        expect(consoleWrapper.getMessages()[0]).to.be.eq("Chet was added");
        expect(consoleWrapper.getMessages()[1]).to.be.eq("They are player number 1");
    });

    it('when two player game should change player and give second player correct answer credit', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(new Questioner(), consoleWrapper);
        game.add("Chet");
        game.add("Pat");
        game.askQuestion();
        game.correctAnswer();
        game.currentPlayerWon();
        game.rotatePlayer()
        game.askQuestion();

        game.correctAnswer();

        // After first correct answer, still at Junior Developer
        // After second correct (2 in a row for Chet), difficulty moved to Mid-Level Developer
        // But Pat is a different player, so Pat starts fresh at Junior Developer
        expect(consoleWrapper.getMessages()[8]).to.be.eq(`The category is Junior Developer`);
        expect(consoleWrapper.getMessages()[10]).to.be.eq("Answer was correct!!!!");
        expect(consoleWrapper.getMessages()[11]).to.include("Pat now has 1/1 correct answers");
        expect(consoleWrapper.getMessages()[11]).to.include("MMR:");
    });

    it('when one player game after game roll wrongAnswer should deduct MMR penalty', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(new Questioner(), consoleWrapper);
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
        const game = new Game(new Questioner(), consoleWrapper);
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
        const game = new Game(new Questioner(), consoleWrapper);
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
        const game = new Game(new Questioner(), consoleWrapper);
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
        const game = new Game(new Questioner(), consoleWrapper);
        game.add("Chet");

        // Answer 10 questions total (mix of correct and wrong)
        answerCorrectly(game, 7);
        answerWrongly(game, 3);

        const winner = game.currentPlayerWon();
        expect(winner).to.eq(true);
    });
    it('should randomize the question answers when prompted for display', () => {
        const questioner = new Questioner();

        const question = questioner.displayQuestionAndAnswers();

        expect(question.length).to.eq(7);
        expect(question[1]).to.exist;
        expect(question[2]).to.exist;
        expect(question[3]).to.exist;
        expect(question[4]).to.exist;
        // Only four answers are offered; the last two slots are unused
        expect(question[5]).to.eq('');
        expect(question[6]).to.eq('');
    })
    it('when randomized the question answers when prompted for display should know the answer', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers();
        const ordering = questioner.getCurrentAnswerOrdering();
        const correctIdx = ordering.indexOf(2);
        const answer = questioner.answer(correctIdx);
        expect(answer.isCorrect).to.eq(true);
        expect(answer.partialCredit).to.eq(1.0);
    })
    it('when not randomized the question answers when prompted for display should know the answer', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers();
        const ordering = questioner.getCurrentAnswerOrdering();
        const correctIdx = ordering.indexOf(2);
        const answer = questioner.answer(correctIdx);
        expect(answer.isCorrect).to.eq(true);
        expect(answer.partialCredit).to.eq(1.0);
    })
    it('when not randomized the question answers when prompted for display should know when wrong', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers();
        const ordering = questioner.getCurrentAnswerOrdering();
        const wrongIdx = ordering.indexOf(0);
        const answer = questioner.answer(wrongIdx);
        expect(answer.isCorrect).to.eq(false);
        expect(answer.partialCredit).to.eq(0);
    })
    it('getLastQuestionDetails() exposes the explanation slot for the asked question', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(new Questioner(), consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        expect(typeof game.getLastQuestionDetails().explanation).to.eq('string');
    })
    it('getLastQuestionDetails() exposes a citations array even when the bank has none', () => {
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(new Questioner(), consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        // dev_questions is in no ledger, so this is the empty case the UI must
        // treat as normal rather than as a missing field.
        expect(game.getLastQuestionDetails().citations).to.deep.eq([]);
    })
    it('getLastQuestionDetails() carries citations for a researched bank', () => {
        const consoleWrapper = new ConsoleWrapper();
        // A game opens on the easy tier, and the easy tier of the software
        // testing quiz is junior_tester, which is in no ledger. Put the
        // researched senior bank on the easy tier so the citation path is
        // exercised without depending on the adaptive tier climb.
        const questioner = new TieredQuestioner(
            seniorTesterQuestions, seniorTesterQuestions,
            seniorTesterQuestions, seniorTesterQuestions,
            {easy: 'Easy', medium: 'Medium', hard: 'Hard', extreme: 'Extreme'}
        );
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        // 7 of senior_tester's 10 questions are keyed to a claim, and selection
        // is random, so ask until a cited one comes up.
        const citations = askUntilCited(game, 200);

        expect(citations.length).to.be.greaterThan(0);
        expect(citations[0].claimId).to.match(/^software_testing-\d+$/);
    })
    it('should give no partial credit - every answer but c scores zero', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers();
        const ordering = questioner.getCurrentAnswerOrdering();
        const correctIdx = ordering.indexOf(2);
        const wrongGuesses = indicesOtherThan(correctIdx, 4);

        const scored = wrongGuesses.map(guess => {
            const answer = questioner.answer(guess);
            return { guess, isCorrect: answer.isCorrect, partialCredit: answer.partialCredit };
        });

        // One assertion over all three, so a failure names the guess that
        // scored rather than stopping at the first.
        expect(scored).to.deep.eq(
            wrongGuesses.map(guess => ({ guess, isCorrect: false, partialCredit: 0 })),
        );
    })

    describe('MMR calculation tests', () => {
        it('should award correct MMR when player answers correctly', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
            game.add("Chet");
            game.askQuestion();
            game.correctAnswer();

            const currentPlayer = game.currentPlayer();
            const startingMmr = 2000;

            // MMR should have increased from 2000
            expect(currentPlayer?.mmr).to.be.greaterThan(startingMmr);
            // Game starts at Junior Developer (easy) - questions range from 40-60 MMR
            expect(currentPlayer?.mmr).to.be.at.least(startingMmr + 40);
            expect(currentPlayer?.mmr).to.be.at.most(startingMmr + 60);
        });

        it('should deduct 50% MMR penalty when player answers incorrectly', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
            game.add("Chet");
            game.askQuestion();
            game.wrongAnswer();

            const currentPlayer = game.currentPlayer();
            const startingMmr = 2000;
            expect(currentPlayer?.mmr).to.be.lessThan(startingMmr);
            // Game starts at Junior Developer (40-60 MMR)
            // Penalty is 50% of question MMR, so 20-30 penalty
            expect(currentPlayer?.mmr).to.be.at.least(startingMmr - 30);
            expect(currentPlayer?.mmr).to.be.at.most(startingMmr - 20);
        });

        it('should award different MMR for different difficulty questions', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
            game.add("Chet");
            const startingMmr = mmrOf(game);

            // Get a Junior Developer question (starting difficulty)
            answerCorrectly(game, 1);
            const mmrAfterJunior = mmrOf(game);
            const juniorGain = mmrAfterJunior - startingMmr;

            // Get 2 correct to move to Mid-Level Developer (medium)
            answerCorrectly(game, 2);
            const mmrAfterMid = mmrOf(game);
            const midGain = mmrAfterMid - mmrAfterJunior;

            // Mid-Level questions should award more than Junior (145-185 vs 40-60)
            expect(midGain).to.be.greaterThan(juniorGain);
        });
        it('should accumulate MMR correctly over multiple correct answers', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
            game.add("Chet");
            game.rotatePlayer();

            const startingMmr = 2000;

            // Answer 3 questions correctly
            // First 2 at Junior Developer (40-60 each)
            // After 2 correct, moves to Mid-Level Developer (145-185)
            answerCorrectly(game, 3);

            const finalMmr = mmrOf(game);

            // Should have gained MMR from all 3 questions
            expect(finalMmr).to.be.greaterThan(startingMmr);
            // Minimum: 2*40 + 145 = 225, Maximum: 2*60 + 185 = 305
            expect(finalMmr).to.be.at.least(startingMmr + 225);
            expect(finalMmr).to.be.at.most(startingMmr + 305);
        });

        it('should track correct answers count independently of MMR', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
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

            // The 2 correct answers are Junior (40-60 each). They also climb the
            // tier, so the wrong one is Mid-Level (145-185) and costs half.
            // Minimum: 2*40 - 185/2 = -12.5, Maximum: 2*60 - 145/2 = 47.5
            expect(currentPlayer?.mmr).to.be.at.least(2000 - 12.5);
            expect(currentPlayer?.mmr).to.be.at.most(2000 + 47.5);
        });

        it('should handle Staff Developer (extreme) difficulty questions with higher MMR values', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
            game.add("Chet");

            // Climb Junior -> Mid-Level -> Senior -> Staff Developer
            answerCorrectly(game, CLIMB_TO_STAFF);
            const mmrAfter6Correct = mmrOf(game);

            // Now at Staff Developer difficulty
            answerCorrectly(game, 1);

            const staffGain = mmrOf(game) - mmrAfter6Correct;

            // Staff developer questions should award significantly more (350-385 MMR range)
            expect(staffGain).to.be.at.least(350);
            expect(staffGain).to.be.at.most(385);
        });

        it('should award no MMR for any answer other than the correct one', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
            game.add("Chet");
            const startingMmr = mmrOf(game);

            game.askQuestion();
            const correctIdx = game.getLastQuestionDetails().correctAnswerIndex;
            const [wrongGuess] = indicesOtherThan(correctIdx, 4);
            const result = game.answerQuestion(wrongGuess as number);

            expect(result.isCorrect).to.eq(false);
            expect(result.partialCredit).to.eq(0);

            game.wrongAnswer();
            const player = game.currentPlayer();

            expect(mmrOf(game)).to.be.lessThan(startingMmr);
            expect(player?.correctAnswers).to.eq(0);
            expect(player?.totalQuestionsAnswered).to.eq(1);
        });
    });

    describe('Adaptive difficulty tests', () => {
        it('should start at Junior Developer (easy) difficulty', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
            game.add("Chet");
            game.askQuestion();

            // First question should be Junior Developer
            expect(consoleWrapper.getMessages()[2]).to.include("Junior Developer");
        });

        it('should move up one level after 2 correct answers in a row', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
            game.add("Chet");

            // First question at Junior Developer
            game.askQuestion();
            game.correctAnswer();

            // Second correct answer
            game.askQuestion();
            game.correctAnswer();

            // Third question should be at Mid-Level Developer (moved up)
            game.askQuestion();

            const messages = consoleWrapper.getMessages();
            const lastCategoryMessage = messages.filter(msg => msg.includes("The category is")).pop();
            expect(lastCategoryMessage).to.include("Mid-Level Developer");
        });

        it('should move down one level after 3 wrong answers in a row', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
            game.add("Chet");

            // Climb to Mid-Level Developer first, then get 3 wrong
            game.askQuestion();
            game.correctAnswer();
            game.askQuestion();
            game.correctAnswer();
            game.askQuestion();
            game.wrongAnswer();
            game.askQuestion();
            game.wrongAnswer();
            game.askQuestion();
            game.wrongAnswer();

            // Next question should be at Junior Developer (moved down)
            game.askQuestion();

            const messages = consoleWrapper.getMessages();
            const lastCategoryMessage = messages.filter(msg => msg.includes("The category is")).pop();
            expect(lastCategoryMessage).to.include("Junior Developer");
        });

        it('should stay at same level with mixed results', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
            game.add("Chet");

            // Start at Junior Developer
            game.askQuestion();
            game.correctAnswer();
            game.askQuestion();
            game.wrongAnswer();
            game.askQuestion();
            game.correctAnswer();

            // Should still be at Junior Developer (no 2 correct or 3 wrong in a row)
            game.askQuestion();

            const messages = consoleWrapper.getMessages();
            const lastCategoryMessage = messages.filter(msg => msg.includes("The category is")).pop();
            expect(lastCategoryMessage).to.include("Junior Developer");
        });

        it('should not move up beyond Staff Developer (extreme)', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
            game.add("Chet");

            // Get to Staff Developer (three climbs of 2 correct each)
            answerCorrectly(game, CLIMB_TO_STAFF);

            // Now at Staff Developer, get 2 more correct
            answerCorrectly(game, 2);

            // Should still be at Staff Developer (can't go higher)
            game.askQuestion();

            const messages = consoleWrapper.getMessages();
            const lastCategoryMessage = messages.filter(msg => msg.includes("The category is")).pop();
            expect(lastCategoryMessage).to.include("Staff Developer");
        });

        it('should not move down beyond Junior Developer (easy)', () => {
            const consoleWrapper = new ConsoleWrapper();
            const game = new Game(new Questioner(), consoleWrapper);
            game.add("Chet");

            // The game already starts at Junior Developer, the lowest difficulty

            // Get 3 wrong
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
            const game = new Game(new Questioner(), consoleWrapper);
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
            const game = new Game(new Questioner(), consoleWrapper);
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


describe('Game personality passthroughs', () => {
    it('exposes a generic personality profile for mbti', () => {
        const game = new Game(new MBTIQuestioner(), new ConsoleWrapper());
        game.add("Chet");
        game.askQuestion();
        game.answerQuestion(3);

        const profile = game.getPersonalityScores();
        expect(profile).not.toBeNull();
        expect(Object.keys(profile as Record<string, number>)).toContain('EI');
    });

    it('exposes a generic personality type for mbti', () => {
        const game = new Game(new MBTIQuestioner(), new ConsoleWrapper());
        game.add("Chet");
        game.askQuestion();
        game.answerQuestion(3);

        expect(game.getPersonalityType()).toHaveLength(4);
    });

    it('asks nothing until a player has joined', () => {
        // Without a player there is no turn, so the questioner is never
        // reached and nothing is drawn from a pool.
        const game = new Game(new Questioner(), new ConsoleWrapper());

        expect(game.askQuestion()).to.deep.eq(['', [], false]);
        expect(game.getLastQuestionDetails().questionText).to.eq('');
    });

    it('carries the whole question through getLastQuestionDetails', () => {
        const game = new Game(new Questioner(), new ConsoleWrapper());
        game.add("Chet");
        game.askQuestion();

        const details = game.getLastQuestionDetails();

        // Four answers, not six: no questioner reports an answer count of six,
        // so the two extra slots are never populated.
        expect(details.answers).to.have.length(4);
        expect(details.questionText.length).to.be.greaterThan(0);
        expect(details.answers.every(answer => answer !== '')).to.eq(true);
    });

    it('points correctAnswerIndex at the answer the questioner scores as correct', () => {
        const questioner = new Questioner();
        const game = new Game(questioner, new ConsoleWrapper());
        game.add("Chet");
        game.askQuestion();

        // The correct answer is original index 2, wherever the shuffle put it.
        // Answering the reported index must therefore be scored correct.
        const reported = game.getLastQuestionDetails().correctAnswerIndex;

        expect(reported).to.eq(questioner.getCurrentAnswerOrdering().indexOf(2));
        expect(game.answerQuestion(reported).isCorrect).to.eq(true);
    });

    it('reports the questions a sitting needs', () => {
        expect(new Game(new Questioner(), new ConsoleWrapper()).getTotalQuestionsNeeded()).to.eq(10);
        expect(new Game(new MBTIQuestioner(), new ConsoleWrapper()).getTotalQuestionsNeeded()).to.eq(24);
    });

    // Was asserted against the developer bank, which had no setups until
    // QUIZ-100 added them. That made the test a record of one bank's shape
    // rather than of the fallback, so it failed the moment the bank was
    // brought up to standard. The contract is the default on Question.
    it('reports an empty setup for a question that carries none', () => {
        const answers: [string, string, string, string, string, string] =
            ['a', 'b', 'c', 'd', 'e', 'f'];
        const noSetup = new Question('Stem carrying its own scenario.', answers, 100, ['Tag']);

        expect(noSetup.setup()).to.eq('');
        expect(noSetup.tags().length).to.be.greaterThan(0);
    });

    it('reports the setup for a question that carries one', () => {
        const answers: [string, string, string, string, string, string] =
            ['a', 'b', 'c', 'd', 'e', 'f'];
        const withSetup = new Question('What now?', answers, 100, ['Tag'], '', [], 'The scenario.');

        expect(withSetup.setup()).to.eq('The scenario.');
    });
});
