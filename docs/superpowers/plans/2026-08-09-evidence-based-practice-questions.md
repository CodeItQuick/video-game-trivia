# Evidence-Based Practice Questions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a skill that researches what the empirical literature supports about software practice, records it as a graded claims ledger that deepens on every run, and turns those grades into quiz questions measuring a candidate's distance from the evidence.

**Architecture:** Four documentation files define the process and the ledger format; one Node script enforces the format mechanically; one research pass produces the first real ledger. The ledger — not prose — is the durable artifact, which is what lets repeated runs accumulate rather than repeat.

**Tech Stack:** Markdown skill files, plain ESM `.mjs` scripts (no dependencies, matching the existing `validate-bank.mjs`), `node:test` + `node:assert/strict` for script tests, the Consensus MCP connector for research.

## Global Constraints

Copied verbatim from `docs/superpowers/specs/2026-08-09-evidence-based-practice-questions-design.md`. Every task's requirements implicitly include this section.

- **No `RawQuestion` schema change.** Traceability is the ledger's `Questions` column.
- **Tier files hold exactly 10 questions.** `c` stays fully correct, `d` stays partial credit — `TieredQuestioner.answer()` depends on both.
- **`domain/src` is the source.** `server/src/domain/dist/` is build output, changed only by `npm run build` in `domain/`. Never hand-edit it.
- **No citation that did not come back from a tool call.** Not a recalled paper, not a canonical reference that "must" exist.
- **Every keyed answer traces to a `strong` or `moderate` claim.**
- **Claim IDs are never reused or renumbered.** A wrong claim is marked `retired` in place.
- **One rung per run** on the L0–L4 ladder.
- **`rookie.ts` is out of scope** in every area. In-scope devops files are `sre.ts`, `platform.ts`, `staff.ts` only.
- **Consensus connector: run two queries at a time.** Batches of three reliably rate-limit. A rate-limited call is not a null result — re-run it.
- **Skill directory:** `.claude/skills/evidence-based-practice-questions/`.

---

## File Structure

| File | Responsibility |
|---|---|
| `.claude/skills/evidence-based-practice-questions/references/grading-rubric.md` | Defines the five evidence grades and how grades map to question parts. The vocabulary everything else depends on. |
| `.claude/skills/evidence-based-practice-questions/references/ledger-template.md` | Defines the ledger file format the validator enforces. |
| `.claude/skills/evidence-based-practice-questions/references/consensus-queries.md` | Query patterns per maturity level, the citation rule, connector notes. |
| `.claude/skills/evidence-based-practice-questions/SKILL.md` | The process: read note → research → update ledger → validate → stop. Entry point. |
| `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs` | Parses a ledger and enforces its invariants. Exits non-zero on failure. |
| `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.test.mjs` | `node:test` suite for the parser and checks. |
| `docs/research/practice/devops.md` | The first real ledger, produced by Task 5. |

Grading rubric and template come first because they define the contract the validator enforces and the SKILL.md describes.

---

### Task 1: Grading rubric and ledger template

Defines the format. No code — but it is the contract Tasks 2–5 are written against, so it gets its own reviewer gate.

**Files:**
- Create: `.claude/skills/evidence-based-practice-questions/references/grading-rubric.md`
- Create: `.claude/skills/evidence-based-practice-questions/references/ledger-template.md`

**Interfaces:**
- Consumes: nothing.
- Produces: the grade vocabulary `strong | moderate | contested | folklore | unsupported | retired`; the claim ID format `<area>-NN`; the question reference format `<file>#<index>:<role>` with role in `key | d | distractor`; the ledger section headings `## Claims ledger`, `## Research log`, `## Open gaps`, `## Sources`. Tasks 2, 3, 4 and 5 all depend on these exact strings.

- [ ] **Step 1: Create the grading rubric**

Write `.claude/skills/evidence-based-practice-questions/references/grading-rubric.md`:

````markdown
# Evidence grades

Every claim in a ledger carries exactly one grade.

| Grade | Meaning |
|---|---|
| `strong` | Multiple independent studies, a meta-analysis, or large-sample longitudinal work converge on the claim |
| `moderate` | Two or more consistent studies, or one large well-designed study, with no credible contradiction found |
| `contested` | Credible studies disagree; a boundary condition decides which way it goes |
| `folklore` | Widely asserted in practice; no empirical support returned, and possibly contradicted |
| `unsupported` | The research consulted was silent. A statement about coverage, not about truth |
| `retired` | The claim was wrong or was superseded. Kept in place so its ID is never reused |

