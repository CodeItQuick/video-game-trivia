import readline from 'node:readline';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {GameRunner} from '../src/game-runner.js';
import {Game} from "../src/game.js";
import {ConsoleWrapper} from "../src/console-wrapper.js";
import {Question} from "../src/question";
import {Questioner} from "../src/questioners/questioner";
import {MBTIQuestioner} from "../src/questioners/mbti-questioner.js";
import {WorkStyleQuestioner} from "../src/questioners/work-style-questioner.js";
import {TieredQuestioner} from "../src/questioners/tiered-questioner.js";
import seniorTesterQuestions from "../src/software-testing-questions/senior-tester.js";
import { sortedCopy } from './support/sorting.js';
import { seededRandom } from './support/random.js';
import {
    answerCorrectly,
    answerWrongly,
    askUntilCited,
    CLIMB_TO_STAFF,
    consoleTyping,
    indicesOtherThan,
    lastCategoryLogged,
    mmrOf,
    prompterOffering,
    questionerScoring,
    takeTurns,
} from "./support/games.js";

/**
A player wins on their tenth answered question.
*/
const QUESTIONS_TO_WIN = 10;

/**
Player.mmr before any answer, domain/src/player.ts:6.
*/
const STARTING_MMR = 2000;

/**
The lowest and highest question MMR in a developer bank.
*/
const JUNIOR_MMR = { min: 40, max: 60 };    // domain/src/dev-questions/junior-developer.ts

const runner = {
    names: [] as string[],
    numPlayers: [] as number[],
    answers: [] as number[],
    promptNames(){
        return runner.names;
    },
    promptNumber(){
        const playerCount = runner.numPlayers.shift();
        return playerCount || 1;
    },
    promptAnswer(){
        const answer = runner.answers.shift();
        return answer || 3;
    },
    promptQuestion() {
        const question = new Question('', ['a', 'b', 'c', 'd', 'e', 'f']);
        return question;
    }
};

