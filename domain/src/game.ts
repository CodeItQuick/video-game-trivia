import {ConsoleWrapper} from "./consoleWrapper";
import {Turn} from "./turn";
import {Questioner} from "./questioner";
import {MBTIQuestioner} from "./mbti-questioner";
import {DisplayMessages} from "./displayMessages";
import {Player} from "./player";
import {Statistics} from "./statistics";

export type QuestionerType = 'developer' | 'mbti';

/**
 * Responsibility: Keeps track of the current game state
 */
export class Game {
    private turn: Turn = new Turn();
    private questioner: Questioner | MBTIQuestioner;
    private statistics: Statistics = new Statistics();
    private questionerType: QuestionerType;
    private totalQuestionsNeeded: number; // 10 for developer, 24 for MBTI

    private console: ConsoleWrapper | typeof console;
    private _displayMessages: DisplayMessages;
    private currentQuestionDifficulty: 'easy' | 'medium' | 'hard' | 'extreme' = 'hard';  // Start at senior level
    private currentQuestionMmr: number = 100;
    private lastQuestionText: string = '';
    private lastQuestionAnswers: string[] = [];
    private lastCorrectAnswerIndex: number = -1;
    private lastAnswerOrdering: number[] = [];

    // MBTI-specific tracking (only for display purposes)
    private currentMBTICategory: string = '';

    constructor(consoleWrapper: ConsoleWrapper | typeof console = console, displayMessages: DisplayMessages = new DisplayMessages(), questionerType: QuestionerType = 'developer') {
        this.console = consoleWrapper;
        this._displayMessages = displayMessages;
        this.questionerType = questionerType;

        // Set total questions needed based on questioner type
        this.totalQuestionsNeeded = questionerType === 'mbti' ? 24 : 10;

        // Instantiate the appropriate questioner based on type
        if (questionerType === 'mbti') {
            this.questioner = new MBTIQuestioner();
        } else {
            this.questioner = new Questioner();
        }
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

    public answerQuestion(guess: number): { isCorrect: boolean; partialCredit: number } {
        const result = this.questioner.answer(guess);
        return result;
    }

    private adjustDifficulty(currentPlayer: Player): void {
        // Move up if 2 correct in a row
        if (currentPlayer.consecutiveCorrect >= 2) {
            if (this.currentQuestionDifficulty === 'easy') {
                this.currentQuestionDifficulty = 'medium';
            } else if (this.currentQuestionDifficulty === 'medium') {
                this.currentQuestionDifficulty = 'hard';
            } else if (this.currentQuestionDifficulty === 'hard') {
                this.currentQuestionDifficulty = 'extreme';
            }
            // Reset streak after difficulty change
            currentPlayer.consecutiveCorrect = 0;
        }
        // Move down if 3 wrong in a row
        else if (currentPlayer.consecutiveWrong >= 3) {
            if (this.currentQuestionDifficulty === 'extreme') {
                this.currentQuestionDifficulty = 'hard';
            } else if (this.currentQuestionDifficulty === 'hard') {
                this.currentQuestionDifficulty = 'medium';
            } else if (this.currentQuestionDifficulty === 'medium') {
                this.currentQuestionDifficulty = 'easy';
            }
            // Reset streak after difficulty change
            currentPlayer.consecutiveWrong = 0;
        }
    }


    public wrongAnswer(): void {
        this.console.log('Question was incorrectly answered');

        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }

        const mmrBefore = currentPlayer.mmr;
        // Deduct penalty MMR (50% of what they would have earned)
        currentPlayer.deductPenalty(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;

        // Record statistics
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(
                currentQuestion.message(),
                this.questionerType === 'mbti' ? this.currentMBTICategory : this.currentQuestionDifficulty,
                currentQuestion.tags(),
                false,
                mmrChange
            );
        }

        this.console.log(this._displayMessages.displayPenaltyMessage(currentPlayer.name, currentPlayer.mmr, this.currentQuestionDifficulty));

        // Adjust difficulty based on performance (only for developer quiz)
        if (this.questionerType === 'developer') {
            this.adjustDifficulty(currentPlayer);
        }
    }

    public partialCreditAnswer(creditPercentage: number): void {
        this.console.log('Question was partially answered correctly');

        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }

        // Track streaks - partial credit counts as correct (only for developer quiz)
        if (this.questionerType === 'developer') {
            currentPlayer.consecutiveCorrect++;
            currentPlayer.consecutiveWrong = 0;
        }

        const mmrBefore = currentPlayer.mmr;
        // Award partial MMR based on credit percentage
        const partialMmr = Math.round(this.currentQuestionMmr * creditPercentage);
        currentPlayer.addPartialCredit(partialMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;

        // Record statistics - partial credit counts as correct for tracking
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(
                currentQuestion.message(),
                this.questionerType === 'mbti' ? this.currentMBTICategory : this.currentQuestionDifficulty,
                currentQuestion.tags(),
                true,
                mmrChange
            );
        }

        this.console.log(`${currentPlayer.name} earned ${partialMmr} MMR (${creditPercentage * 100}% credit). Total MMR: ${currentPlayer.mmr}`);

