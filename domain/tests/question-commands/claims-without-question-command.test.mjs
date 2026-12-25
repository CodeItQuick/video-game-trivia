import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { citationsOfLedger } from '../../scripts/bank-drafts.mjs';

const DOMAIN = path.join(import.meta.dirname, '../..');
const TS_NODE = path.join(DOMAIN, 'node_modules/ts-node/dist/bin.js');
const LEDGER = path.join(DOMAIN, '../docs/research/practice/vibe_coding.md');

// The lesson `silent-failures` teaches vibe_coding-100. The rows of the copy are the ones of the real ledger,
// and a test gives this claim references of its own.
const withReferences = references => readFileSync(LEDGER, 'utf8')
    .replace(/^(\| vibe_coding-100 \|.*\|)[^|]*\|(\r?)$/m, (_, row, end) => `${row} ${references} |${end}`);
const draftOf = evidenceClaimIds => `const questions = [\n    // position 900\n    ${JSON.stringify({
    question: 'New?', a: 'a', b: 'b', c: 'c', e: 'e', intent: { evidenceClaimIds, distractors: [] },
})},\n];\nexport default questions;\n`;

describe('npm run claims-without-question', { timeout: 30_000 }, () => {
    let root;

    beforeEach(() => {
        root = mkdtempSync(path.join(tmpdir(), 'claims-without-question-'));
        mkdirSync(path.join(root, 'docs/research/practice'), { recursive: true });
    });

    afterEach(() => {
        rmSync(root, { recursive: true, force: true });
    });

    const writeLedger = references => writeFileSync(path.join(root, 'docs/research/practice/vibe_coding.md'), withReferences(references));

    function run(...given) {
        const command = [TS_NODE, '--transpile-only', '--project', 'scripts/tsconfig.json', 'scripts/claims-without-question.ts', ...given, '--root', root];
        const { status, stdout, stderr } = spawnSync(process.execPath, command, { cwd: DOMAIN, encoding: 'utf8' });
        return { exitCode: status, output: stdout, errors: stderr };
    }

    it('names a claim that no question uses, with the message of the domain build', () => {
        writeLedger('—');

        const { exitCode, output } = run('vibe_coding');

        expect(output).toContain('silent-failures: unknown claim vibe_coding-100\n');
        expect(exitCode).toBe(1);
    });

    it('accepts a claim that a wrong answer uses, as the domain build does', () => {
        writeLedger('`junior.ts#900:distractor`');

        const { exitCode, output } = run('vibe_coding');

        expect(output).not.toContain('unknown claim');
        expect(exitCode).toBe(0);
    });

    it('counts a draft that is not in the bank', () => {
        writeLedger('—');
        writeFileSync(path.join(root, 'draft.ts'), draftOf(['vibe_coding-100']));

        const { exitCode, output } = run('vibe_coding', '--drafts', 'src/vibe-coding-questions/junior.ts', path.join(root, 'draft.ts'));

        expect(output).not.toContain('unknown claim');
        expect(exitCode).toBe(0);
    });

    it('names a claim that loses its last question to a draft', () => {
        writeLedger('`junior.ts#900:key`');
        writeFileSync(path.join(root, 'draft.ts'), draftOf([]));

        const { exitCode, output } = run('vibe_coding', '--drafts', 'src/vibe-coding-questions/junior.ts', path.join(root, 'draft.ts'));

        expect(output).toContain('silent-failures: unknown claim vibe_coding-100\n');
        expect(exitCode).toBe(1);
    });

    it.each([
        ['an area with no lesson', ['agile'], "'agile' has no lesson"],
        ['a bank file with no draft', ['vibe_coding', '--drafts', 'src/vibe-coding-questions/junior.ts'], 'usage:'],
        ['a bank file of another area', ['vibe_coding', '--drafts', 'src/agile-questions/coach.ts', 'draft.ts'], 'is not a bank file of vibe_coding'],
    ])('exits 2 for %s', (_, given, message) => {
        const { exitCode, errors } = run(...given);

        expect(errors).toContain(message);
        expect(exitCode).toBe(2);
    });
});

describe('citationsOfLedger', () => {
    it('gives each question the claims that it uses, and leaves out the old partial answers', () => {
        const ledger = '- **Area:** area\n\n## Claims ledger\n\n| ID | Claim | Grade | Boundary | Sources | Questions |\n|---|---|---|---|---|---|\n'
            + '| area-01 | One | strong | Few | [1] | `mid.ts#1:key`, `mid.ts#2:d` |\n| area-02 | Two | folklore | — | [1] | `mid.ts#1:distractor` |\n';

        expect(citationsOfLedger(ledger)).toEqual({
            'area/mid.ts#1': [
                { area: 'area', claimId: 'area-01', claim: 'One', grade: 'strong', boundary: 'Few', role: 'key', sources: [] },
                { area: 'area', claimId: 'area-02', claim: 'Two', grade: 'folklore', boundary: '', role: 'distractor', sources: [] },
            ],
        });
    });
});