describe('Game turns', () => {
    afterEach(() => vi.restoreAllMocks());

    it('plays a three-player game through GameRunner and logs a score', async () => {
        // Seeded, so the draw repeats. An unseeded draw where answer 3 was
        // never correct printed no score line (QUIZ-886).
        const random = seededRandom(1);
        const randomSpy = vi.spyOn(Math, 'random');
        randomSpy.mockImplementation(random);
        const consoleWrapper = new ConsoleWrapper()
        runner.names = ["Dan", "Evan", "Chet"]
        runner.numPlayers = [3];
        runner.answers = [4, 3, 3, 3, 3, 3, 3, 3];

        const [gameRunner, game] = await GameRunner.main({ consoleWrapper, runner });
        await GameRunner.createNewGame(gameRunner, game);
        await takeTurns(game, gameRunner, runner.answers.length);

        const messages = consoleWrapper.getMessages();
        // display-messages.ts:7. The first score line of seed 1. A change to
        // the developer bank changes the draw, and so this line.
        expect(messages).to.include('Evan now has 1/2 correct answers (MMR: 2022.5)');
    });

    it('logs a player that joins, with their player number', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);

        game.add("Chet");

        const messages = consoleWrapper.getMessages();
        expect(messages).to.deep.eq(["Chet was added", "They are player number 1"]);
    });

    it('credits the second player with their own correct answer, at Junior Developer', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.add("Pat");
        game.askQuestion();
        game.correctAnswer();
        game.currentPlayerWon();
        game.rotatePlayer()
        game.askQuestion();

        game.correctAnswer();

        // The last four lines are Pat's turn: category, stem, verdict, score.
        // Each player keeps their own tier, so Pat starts at Junior Developer.
        const messages = consoleWrapper.getMessages();
        const [category, , verdict, score] = messages.slice(-4);
        expect(category).to.eq("The category is Junior Developer");
        expect(verdict).to.eq("Answer was correct!!!!");
        expect(score).to.include("Pat now has 1/1 correct answers");
        expect(score).to.include("MMR:");
    });

    it("logs the MMR lost on the first player's wrong answer, and no one has won", () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.add("Pat");
        game.askQuestion();
        game.wrongAnswer();
        const isWinner = game.currentPlayerWon()

        game.rotatePlayer();

        const messages = consoleWrapper.getMessages();
        const [verdict, penalty] = messages.slice(-2);
        expect(verdict).to.eq("Question was incorrectly answered");
        expect(penalty).to.include("lost");
        expect(penalty).to.include("MMR");
        expect(isWinner).to.eq(false);
    });

    it("logs the MMR lost on the second player's wrong answer, and no one has won", () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet")
        game.add("Pat")
        game.askQuestion();
        game.wrongAnswer();
        game.currentPlayerWon();
        game.rotatePlayer();
        game.askQuestion();
        game.wrongAnswer();
        const isWinner = game.currentPlayerWon()
        game.rotatePlayer();

        const messages = consoleWrapper.getMessages();
        const [verdict, penalty] = messages.slice(-2);
        expect(verdict).to.eq("Question was incorrectly answered");
        expect(penalty).to.include("lost");
        expect(penalty).to.include("MMR");
        expect(isWinner).to.eq(false);
    });

    it('logs the score after a correct answer in a one-player game', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet")
        game.rotatePlayer();
        game.askQuestion();
        game.correctAnswer();

        game.currentPlayerWon();

        const messages = consoleWrapper.getMessages();
        const [verdict, score] = messages.slice(-2);
        expect(verdict).to.eq("Answer was correct!!!!");
        expect(score).to.include("Chet now has 1/1 correct answers");
        expect(score).to.include("MMR:");
    });

    it("logs the second player's score after their correct answer, and no one has won", () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet")
        game.add("Pat")
        game.askQuestion();
        game.wrongAnswer();
        game.rotatePlayer();
        game.askQuestion();

        game.correctAnswer();
        const isWinner = game.currentPlayerWon()

        const messages = consoleWrapper.getMessages();
        const [verdict, score] = messages.slice(-2);
        expect(verdict).to.eq("Answer was correct!!!!");
        expect(score).to.include("Pat now has 1/1 correct answers");
        expect(score).to.include("MMR:");
        expect(isWinner).to.eq(false);
    });

    it('ends a one-player game on the tenth answer, right or wrong', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        answerCorrectly(game, 7);
        const answersLeft = QUESTIONS_TO_WIN - 7;
        answerWrongly(game, answersLeft);

        const isWinner = game.currentPlayerWon();
        expect(isWinner).to.eq(true);
    });
});

describe('Questioner answer display', () => {
    it("shows the current question's four answers in slots 1 to 4, and leaves slots 5 and 6 empty", () => {
        const questioner = new Questioner();

        const shown = questioner.displayQuestionAndAnswers();
        const current = questioner.getCurrentQuestion()!;
        // A developer question fills slots a, b, c and e, and leaves d empty.
        const slots = [0, 1, 2, 3, 4, 5];
        const answers = slots.map(index => current.answer(index));
        const offered = answers.filter(answer => answer !== '');

        expect(shown).to.have.length(7);
        const answerSlots = shown.slice(1, 5);
        expect(answerSlots).to.have.members(offered);
        const emptySlots = shown.slice(5);
        expect(emptySlots).to.deep.eq(['', '']);
    })
    it('scores the shown position of original answer c as correct, with full credit', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers();
        const ordering = questioner.getCurrentAnswerOrdering();
        const correctIndex = ordering.indexOf(2);
        const answer = questioner.answer(correctIndex);
        expect(answer.isCorrect).to.eq(true);
        expect(answer.partialCredit).to.eq(1);
    })
    it('scores the shown position of original answer a as wrong, with no credit', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers();
        const ordering = questioner.getCurrentAnswerOrdering();
        const wrongIndex = ordering.indexOf(0);
        const answer = questioner.answer(wrongIndex);
        expect(answer.isCorrect).to.eq(false);
        expect(answer.partialCredit).to.eq(0);
    })
    it('gives no partial credit: every answer but c scores zero', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers();
        const ordering = questioner.getCurrentAnswerOrdering();
        const correctIndex = ordering.indexOf(2);
        const wrongGuesses = indicesOtherThan(correctIndex, 4);

        const scored = wrongGuesses.map(guess => {
            const answer = questioner.answer(guess);
            return { guess, isCorrect: answer.isCorrect, partialCredit: answer.partialCredit };
        });

        // One assertion over all three, so a failure names the guess that
        // scored rather than stopping at the first.
        const noCreditForEach = wrongGuesses.map(guess => ({ guess, isCorrect: false, partialCredit: 0 }));
        expect(scored).to.deep.eq(noCreditForEach);
    })
});

