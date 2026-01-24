// value type
export class Question {
    private _message: string;
    private _answers: [string, string, string, string];
    private _mmr: number;

    constructor(message: string, answers: [string, string, string, string], mmr: number = 100) {
        this._message = message;
        this._answers = answers;
        this._mmr = mmr;
    }

    public message() {
        return this._message;
    }

    public answer(index: number) {
        return this._answers[index];
    }

    public mmr() {
        return this._mmr;
    }

}