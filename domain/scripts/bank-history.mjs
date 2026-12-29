// The questions of a bank at an older commit, for each command with `--since`.
// Plain Node and ts-node both load it, as they load read-bank.mjs. QUIZ-1215.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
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
Each file that differs from a commit, and each new file that git does not ignore.
*/
function changedFiles(root, commit) {
    const lists = [['diff', '--name-only', '--no-renames', '-z', commit], ['ls-files', '--others', '--exclude-standard', '-z']];
    return [...new Set(lists.flatMap(one => git(root, one).split('\0')).filter(Boolean))];
}

/**
Gives for a bank the old questions that can be in another file now: those of each changed file of the bank, and those
of each file that the branch deleted or renamed. A move changes the file that held the question, so no other file counts.
*/
export function movedQuestions(root, commit) {
    const earlier = changedFiles(root, commit)
        .filter(file => /^domain\/src\/[^/]+-questions\/[^/]+\.ts$/.test(file))
        .map(file => ({ bank: path.posix.basename(path.posix.dirname(file)), isGone: !existsSync(path.join(root, file)), text: textAt(root, commit, file) }))
        .filter(one => one.text !== undefined)
        .map(one => ({ ...one, questions: readBankText(one.text).questions }));
    return bank => earlier.filter(one => one.isGone || one.bank === bank).flatMap(one => one.questions);
}

/**
The text of a file at a commit, or undefined when the commit does not have the file.
*/
function textAt(root, commit, file) {
    try {
        return git(root, ['show', `${commit}:${file}`]);
    } catch {
        return;
    }
}

/**
The questions that a file held at a commit. A file that the commit does not have
held none. `current` saves the load of a file that did not change.
*/
export function questionsAt(root, commit, file, current) {
    const text = textAt(root, commit, path.relative(root, file).replaceAll('\\', '/'));
    if (text === undefined) {return [];}
    const isSameText = withoutCarriageReturns(readFileSync(file, 'utf8')) === withoutCarriageReturns(text);
    return isSameText ? current : readBankText(text).questions;
}