describe('Game question details', () => {
    it('getLastQuestionDetails() exposes the explanation slot for the asked question', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        const { explanation } = game.getLastQuestionDetails();
        const askedQuestion = questioner.getCurrentQuestion()!;
        const askedExplanation = askedQuestion.explanation();
        expect(explanation).to.eq(askedExplanation);
    })
    it('getLastQuestionDetails() exposes a citations array even when the bank has none', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        // dev-questions is in no ledger, so this is the empty case the UI must
        // treat as normal rather than as a missing field.
        const { citations } = game.getLastQuestionDetails();
        expect(citations).to.deep.eq([]);
    })
    // ADR 0006 and QUIZ-1207. The id is a key and the intent is for the author, so neither is a field of the payload.
    it('getLastQuestionDetails() has no field for the id or the intent of the bank question', () => {
        const intent = {
            learningObjective: 'Name the cause of a test that fails only inside the suite',
            assessmentType: 'diagnosis',
            intendedAudience: 'a junior tester',
            requiredKnowledge: [],
            essentialContext: [],
            evidenceClaimIds: [],
        };
        const bank = [{ question: 'Q?', a: 'w1', b: 'w2', c: 'right', e: 'w3', id: 'kept-key', intent }];
        const questioner = new TieredQuestioner(bank, bank, bank, bank, {easy: 'Easy', medium: 'Medium', hard: 'Hard', extreme: 'Extreme'});
        const game = new Game(questioner, new ConsoleWrapper());
        game.add("Chet");
        game.askQuestion();

        const fields = Object.keys(game.getLastQuestionDetails());

        expect(fields).toEqual(['questionText', 'answers', 'correctAnswerIndex', 'explanation', 'citations', 'setup']);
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
});

describe('Game MMR', () => {
    it('adds the MMR of a Junior question, 40 to 60, for a correct answer', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        game.correctAnswer();

        const gain = mmrOf(game) - STARTING_MMR;

        expect(gain).to.be.at.least(JUNIOR_MMR.min);
        expect(gain).to.be.at.most(JUNIOR_MMR.max);
    });

    it('takes half the MMR of a Junior question, 20 to 30, for a wrong answer', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        game.wrongAnswer();

        // Player.deductPenalty takes half of the question MMR, domain/src/player.ts:34.
        const loss = STARTING_MMR - mmrOf(game);

        expect(loss).to.be.at.least(20);
        expect(loss).to.be.at.most(30);
    });

    it('awards more for a Mid-Level question than for a Junior one', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        const startingMmr = mmrOf(game);

        // The first correct answer is at Junior Developer, the starting tier.
        answerCorrectly(game, 1);
        const mmrAfterJunior = mmrOf(game);
        const juniorGain = mmrAfterJunior - startingMmr;

        // Two more correct climb to Mid-Level Developer.
        answerCorrectly(game, 2);
        const mmrAfterMid = mmrOf(game);
        const midGain = mmrAfterMid - mmrAfterJunior;

        expect(midGain).to.be.greaterThan(juniorGain);
    });

    it('adds up the MMR of two Junior questions and one Mid-Level question', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.rotatePlayer();

        // Two correct at Junior Developer climb the tier, so the third is Mid-Level.
        answerCorrectly(game, 3);

        const gain = mmrOf(game) - STARTING_MMR;

        // Two Junior at 40 to 60 and one Mid-Level at 145 to 185.
        expect(gain).to.be.at.least(225);
        expect(gain).to.be.at.most(305);
    });

    it('counts only the correct answers, apart from the MMR', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.rotatePlayer();

        const currentPlayer = game.currentPlayer();

        game.askQuestion();
        game.correctAnswer();
        game.askQuestion();
        game.correctAnswer();
        game.askQuestion();
        game.wrongAnswer();

        expect(currentPlayer?.correctAnswers).to.eq(2);

        // The 2 correct answers are Junior. They also climb the tier, so the
        // wrong one is Mid-Level and costs half.
        // 2000, plus two Junior at 40 to 60, less half of one Mid-Level at 145 to 185.
        expect(currentPlayer?.mmr).to.be.at.least(1987.5);
        expect(currentPlayer?.mmr).to.be.at.most(2047.5);
    });

    it('awards a Staff Developer question its higher MMR', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        answerCorrectly(game, CLIMB_TO_STAFF);
        const mmrAtStaff = mmrOf(game);

        answerCorrectly(game, 1);

        const staffGain = mmrOf(game) - mmrAtStaff;

        expect(staffGain).to.be.at.least(350);
        expect(staffGain).to.be.at.most(385);
    });

    it('takes MMR and credits no correct answer for a wrong guess', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        const startingMmr = mmrOf(game);

        game.askQuestion();
        const correctIndex = game.getLastQuestionDetails().correctAnswerIndex;
        const [wrongGuess] = indicesOtherThan(correctIndex, 4);
        const result = game.answerQuestion(wrongGuess as number);

        expect(result.isCorrect).to.eq(false);
        expect(result.partialCredit).to.eq(0);

        game.wrongAnswer();
        const player = game.currentPlayer();

        const mmr = mmrOf(game);
        expect(mmr).to.be.lessThan(startingMmr);
        expect(player?.correctAnswers).to.eq(0);
        expect(player?.totalQuestionsAnswered).to.eq(1);
    });
});

