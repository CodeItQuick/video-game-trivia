import type { RawQuestion } from '../src/questioners/tiered-questioner.js';
import { readBankFile, readBankText } from './read-bank.mjs';

/**
The questions of one file, or none when the file is not a four-answer bank. A
category file has no question, and a survey item has no answer `c`.
*/
export function questionsOf(file: string): RawQuestion[] {
    return readBankFile(file).questions;
}

/**
The questions of bank text that is not a file of the working folder.
*/
export function questionsOfText(text: string): RawQuestion[] {
    return readBankText(text).questions;
}
