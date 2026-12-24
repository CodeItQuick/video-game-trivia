// Runs another script of the question tools as a process, and keeps its output. QUIZ-1239.
import { execFile } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

export const REPOSITORY = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/**
The exit code and the output of a script. The working folder is the root of the repository.
*/
export function runScript(...command) {
    return new Promise(resolve => {
        // Node warns on each TypeScript module of `domain`, and the warning is not about the questions.
        execFile(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', ...command], { cwd: REPOSITORY, maxBuffer: 256 * 1024 * 1024 }, (error, output, errors) => {
            // The code of an error that is not an exit code, such as ENOENT, is a text.
            const failed = Number.isSafeInteger(error?.code) ? error.code : 2;
            resolve({ exitCode: error ? failed : 0, output, errors });
        });
    });
}

/**
The JSON result of a question script of domain/scripts.
*/
export async function jsonOf(script, ...given) {
    const { exitCode, output, errors } = await runScript(`domain/scripts/${script}`, ...given, '--json');
    // The rules exit 1 for an Error, and that is a result.
    // A script that crashes exits 1 too, and prints no JSON.
    if (exitCode > 1 || !output.startsWith('{')) {throw new Error(`${script} did not run: ${errors}`);}
    return JSON.parse(output);
}
