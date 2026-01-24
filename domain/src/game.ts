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
    private difficultyLevel = 'easy';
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
        if (name === 'easy') {
            this.difficultyLevel = 'easy'
        } else if (name === 'medium') {
            this.difficultyLevel = 'medium'
        } else if (name === 'hard') {
            this.difficultyLevel = 'hard'
        }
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

    public computerAnswer(): boolean {
        console.log(this.difficultyLevel)
        if (this.difficultyLevel === 'easy') {
            return this.questioner.answerComputer(0.2);
        }
        if (this.difficultyLevel === 'medium') {
            return this.questioner.answerComputer(0.5);
        }

        return this.questioner.answerComputer(0.75);
    }

    public wrongAnswer(): void {
        this.console.log('Question was incorrectly answered');

        if (!this.penaltyBoxEnabled) {
            return;
        }

        // it seems confusing to make this a method on Player class?
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        currentPlayer.inPenaltyBox = true;

        this.console.log(this._displayMessages.displayPutPlayerInBox(currentPlayer.name));
    }

    public correctAnswer(): void {
        this.console.log("Answer was correct!!!!");
        // it seems confusing to make this a method on Player class?
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        currentPlayer.purse++;

        this.console.log(this._displayMessages.displayRewardPlayer(currentPlayer.name, currentPlayer.purse));
    }


    public askQuestion(): [string, (string | undefined)[], boolean] {
        let currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return ['', [], false];
        }
        const playerBoardPosition = currentPlayer.place;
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

    setComputerDifficulty(difficulty: string) {
        if (difficulty === 'hard' || difficulty === 'medium' || difficulty === 'hard') {
            this.difficultyLevel = difficulty;
            return;
        }

        throw Error('Invalid difficulty level');
    }

    public currentDifficulty() {
        return this.difficultyLevel;
    }
}