describe('Game adaptive difficulty', () => {
    it('starts at Junior Developer', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();

        const category = lastCategoryLogged(consoleWrapper);
        expect(category).to.eq("The category is Junior Developer");
    });

    it('moves up one level after two correct answers in a row', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        answerCorrectly(game, 2);
        game.askQuestion();

        const category = lastCategoryLogged(consoleWrapper);
        expect(category).to.eq("The category is Mid-Level Developer");
    });

    it('moves down one level after three wrong answers in a row', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        // Climb to Mid-Level Developer first.
        answerCorrectly(game, 2);
        answerWrongly(game, 3);
        game.askQuestion();

        const category = lastCategoryLogged(consoleWrapper);
        expect(category).to.eq("The category is Junior Developer");
    });

    it('stays at the same level with mixed results', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        // No two correct and no three wrong in a row.
        answerCorrectly(game, 1);
        answerWrongly(game, 1);
        answerCorrectly(game, 1);
        game.askQuestion();

        const category = lastCategoryLogged(consoleWrapper);
        expect(category).to.eq("The category is Junior Developer");
    });

    it('does not move up past Staff Developer', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        answerCorrectly(game, CLIMB_TO_STAFF);
        answerCorrectly(game, 2);
        game.askQuestion();

        const category = lastCategoryLogged(consoleWrapper);
        expect(category).to.eq("The category is Staff Developer");
    });

    it('does not move down past Junior Developer', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        // The game starts at Junior Developer, the lowest tier.
        answerWrongly(game, 3);
        game.askQuestion();

        const category = lastCategoryLogged(consoleWrapper);
        expect(category).to.eq("The category is Junior Developer");
    });

    it('resets the correct streak after it moves up', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        const currentPlayer = game.currentPlayer();

        answerCorrectly(game, 2);

        expect(currentPlayer?.consecutiveCorrect).to.eq(0);
    });

    it('resets the wrong streak after it moves down', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        const currentPlayer = game.currentPlayer();

        answerWrongly(game, 3);

        expect(currentPlayer?.consecutiveWrong).to.eq(0);
    });
});