## `folklore` and `unsupported` are not the same

`folklore` means the claim was searched for and the literature did not back it.
That is a finding, and a useful one — it is exactly what a confident but
under-informed practitioner believes.

`unsupported` means nothing relevant came back either way. It is a gap in
coverage, and it says nothing about whether the claim is true.

Merging them destroys the distinction the whole skill runs on. Do not grade
something `folklore` because a search was shallow.

## How grades map to question parts

This is the mechanism that makes the quiz measure distance from the evidence
rather than vocabulary.

| Question part | Grade required | Why |
|---|---|---|
| Keyed answer `c` | `strong` or `moderate` | The candidate is being marked right or wrong against it |
| Partial credit `d` | `strong` or `moderate` | A defensible reading that misses a boundary condition |
| Distractors `a` `b` `e` `f` | `folklore` preferred | What an under-informed practitioner actually believes beats an invented wrong answer |
| Any part | never `unsupported` | Nothing is known — it can be neither keyed nor confidently marked wrong |

**At least one distractor per authored question should be a graded `folklore`
claim.** A question whose wrong answers are all invented tests recall; a
question whose wrong answers are real widespread beliefs tests calibration.

## `contested` as a keyed answer

Permitted only where the keyed answer *is* that the evidence is mixed and the
boundary condition decides. This is rare and the validator rejects it — the
legitimate case is approved by a human overriding the check, not by weakening
the check.

## Worked examples

| Claim | Grade | Why |
|---|---|---|
| Deployment frequency and stability improve together rather than trading off | `strong` | Large-sample survey work across many years converges |
| Adopting Kubernetes improves delivery performance | `folklore` | Widely assumed; the evidence is about practices, not the tool |
| Pair programming reduces defect density | `contested` | Studies disagree; task complexity and pair experience decide |
| Service meshes reduce incident rate | `unsupported` | No study returned either way |
````

- [ ] **Step 2: Create the ledger template**

Write `.claude/skills/evidence-based-practice-questions/references/ledger-template.md`:

````markdown
# Ledger template

One file per area at `docs/research/practice/<area>.md`.

The claims ledger is the payload. Everything else exists to make its grades
defensible and to tell the next run what to do.

Section headings are load-bearing — `validate-ledger.mjs` finds content by
them. Do not rename `## Claims ledger`, `## Research log`, `## Open gaps` or
`## Sources`.

---

```markdown
# <Area> — Practice Evidence

- **Area:** `devops`
- **Banks:** `domain/src/devops_questions/{sre,platform,staff}.ts`
- **Maturity:** L1
- **Passes:** 1
- **Last researched:** YYYY-MM-DD

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| devops-01 | Deployment frequency and stability improve together rather than trading off | strong | — | [1][2] | — |
| devops-04 | Heavier change-approval processes do not reduce change failure rate | strong | Regulated contexts unexamined | [3] | `staff.ts#4:key` |
| devops-12 | Adopting Kubernetes improves delivery performance | folklore | — | — | `staff.ts#4:distractor` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-09 | L1 | 5 | 14 claims, ungraded |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `software delivery performance deployment frequency lead time change failure rate`
- `continuous delivery practices organizational performance empirical study`

## Open gaps

What the next pass should target, and why.

## Sources

