#!/usr/bin/env node
// Generates domain/src/generated/practice-citations.ts and one file for each
// area under domain/src/generated/citations/ from the practice evidence
// ledgers in docs/research/practice/. QUIZ-843: one file for all areas grew
// to 208,142 lines, so each area has its own file and the entry file merges them.
//
// The ledger is the single source of truth: it holds the claim text, the
// evidence grade and the source papers, and its `Questions` column already
// maps claims to individual questions (`senior-tester.ts#2:key`). This script
// inverts that mapping into something the runtime can look up.
//
//   node domain/scripts/generate-citations.mjs                            # enabled areas
//   node domain/scripts/generate-citations.mjs --check                    # fail if stale
//   node domain/scripts/generate-citations.mjs --area agile --dry-run     # rehearse an area
//
// --area on its own writes the file, so it would replace the enabled areas'
// output with just that area. Use --dry-run to preview an area's coverage.
//
// Nothing here is area-specific. Bank paths come from each ledger's own
// `Banks:` line, so enabling a new area is one entry in ENABLED_AREAS below.
// See docs/research/practice/README.md for the full procedure.
//
// Exits non-zero on any unresolvable reference, so a reworded question stem
// breaks the build rather than silently dropping a citation at runtime.

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { parseLedger } from '../../.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const LEDGER_DIR = path.join(ROOT, 'docs/research/practice');
const OUT_FILE = path.join(ROOT, 'domain/src/generated/practice-citations.ts');
const FOLKLORE_FILE = path.join(ROOT, 'domain/src/generated/folklore-claims.ts');
const AREA_DIR = path.join(ROOT, 'domain/src/generated/citations');

// QUIZ-843: the most lines one generated file may hold. The largest area had
// 12,817 lines on 2026-11-24. An area that passes this needs its own split.
const MAX_LINES = 20_000;

// Areas whose citations reach players. Adding one here is the only code change
// needed to roll out an area; everything else is derived from its ledger.
const ENABLED_AREAS = ['software_testing', 'security', 'system_design', 'agile', 'devops', 'code_quality', 'frontend', 'observability', 'databases', 'llm_fundamentals', 'ai_workflow', 'prompting', 'context_retrieval', 'llm_evaluation', 'llm_apis', 'ai_code_review', 'ai_governance', 'agentic_coding', 'ai_security', 'vibe_coding', 'agent_specs'];

// Roles worth showing. `d` is the partial-credit slot, which is no longer
// displayed or scored, so a `d` link would cite an answer nobody can pick.
const SHOWN_ROLES = new Set(['key', 'distractor']);

const QUESTION_STEM = /question:\s*'((?:[^'\\]|\\.)*)'/g;

class GenerationError extends Error {}

/**
`- **Banks:** \`domain/src/x-questions/{a,b}.ts\`` -> ['.../a.ts', '.../b.ts']
*/
function bankFilesFrom(ledgerText, area) {
    const line = ledgerText.match(/^-\s+\*\*Banks:\*\*(.*)$/m);
    const spec = line ? line[1].replaceAll('`', '').trim() : '';
    if (!spec) throw new GenerationError(`${area}: ledger has no "Banks:" line`);

    const open = spec.lastIndexOf('{');
    const close = spec.lastIndexOf('}');
    const paths = open !== -1 && close > open + 1 ? bracedPaths(spec, open, close) : [spec];

    return paths.map(relative => {
        const absolute = path.join(ROOT, relative);
        if (!existsSync(absolute)) {
            throw new GenerationError(`${area}: Banks names ${relative}, which does not exist`);
        }
        return absolute;
    });
}

/**
`dir/{a,b}.ts` with the braces at open and close -> ['dir/a.ts', 'dir/b.ts']
*/
function bracedPaths(spec, open, close) {
    const names = spec.slice(open + 1, close).split(',');
    return names.map(name => {
        const trimmed = name.trim();
        return `${spec.slice(0, open)}${trimmed}${spec.slice(close + 1)}`;
    });
}

/**
The url and the trailing text after `](` at urlStart. The url ends at the first
`)` that leaves a valid rest, so a url may hold parentheses, for example a
SICI-style DOI. Undefined when no `)` fits.
*/
function urlAndTrailing(text, urlStart) {
    for (let urlEnd = text.indexOf(')', urlStart + 1); urlEnd !== -1; urlEnd = text.indexOf(')', urlEnd + 1)) {
        const url = text.slice(urlStart, urlEnd);
        if (/\s/.test(url)) return;
        const rest = text.slice(urlEnd + 1).trim();
        if (rest === '' || (rest.startsWith('(') && rest.endsWith(')'))) return { url, trailing: rest.slice(1, -1) };
    }
}