        // Adjust difficulty based on performance (only for developer quiz)
        if (this.questionerType === 'developer') {
            this.adjustDifficulty(currentPlayer);
        }
    }

    public correctAnswer(): void {
        this.console.log("Answer was correct!!!!");
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }


        const mmrBefore = currentPlayer.mmr;
        currentPlayer.addCorrectAnswer(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;

        // Record statistics
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(
                currentQuestion.message(),
                this.questionerType === 'mbti' ? this.currentMBTICategory : this.currentQuestionDifficulty,
                currentQuestion.tags(),
                true,
                mmrChange
            );
        }

        this.console.log(this._displayMessages.displayRewardPlayer(currentPlayer.name, currentPlayer.correctAnswers, currentPlayer.totalQuestionsAnswered, currentPlayer.mmr));

        // Adjust difficulty based on performance (only for developer quiz)
        if (this.questionerType === 'developer') {
            this.adjustDifficulty(currentPlayer);
        }
    }


    public askQuestion(): [string, (string | undefined)[], boolean] {
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return ['', [], false];
        }

        let category: string;
        let question: (string | undefined)[] | undefined;

        if (this.questionerType === 'mbti') {
            // MBTI questioner doesn't use difficulty levels or randomization - it uses balanced distribution
            // Pass 0 (no randomization) since MBTI uses Likert scale where order matters
            const mbtiQuestioner = this.questioner as MBTIQuestioner;
            question = mbtiQuestioner.displayQuestionAndAnswers(0) || [];
            category = mbtiQuestioner.displayCategory();

            // Extract the MBTI category name from the display category (e.g., "MBTI: Extraversion" -> "Extraversion")
            const categoryMatch = category.match(/MBTI: (.+)/);
            if (categoryMatch && categoryMatch[1]) {
                this.currentMBTICategory = categoryMatch[1];
            }
        } else {
            // Developer questioner uses adaptive difficulty and handles its own answer randomization
            let boardPositionForQuestion: number;
            if (this.currentQuestionDifficulty === 'easy') {
                boardPositionForQuestion = 0;
            } else if (this.currentQuestionDifficulty === 'medium') {
                boardPositionForQuestion = 1;
            } else if (this.currentQuestionDifficulty === 'hard') {
                boardPositionForQuestion = 2;
            } else {
                boardPositionForQuestion = 3;
            }

            // Let the Questioner generate its own random ordering
            const isHard = boardPositionForQuestion === 2;
            const totalOrderings = isHard ? 28 : 24;
            const fourChoices = Math.floor(Math.random() * totalOrderings);
            const devQuestioner = this.questioner as Questioner;
            category = devQuestioner.displayCategory(boardPositionForQuestion);
            question = devQuestioner.displayQuestionAndAnswers(boardPositionForQuestion, fourChoices) || [];
        }

        // Get the current question's MMR
        this.currentQuestionMmr = this.questioner.getCurrentQuestionMmr();

        // Store question details for potential wrong answer display
        this.lastQuestionText = question[0] || '';
        this.lastQuestionAnswers = [
            question[1] || '',
            question[2] || '',
            question[3] || '',
            question[4] || '',
            ...(this.currentQuestionDifficulty === 'hard' ? [question[5] || '', question[6] || ''] : [])
        ];
        this.lastAnswerOrdering = this.questioner.getCurrentAnswerOrdering();
        // Find which index in the shuffled answers is the correct one (originally index 2)
        this.lastCorrectAnswerIndex = this.lastAnswerOrdering.indexOf(2);

        this.console.log(category);
        this.console.log(question?.[0] || '');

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

        return currentPlayer.hasPlayerWon(this.totalQuestionsNeeded);
    }

    public currentPlayer(): Player | undefined {
        return this.turn.retrieveCurrentPlayer();
    }

    public getStatistics(): Statistics {
        return this.statistics;
    }

    public getCurrentQuestionTags(): string[] {
        return this.questioner.getCurrentQuestionTags();
    }

    public getLastQuestionDetails(): {
        questionText: string;
        answers: string[];
        correctAnswerIndex: number;
    } {
        return {
            questionText: this.lastQuestionText,
            answers: this.lastQuestionAnswers,
            correctAnswerIndex: this.lastCorrectAnswerIndex
        };
    }

    public getQuestionerType(): QuestionerType {
        return this.questionerType;
    }

    public getTotalQuestionsNeeded(): number {
        return this.totalQuestionsNeeded;
    }

    public getMBTIPersonalityType(): string {
        if (this.questionerType !== 'mbti') {
            return '';
        }

        const mbtiQuestioner = this.questioner as MBTIQuestioner;
        return mbtiQuestioner.calculateMBTIType();
    }

    public getMBTIScores(): { EI: number; NS: number; TF: number; JP: number } | null {
        if (this.questionerType !== 'mbti') {
            return null;
        }

        const mbtiQuestioner = this.questioner as MBTIQuestioner;
        return mbtiQuestioner.getMBTIScores();
    }
}
