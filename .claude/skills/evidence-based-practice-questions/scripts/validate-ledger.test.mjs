import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { parseLedger, checkLedger } from './validate-ledger.mjs';

const LEDGER = `# DevOps — Practice Evidence

- **Area:** \`devops\`
- **Maturity:** L2
- **Passes:** 1
- **Last researched:** 2026-08-09

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| devops-01 | Frequency and stability rise together | strong | — | [1][2] | — |
| devops-02 | Approval boards cut failure rate | folklore | — | — | \`staff.ts#4:distractor\` |
| devops-03 | Trunk-based development helps | moderate | Teams over 50 unclear | [2] | \`staff.ts#4:key\`, \`sre.ts#7:d\` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-09 | L2 | 5 | 3 claims |

### Queries already run

- \`software delivery performance deployment frequency\`
- \`trunk based development delivery performance\`

## Open gaps

Nothing yet.

## Sources

1. [First Paper](https://example.com/a) (Author, 2020)
2. [Second Paper](https://example.com/b) (Author, 2021)
`;

const COUNTS = { 'sre.ts': 10, 'platform.ts': 10, 'staff.ts': 10 };

/** Builds a ledger with the given claim rows spliced into the template. */
function ledgerWith(rows, maturity = 'L2') {
    return parseLedger(
        LEDGER.replace('- **Maturity:** L2', `- **Maturity:** ${maturity}`).replace(
            /\| devops-01 \|[\s\S]*?\n\n## Research log/,
            `${rows.join('\n')}\n\n## Research log`,
        ),
    );
}

test('reads the area and maturity level', () => {
    const ledger = parseLedger(LEDGER);
    assert.equal(ledger.area, 'devops');
    assert.equal(ledger.maturity, 'L2');
});

test('reads every claim row and drops the header', () => {
    const { claims } = parseLedger(LEDGER);
    assert.equal(claims.length, 3);
    assert.equal(claims[0].id, 'devops-01');
    assert.equal(claims[0].grade, 'strong');
    assert.equal(claims[2].claim, 'Trunk-based development helps');
});

test('normalises an em-dash boundary to empty', () => {
    const { claims } = parseLedger(LEDGER);
    assert.equal(claims[0].boundary, '');
    assert.equal(claims[2].boundary, 'Teams over 50 unclear');
});

test('extracts source numbers from a claim', () => {
    const { claims } = parseLedger(LEDGER);
    assert.deepEqual(claims[0].sources, [1, 2]);
    assert.deepEqual(claims[1].sources, []);
});

test('parses question references into file, index and role', () => {
    const { claims } = parseLedger(LEDGER);
    assert.deepEqual(claims[1].questions, [
        { file: 'staff.ts', index: 4, role: 'distractor', raw: 'staff.ts#4:distractor' },
    ]);
    assert.equal(claims[2].questions.length, 2);
    assert.equal(claims[2].questions[0].role, 'key');
    assert.equal(claims[2].questions[1].file, 'sre.ts');
    assert.equal(claims[2].questions[1].index, 7);
});

test('treats an em-dash Questions cell as no references', () => {
    const { claims } = parseLedger(LEDGER);
    assert.deepEqual(claims[0].questions, []);
});

test('flags a malformed question reference rather than dropping it', () => {
    const broken = LEDGER.replace('`staff.ts#4:distractor`', '`staff.ts-4-distractor`');
    const { claims } = parseLedger(broken);
    assert.equal(claims[1].questions[0].malformed, true);
});

test('collects the declared source numbers', () => {
    const { sources } = parseLedger(LEDGER);
    assert.deepEqual(sources, [1, 2]);
});

test('reads the research log and the verbatim queries', () => {
    const { log, queries } = parseLedger(LEDGER);
    assert.equal(log.length, 1);
    assert.equal(log[0].level, 'L2');
    assert.deepEqual(queries, [
        'software delivery performance deployment frequency',
        'trunk based development delivery performance',
    ]);
});

test('accepts the well-formed reference ledger', () => {
    const { failures } = checkLedger(parseLedger(LEDGER), { questionCounts: COUNTS });
    assert.deepEqual(failures, []);
});

test('rejects a duplicate claim ID', () => {
    const ledger = ledgerWith([
        '| devops-01 | First | strong | — | [1] | — |',
        '| devops-01 | Second | strong | — | [1] | — |',
    ]);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.equal(failures.filter(f => f.includes('duplicate')).length, 1);
});

test('rejects a claim ID that does not match the area', () => {
    const ledger = ledgerWith(['| testing-01 | Wrong area | strong | — | [1] | — |']);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('testing-01')));
});

test('rejects an unknown grade', () => {
    const ledger = ledgerWith(['| devops-01 | Claim | probably | — | [1] | — |']);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('probably')));
});

test('rejects a source reference with no matching Sources entry', () => {
    const ledger = ledgerWith(['| devops-01 | Claim | strong | — | [9] | — |']);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('[9]')));
});

test('rejects a folklore claim used as a keyed answer', () => {
    const ledger = ledgerWith(['| devops-01 | Myth | folklore | — | — | `sre.ts#3:key` |']);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('folklore') && f.includes('key')));
});

test('accepts a folklore claim used as a distractor', () => {
    const ledger = ledgerWith(['| devops-01 | Myth | folklore | — | — | `sre.ts#3:distractor` |']);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.deepEqual(failures, []);
});

