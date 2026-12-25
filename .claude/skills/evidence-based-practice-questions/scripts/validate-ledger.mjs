#!/usr/bin/env node
// Parses and checks a practice-evidence ledger produced by the
// evidence-based-practice-questions skill. See references/ledger-template.md
// for the format and references/grading-rubric.md for the grades.
//
// Usage: node validate-ledger.mjs <ledger.md> [--bank-dir domain/src/<area>-questions]
// Exits non-zero if any check fails.

export const GRADES = new Set([
    'strong', 'moderate', 'contested', 'folklore', 'unsupported', 'retired',
]);

export const ROLES = new Set(['key', 'd', 'distractor']);

// Grades permitted to back a keyed or partial-credit answer.
export const KEYABLE = new Set(['strong', 'moderate']);

const EMPTY_CELL = /^(—|-|)$/;

/**
 * How many questions one claim may key before the ledger is warned about it.
 * QUIZ-165.
 *
 * A bank grows either by finding more claims or by asking the same claim more
 * ways, and only the first is honest. The ledger caught itself doing the second
 * once already, with flakiness root causes "asked three times in three
 * costumes", and nothing measured it.
 *
 * Five rather than three, because a flat number misjudges a compound claim.
 * `software_testing-14` names async wait, concurrency, order dependency and
 * infrastructure, which is four beliefs and four honest questions, while a
 * claim stating one measured proportion is one question. A claim that genuinely
 * holds more facets says so in `## Claim ceilings` rather than being ignored.
 */
export const DEFAULT_CLAIM_CEILING = 5;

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

/**
 * The per-claim overrides in `## Claim ceilings`, as `id — number — reason`.
 * QUIZ-165. A claim may carry more questions than the default only by saying
 * here how many facets it holds, so the exception is written down rather than
 * argued each time.
 */
function parseCeilings(lines = []) {
    const ceilings = {};
    for (const line of lines) {
        const match = line.match(/^-\s+`([\w-]+)`\s+—\s+(\d+)\s+—\s+(.+?)\s*$/);
        if (match) ceilings[match[1]] = { limit: Number(match[2]), reason: match[3] };
    }
    return ceilings;
}

/**
 * The questions a ledger declares it will never key, as `file#index — reason`.
 * QUIZ-164.
 *
 * "Every question keys a claim" is the rule that makes this bank worth more
 * than the other thirteen, and it has always had exceptions: a question asking
 * what a fixture is tests vocabulary, and no finding speaks to vocabulary. The
 * exceptions were prose in `## Open gaps`, which cannot tell a deliberate gap
 * from a question somebody forgot to key.
 *
 * Declaring this section opts a ledger into the check. A ledger without one is
 * unaffected, because most areas are mid-conversion and would drown in it.
 */
function parseUncited(lines = []) {
    const uncited = {};
    for (const line of lines) {
        const match = line.match(/^-\s+`([\w.-]+#\d+)`\s+—\s+(.+?)\s*$/);
        if (match) uncited[match[1]] = match[2];
    }
    return uncited;
}

/** True when a `## Open gaps` section has at least one non-blank line. */
function hasOpenGaps(lines = []) {
    return lines.some(line => line.trim().length > 0);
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
        ceilings: parseCeilings(found['claim ceilings'] ?? []),
        uncited: parseUncited(found['uncited by design'] ?? []),
        declaresUncited: Boolean(found['uncited by design']),
        hasOpenGaps: hasOpenGaps(found['open gaps'] ?? []),
    };
}

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';
import { pathToFileURL } from 'node:url';

const LEVEL = maturity => Number(String(maturity).replace(/^L/, '')) || 0;

/**
 * Counts questions per bank file, so a ledger cannot point at question 44 of a
 * ten-question tier. The entry tier of every in-scope area is out of scope for
 * this skill, and a reference to it is a scope error, not a valid target. The
 * tier files are named per area rather than by a shared convention, so the
 * entry tier is listed here by area and looked up from the ledger's own Area
 * field. An area absent from this map excludes nothing.
 */
/**
 * The bank files a ledger declares in scope, from its own `Banks:` line:
 *
 *   - **Banks:** `domain/src/software-testing-questions/{mid,senior}-tester.ts`
 *
 * Scope is declared once, in the ledger, and read from here by both this
 * validator and domain/scripts/generate-citations.mjs. A tier the ledger does not
 * list is out of scope, which is how an area keeps its entry tier excluded:
 * by leaving it out of Banks, not by being named in a table here.
 *
 * The value sits on the Banks line itself, as the generator requires. An empty
 * Banks line declares no bank, and does not read the next line.
 */