/**
`N. [Title](url) (Authors, Year, 12 citations, Venue, DOI: x)` -> its parts,
or undefined. Parsed by index, not by one regex, which backtracks. Each `](`
is tried in order, as the lazy title of the old regex did. QUIZ-881.
*/
function parseSourceLine(line) {
    const text = line.trimEnd();
    const head = /^(\d+)\.\s+\[/.exec(text);
    if (!head) return;
    for (let titleEnd = text.indexOf('](', head[0].length + 1); titleEnd !== -1; titleEnd = text.indexOf('](', titleEnd + 1)) {
        const parts = urlAndTrailing(text, titleEnd + 2);
        if (parts) return { number: head[1], title: text.slice(head[0].length, titleEnd), ...parts };
    }
}

function parseSourceEntries(ledgerText, area) {
    const sourcesSection = ledgerText.split(/^##\s+Sources\s*$/m, 2)[1] ?? '';
    const entries = new Map();
    for (const line of sourcesSection.split('\n')) {
        const match = parseSourceLine(line);
        if (!match) continue;
        const { number, title, url, trailing } = match;
        // "V. Basili et al., 1987, 580 citations, IEEE ..." -> authors, year
        // QUIZ-861: an unknown year is left out, because unicorn/no-null rejects null.
        const year = Number((trailing.match(/,\s*(\d{4})\s*,/) ?? [])[1]);
        const authors = (trailing.split(',', 1)[0] ?? '').trim();
        entries.set(Number(number), {
            n: Number(number),
            title,
            url,
            authors,
            ...(year && { year }),
        });
    }
    if (entries.size === 0) throw new GenerationError(`${area}: ledger has no parseable Sources`);
    return entries;
}

/**
Question stems in file order, so a 1-based ledger index resolves to text.
*/
function stemsOf(bankFile) {
    const source = readFileSync(bankFile, 'utf8');
    const stems = source.matchAll(QUESTION_STEM).map(m => {
        return m[1].replaceAll(String.raw`\'`, "'").replaceAll(String.raw`\"`, '"');
    });
    return stems.toArray();
}

/**
The question references of a claim that the UI shows, in ledger order. A
malformed reference fails the run when the loop reaches it, so an earlier
reference reports its own error first.
*/
function* shownReferences(area, claim) {
    for (const reference of claim.questions) {
        if (reference.malformed) throw new GenerationError(`${area}/${claim.id}: malformed question ref "${reference.raw}"`);
        if (SHOWN_ROLES.has(reference.role)) yield reference;
    }
}

/**
The stem text that a reference points at.
*/
function stemOf(area, claim, reference, stemsByBank) {
    const stems = stemsByBank.get(reference.file);
    if (!stems) {
        throw new GenerationError(
            `${area}/${claim.id}: ref "${reference.raw}" names ${reference.file}, which the Banks line does not list`,
        );
    }
    const stem = stems[reference.index - 1];
    if (stem === undefined) {
        throw new GenerationError(
            `${area}/${claim.id}: ref "${reference.raw}" points at question ${reference.index}, but ${reference.file} has ${stems.length}`,
        );
    }
    return stem;
}

function citationOf(area, claim, reference, sources) {
    return {
        area,
        claimId: claim.id,
        claim: claim.claim,
        grade: claim.grade,
        // QUIZ-081 shows this in the reveal: a grade without its
        // boundary reads as a verdict on the practice rather than on
        // what one study measured.
        boundary: claim.boundary ?? '',
        role: reference.role,
        sources: claim.sources.map(n => {
            const source = sources.get(n);
            if (!source) {
                throw new GenerationError(`${area}/${claim.id}: cites [${n}], absent from Sources`);
            }
            return source;
        }),
    };
}

function collectArea(area) {
    const ledgerPath = path.join(LEDGER_DIR, `${area}.md`);
    if (!existsSync(ledgerPath)) throw new GenerationError(`no ledger at ${ledgerPath}`);

    const text = readFileSync(ledgerPath, 'utf8');
    const ledger = parseLedger(text);
    const sources = parseSourceEntries(text, area);

    const stemsByBank = new Map();
    for (const file of bankFilesFrom(text, area)) {
        stemsByBank.set(path.basename(file), stemsOf(file));
    }

    // stem -> citations. Built as a map so a duplicated stem is caught below
    // rather than silently overwriting another question's evidence.
    const byStem = new Map();
    const owner = new Map();
    const perBank = new Map();

    for (const claim of ledger.claims) {
        for (const reference of shownReferences(area, claim)) {
            const stem = stemOf(area, claim, reference, stemsByBank);
            const question = reference.raw.split(':', 1)[0];
            const previous = owner.get(stem);
            if (previous && previous !== question) {
                throw new GenerationError(
                    `${area}: "${previous}" and "${question}" share an identical question stem, so citations cannot be keyed by text`,
                );
            }
            owner.set(stem, question);

            if (!byStem.has(stem)) byStem.set(stem, []);
            byStem.get(stem).push(citationOf(area, claim, reference, sources));

            perBank.set(reference.file, (perBank.get(reference.file) ?? new Set()).add(reference.index));
        }
    }

    // Evidence leads, folklore follows, so the UI never has to re-sort.
    for (const citations of byStem.values()) {
        citations.sort((a, b) => Number(b.role === 'key') - Number(a.role === 'key'));
    }

    return { byStem, perBank };
}

/**
Every folklore row of a ledger, keyed or not. QUIZ-492: citationsByStem lists only keyed rows.
*/
function folkloreOf(area) {
    const ledger = parseLedger(readFileSync(path.join(LEDGER_DIR, `${area}.md`), 'utf8'));
    const folklore = ledger.claims.filter(claim => claim.grade === 'folklore');
    return folklore.map(claim => ({ claimId: claim.id, claim: claim.claim, boundary: claim.boundary ?? '' }));
}

function renderFolklore(areas) {
    const rowsByArea = areas.map(area => {
        const rows = folkloreOf(area);
        return [area, rows];
    });
    const lines = [];
    for (const [area, rows] of rowsByArea) {
        if (rows.length > 0) lines.push(`    ${JSON.stringify(area)}: ${indent(JSON.stringify(rows, undefined, 4))},`);
    }
    const body = lines.join('\n');

    return `// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// Edit the ledger and regenerate: npm run generate:citations
// Areas included: ${areas.join(', ')}

export type FolkloreClaim = {
    claimId: string;
    claim: string;
    boundary: string;
};

// The folklore rows of each area, including rows that no question keys.
export const folkloreByArea: Readonly<Record<string, FolkloreClaim[]>> = {
${body}
};
`;
}

function indent(json) {
    return json.replaceAll('\n', '\n    ');
}

const HEADER = `// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations`;

function renderArea(area, entries) {
    const lines = entries.map(([stem, citations]) => {
        const json = indent(JSON.stringify(citations, undefined, 4));
        return `    ${JSON.stringify(stem)}: ${json},`;
    });
    const body = lines.join('\n');

    return `${HEADER}
// Area: ${area}

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
${body}
};
`;
}

// QUIZ-861: unicorn/filename-case wants kebab-case file names.
const fileNameOf = area => area.replaceAll('_', '-');

function renderEntry(areas) {
    const importLines = areas.map(area => `import { citations as ${area} } from './citations/${fileNameOf(area)}.js';`);
    const imports = importLines.join('\n');
    const spreadLines = areas.map(area => `    ...${area},`);
    const spreads = spreadLines.join('\n');

    return `${HEADER}
// Areas included: ${areas.join(', ')}

${imports}

export type EvidenceGrade =
    | 'strong'
    | 'moderate'
    | 'contested'
    | 'folklore'
    | 'unsupported'
    | 'retired';

// 'key' backs the correct answer; 'distractor' names folklore a wrong answer encodes.
export type CitationRole = 'key' | 'distractor';

export type CitationSource = {
    n: number;
    title: string;
    url: string;
    authors: string;
    // Absent when the ledger gives no year.
    year?: number;
};

export type PracticeCitation = {
    area: string;
    claimId: string;
    claim: string;
    grade: EvidenceGrade;
    // What the grade is bounded by, from the ledger. Empty when it records none.
    boundary: string;
    role: CitationRole;
    // Empty for folklore claims, which cite no papers by design.
    sources: CitationSource[];
};

// Keyed by the exact question stem. TieredQuestioner receives bare question
// arrays with no file identity, so the stem is what both sides can agree on.
// The generator fails if a ledger reference no longer resolves, which is what
// keeps this honest when a stem is reworded.
//
// A stem that two areas share takes the citations of the later area. The keys
// are sorted by stem, because gradedClaims() keeps the last citation it meets
// for each claim id.
const entriesByStem = Object.entries({
${spreads}
});
entriesByStem.sort(([a], [b]) => a.localeCompare(b));

export const citationsByStem: Readonly<Record<string, PracticeCitation[]>> = Object.fromEntries(entriesByStem);
`;
}

/**
path -> expected text for every file the generator owns.
*/
function expectedFiles(areas, byArea) {
    const entry = renderEntry(areas);
    const folklore = renderFolklore(areas);
    const files = new Map([[OUT_FILE, entry], [FOLKLORE_FILE, folklore]]);
    for (const area of areas) {
        const sortedEntries = [...byArea.get(area)].toSorted(([a], [b]) => a.localeCompare(b));
        const text = renderArea(area, sortedEntries);
        const lines = text.split('\n').length;
        if (lines > MAX_LINES) {
            throw new GenerationError(`${area}: its citations file has ${lines} lines, over the ${MAX_LINES} maximum`);
        }
        files.set(path.join(AREA_DIR, `${fileNameOf(area)}.ts`), text);
    }
    return files;
}

/**
Files in the area folder that no area writes, for example after an area is removed.
*/
function strayAreaFiles(files) {
    if (!existsSync(AREA_DIR)) return [];
    const present = readdirSync(AREA_DIR).map(name => path.join(AREA_DIR, name));
    return present.filter(file => !files.has(file));
}

/**
The areas named by `--area` flags, or every enabled area when none is named.
*/
function areasFrom(argv) {
    const named = [];
    for (const [index, argument] of argv.entries()) {
        if (argument === '--area') named.push(argv[index + 1]);
    }
    return named.length > 0 ? named : ENABLED_AREAS;
}

/**
Prints the cited questions of each bank of an area, and returns their count.
*/
function reportArea(area, perBank) {
    console.log(`${area}:`);
    let cited = 0;
    const byBank = [...perBank].toSorted(([a], [b]) => Number(a > b) - Number(a < b));
    for (const [bank, indices] of byBank) {
        console.log(`  ${bank.padEnd(20)} ${indices.size} question${indices.size === 1 ? '' : 's'} cited`);
        cited += indices.size;
    }
    if (perBank.size === 0) console.log('  no question references in the ledger yet');
    return cited;
}

function checkFiles(files, stray, cited) {
    const staleEntries = [...files].filter(([file, text]) => !existsSync(file) || readFileSync(file, 'utf8') !== text);
    const stale = staleEntries.map(([file]) => file);
    if (stale.length > 0 || stray.length > 0) {
        for (const file of [...stale, ...stray]) console.error(`stale: ${file.replace(ROOT, '.')}`);
        console.error('\nThe generated citations are stale. Run: npm run generate:citations');
        return 1;
    }
    console.log(`\n${cited} questions cited, generated files are up to date`);
    return 0;
}

function main(argv) {
    const areas = areasFrom(argv);
    const byArea = new Map();
    let cited = 0;

    for (const area of areas) {
        const { byStem, perBank } = collectArea(area);
        byArea.set(area, byStem);
        cited += reportArea(area, perBank);
    }

    const files = expectedFiles(areas, byArea);
    const stray = strayAreaFiles(files);

    if (argv.includes('--check')) return checkFiles(files, stray, cited);

    const lineCounts = files.values().map(text => {
        return text.split('\n').length;
    });
    const largest = Math.max(...lineCounts);

    if (argv.includes('--dry-run')) {
        console.log(`\n${cited} questions cited, ${files.size} files, largest ${largest} lines (dry run, nothing written)`);
        return 0;
    }

    mkdirSync(AREA_DIR, { recursive: true });
    for (const [file, text] of files) writeFileSync(file, text);
    for (const file of stray) rmSync(file);
    console.log(`\n${cited} questions cited -> ${files.size} files, largest ${largest} lines`);
    return 0;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
    try {
        process.exit(main(process.argv.slice(2)));
    } catch (error) {
        if (error instanceof GenerationError) {
            console.error(`generate-citations: ${error.message}`);
            process.exit(1);
        }
        throw error;
    }
}

