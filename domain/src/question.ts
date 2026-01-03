// value type
export class Question {
    private _message: string;
    private _answers: [string, string, string, string];

    constructor(message: string, answers: [string, string, string, string]) {
        this._message = message;
        this._answers = answers;
    }

    public message() {
        return this._message;
    }

    public answer(index: number) {
        return this._answers[index];
    }

}