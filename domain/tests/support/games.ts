import type { Interface } from 'node:readline';
import { ConsoleWrapper } from '../../src/console-wrapper.js';
import { Game } from '../../src/game.js';
import { GameRunner } from '../../src/game-runner.js';
import { Questioner } from '../../src/questioners/questioner.js';

/**
Driving a `Game` far enough for a test to assert something.

Nothing here asserts. These play questions, climb tiers and read state; what
that state should be is the spec file's business.
*/

/**
Answers `times` questions correctly, climbing tiers as the game allows.
*/
export function answerCorrectly(game: Game, times: number): void {
    for (let answered = 0; answered < times; answered++) {
        game.askQuestion();
        game.correctAnswer();
    }
}

/**
Answers `times` questions wrongly.
*/
export function answerWrongly(game: Game, times: number): void {
    for (let answered = 0; answered < times; answered++) {
        game.askQuestion();
        game.wrongAnswer();
    }
}

/**
Six correct answers: Junior to Mid-Level to Senior to Staff.
*/
export const CLIMB_TO_STAFF = 6;

/**
The current player's MMR.

Throws rather than falling back to 2000. The tests used to read
`currentPlayer()?.mmr || 2000`, which silently substitutes the starting value
when there is no player at all — so a test measuring a gain would compute
zero and still pass its "greater than" assertion for the wrong reason.
*/
export function mmrOf(game: Game): number {
    const player = game.currentPlayer();
    if (!player) {throw new Error('the game has no current player, so there is no MMR to read');}

    return player.mmr;
}

/**
Asks until the current question carries a citation, up to `attempts`.

Selection within a tier is random and only some questions are keyed to a
claim, so a single ask proves nothing either way.
*/
export function askUntilCited(game: Game, attempts: number) {
    let citations = game.getLastQuestionDetails().citations;
    const shouldKeepAsking = (attempt: number) => attempt < attempts && citations.length === 0;

    for (let attempt = 0; shouldKeepAsking(attempt); attempt++) {
        game.askQuestion();
        citations = game.getLastQuestionDetails().citations;
    }
    return citations;
}

/**
The last "The category is …" line the game logged, or undefined before the first ask.
*/
export function lastCategoryLogged(consoleWrapper: ConsoleWrapper): string | undefined {
    let last: string | undefined;
    const messages = consoleWrapper.getMessages();
    for (const message of messages) {
        if (message.includes('The category is')) {last = message;}
    }
    return last;
}

/**
Every answer index below `count` except `index`.
*/
export function indicesOtherThan(index: number, count: number): number[] {
    const allIndices = Array.from({ length: count }, (_, candidate) => candidate);
    const otherIndices = allIndices.filter(candidate => candidate !== index);
    return otherIndices;
}

/**
Plays `turns` turns through the GameRunner's prompt loop.
*/
export async function takeTurns(game: Game, gameRunner: unknown, turns: number): Promise<void> {
    for (let turn = 0; turn < turns; turn++) {
        await GameRunner.takeTurnsIn(game, gameRunner as never);
    }
}

/**
A prompter that reads its answers in order, then offers none. The 0 it falls
back to is the answer that ends `GameRunner.takeTurnsIn`.
*/
export function prompterOffering(answers: number[]) {
    const prompter = { promptAnswer: () => answers.shift() ?? 0 };
    return prompter;
}

/**
A readline interface for a player who types `lines` in order. It records each
question in `asked`. After the last line it types an empty line, which the
prompts read as 0.
*/
export function consoleTyping(lines: string[], asked: string[]) {
    const typist = {
        question(query: string, answer: (line: string) => void) {
            asked.push(query);
            const line = lines.shift() ?? '';
            answer(line);
        },
        close() {},
    };
    return typist as unknown as Interface;
}

/**
A `Questioner` that scores every answer the same way.

The real questioner shuffles its answers, so a test driving the prompt loop
cannot say in advance which index is correct. This fixes the score and leaves
the rest of the questioner real.
*/
export function questionerScoring(result: { isCorrect: boolean; partialCredit: number }): Questioner {
    const questioner = new Questioner();
    questioner.answer = () => result;

    return questioner;
}
