// value type
export class Question {
    private _message: string;
    private _answers: [string, string, string, string, string, string];
    private _mmr: number;
    private _tags: string[];
    private _explanation: string;

    constructor(message: string, answers: [string, string, string, string, string, string], mmr: number = 100, tags: string[] = [], explanation: string = '') {
        this._message = message;
        this._answers = answers;
        this._mmr = mmr;
        this._tags = tags;
        this._explanation = explanation;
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

    public tags() {
        return [...this._tags];
    }

    public explanation() {
        return this._explanation;
    }

}