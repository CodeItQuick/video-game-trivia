import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const DOMAIN = path.join(__dirname, '..', '..');
const TS_NODE = path.join(DOMAIN, 'node_modules/ts-node/dist/bin.js');
const COPIED = [
    'tsconfig.json',
    'scripts/tsconfig.json',
    'scripts/check-questions.ts',
    'scripts/load-bank.ts',
    'scripts/read-bank.mjs',
    'scripts/bank-history.mjs',
    'scripts/checks/question-check.ts',
    'scripts/checks/explanation-check.ts',
    'scripts/checks/setup-check.ts',
    '../.claude/skills/reviewing-question-clarity/scripts/explanation-reviews.mjs',
    '../.claude/skills/reviewing-question-clarity/scripts/review-schema.mjs',
    'src/question.ts',
    'src/question-key.ts',
    'src/question-intent.ts',
    'src/setup-parts.ts',
];

export type CheckRun = { exitCode: number | null; output: string; errors: string };

/**
A small git repository that holds a copy of `check-questions.ts`, one ledger with
the claims `area-1` and `area-2`, which is folklore, and the bank files that a test writes. The command reads the
banks and the history beside its own file, so a copy never reads this repository.
*/
export class CheckQuestionsRepository {
    private readonly root = mkdtempSync(path.join(tmpdir(), 'check-questions-'));
    private readonly temporaryFolder = path.join(this.root, 'temporary');
    private readonly environment: NodeJS.ProcessEnv;

    constructor() {
        // A git hook sets GIT_DIR, and git then writes to the repository of the hook.
        const inherited = Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_'));
        const temporary = { TMPDIR: this.temporaryFolder, TEMP: this.temporaryFolder, TMP: this.temporaryFolder };
        // The copy has no node_modules, and `setup-check.ts` imports typescript.
        this.environment = { ...Object.fromEntries(inherited), ...temporary, NODE_PATH: path.join(DOMAIN, 'node_modules') };
        for (const file of COPIED) {cpSync(path.join(DOMAIN, file), path.join(this.root, 'domain', file));}
        mkdirSync(this.temporaryFolder);
        this.write('docs/research/practice/area.md', '| area-1 | A claim | moderate | One study | [1] | — |\n| area-2 | A belief | folklore | Refuted | [2] | — |\n');
        this.git('init', '--quiet', '--initial-branch=main');
    }

    write(file: string, text: string): void {
        const target = path.join(this.root, file);
        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, text);
    }

    writeBank(questions: object[], tier = 'rookie'): void {
        this.write(`domain/src/area-questions/${tier}.ts`, `export default ${JSON.stringify(questions)};\n`);
    }

    commit(): void {
        this.git('add', 'domain', 'docs');
        this.git('-c', 'user.name=test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false', 'commit', '--quiet', '--no-verify', '-m', 'step');
    }

    git(...gitArguments: string[]): void {
        // eslint-disable-next-line sonarjs/no-os-command-from-path
        execFileSync('git', gitArguments, { cwd: this.root, env: this.environment, stdio: 'ignore' });
    }

    check(...checkArguments: string[]): CheckRun {
        const command = [TS_NODE, '--transpile-only', '--project', 'scripts/tsconfig.json', 'scripts/check-questions.ts', ...checkArguments];
        const run = spawnSync(process.execPath, command, { cwd: path.join(this.root, 'domain'), env: this.environment, encoding: 'utf8' });
        return { exitCode: run.status, output: run.stdout, errors: run.stderr };
    }

    remove(): void {
        rmSync(this.root, { recursive: true, force: true });
    }
}
