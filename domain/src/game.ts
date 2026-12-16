import {ConsoleWrapper} from "./console-wrapper.js";
import {Turn} from "./turn.js";
import {DisplayMessages} from "./display-messages.js";
import {Player} from "./player.js";
import {Question} from "./question.js";
import {Statistics} from "./statistics.js";
import {IQuestioner} from "./questioners/questioner-interface.js";
import {PracticeCitation} from "./generated/practice-citations.js";

/**
Responsibility: Keeps track of the current game state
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
        const addedMessage = name + " was added";
        this.console.log(addedMessage);
        const playerCount = this.turn.numberOfPlayers();
        const playerNumberMessage = this._displayMessages.displayPlayerNumber(playerCount);
        this.console.log(playerNumberMessage);
    }

    public answerQuestion(guess: number): { isCorrect: boolean; partialCredit: number } {
        const answerResult = this.questioner.answer(guess);
        return answerResult;
    }

    public wrongAnswer(): void {
        this.console.log('Question was incorrectly answered');

        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {return;}

        const mmrBefore = currentPlayer.mmr;
        currentPlayer.deductPenalty(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;

        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            const questionText = currentQuestion.message();
            const questionCategory = this.questioner.getCurrentCategory();
            const questionTags = currentQuestion.tags();
            this.statistics.recordAttempt(
                questionText,
                questionCategory,
                questionTags,
                false,
                mmrChange,
                this.currentQuestionMmr
            );
        }

        const penaltyCategory = this.questioner.getCurrentCategory();
        const penaltyMessage = this._displayMessages.displayPenaltyMessage(
            currentPlayer.name, currentPlayer.mmr, penaltyCategory
        );
        this.console.log(penaltyMessage);

        const r = this.questioner.onAnswerResult(
            currentPlayer.consecutiveCorrect,
            currentPlayer.consecutiveWrong
        );
        if (r.resetCorrect) {currentPlayer.consecutiveCorrect = 0;}
        if (r.resetWrong) {currentPlayer.consecutiveWrong = 0;}
    }

    public partialCreditAnswer(creditPercentage: number): void {
        this.console.log('Question was partially answered correctly');

        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {return;}

        currentPlayer.consecutiveCorrect++;
        currentPlayer.consecutiveWrong = 0;

        const mmrBefore = currentPlayer.mmr;
        const unroundedPartialMmr = this.currentQuestionMmr * creditPercentage;
        const partialMmr = Math.round(unroundedPartialMmr);
        currentPlayer.addPartialCredit(partialMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;

        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            const questionText = currentQuestion.message();
            const questionCategory = this.questioner.getCurrentCategory();
            const questionTags = currentQuestion.tags();
            this.statistics.recordAttempt(
                questionText,
                questionCategory,
                questionTags,
                true,
                mmrChange,
                this.currentQuestionMmr
            );
        }

        const partialCreditMessage = `${currentPlayer.name} earned ${partialMmr} MMR (${creditPercentage * 100}% credit). Total MMR: ${currentPlayer.mmr}`;
        this.console.log(partialCreditMessage);

        const r = this.questioner.onAnswerResult(
            currentPlayer.consecutiveCorrect,
            currentPlayer.consecutiveWrong
        );
        if (r.resetCorrect) {currentPlayer.consecutiveCorrect = 0;}
        if (r.resetWrong) {currentPlayer.consecutiveWrong = 0;}
    }

    public correctAnswer(): void {
        this.console.log("Answer was correct!!!!");
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {return;}

        const mmrBefore = currentPlayer.mmr;
        currentPlayer.addCorrectAnswer(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;

        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            const questionText = currentQuestion.message();
            const questionCategory = this.questioner.getCurrentCategory();
            const questionTags = currentQuestion.tags();
            this.statistics.recordAttempt(
                questionText,
                questionCategory,
                questionTags,
                true,
                mmrChange,
                this.currentQuestionMmr
            );
        }

        const rewardMessage = this._displayMessages.displayRewardPlayer(
            currentPlayer.name,
            currentPlayer.correctAnswers,
            currentPlayer.totalQuestionsAnswered,
            currentPlayer.mmr
        );
        this.console.log(rewardMessage);

        const r = this.questioner.onAnswerResult(
            currentPlayer.consecutiveCorrect,
            currentPlayer.consecutiveWrong
        );
        if (r.resetCorrect) {currentPlayer.consecutiveCorrect = 0;}
        if (r.resetWrong) {currentPlayer.consecutiveWrong = 0;}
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
        const currentQuestion = this.questioner.getCurrentQuestion();
        this.lastQuestionExplanation = currentQuestion?.explanation() ?? '';
        this.lastQuestionCitations = currentQuestion?.citations() ?? [];
        this.lastQuestionSetup = currentQuestion?.setup() ?? '';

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
        if (currentPlayer === undefined) {
            return false;
        }
        const hasWon = currentPlayer.hasPlayerWon(this.totalQuestionsNeeded);
        return hasWon;
    }

    public currentPlayer(): Player | undefined {
        const player = this.turn.retrieveCurrentPlayer();
        return player;
    }

    public getStatistics(): Statistics {
        return this.statistics;
    }

    /**
    The tier or dimension the next question comes from. QUIZ-075 stores it.
    */
    public getCurrentCategory(): string {
        const category = this.questioner.getCurrentCategory();
        return category;
    }

    public getCurrentQuestionTags(): string[] {
        const tags = this.questioner.getCurrentQuestionTags();
        return tags;
    }

    public getCurrentQuestionSetup(): string {
        const currentQuestion = this.questioner.getCurrentQuestion();
        const setup = currentQuestion?.setup();
        return setup ?? '';
    }

    /**
    The question on the table, for a caller that needs the whole of it.
    */
    public getCurrentQuestion(): Question | undefined {
        const question = this.questioner.getCurrentQuestion();
        return question;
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
    The bank the question on the table came from, or undefined when the sitting
    draws from one bank and the session already names it. QUIZ-133.
    
    Only the role-track sitting answers this, and it must: ten of its
    questions come from ten different banks, and filing all ten under
    `backend-developer` credits none of the branches the player just played.
    */
    public getCurrentQuestionerType(): string | undefined {
        const questioner = this.questioner as { currentQuestionerType?: () => string | undefined };
        if (typeof questioner.currentQuestionerType !== 'function') {
            return undefined;
        }
        const questionerType = questioner.currentQuestionerType();
        return questionerType;
    }

    public getPersonalityType(): string {
        const personalityType = this.questioner.getPersonalityType();
        return personalityType ?? '';
    }

    public getPersonalityScores(): Record<string, number> | undefined {
        const personalityScores = this.questioner.getPersonalityScores();
        return personalityScores;
    }
}