describe('Game personality passthroughs', () => {
    it('exposes a generic personality profile for mbti', () => {
        const questioner = new MBTIQuestioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        game.answerQuestion(3);

        // The first MBTI question is Extraversion, and Mostly Agree weighs 3:
        // selectNextCategory and answerScores in mbti-questioner.ts.
        const personalityScores = game.getPersonalityScores();
        expect(personalityScores).toEqual({ EI: 3, NS: 0, TF: 0, JP: 0 });
    });

    it('exposes a generic personality type for mbti', () => {
        const questioner = new MBTIQuestioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        game.answerQuestion(3);

        const personalityType = game.getPersonalityType();
        expect(personalityType).toHaveLength(4);
    });

    it('asks nothing until a player has joined', () => {
        // Without a player there is no turn, so the questioner is never
        // reached and nothing is drawn from a pool.
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);

        const asked = game.askQuestion();
        expect(asked).to.deep.eq(['', [], false]);
        const { questionText } = game.getLastQuestionDetails();
        expect(questionText).to.eq('');
    });

    it('carries the whole question through getLastQuestionDetails', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();

        const details = game.getLastQuestionDetails();

        // Four answers, not six: no questioner reports an answer count of six,
        // so the two extra slots are never populated.
        expect(details.answers).to.have.length(4);
        expect(details.questionText.length).to.be.greaterThan(0);
        const blanks = details.answers.filter(answer => answer === '');
        expect(blanks).to.deep.equal([]);
    });

    it('points correctAnswerIndex at the answer the questioner scores as correct', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();

        // The correct answer is original index 2, wherever the shuffle put it.
        // Answering the reported index must therefore be scored correct.
        const reported = game.getLastQuestionDetails().correctAnswerIndex;

        const ordering = questioner.getCurrentAnswerOrdering();
        const scoredIndex = ordering.indexOf(2);
        expect(reported).to.eq(scoredIndex);
        const { isCorrect } = game.answerQuestion(reported);
        expect(isCorrect).to.eq(true);
    });

    it('reports the questions a sitting needs', () => {
        const developerQuestioner = new Questioner();
        const developerConsole = new ConsoleWrapper();
        const developerGame = new Game(developerQuestioner, developerConsole);
        const mbtiQuestioner = new MBTIQuestioner();
        const mbtiConsole = new ConsoleWrapper();
        const mbtiGame = new Game(mbtiQuestioner, mbtiConsole);

        const developerQuestions = developerGame.getTotalQuestionsNeeded();
        const mbtiQuestions = mbtiGame.getTotalQuestionsNeeded();
        expect(developerQuestions).to.eq(10);
        expect(mbtiQuestions).to.eq(24);
    });

    // Was asserted against the developer bank, which had no setups until
    // QUIZ-100 added them. That made the test a record of one bank's shape
    // rather than of the fallback, so it failed the moment the bank was
    // brought up to standard. The contract is the default on Question.
    it('reports an empty setup for a question that carries none', () => {
        const answers: [string, string, string, string, string, string] =
            ['a', 'b', 'c', 'd', 'e', 'f'];
        const noSetup = new Question('Stem carrying its own scenario.', answers, 100, ['Tag']);

        const setup = noSetup.setup();
        expect(setup).to.eq('');
        const tagCount = noSetup.tags().length;
        expect(tagCount).to.be.greaterThan(0);
    });

    it('reports the setup for a question that carries one', () => {
        const answers: [string, string, string, string, string, string] =
            ['a', 'b', 'c', 'd', 'e', 'f'];
        const withSetup = new Question('What now?', answers, 100, ['Tag'], '', [], 'The scenario.');

        const setup = withSetup.setup();
        expect(setup).to.eq('The scenario.');
    });
});

describe('Game without a player', () => {
    // Every scoring path reads the current player first and returns when there
    // is none. app.js can reach these: a session exists from the moment a quiz
    // tile is clicked, and the name arrives one request later.

    it('scores nothing when a correct answer arrives before a player joins', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);

        game.correctAnswer();

        const statistics = game.getStatistics();
        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).to.eq(0);
        const player = game.currentPlayer();
        expect(player).to.eq(undefined);
    });

    it('scores nothing when a wrong answer arrives before a player joins', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);

        game.wrongAnswer();

        const statistics = game.getStatistics();
        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).to.eq(0);
    });

    it('scores nothing when partial credit arrives before a player joins', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);

        game.partialCreditAnswer(0.5);

        const statistics = game.getStatistics();
        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).to.eq(0);
    });

    it('reports no winner when there is no player to win', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);

        const hasWon = game.currentPlayerWon();
        expect(hasWon).to.eq(false);
    });
});