test('rejects an unsupported claim used in any role', () => {
    const ledger = ledgerWith(['| devops-01 | Unknown | unsupported | — | — | `sre.ts#3:distractor` |']);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('unsupported')));
});

test('rejects a question index beyond the bank file length', () => {
    const ledger = ledgerWith(['| devops-01 | Claim | strong | — | [1] | `sre.ts#44:key` |']);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('44')));
});

test('rejects a question reference to an unknown bank file', () => {
    const ledger = ledgerWith(['| devops-01 | Claim | strong | — | [1] | `rookie.ts#2:key` |']);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('rookie.ts')));
});

test('rejects a malformed question reference', () => {
    const ledger = ledgerWith(['| devops-01 | Claim | strong | — | [1] | `sre.ts-3-key` |']);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('sre.ts-3-key')));
});

test('rejects an ungraded claim once the area reaches L2', () => {
    const ledger = ledgerWith(['| devops-01 | Claim | | — | [1] | — |'], 'L2');
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('L2')));
});

test('allows an ungraded claim at L1', () => {
    const ledger = ledgerWith(['| devops-01 | Claim | | — | — | — |'], 'L1');
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.deepEqual(failures, []);
});

test('requires a boundary on graded claims once the area reaches L3', () => {
    const ledger = ledgerWith(['| devops-01 | Claim | strong | — | [1] | — |'], 'L3');
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('L3')));
});

test('warns when a strong claim has no question covering it', () => {
    const ledger = ledgerWith(['| devops-01 | Claim | strong | — | [1] | — |'], 'L4');
    const { warnings } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(warnings.some(w => w.includes('devops-01')));
});

test('rejects a strong claim that cites no sources', () => {
    const ledger = ledgerWith(['| devops-01 | Uncited but strong | strong | — | — | — |']);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('devops-01') && f.includes('no sources')));
});

test('rejects a moderate claim that cites no sources', () => {
    const ledger = ledgerWith(['| devops-01 | Uncited but moderate | moderate | — | — | — |']);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('devops-01') && f.includes('no sources')));
});

test('rejects two claims keyed to the same question reference', () => {
    const ledger = ledgerWith([
        '| devops-01 | First | strong | — | [1] | `sre.ts#3:key` |',
        '| devops-02 | Second | strong | — | [1] | `sre.ts#3:key` |',
    ]);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('sre.ts#3:key')));
});

test('allows two claims to reference the same question index in different roles', () => {
    const ledger = ledgerWith([
        '| devops-01 | Key claim | strong | — | [1] | `sre.ts#3:key` |',
        '| devops-02 | Distractor claim | folklore | — | — | `sre.ts#3:distractor` |',
    ]);
    const { failures } = checkLedger(ledger, { questionCounts: COUNTS });
    assert.deepEqual(failures, []);
});

test('rejects a second pass whose query list did not grow', () => {
    const text = LEDGER
        .replace(
            '| 1 | 2026-08-09 | L2 | 5 | 3 claims |',
            '| 1 | 2026-08-09 | L1 | 2 | 3 claims |\n| 2 | 2026-08-10 | L2 | 2 | graded |',
        );
    const { failures } = checkLedger(parseLedger(text), { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('Queries already run') || f.includes('must grow')));
});

test('accepts a second pass whose query list grew', () => {
    const text = LEDGER
        .replace(
            '| 1 | 2026-08-09 | L2 | 5 | 3 claims |',
            '| 1 | 2026-08-09 | L1 | 1 | 3 claims |\n| 2 | 2026-08-10 | L2 | 1 | graded |',
        )
        .replace(
            '- `trunk based development delivery performance`\n',
            '- `trunk based development delivery performance`\n- `a third distinct query not asked before`\n',
        );
    const { failures } = checkLedger(parseLedger(text), { questionCounts: COUNTS });
    assert.deepEqual(failures, []);
});

test('rejects maturity that advances more than one rung past the previous pass', () => {
    const text = LEDGER
        .replace('- **Maturity:** L2', '- **Maturity:** L4')
        .replace(
            '| 1 | 2026-08-09 | L2 | 5 | 3 claims |',
            '| 1 | 2026-08-09 | L1 | 1 | 3 claims |\n| 2 | 2026-08-10 | L1 | 1 | more |',
        )
        .replace(
            '- `trunk based development delivery performance`\n',
            '- `trunk based development delivery performance`\n- `a new query for the second pass`\n',
        );
    const { failures } = checkLedger(parseLedger(text), { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('one rung')));
});

test('rejects an empty Open gaps section', () => {
    const text = LEDGER.replace(
        '## Open gaps\n\nNothing yet.\n',
        '## Open gaps\n\n',
    );
    const { failures } = checkLedger(parseLedger(text), { questionCounts: COUNTS });
    assert.ok(failures.some(f => f.includes('Open gaps')));
});

test('module imports cleanly without process.argv[1]', () => {
    const moduleUrl = new URL('./validate-ledger.mjs', import.meta.url).href;
    const cmd = `import('${moduleUrl}').then(m => console.log(Object.keys(m)))`;
    const result = execFileSync('node', ['--input-type=module', '-e', cmd], { encoding: 'utf8' });
    assert.ok(result.includes('parseLedger'));
    assert.ok(result.includes('checkLedger'));
    assert.ok(result.includes('countQuestions'));
});