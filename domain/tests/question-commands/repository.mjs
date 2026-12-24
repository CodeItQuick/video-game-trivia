import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';

/**
A small git repository, with a branch `main`, that holds the files that a test writes.
*/
export class Repository {
    constructor() {
        this.root = mkdtempSync(path.join(tmpdir(), 'question-commands-'));
        // A git hook sets GIT_DIR, and git then writes to the repository of the hook.
        const inherited = Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_') && name !== 'QUESTIONS_BASE');
        this.environment = Object.fromEntries(inherited);
        this.git('init', '--quiet', '--initial-branch=main');
    }

    write(file, text) {
        const target = path.join(this.root, file);
        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, text);
    }

    writeBank(questions, file = 'domain/src/area-questions/rookie.ts') {
        this.write(file, `export default ${JSON.stringify(questions)};\n`);
    }

    git(...given) {
        // eslint-disable-next-line sonarjs/no-os-command-from-path
        execFileSync('git', given, { cwd: this.root, env: this.environment, stdio: 'ignore' });
    }

    commit() {
        this.git('add', '.');
        this.git('-c', 'user.name=test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false', 'commit', '--quiet', '--no-verify', '-m', 'step');
    }

    run(command, ...given) {
        return spawnSync(process.execPath, [command, ...given], { cwd: this.root, env: this.environment, encoding: 'utf8' });
    }

    remove() {
        rmSync(this.root, { recursive: true, force: true });
    }
}