1. [Paper Title](https://consensus.app/papers/details/…) (Authors, Year, Journal)
```

## Column rules

- **ID** — `<area>-NN`, zero-padded, assigned in order of first appearance.
  Never reused, never renumbered. A wrong claim becomes grade `retired`.
- **Claim** — one sentence, stated precisely enough to be gradable. "CI is
  good" is not a claim; "continuous integration reduces lead time" is.
- **Grade** — one of the six in `grading-rubric.md`.
- **Boundary** — where the claim stops holding. `—` until the L3 pass fills it.
- **Sources** — `[N]` references into the Sources list. Empty for `folklore`
  and `unsupported`.
- **Questions** — comma-separated `<file>#<index>:<role>`, role one of `key`,
  `d`, `distractor`. `—` when no question uses the claim. Index is 1-based
  within the tier file.
````

- [ ] **Step 3: Verify both files exist and are readable**

Run:

```bash
ls .claude/skills/evidence-based-practice-questions/references/
```

Expected: `grading-rubric.md` and `ledger-template.md` listed.

- [ ] **Step 4: Commit**

```bash
git add .claude/skills/evidence-based-practice-questions/references/grading-rubric.md .claude/skills/evidence-based-practice-questions/references/ledger-template.md
git commit -m "feat(skill): define evidence grades and ledger format

The grade vocabulary and ledger layout the rest of the skill is written
against. Grades map onto question parts: strong/moderate key answers,
folklore claims become distractors, which is what makes a score a
distance from the evidence rather than a vocabulary check."
```

---

### Task 2: Ledger parser

**Files:**
- Create: `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs`
- Test: `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.test.mjs`

**Interfaces:**
- Consumes: the section headings, claim ID format, and question reference format from Task 1.
- Produces: `parseLedger(text)` returning `{ area, maturity, claims, sources, log, queries }` where `claims` is an array of `{ id, claim, grade, boundary, sources: number[], questions: Array<{ file, index, role, raw, malformed? }> }`, `sources` is `number[]`, `log` is an array of `{ pass, date, level, queries, added }`, and `queries` is `string[]`. Task 3 consumes this exact shape.

- [ ] **Step 1: Write the failing test**

Create `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.test.mjs`:

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```bash
node --test .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.test.mjs
```

Expected: FAIL — `Cannot find module … validate-ledger.mjs`.

- [ ] **Step 3: Write the parser**

Create `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs`:

```js
#!/usr/bin/env node
// Parses and checks a practice-evidence ledger produced by the
// evidence-based-practice-questions skill. See references/ledger-template.md
// for the format and references/grading-rubric.md for the grades.
//
// Usage: node validate-ledger.mjs <ledger.md> [--bank-dir domain/src/<area>_questions]
// Exits non-zero if any check fails.

export const GRADES = new Set([
    'strong', 'moderate', 'contested', 'folklore', 'unsupported', 'retired',
]);

export const ROLES = new Set(['key', 'd', 'distractor']);

// Grades permitted to back a keyed or partial-credit answer.
export const KEYABLE = new Set(['strong', 'moderate']);

const EMPTY_CELL = /^(—|-|)$/;

/**
 * Splits the document into `## Heading` sections, lower-cased. A `###`
 * subheading stays inside its parent section, which is how the query list
 * rides along with the research log.
 */
function sections(text) {
    const found = {};
    let current = null;
    for (const line of text.split('\n')) {
        const heading = line.match(/^##\s+(.+?)\s*$/);
        if (heading) {
            current = heading[1].toLowerCase();
            found[current] = [];
            continue;
        }
        if (current) found[current].push(line);
    }
    return found;
}

/** Markdown table rows as cell arrays, with the `|---|` separator dropped. */
function tableRows(lines = []) {
    return lines
        .filter(line => line.trim().startsWith('|'))
        .map(line =>
            line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim()),
        )
        .filter(cells => !cells.every(cell => /^:?-+:?$/.test(cell)));
}

function parseQuestionRef(raw) {
    const match = raw.match(/^([\w.-]+)#(\d+):(\w+)$/);
    if (!match) return { raw, malformed: true };
    return { file: match[1], index: Number(match[2]), role: match[3], raw };
}

function parseClaims(lines) {
    const [, ...body] = tableRows(lines);
    return body.map(cells => {
        const [id = '', claim = '', grade = '', boundary = '', sources = '', questions = ''] = cells;
        return {
            id,
            claim,
            grade,
            boundary: EMPTY_CELL.test(boundary) ? '' : boundary,
            sources: [...sources.matchAll(/\[(\d+)\]/g)].map(m => Number(m[1])),
            questions: questions
                .split(',')
                .map(ref => ref.trim().replace(/`/g, ''))
                .filter(ref => !EMPTY_CELL.test(ref))
                .map(parseQuestionRef),
        };
    });
}

function parseLog(lines) {
    const [, ...body] = tableRows(lines);
    return body.map(([pass = '', date = '', level = '', queries = '', added = ''] = []) => ({
        pass: Number(pass),
        date,
        level,
        queries: Number(queries),
        added,
    }));
}

/** Verbatim queries are the backticked bullets inside the research log. */
function parseQueries(lines = []) {
    return lines
        .map(line => line.match(/^-\s+`(.+)`\s*$/))
        .filter(Boolean)
        .map(match => match[1]);
}

function parseSources(lines = []) {
    return lines
        .map(line => line.match(/^(\d+)\.\s+\S/))
        .filter(Boolean)
        .map(match => Number(match[1]));
}

function field(text, name) {
    const match = text.match(new RegExp(`^-\\s+\\*\\*${name}:\\*\\*\\s*(.+?)\\s*$`, 'm'));
    return match ? match[1].replace(/`/g, '').trim() : '';
}

export function parseLedger(text) {
    const found = sections(text);
    return {
        area: field(text, 'Area'),
        maturity: field(text, 'Maturity'),
        claims: parseClaims(found['claims ledger'] ?? []),
        log: parseLog(found['research log'] ?? []),
        queries: parseQueries(found['research log'] ?? []),
        sources: parseSources(found['sources'] ?? []),
    };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run:

```bash
node --test .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.test.mjs
```

Expected: PASS — 9 tests passing.

- [ ] **Step 5: Commit**

```bash
git add .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.test.mjs
git commit -m "feat(skill): parse the practice-evidence ledger

Reads claims, grades, source references, question references with their
roles, the research log and the verbatim query list out of a ledger
markdown file. Malformed question references are flagged rather than
dropped so the checks in the next commit can report them."
```

---

### Task 3: Ledger checks

**Files:**
- Modify: `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs`
- Modify: `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.test.mjs`

**Interfaces:**
- Consumes: `parseLedger(text)` and the `GRADES`, `ROLES`, `KEYABLE` sets from Task 2.
- Produces: `checkLedger(ledger, { questionCounts })` returning `{ failures: string[], warnings: string[] }`, where `questionCounts` is an object mapping a bank filename to its question count (e.g. `{ 'sre.ts': 10 }`). Also `countQuestions(bankDir)` returning that object, and a CLI entry point.

- [ ] **Step 1: Write the failing tests**

Append to `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.test.mjs`:

```js
import { checkLedger } from './validate-ledger.mjs';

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
```

- [ ] **Step 2: Run tests to verify they fail**

Run:

```bash
node --test .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.test.mjs
```

Expected: FAIL — `checkLedger is not a function`.

- [ ] **Step 3: Implement the checks**

Append to `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs`:

```js
import { readFileSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';

const LEVEL = maturity => Number(String(maturity).replace(/^L/, '')) || 0;

/**
 * Counts questions per bank file, so a ledger cannot point at question 44 of a
 * ten-question tier. `rookie.ts` is excluded — it is out of scope for this
 * skill and a reference to it is a scope error, not a valid target.
 */
export function countQuestions(bankDir) {
    const counts = {};
    for (const file of readdirSync(bankDir)) {
        if (!file.endsWith('.ts') || basename(file) === 'rookie.ts') continue;
        const text = readFileSync(join(bankDir, file), 'utf8');
        counts[file] = (text.match(/^\s*question:/gm) ?? []).length;
    }
    return counts;
}

export function checkLedger(ledger, { questionCounts }) {
    const failures = [];
    const warnings = [];
    const declaredSources = new Set(ledger.sources);
    const level = LEVEL(ledger.maturity);
    const seen = new Set();

    for (const claim of ledger.claims) {
        const where = claim.id || '(missing id)';

        if (seen.has(claim.id)) failures.push(`${where}: duplicate claim ID`);
        seen.add(claim.id);

        if (!new RegExp(`^${ledger.area}-\\d{2}$`).test(claim.id)) {
            failures.push(`${where}: ID does not match '<${ledger.area}>-NN'`);
        }

        if (claim.grade && !GRADES.has(claim.grade)) {
            failures.push(`${where}: unknown grade '${claim.grade}'`);
        }
        if (!claim.grade && level >= 2) {
            failures.push(`${where}: ungraded, but the area is at L${level} — L2 means every claim is graded`);
        }
        if (level >= 3 && KEYABLE.has(claim.grade) && !claim.boundary) {
            failures.push(`${where}: no boundary, but the area is at L${level} — L3 means every strong/moderate claim is bounded`);
        }

        for (const source of claim.sources) {
            if (!declaredSources.has(source)) {
                failures.push(`${where}: cites [${source}], which is not in Sources`);
            }
        }

        for (const ref of claim.questions) {
            if (ref.malformed) {
                failures.push(`${where}: malformed question reference '${ref.raw}'`);
                continue;
            }
            if (!ROLES.has(ref.role)) {
                failures.push(`${where}: unknown role '${ref.role}' in '${ref.raw}'`);
            }
            if (!(ref.file in questionCounts)) {
                failures.push(`${where}: '${ref.raw}' points at unknown or out-of-scope bank file '${ref.file}'`);
            } else if (ref.index < 1 || ref.index > questionCounts[ref.file]) {
                failures.push(`${where}: '${ref.raw}' index ${ref.index} is outside ${ref.file} (1-${questionCounts[ref.file]})`);
            }

            if (claim.grade === 'unsupported') {
                failures.push(`${where}: grade 'unsupported' cannot be used in any question role ('${ref.raw}')`);
            } else if ((ref.role === 'key' || ref.role === 'd') && !KEYABLE.has(claim.grade)) {
                failures.push(`${where}: grade '${claim.grade}' cannot back role '${ref.role}' — only strong or moderate may be keyed`);
            }
        }

        if (level >= 4 && KEYABLE.has(claim.grade) && claim.questions.length === 0) {
            warnings.push(`${where}: graded '${claim.grade}' but no question covers it`);
        }
    }

    if (ledger.log.length === 0) failures.push('Research log has no passes recorded');
    if (ledger.queries.length === 0) failures.push('No verbatim queries recorded — the next pass cannot avoid repeating them');

    return { failures, warnings };
}

function main(argv) {
    const args = argv.slice(2);
    const ledgerPath = args.find(a => !a.startsWith('--'));
    if (!ledgerPath) {
        console.error('Usage: node validate-ledger.mjs <ledger.md> [--bank-dir <dir>]');
        return 1;
    }
    const dirFlag = args.indexOf('--bank-dir');
    const ledger = parseLedger(readFileSync(ledgerPath, 'utf8'));
    const bankDir = dirFlag !== -1 ? args[dirFlag + 1] : `domain/src/${ledger.area}_questions`;
    const { failures, warnings } = checkLedger(ledger, { questionCounts: countQuestions(bankDir) });

    console.log(`Ledger: ${ledgerPath}`);
    console.log(`Area: ${ledger.area}   Maturity: ${ledger.maturity}   Claims: ${ledger.claims.length}   Passes: ${ledger.log.length}`);

    const byGrade = {};
    for (const claim of ledger.claims) byGrade[claim.grade || '(ungraded)'] = (byGrade[claim.grade || '(ungraded)'] ?? 0) + 1;
    console.log('\nGrade                 claims');
    for (const [grade, count] of Object.entries(byGrade).sort()) {
        console.log(`${grade.padEnd(20)} ${String(count).padStart(6)}`);
    }

    if (warnings.length) {
        console.log(`\nWarnings (${warnings.length}):`);
        for (const warning of warnings) console.log(`  ${warning}`);
    }
    if (failures.length) {
        console.log(`\nFailures (${failures.length}):`);
        for (const failure of failures) console.log(`  ${failure}`);
        return 1;
    }
    console.log('\nAll ledger checks passed.');
    return 0;
}

if (import.meta.url === `file://${process.argv[1]}`) process.exit(main(process.argv));
```

- [ ] **Step 4: Run tests to verify they pass**

Run:

```bash
node --test .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.test.mjs
```

Expected: PASS — all 24 tests passing.

- [ ] **Step 5: Commit**

```bash
git add .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.test.mjs
git commit -m "feat(skill): enforce the ledger invariants

The load-bearing check is that a folklore or contested claim may never
back a keyed answer, and an unsupported claim may not be used at all — a
question can only be scored against evidence that exists. Also enforces
claim ID uniqueness and area match, resolvable source references,
in-range question references against the real tier files, and maturity
consistency: L2 means every claim is graded, L3 means every strong or
moderate claim is bounded.

rookie.ts is treated as an unknown bank file, so a reference to it fails
as the scope error it is."
```

---

### Task 4: SKILL.md and query patterns

**Files:**
- Create: `.claude/skills/evidence-based-practice-questions/SKILL.md`
- Create: `.claude/skills/evidence-based-practice-questions/references/consensus-queries.md`

**Interfaces:**
- Consumes: everything from Tasks 1–3 — grade names, ledger sections, the validator path and its CLI.
- Produces: the invocable skill. Task 5 follows this document.

- [ ] **Step 1: Write the query reference**

Create `.claude/skills/evidence-based-practice-questions/references/consensus-queries.md`:

````markdown
# Querying Consensus per area

## The rule that matters

**No citation that did not come back from a tool call.** Not a paper you recall,
not a canonical reference that "must" exist, not a plausible reconstruction of
an author and year. A fabricated citation in a document that exists to justify
an employment-screening instrument is worse than no document.

If an area returns nothing usable, that is a finding. Record the claim as
`unsupported` with an empty Sources cell.

## Connector notes

- **Tool:** `mcp__claude_ai_Consensus__search`
- **Parameters:** `query` only. Do not set `year_min`, `study_types`, `domain`
  or `sjr_max` — the foundational delivery-performance work is not recent, and
  a year filter removes exactly what a landscape pass needs.
- **Rate limits are real.** Run **two queries at a time**. Batches of three
  reliably return one `Rate limit exceeded`. A rate-limited call is not a null
  result — re-run it rather than recording the area as under-sourced.
- **Result shape:** ~20 numbered results per query with title, authors, year,
  citation count, journal, a `consensus.app` URL and an abstract. Enough to
  satisfy the citation rule without a follow-up fetch.
- Keep URLs verbatim, including the `?utm_source=` suffix.

## Queries by maturity level

The level determines what to ask, which is what stops a second pass from
repeating the first.

| Level | Query shape | Aim |
|---|---|---|
| **L1** landscape | `<area> practices outcomes empirical study`, `<area> systematic literature review` | Enumerate what claims exist |
| **L2** graded | One query per claim, phrased as the claim: `trunk based development delivery performance` | Find support or its absence |
| **L3** bounded | `<claim> moderating factors team size context` | Find where it stops holding |
| **L4** question-ready | None — L4 is a mapping pass over the bank, not a research pass |

**Before running anything, read the ledger's `### Queries already run` list. A
run must not repeat a logged query.** If every useful query for the current
level is already logged, the area is done at that level — advance it.

## Reading results

A result is usable for a citation only if the tool returned enough to identify
it: title, plus at least one of authors, year, DOI or link.

A result supports a **claim** only if the returned text actually says it.
Consensus returns claim-level snippets; a snippet that gestures at a topic is
not a finding about it. When the snippet is thin, grade the claim `unsupported`
rather than `moderate`.
````

- [ ] **Step 2: Write SKILL.md**

Create `.claude/skills/evidence-based-practice-questions/SKILL.md`:

````markdown
---
name: evidence-based-practice-questions
description: Use when the technical question banks in domain/src/*_questions/ should test evidence-based practice rather than tool vocabulary — when asked what the research actually supports about devops, testing or code quality practice, when building or deepening the evidence base for an area, or when authoring questions that measure how far a candidate's beliefs sit from the empirical findings. Researches one area one maturity level at a time via the Consensus connector, maintains a graded claims ledger in docs/research/practice/, and flags uncovered claims and folklore-backed questions. Does not author questions unless explicitly asked.
---

# Evidence-Based Practice Questions

## Overview

The technical banks test whether a candidate can recall what a tool is. Of the
40 `devops_questions` items, roughly four touch anything the research speaks to;
the rest ask what a Kubernetes Pod or a Dockerfile is. Meanwhile the things
actually known to predict delivery performance go untested.

This skill closes that gap by building, one area at a time, a **graded ledger of
practice claims** — what the literature supports, what it contests, and what is
widely believed with no support at all. Those grades then drive question
authoring: findings key the answers, folklore supplies the distractors.

**The ledger is the artifact, not prose.** That is what lets repeated runs
accumulate. A run reads the previous ledger, advances the area one rung, and
appends. Prose would either duplicate or be rewritten.

## When to Use

- Asked what the evidence supports about a practice area
- Deepening an area's evidence base — a second, third, or fourth pass
- Before authoring or revising questions in an in-scope technical bank
- Checking whether an existing question rests on folklore

Not for: question *form* — guessability, answer length, tone. That is
`sharpening-quiz-questions`. Not for work-style items — that is
`research-backed-questions`.

## The seam with the other two skills

Order of operations is evidence → substance → form.

| This skill | `research-backed-questions` | `sharpening-quiz-questions` |
|---|---|---|
| Is this worth testing, per the evidence? | Does this item measure its construct? | Can the answer be guessed from form? |
| Technical practice areas | `work_style` only | Any `RawQuestion` bank |
| Claims ledger | Research note | Rewrites |

## Scope

**In, in priority order:** `devops`, `software_testing`, `code_quality`.

**Out permanently:** `dsa` and `frontend` (mathematics and API facts, no
practice literature), `general_questions` (trivia), `work_style` (owned
elsewhere), `dev_personality_questions` (MBTI).

**Deferred pending an L1 pass:** `agile`, `security`, `system_design`.

**The rookie tier of every area is out of scope.** Tool vocabulary is the right
thing to test at the entry tier, and a candidate who has never run a delivery
pipeline cannot meaningfully hold a belief about what predicts delivery
performance. For devops the in-scope files are `sre.ts`, `platform.ts` and
`staff.ts` only.

## Invariants

Check with
`node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/<area>.md`.

- **One rung per run.** An area advances L0→L1→L2→L3→L4, never further in a
  single pass. A run that races to L4 leaves fourteen ungraded claims behind it.
- **Claim IDs are never reused or renumbered.** Question references point at
  them. A wrong claim is graded `retired` in place.
- **No citation that did not come back from a tool call.**
- **A keyed answer traces to a `strong` or `moderate` claim.** `folklore` and
  `contested` may not key; `unsupported` may not be used at all.
- **No `RawQuestion` schema change.** Traceability lives in the ledger's
  `Questions` column.
- **`domain/src` is the source.** `server/src/domain/dist/` changes only by
  running `npm run build` in `domain/`.
- **Tier files hold exactly 10 questions**, `c` correct and `d` partial credit.

## Process

Work **one area at a time, one level at a time**.

### 1. Read the existing ledger

`docs/research/practice/<area>.md`. Its **Maturity** field says what this run
does; its **Queries already run** list says what this run may not ask again. If
no file exists the area is L0 and this run is an L1 landscape pass.

### 2. Research

Follow `references/consensus-queries.md` for the query shape at this level and
the citation rule. **Two queries at a time** — three rate-limits.

L4 is the exception: it is a mapping pass over the bank, not a research pass.

### 3. Update the ledger

Follow `references/ledger-template.md` for the format and
`references/grading-rubric.md` for the grades. Append claims, grades and
boundaries; add a Research log row; append the verbatim queries; update
**Maturity**; rewrite **Open gaps** for the next run.

### 4. Validate and commit

```bash
node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/<area>.md
```

Commit the ledger.

### 5. Stop

Report new and changed claims. At L4, report the uncovered claims and the
questions resting on folklore. **Do not open a file in `domain/src/`.**

The default outcome of this skill is a committed ledger and a list of flagged
questions — nothing else.

### 6. Author questions (only when asked)

One tier file per invocation, prompting between files. Replacing existing
tool-recall questions is in scope: the tiers are full at 10 questions, so
evidence-based questions displace rather than accumulate.

Every authored question updates the ledger's `Questions` column with
`<file>#<index>:<role>`. Then, from `domain/`:

```bash
npm test -- --run && npm run build && npm run lint
```

and re-run `validate-ledger.mjs`. Hand off to `sharpening-quiz-questions` for
the form pass.

## Common Mistakes

- **Citing a paper the connector did not return.** The single failure that makes
  this skill worse than useless.
- **Grading something `folklore` after a shallow search.** `folklore` means the
  literature was consulted and did not back the claim. When the search was thin,
  the honest grade is `unsupported`.
- **Advancing two rungs in one run.** Produces a ledger that looks complete and
  is not.
- **Repeating a logged query.** The query log exists precisely to prevent this;
  a run that re-asks the L1 questions at pass three has done nothing.
- **Writing claims too vague to grade.** "CI is good" cannot be supported or
  contradicted. "Continuous integration reduces lead time" can.
- **Authoring questions during a research pass.** Step 6 is separate so a
  proposed question is read after its justification has been accepted, not
  alongside it.
````

- [ ] **Step 3: Verify the skill is well-formed**

Run:

```bash
head -4 .claude/skills/evidence-based-practice-questions/SKILL.md && ls -R .claude/skills/evidence-based-practice-questions/
```

Expected: YAML frontmatter with `name:` and `description:`, and all five files present (`SKILL.md`, three references, two scripts).

- [ ] **Step 4: Commit**

```bash
git add .claude/skills/evidence-based-practice-questions/SKILL.md .claude/skills/evidence-based-practice-questions/references/consensus-queries.md
git commit -m "feat(skill): add evidence-based-practice-questions

The process document and the per-level query patterns. A run reads the
ledger's maturity level and its logged queries, advances the area exactly
one rung, appends, validates and stops — question authoring is a separate
invocation so a proposal is read after its justification is accepted.

Scoped to devops, software_testing and code_quality, entry tiers
excluded."
```

---

### Task 5: First devops research pass (L0 → L1)

The first real use of the skill. Produces the landscape ledger the later passes deepen.

**Files:**
- Create: `docs/research/practice/devops.md`

**Interfaces:**
- Consumes: `SKILL.md` process, `ledger-template.md` format, `grading-rubric.md` grades, `consensus-queries.md` L1 query shapes, `validate-ledger.mjs`.
- Produces: a validated L1 ledger for `devops` — claims enumerated and ungraded, with a query log that constrains the L2 pass.

- [ ] **Step 1: Confirm the area is at L0 and note the in-scope banks**

Run:

```bash
ls docs/research/practice/ 2>/dev/null; ls domain/src/devops_questions/
```

Expected: no `devops.md` (so the area is L0), and four tier files of which `rookie.ts` is out of scope.

- [ ] **Step 2: Run the first two L1 queries**

Call `mcp__claude_ai_Consensus__search` **twice in one message, not three times**:

1. `software delivery performance deployment frequency lead time change failure rate`
2. `continuous delivery practices organizational performance empirical study`

If either returns `Rate limit exceeded`, re-run that one alone before continuing.

- [ ] **Step 3: Run the next two L1 queries**

1. `trunk based development branching strategy delivery performance`
2. `DevOps adoption outcomes systematic literature review`

- [ ] **Step 4: Run the final L1 query**

1. `psychological safety organizational culture software team performance`

- [ ] **Step 5: Write the ledger**

Create `docs/research/practice/devops.md` following `references/ledger-template.md` exactly, with:

- `- **Area:** \`devops\``
- `- **Banks:** \`domain/src/devops_questions/{sre,platform,staff}.ts\``
- `- **Maturity:** L1`
- `- **Passes:** 1`
- `- **Last researched:** 2026-08-09`
- A `## Claims ledger` table with one row per distinct practice claim found. **Leave the Grade cell empty** — L1 enumerates, L2 grades. Boundary and Questions are `—`. Sources may be filled where a query already surfaced the supporting paper.
- A `## Research log` row: pass 1, date, level `L1`, queries `5`, and the claim count added.
- A `### Queries already run` list with all five queries verbatim in backticks.
- `## Open gaps` naming which claims most need grading first, and any area the five queries did not reach.
- `## Sources` numbered, using the exact URLs the connector returned.

The claims themselves are the output of the research and cannot be pre-written here. Write only what the returned snippets actually say — a snippet that gestures at a topic is not a claim about it.

- [ ] **Step 6: Validate the ledger**

Run:

```bash
node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/devops.md
```

Expected: PASS — `All ledger checks passed.` Ungraded claims are legal at L1; a failure mentioning `L2` means the Maturity field was set too high.

- [ ] **Step 7: Commit**

```bash
git add docs/research/practice/devops.md
git commit -m "docs(research): enumerate the devops practice-claim landscape

First L1 pass. Claims are enumerated and deliberately ungraded — L2
grades them. The verbatim query log constrains what the next pass may
ask, which is what stops repeated runs from re-asking the same five
questions.

No citation here did not come back from a Consensus tool call."
```

- [ ] **Step 8: Report and stop**

Report the claim count, the claims most worth grading first, and the fact that the area is now at L1. **Do not open a file in `domain/src/`** — question authoring is a separate, explicitly requested invocation.

---

## Self-Review

**Spec coverage.** Every spec section maps to a task: scope and seam → Task 4 (`SKILL.md`); artifact and claim IDs → Task 1 (`ledger-template.md`); evidence grades and the grade→question-part mapping → Task 1 (`grading-rubric.md`); maturity ladder → Tasks 1, 3 (enforced), 4 (documented); workflow → Task 4; invariants → Task 3 (mechanised) and Task 4 (stated); tooling → Tasks 2–3; first area → Task 5. The spec's three Open Questions (grade drift, cross-area claims) are deliberately not implemented — they are unresolved by design and noted in the spec for a later pass.

**Placeholder scan.** No `TBD`/`TODO`/"similar to Task N". The one place content is not pre-written is Task 5 Step 5, where the claims depend on what the connector returns — that is inherent to a research task, and the step specifies the exact file structure, the exact field values, and the rule constraining what may be written.

**Type consistency.** `parseLedger` returns `{ area, maturity, claims, log, queries, sources }` in Task 2 and is consumed with those exact names in Task 3. `checkLedger(ledger, { questionCounts })` matches between its definition, its tests, and `main()`. `GRADES`, `ROLES` and `KEYABLE` are defined once in Task 2 and used in Task 3. Question reference fields `{ file, index, role, raw, malformed }` are consistent across parser, tests and checks. Section headings (`## Claims ledger`, `## Research log`, `## Sources`) match between `ledger-template.md`, the parser's `sections()` lookups, and Task 5's ledger.