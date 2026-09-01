import {ConsoleWrapper} from "./consoleWrapper.js";
import {Turn} from "./turn.js";
import {DisplayMessages} from "./displayMessages.js";
import {Player} from "./player.js";
import {Question} from "./question.js";
import {Statistics} from "./statistics.js";
import {IQuestioner} from "./questioner-interface.js";
import {PracticeCitation} from "./generated/practice-citations.js";

/**
 * Responsibility: Keeps track of the current game state
 */
export class Game {
    private turn: Turn = new Turn();
    private questioner: IQuestioner;
    private statistics: Statistics = new Statistics();
    private totalQuestionsNeeded: number;

    private console: ConsoleWrapper | typeof console;
    private _displayMessages: DisplayMessages;
    private currentQuestionMmr: number = 100;
    private lastQuestionText: string = '';
    private lastQuestionAnswers: string[] = [];
    private lastCorrectAnswerIndex: number = -1;
    private lastAnswerOrdering: number[] = [];
    private lastQuestionExplanation: string = '';
    private lastQuestionCitations: PracticeCitation[] = [];
    private lastQuestionSetup: string = '';

    constructor(
        questioner: IQuestioner,
        consoleWrapper: ConsoleWrapper | typeof console = console,
        displayMessages: DisplayMessages = new DisplayMessages()
    ) {
        this.questioner = questioner;
        this.console = consoleWrapper;
        this._displayMessages = displayMessages;
        this.totalQuestionsNeeded = questioner.totalQuestionsNeeded;
    }

    public add(name: string): void {
        this.turn.addPlayer(name);
        this.console.log(name + " was added");
        this.console.log(this._displayMessages.displayPlayerNumber(this.turn.numberOfPlayers()));
    }

    public answerQuestion(guess: number): { isCorrect: boolean; partialCredit: number } {
        return this.questioner.answer(guess);
    }

    public wrongAnswer(): void {
        this.console.log('Question was incorrectly answered');

        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) return;

        const mmrBefore = currentPlayer.mmr;
        currentPlayer.deductPenalty(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;

        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(
                currentQuestion.message(),
                this.questioner.getCurrentCategory(),
                currentQuestion.tags(),
                false,
                mmrChange
            );
        }

        this.console.log(this._displayMessages.displayPenaltyMessage(
            currentPlayer.name, currentPlayer.mmr, this.questioner.getCurrentCategory()
        ));