describe('Game partial credit', () => {
    // The Likert quizzes score every answer through this path, so it carries
    // the whole of a survey's MMR and statistics.
    afterEach(() => vi.restoreAllMocks());

    it('awards the question MMR in proportion to the credit', () => {
        // Seeded, so the drawn question and its MMR repeat.
        const random = seededRandom(1);
        const randomSpy = vi.spyOn(Math, 'random');
        randomSpy.mockImplementation(random);
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        const before = mmrOf(game);
        const worth = questioner.getCurrentQuestionMmr();

        game.partialCreditAnswer(0.5);

        const gain = mmrOf(game) - before;
        expect(worth).to.eq(50);
        expect(gain).to.eq(25);
    });

    it('rounds a share that does not divide evenly', () => {
        // Seeded, so the drawn question and its MMR repeat.
        const random = seededRandom(1);
        const randomSpy = vi.spyOn(Math, 'random');
        randomSpy.mockImplementation(random);
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        const before = mmrOf(game);
        const worth = questioner.getCurrentQuestionMmr();

        game.partialCreditAnswer(0.333);

        // A third of 50 is 16.65: rounding gives 17, where flooring gives 16.
        const gain = mmrOf(game) - before;
        expect(worth).to.eq(50);
        expect(gain).to.eq(17);
    });

    it('records the attempt as correct', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();

        game.partialCreditAnswer(0.5);

        const statistics = game.getStatistics();
        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).to.eq(1);
        const correctAnswers = statistics.getCorrectAnswers();
        expect(correctAnswers).to.eq(1);
    });

    it('counts toward the streak that climbs a tier', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        game.partialCreditAnswer(0.5);
        game.askQuestion();
        game.partialCreditAnswer(0.5);
        game.askQuestion();

        const [category] = game.askQuestion();
        expect(category).to.eq('The category is Mid-Level Developer');
    });

    it('says what the player earned', () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();

        game.partialCreditAnswer(0.5);

        // game.ts:111. The MMR depends on the question drawn.
        const messages = consoleWrapper.getMessages();
        const printed = messages.join('\n');
        expect(printed).to.match(/Chet earned \d+ MMR \(50% credit\)\. Total MMR: \d+/);
    });
});

describe('Game statistics recording', () => {
    it('records nothing when no question was asked', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        game.correctAnswer();

        // The questioner holds no current question, so there is nothing to
        // record against. The player still scores.
        const statistics = game.getStatistics();
        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).to.eq(0);
        const mmr = mmrOf(game);
        expect(mmr).to.be.greaterThan(2000);
    });

    it('records the asked question against its tags', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        const tags = game.getCurrentQuestionTags();

        game.correctAnswer();

        const statistics = game.getStatistics();
        const tagPerformance = statistics.getTagPerformance();
        const recorded = tagPerformance.map(entry => entry.tag);
        const byRecordedOrder = (a: string, b: string) => recorded.indexOf(a) - recorded.indexOf(b);
        const askedTagsInRecordedOrder = sortedCopy(tags, byRecordedOrder);
        expect(recorded).to.deep.eq(askedTagsInRecordedOrder);
        expect(recorded.length).to.be.greaterThan(0);
    });

    it('records the difficulty the question was drawn from', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();

        game.wrongAnswer();

        const statistics = game.getStatistics();
        const breakdown = statistics.getDifficultyBreakdown();
        const difficulties = Object.keys(breakdown);
        expect(difficulties).to.deep.eq(['easy']);
    });
});

describe('Game passthroughs to the questioner', () => {
    it('reports no tags before a question is asked', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);

        const tags = game.getCurrentQuestionTags();
        expect(tags).to.deep.eq([]);
    });

    it('reports an empty setup before a question is asked', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);

        const setup = game.getCurrentQuestionSetup();
        expect(setup).to.eq('');
    });

    it('reports the setup of the asked question', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();

        const setup = game.getCurrentQuestionSetup();
        const details = game.getLastQuestionDetails();
        expect(setup).to.eq(details.setup);
    });

    it('has no personality result for a tiered quiz', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);

        const personalityType = game.getPersonalityType();
        expect(personalityType).to.eq('');
        const personalityScores = game.getPersonalityScores();
        expect(personalityScores).toBeUndefined();
    });

    it('hands the turn to the next player', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.add("Dan");

        game.rotatePlayer();

        const playerName = game.currentPlayer()?.name;
        expect(playerName).to.eq("Dan");
    });
});

