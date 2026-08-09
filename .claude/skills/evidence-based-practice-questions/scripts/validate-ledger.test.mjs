import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseLedger } from './validate-ledger.mjs';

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