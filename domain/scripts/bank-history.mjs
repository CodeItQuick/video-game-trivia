// The questions of a bank at an older commit, for each command with `--since`.
// Plain Node and ts-node both load it, as they load read-bank.mjs. QUIZ-1215.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { readBankText } from './read-bank.mjs';

function git(root, gitArguments) {
    // The developer runs this check, with the git of the developer.
    // eslint-disable-next-line sonarjs/no-os-command-from-path
    return execFileSync('git', gitArguments, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
}

const withoutCarriageReturns = value => value.replaceAll('\r\n', '\n');

/**
The merge base, so a question that the ref changed later is not a change of this branch.
A ref that git does not know gives each file an empty base, and then each question is a
problem, so this function throws.
*/
export function mergeBase(root, gitReference) {
    try {
        return git(root, ['merge-base', gitReference, 'HEAD']).trim();
    } catch (error) {
        throw new Error(`--since needs a git ref that shares history with HEAD, and '${gitReference}' is not one`, { cause: error });
    }
}

/**
The questions that a file held at a commit. A file that the commit does not have
held none. `current` saves the load of a file that did not change.
*/
export function questionsAt(root, commit, file, current) {
    let text;
    try {
        text = git(root, ['show', `${commit}:${path.relative(root, file).replaceAll('\\', '/')}`]);
    } catch {
        return [];
    }
    const isSameText = withoutCarriageReturns(readFileSync(file, 'utf8')) === withoutCarriageReturns(text);
    return isSameText ? current : readBankText(text).questions;
}