export function parseBanks(ledgerText) {
    const line = ledgerText.match(/^-\s+\*\*Banks:\*\*[ \t]*(.+?)[ \t]*$/m);
    if (!line) return [];

    const spec = line[1].replace(/`/g, '').trim();
    const braces = spec.match(/^(.*)\{(.+)\}(.*)$/);
    return braces
        ? braces[2].split(',').map(name => `${braces[1]}${name.trim()}${braces[3]}`)
        : [spec];
}

export function countQuestions(bankFiles) {
    const counts = {};
    for (const file of bankFiles) {
        // A ledger is opened before its bank is authored, and the pair of
        // tickets is sequenced that way deliberately: research first, questions
        // after L2. A declared bank file that is not on disk yet contributes no
        // counts, so any reference to it fails as an unknown file rather than
        // crashing the validator. `prompting` opened in exactly this state.
        if (!existsSync(file)) continue;
        const text = readFileSync(file, 'utf8');
        counts[basename(file)] = (text.match(/^\s*question:/gm) ?? []).length;
    }
    return counts;
}

export function checkLedger(ledger, { questionCounts }) {
    const failures = [];
    const warnings = [];
    const declaredSources = new Set(ledger.sources);
    const level = LEVEL(ledger.maturity);
    const seen = new Set();
    const seenRefs = new Map();

    for (const claim of ledger.claims) {
        const where = claim.id || '(missing id)';

        if (seen.has(claim.id)) failures.push(`${where}: duplicate claim ID`);
        seen.add(claim.id);

        if (KEYABLE.has(claim.grade) && claim.sources.length === 0) {
            failures.push(`${where}: grade '${claim.grade}' cites no sources — strong/moderate claims must cite at least one`);
        }

        // QUIZ-175. Two digits capped a ledger at 99 claims, which
        // `software_testing` reached during E16 and would have met as a
        // malformed-id failure mid-pass. Ids stay zero-padded to two digits
        // below 100, so `-07` and `-100` read and sort together.
        if (!new RegExp(`^${ledger.area}-\\d{2,3}$`).test(claim.id)) {
            failures.push(`${where}: ID does not match '<${ledger.area}>-NN' or '<${ledger.area}>-NNN'`);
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

            if (ref.role === 'key') {
                const refKey = `${ref.file}#${ref.index}:key`;
                if (seenRefs.has(refKey)) {
                    failures.push(`${where}: '${refKey}' is already the keyed reference for ${seenRefs.get(refKey)} — a question may have only one keyed claim`);
                } else {
                    seenRefs.set(refKey, where);
                }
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

        // QUIZ-165. Counted on keyed questions only: a claim standing behind
        // many distractors is reused, not restated.
        const keyed = claim.questions.filter(ref => ref.role === 'key').length;
        const override = ledger.ceilings?.[claim.id];
        const ceiling = override?.limit ?? DEFAULT_CLAIM_CEILING;
        if (keyed > ceiling) {
            warnings.push(
                override
                    ? `${where}: ${keyed} questions key this, past its declared ceiling of ${ceiling} (${override.reason})`
                    : `${where}: ${keyed} questions key this, past the ceiling of ${ceiling} — find another claim, or declare its facets in '## Claim ceilings'`,
            );
        }
    }

    // QUIZ-164. A question with no keyed claim is either a deliberate gap or an
    // oversight, and only the ledger can tell them apart. Opt-in, because a
    // ledger mid-conversion is uncited nearly everywhere by definition.
    if (level >= 4 && ledger.declaresUncited) {
        const keyed = new Set();
        for (const claim of ledger.claims) {
            for (const ref of claim.questions) if (ref.role === 'key') keyed.add(`${ref.file}#${ref.index}`);
        }
        for (const [file, count] of Object.entries(questionCounts)) {
            for (let index = 1; index <= count; index++) {
                const ref = `${file}#${index}`;
                if (keyed.has(ref) || ledger.uncited[ref]) continue;
                warnings.push(`${ref}: keys no claim and is not listed under '## Uncited by design'`);
            }
        }
        for (const ref of Object.keys(ledger.uncited)) {
            if (keyed.has(ref)) failures.push(`${ref}: listed as uncited by design but a claim keys it`);
        }
    }

    if (ledger.log.length === 0) failures.push('Research log has no passes recorded');
    if (ledger.queries.length === 0) failures.push('No verbatim queries recorded — the next pass cannot avoid repeating them');

    if (ledger.log.length > 1) {
        const previous = ledger.log[ledger.log.length - 2];

        if (ledger.queries.length <= previous.queries) {
            failures.push(
                `Queries already run has ${ledger.queries.length} entries, but pass ${previous.pass} already logged ${previous.queries} — the verbatim query list must grow with each pass, not repeat or shrink`,
            );
        }

        const previousLevel = LEVEL(previous.level);
        if (level > previousLevel + 1) {
            failures.push(
                `Maturity is ${ledger.maturity}, but pass ${previous.pass} only reached L${previousLevel} — a single pass may advance at most one rung`,
            );
        }
    }

    if (!ledger.hasOpenGaps) {
        failures.push("'## Open gaps' is empty — it is what steers the next pass and must say what to target next");
    }

    return { failures, warnings };
}

function main(argv) {
    const args = argv.slice(2);
    const ledgerPath = args.find(a => !a.startsWith('--'));
    if (!ledgerPath) {
        console.error('Usage: node validate-ledger.mjs <ledger.md> [--bank-dir <dir>]');
        return 1;
    }
    const ledgerText = readFileSync(ledgerPath, 'utf8');
    const ledger = parseLedger(ledgerText);

    const dirFlag = args.indexOf('--bank-dir');
    const bankFiles = dirFlag !== -1
        ? readdirSync(args[dirFlag + 1]).filter(f => f.endsWith('.ts')).map(f => join(args[dirFlag + 1], f))
        : parseBanks(ledgerText);

    if (bankFiles.length === 0) {
        console.error(`${ledgerPath}: no bank files in scope — the ledger needs a "Banks:" line`);
        return 1;
    }

    const { failures, warnings } = checkLedger(ledger, {
        questionCounts: countQuestions(bankFiles),
    });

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

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv));