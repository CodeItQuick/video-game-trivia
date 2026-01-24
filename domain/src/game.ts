import {ConsoleWrapper} from "./consoleWrapper.js";
import {Turn} from "./turn.js";
import {Questioner} from "./questioner.js";
import {DisplayMessages} from "./displayMessages.js";
import {Player} from "./player";

/**
 * Responsibility: Keeps track of the current game state
 */
export class Game {
    private turn: Turn = new Turn();
    private questioner: Questioner = new Questioner();

    private console: ConsoleWrapper | typeof console;
    private _displayMessages: DisplayMessages;
    private currentQuestionDifficulty: 'easy' | 'medium' | 'hard' | 'extreme' = 'easy';
    private penaltyBoxEnabled: boolean;

    constructor(consoleWrapper: ConsoleWrapper | typeof console = console, displayMessages: DisplayMessages = new DisplayMessages(), enablePenaltyBox: boolean = true) {
        this.console = consoleWrapper;
        this._displayMessages = displayMessages;
        this.penaltyBoxEnabled = enablePenaltyBox;
    }

    public add(name: string): void {
        this.turn.addPlayer(name);

        this.console.log(name + " was added");
        this.console.log(this._displayMessages.displayPlayerNumber(this.turn.numberOfPlayers()));
    }



    public movePlayer(roll: number): void {
        this.console.log(this._displayMessages.displayRollPlayerMessage(roll));
        const currentPlayer = this.turn.retrieveCurrentPlayer();

        if (currentPlayer === undefined) {
            return;
        }
        currentPlayer?.movePlayer(roll);

        this.console.log(this._displayMessages.displayPlayerLocation(currentPlayer.name, currentPlayer.place));
    }

    public answerQuestion(guess: number): boolean {
        return this.questioner.answer(guess);
    }


    public wrongAnswer(): void {
        this.console.log('Question was incorrectly answered');

        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }

        // Deduct penalty MMR (25% of what they would have earned)
        currentPlayer.deductPenalty(this.currentQuestionDifficulty);
        this.console.log(this._displayMessages.displayPenaltyMessage(currentPlayer.name, currentPlayer.mmr, this.currentQuestionDifficulty));

        if (!this.penaltyBoxEnabled) {
            return;
        }

        // it seems confusing to make this a method on Player class?
        currentPlayer.inPenaltyBox = true;

        this.console.log(this._displayMessages.displayPutPlayerInBox(currentPlayer.name));
    }

    public correctAnswer(): void {
        this.console.log("Answer was correct!!!!");
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        currentPlayer.addCorrectAnswer(this.currentQuestionDifficulty);

        this.console.log(this._displayMessages.displayRewardPlayer(currentPlayer.name, currentPlayer.correctAnswers, currentPlayer.mmr));
    }


    public askQuestion(): [string, (string | undefined)[], boolean] {
        let currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return ['', [], false];
        }
        const playerBoardPosition = currentPlayer.place;

        // Set current question difficulty based on board position
        if (playerBoardPosition % 4 === 0) {
            this.currentQuestionDifficulty = 'easy';
        } else if (playerBoardPosition % 4 === 1) {
            this.currentQuestionDifficulty = 'medium';
        } else if (playerBoardPosition % 4 === 2) {
            this.currentQuestionDifficulty = 'hard';
        } else if (playerBoardPosition % 4 === 3) {
            this.currentQuestionDifficulty = 'extreme';
        }

        const category = this.questioner.displayCategory(playerBoardPosition);
        let fourChoices = Math.floor(Math.random() * 24);
        const question = this.questioner.displayQuestionAndAnswers(playerBoardPosition, Math.floor(fourChoices)) || [];

        const isPenaltyBox = this.isInPenaltyBox();

        this.console.log(category);
        this.console.log(question?.[0] || '');

        return [category, question, isPenaltyBox]; // has to be moved
    }

    public isInPenaltyBox(): boolean {
        if (!this.penaltyBoxEnabled) {
            return false;
        }

        const currentPlayer = this.turn.retrieveCurrentPlayer();
        return currentPlayer?.inPenaltyBox || false;
    }
    public attemptPenaltyBoxEscape(roll: number): boolean {
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return false;
        }
        this.console.log(this._displayMessages.displayBeginTurn(currentPlayer.name));

        if (!this.penaltyBoxEnabled) {
            this.turn.rotatePlayer();
            return false;
        }

        const startedInPenaltyBox = currentPlayer.inPenaltyBox;
        if (startedInPenaltyBox) {
            currentPlayer.attemptEscapePenaltyBox(roll)
            this.console.log(this._displayMessages.displayPenaltyBoxMessage(currentPlayer.name, currentPlayer.inPenaltyBox));

            this.turn.rotatePlayer();
            return true;
        }

        this.turn.rotatePlayer();

        return false;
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

        return currentPlayer.hasPlayerWon();
    }

    public currentPlayer(): Player | undefined {
        return this.turn.retrieveCurrentPlayer();
    }
}