describe('Game before a question is asked', () => {
    it('reports empty question details', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        const details = game.getLastQuestionDetails();

        expect(details.questionText).to.eq('');
        expect(details.answers).to.deep.eq([]);
        expect(details.correctAnswerIndex).to.eq(-1);
        expect(details.explanation).to.eq('');
        expect(details.citations).to.deep.eq([]);
        expect(details.setup).to.eq('');
    });

    it('records no attempt for a wrong answer', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        game.wrongAnswer();

        const statistics = game.getStatistics();
        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).to.eq(0);
    });

    it('records no attempt for partial credit', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        game.partialCreditAnswer(0.5);

        const statistics = game.getStatistics();
        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).to.eq(0);
    });
});

describe('Game MMR change recording', () => {
    // The statistics carry the change, not the total, so a sign error here
    // reports a gain for every penalty.

    it('records a correct answer as a gain', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        const before = mmrOf(game);

        game.correctAnswer();

        const statistics = game.getStatistics();
        const mmrGained = statistics.getTotalMmrGained();
        const mmrChange = mmrOf(game) - before;
        expect(mmrGained).to.eq(mmrChange);
        expect(mmrGained).to.be.greaterThan(0);
    });

    it('records a wrong answer as a loss', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        const before = mmrOf(game);

        game.wrongAnswer();

        const statistics = game.getStatistics();
        const mmrGained = statistics.getTotalMmrGained();
        const mmrChange = mmrOf(game) - before;
        expect(mmrGained).to.eq(mmrChange);
        expect(mmrGained).to.be.lessThan(0);
    });

    it('records partial credit as a gain', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();
        const before = mmrOf(game);

        game.partialCreditAnswer(0.5);

        const statistics = game.getStatistics();
        const mmrGained = statistics.getTotalMmrGained();
        const mmrChange = mmrOf(game) - before;
        expect(mmrGained).to.eq(mmrChange);
    });

    it('counts a wrong answer as incorrect', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();

        game.wrongAnswer();

        const statistics = game.getStatistics();
        const incorrectAnswers = statistics.getIncorrectAnswers();
        expect(incorrectAnswers).to.eq(1);
        const correctAnswers = statistics.getCorrectAnswers();
        expect(correctAnswers).to.eq(0);
        const accuracyRate = statistics.getAccuracyRate();
        expect(accuracyRate).to.eq(0);
    });

    it('counts a correct answer as correct', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.askQuestion();

        game.correctAnswer();

        const statistics = game.getStatistics();
        const correctAnswers = statistics.getCorrectAnswers();
        expect(correctAnswers).to.eq(1);
        const incorrectAnswers = statistics.getIncorrectAnswers();
        expect(incorrectAnswers).to.eq(0);
        const accuracyRate = statistics.getAccuracyRate();
        expect(accuracyRate).to.eq(100);
    });
});

describe('Game streak resets', () => {
    // The questioner decides when a streak has done its work, and the Game
    // clears the counter. Without the reset the next answer climbs again.

    it('needs two more correct answers to climb a second tier', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        answerCorrectly(game, 2);

        game.askQuestion();
        game.correctAnswer();

        // Three correct in a row: the counter reset at two, so this is one.
        const [category] = game.askQuestion();
        expect(category).to.eq('The category is Mid-Level Developer');
    });

    it('climbs again on the fourth correct answer', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        answerCorrectly(game, 4);

        const [category] = game.askQuestion();
        expect(category).to.eq('The category is Senior Developer');
    });

    it('needs three more wrong answers to fall a second tier', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        answerCorrectly(game, CLIMB_TO_STAFF);
        answerWrongly(game, 4);

        const [category] = game.askQuestion();
        expect(category).to.eq('The category is Senior Developer');
    });

    it('clears the wrong streak when a correct answer lands', () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        answerCorrectly(game, 2);
        answerWrongly(game, 2);
        answerCorrectly(game, 1);
        answerWrongly(game, 2);

        // Four wrong answers in total, but never three in a row.
        const [category] = game.askQuestion();
        expect(category).to.eq('The category is Mid-Level Developer');
    });
});