        const r = this.questioner.onAnswerResult(
            currentPlayer.consecutiveCorrect,
            currentPlayer.consecutiveWrong
        );
        if (r.resetCorrect) currentPlayer.consecutiveCorrect = 0;
        if (r.resetWrong) currentPlayer.consecutiveWrong = 0;
    }

    public partialCreditAnswer(creditPercentage: number): void {
        this.console.log('Question was partially answered correctly');

        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) return;

        currentPlayer.consecutiveCorrect++;
        currentPlayer.consecutiveWrong = 0;

        const mmrBefore = currentPlayer.mmr;
        const partialMmr = Math.round(this.currentQuestionMmr * creditPercentage);
        currentPlayer.addPartialCredit(partialMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;

        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(
                currentQuestion.message(),
                this.questioner.getCurrentCategory(),
                currentQuestion.tags(),
                true,
                mmrChange
            );
        }

        this.console.log(`${currentPlayer.name} earned ${partialMmr} MMR (${creditPercentage * 100}% credit). Total MMR: ${currentPlayer.mmr}`);

        const r = this.questioner.onAnswerResult(
            currentPlayer.consecutiveCorrect,
            currentPlayer.consecutiveWrong
        );
        if (r.resetCorrect) currentPlayer.consecutiveCorrect = 0;
        if (r.resetWrong) currentPlayer.consecutiveWrong = 0;
    }

    public correctAnswer(): void {
        this.console.log("Answer was correct!!!!");
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) return;

        const mmrBefore = currentPlayer.mmr;
        currentPlayer.addCorrectAnswer(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;

        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(
                currentQuestion.message(),
                this.questioner.getCurrentCategory(),
                currentQuestion.tags(),
                true,
                mmrChange
            );
        }

        this.console.log(this._displayMessages.displayRewardPlayer(
            currentPlayer.name,
            currentPlayer.correctAnswers,
            currentPlayer.totalQuestionsAnswered,
            currentPlayer.mmr
        ));

        const r = this.questioner.onAnswerResult(
            currentPlayer.consecutiveCorrect,
            currentPlayer.consecutiveWrong
        );
        if (r.resetCorrect) currentPlayer.consecutiveCorrect = 0;
        if (r.resetWrong) currentPlayer.consecutiveWrong = 0;
    }

    public askQuestion(): [string, (string | undefined)[], boolean] {
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return ['', [], false];
        }

        // displayQuestionAndAnswers always answers a seven-slot tuple of
        // strings, empty ones included, so nothing here needs a fallback.
        const question = this.questioner.displayQuestionAndAnswers();
        const category = this.questioner.displayCategory();

        this.currentQuestionMmr = this.questioner.getCurrentQuestionMmr();

        this.lastQuestionText = question[0];
        this.lastQuestionAnswers = [question[1], question[2], question[3], question[4]];
        this.lastAnswerOrdering = this.questioner.getCurrentAnswerOrdering();
        this.lastCorrectAnswerIndex = this.lastAnswerOrdering.indexOf(2);
        this.lastQuestionExplanation = this.questioner.getCurrentQuestion()?.explanation() ?? '';
        this.lastQuestionCitations = this.questioner.getCurrentQuestion()?.citations() ?? [];
        this.lastQuestionSetup = this.questioner.getCurrentQuestion()?.setup() ?? '';

        this.console.log(category);
        this.console.log(question[0]);

        return [category, question, false];
    }

    // Code Smell: middleman - but moving it would be worse
    public rotatePlayer(): void {
        this.turn.rotatePlayer();
    }

    // Code Smell: middleman - but moving it would be worse
    public currentPlayerWon(): boolean {
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) return false;
        return currentPlayer.hasPlayerWon(this.totalQuestionsNeeded);
    }

    public currentPlayer(): Player | undefined {
        return this.turn.retrieveCurrentPlayer();
    }

    public getStatistics(): Statistics {
        return this.statistics;
    }

    /** The tier or dimension the next question comes from. QUIZ-075 stores it. */
    public getCurrentCategory(): string {
        return this.questioner.getCurrentCategory();
    }

    /**
     * Whether the category above is a tier the player climbed to. QUIZ-145.
     *
     * A questioner that draws at random says no, and QUIZ-075 stores nothing:
     * the category is where the dice landed. Anything that does not answer at
     * all adapts, which is what every questioner did before this.
     */
    public adapts(): boolean {
        const questioner = this.questioner as { adapts?: () => boolean };
        return typeof questioner.adapts === 'function' ? questioner.adapts() : true;
    }

    public getCurrentQuestionTags(): string[] {
        return this.questioner.getCurrentQuestionTags();
    }

    public getCurrentQuestionSetup(): string {
        return this.questioner.getCurrentQuestion()?.setup() ?? '';
    }

    /** The question on the table, for a caller that needs the whole of it. */
    public getCurrentQuestion(): Question | undefined {
        return this.questioner.getCurrentQuestion();
    }

    public getLastQuestionDetails(): {
        questionText: string;
        answers: string[];
        correctAnswerIndex: number;
        explanation: string;
        citations: PracticeCitation[];
        setup: string;
    } {
        return {
            questionText: this.lastQuestionText,
            answers: this.lastQuestionAnswers,
            correctAnswerIndex: this.lastCorrectAnswerIndex,
            explanation: this.lastQuestionExplanation,
            citations: this.lastQuestionCitations,
            setup: this.lastQuestionSetup
        };
    }

    public getTotalQuestionsNeeded(): number {
        return this.totalQuestionsNeeded;
    }

    /**
     * The bank the question on the table came from, or null when the sitting
     * draws from one bank and the session already names it. QUIZ-133.
     *
     * Only the role-track sitting answers this, and it must: ten of its
     * questions come from ten different banks, and filing all ten under
     * `backend-developer` credits none of the branches the player just played.
     */
    public getCurrentQuestionerType(): string | null {
        const questioner = this.questioner as { currentQuestionerType?: () => string | null };
        return typeof questioner.currentQuestionerType === 'function'
            ? questioner.currentQuestionerType()
            : null;
    }

    public getPersonalityType(): string {
        return this.questioner.getPersonalityType() ?? '';
    }

    public getPersonalityScores(): Record<string, number> | null {
        return this.questioner.getPersonalityScores();
    }
}
