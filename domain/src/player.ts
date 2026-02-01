/**
 * The current Player, able to move itself on the board (? should it be able to?) and determine if he's won
 */
export class Player {
    public name: string;
    public mmr: number = 2000;  // Start at 2000 MMR (standard starting MMR)
    public correctAnswers: number = 0;
    public totalQuestionsAnswered: number = 0;
    public place: number = 0;
    public consecutiveCorrect: number = 0;
    public consecutiveWrong: number = 0;

    constructor(name: string) {
        this.name = name;
    }


    public movePlayer(roll: number): void {
        this.place = this.place + roll;
        if (this.place > 12) {
            this.place = this.place - 12;
        }
    }

    public hasPlayerWon(totalQuestionsNeeded: number = 10): boolean {
        return this.totalQuestionsAnswered >= totalQuestionsNeeded;
    }

    public addCorrectAnswer(questionMmr: number): void {
        this.correctAnswers++;
        this.totalQuestionsAnswered++;
        this.consecutiveCorrect++;
        this.consecutiveWrong = 0;  // Reset wrong streak
        // Award MMR based on the question's specific MMR value
        this.mmr += questionMmr;
    }

    public deductPenalty(questionMmr: number): void {
        this.totalQuestionsAnswered++;
        this.consecutiveWrong++;
        this.consecutiveCorrect = 0;  // Reset correct streak
        // Deduct 50% (1/2) of what they would have earned
        this.mmr -= questionMmr / 2;
    }

    public addPartialCredit(partialMmr: number): void {
        this.totalQuestionsAnswered++;
        // Don't increment correctAnswers for partial credit
        // MMR is already calculated as partial
        this.mmr += partialMmr;
    }
}