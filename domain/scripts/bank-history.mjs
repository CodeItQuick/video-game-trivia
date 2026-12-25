// The questions of a bank at an older commit, for each command with `--since`.
// Plain Node and ts-node both load it, as they load read-bank.mjs. QUIZ-1215.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { BANKS_FOLDER, readBankText } from './read-bank.mjs';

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
The ref that a branch is compared with, when a command gets none. A pull request build in CI
has no `main`, so it names the ref in QUESTIONS_BASE.
*/
export function defaultReference(root) {
    if (process.env.QUESTIONS_BASE) {return process.env.QUESTIONS_BASE;}
    const known = ['origin/main', 'main'].find(one => {
        try {
            return git(root, ['rev-parse', '--verify', one]);
        } catch {
            return false;
        }
    });
    if (!known) {throw new Error('git knows no origin/main and no main, so nothing shows what changed. Run `git fetch origin main`, or name a ref in QUESTIONS_BASE');}
    return known;
}

/**
Each file that differs from a commit, and each new file that git does not ignore.
*/
export function changedFiles(root, commit) {
    const lists = [['diff', '--name-only', '--no-renames', '-z', commit], ['ls-files', '--others', '--exclude-standard', '-z']];
    return [...new Set(lists.flatMap(one => git(root, one).split('\0')).filter(Boolean))];
}

/**
Each bank folder that exists and holds a changed file.
*/
export function changedBankFolders(root, commit) {
    const folders = changedFiles(root, commit)
        .filter(file => file.startsWith(`${BANKS_FOLDER}/`) && file.endsWith('.ts'))
        .map(file => path.posix.dirname(file))
        .filter(folder => folder.endsWith('-questions'));
    return [...new Set(folders)].map(folder => path.join(root, folder)).filter(folder => existsSync(folder));
}

/**
The questions that are new or changed since the branch left a ref. A change to any field counts, or only
one to the text that `textOf` gives.
A question of a file that the branch deleted or renamed did not change when another file holds it now.
*/
export function changedQuestions(root, gitReference, questions, textOf = raw => JSON.stringify(raw)) {
    const commit = mergeBase(root, gitReference);
    const byFile = Map.groupBy(questions, one => one.file);
    const moved = changedFiles(root, commit)
        .filter(file => /^domain\/src\/[^/]+-questions\/[^/]+\.ts$/.test(file) && !existsSync(path.join(root, file)))
        .flatMap(file => readBankText(git(root, ['show', `${commit}:${file}`])).questions);
    const changed = [...byFile].flatMap(([file, now]) => {
        const base = questionsAt(root, commit, path.resolve(file), now.map(one => one.raw));
        const baseTexts = new Set([...base, ...moved].map(raw => textOf(raw)));
        return now.filter(one => !baseTexts.has(textOf(one.raw)));
    });
    return new Set(changed);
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