describe('GameRunner turn loop', () => {
    // The loop reads an answer from the prompter, then routes it to one of the
    // three scoring paths. The correct and wrong paths are exercised above
    // through Game; these two cover what only the loop decides.

    it('routes an answer worth partial credit to the partial credit path', async () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = new WorkStyleQuestioner();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        const prompter = prompterOffering([2]);
        await GameRunner.takeTurnsIn(game, prompter);

        const messages = consoleWrapper.getMessages();
        expect(messages).to.include('Question was partially answered correctly');
        expect(messages).to.not.include('Question was incorrectly answered');
    });

    it('stops the game when the prompter offers no answer', async () => {
        const questioner = new Questioner();
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");

        const prompter = prompterOffering([]);
        const isWinner = await GameRunner.takeTurnsIn(game, prompter);

        expect(isWinner).to.eq(false);
        const statistics = game.getStatistics();
        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).to.eq(0);
    });

    it('penalises an answer that earns no credit', async () => {
        const consoleWrapper = new ConsoleWrapper();
        const questioner = questionerScoring({ isCorrect: false, partialCredit: 0 });
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        const before = mmrOf(game);

        const prompter = prompterOffering([1]);
        await GameRunner.takeTurnsIn(game, prompter);

        const messages = consoleWrapper.getMessages();
        expect(messages).to.include('Question was incorrectly answered');
        const mmr = mmrOf(game);
        expect(mmr).to.be.lessThan(before);
    });

    it('passes play to the next player after a turn that does not win', async () => {
        const questioner = questionerScoring({ isCorrect: true, partialCredit: 1 });
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.add("Pat");

        const prompter = prompterOffering([1]);
        await GameRunner.takeTurnsIn(game, prompter);

        const playerName = game.currentPlayer()?.name;
        expect(playerName).to.eq("Pat");
    });

    it('keeps the winner as the current player', async () => {
        const questioner = questionerScoring({ isCorrect: true, partialCredit: 1 });
        const consoleWrapper = new ConsoleWrapper();
        const game = new Game(questioner, consoleWrapper);
        game.add("Chet");
        game.add("Pat");
        const answersBeforeWin = QUESTIONS_TO_WIN - 1;
        answerCorrectly(game, answersBeforeWin);

        const prompter = prompterOffering([1]);
        const isWinner = await GameRunner.takeTurnsIn(game, prompter);

        expect(isWinner).to.eq(true);
        const playerName = game.currentPlayer()?.name;
        expect(playerName).to.eq("Chet");
    });
});

describe('GameRunner console prompts', () => {
    // The player types a string. A prompt asks again until the string is a
    // number in range, and it returns that number (QUIZ-874).
    afterEach(() => vi.restoreAllMocks());

    it('asks for the answer again after a typed answer that is not a number', async () => {
        const asked: string[] = [];
        const typist = consoleTyping(['abc', '2'], asked);
        const createInterface = vi.spyOn(readline, 'createInterface');
        createInterface.mockImplementation(() => typist);
        const consoleWrapper = new ConsoleWrapper();
        const [prompter] = await GameRunner.main({ consoleWrapper });

        await prompter.promptAnswer(0, 4, 'answer');

        expect(asked).to.deep.eq([
            'Which answers do you pick? from 0 to 4 supported: ',
            'Which answers do you pick? from 0 to 4 supported: ',
        ]);
    });

    it('returns the typed answer as a number', async () => {
        const typist = consoleTyping(['2'], []);
        const createInterface = vi.spyOn(readline, 'createInterface');
        createInterface.mockImplementation(() => typist);
        const consoleWrapper = new ConsoleWrapper();
        const [prompter] = await GameRunner.main({ consoleWrapper });

        const answer = await prompter.promptAnswer(0, 4, 'answer');

        expect(answer).to.eq(2);
    });

    it('returns the player count as a number after a typed count that is not a number', async () => {
        const typist = consoleTyping(['abc', '3'], []);
        const createInterface = vi.spyOn(readline, 'createInterface');
        createInterface.mockImplementation(() => typist);
        const consoleWrapper = new ConsoleWrapper();
        const [prompter] = await GameRunner.main({ consoleWrapper });

        const playerCount = await prompter.promptNumber(0, 4, 'player');

        expect(playerCount).to.eq(3);
    });
});
