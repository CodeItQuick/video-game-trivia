import { PracticeCitation } from './generated/practice-citations.js';

// value type
export class Question {
    private _message: string;
    private _answers: [string, string, string, string, string, string];
    private _mmr: number;
    private _tags: string[];
    private _explanation: string;
    private _citations: PracticeCitation[];
    private _setup: string;

    constructor(message: string, answers: [string, string, string, string, string, string], mmr: number = 100, tags: string[] = [], explanation: string = '', citations: PracticeCitation[] = [], setup: string = '') {
        this._message = message;
        this._answers = answers;
        this._mmr = mmr;
        this._tags = tags;
        this._explanation = explanation;
        this._citations = citations;
        this._setup = setup;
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

    /**
    The researched claims behind this question. Empty for most questions.
    */
    public citations() {
        return [...this._citations];
    }

    /**
    The scenario the question asks about, held apart so the stem stays one sentence.
    */
    public setup() {
        return this._setup;
    }

}