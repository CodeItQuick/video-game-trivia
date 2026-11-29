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
import { join, dirname, basename } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { parseLedger } from '../../.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const LEDGER_DIR = join(ROOT, 'docs/research/practice');
const OUT_FILE = join(ROOT, 'domain/src/generated/practice-citations.ts');
const FOLKLORE_FILE = join(ROOT, 'domain/src/generated/folklore-claims.ts');
const AREA_DIR = join(ROOT, 'domain/src/generated/citations');

// QUIZ-843: the most lines one generated file may hold. The largest area had
// 12,817 lines on 2026-11-24. An area that passes this needs its own split.
const MAX_LINES = 20000;

// Areas whose citations reach players. Adding one here is the only code change
// needed to roll out an area; everything else is derived from its ledger.
const ENABLED_AREAS = ['software_testing', 'security', 'system_design', 'agile', 'devops', 'code_quality', 'frontend', 'observability', 'databases', 'llm_fundamentals', 'ai_workflow', 'prompting', 'context_retrieval', 'llm_evaluation', 'llm_apis', 'ai_code_review', 'ai_governance', 'agentic_coding', 'ai_security', 'vibe_coding', 'agent_specs'];

// Roles worth showing. `d` is the partial-credit slot, which is no longer
// displayed or scored, so a `d` link would cite an answer nobody can pick.
const SHOWN_ROLES = new Set(['key', 'distractor']);

const QUESTION_STEM = /question:\s*'((?:[^'\\]|\\.)*)'/g;

class GenerationError extends Error {}

/** `- **Banks:** \`domain/src/x-questions/{a,b}.ts\`` -> ['.../a.ts', '.../b.ts'] */
function bankFilesFrom(ledgerText, area) {
    const line = ledgerText.match(/^-\s+\*\*Banks:\*\*\s*(.+?)\s*$/m);
    if (!line) throw new GenerationError(`${area}: ledger has no "Banks:" line`);

    const spec = line[1].replace(/`/g, '').trim();
    const braces = spec.match(/^(.*)\{(.+)\}(.*)$/);
    const paths = braces
        ? braces[2].split(',').map(name => `${braces[1]}${name.trim()}${braces[3]}`)
        : [spec];

    return paths.map(relative => {
        const absolute = join(ROOT, relative);
        if (!existsSync(absolute)) {
            throw new GenerationError(`${area}: Banks names ${relative}, which does not exist`);
        }
        return absolute;
    });
}

/** `N. [Title](url) (Authors, Year, 12 citations, Venue, DOI: x)` */
function parseSourceEntries(ledgerText, area) {
    const sourcesSection = ledgerText.split(/^##\s+Sources\s*$/m)[1] ?? '';
    const entries = new Map();
    for (const line of sourcesSection.split('\n')) {
        const match = line.match(/^(\d+)\.\s+\[(.+?)\]\((\S+?)\)\s*(?:\((.*)\))?\s*$/);
        if (!match) continue;
        const [, number, title, url, trailing = ''] = match;
        // "V. Basili et al., 1987, 580 citations, IEEE ..." -> authors, year
        // QUIZ-861: an unknown year is left out, because unicorn/no-null rejects null.
        const year = Number((trailing.match(/,\s*(\d{4})\s*,/) ?? [])[1]);
        entries.set(Number(number), {
            n: Number(number),
            title,
            url,
            authors: (trailing.split(',')[0] ?? '').trim(),
            ...(year ? { year } : {}),
        });
    }
    if (entries.size === 0) throw new GenerationError(`${area}: ledger has no parseable Sources`);
    return entries;
}

/** Question stems in file order, so a 1-based ledger index resolves to text. */
function stemsOf(bankFile) {
    const src = readFileSync(bankFile, 'utf8');
    return [...src.matchAll(QUESTION_STEM)].map(m => m[1].replace(/\\'/g, "'").replace(/\\"/g, '"'));
}

function collectArea(area) {
    const ledgerPath = join(LEDGER_DIR, `${area}.md`);
    if (!existsSync(ledgerPath)) throw new GenerationError(`no ledger at ${ledgerPath}`);

    const text = readFileSync(ledgerPath, 'utf8');
    const ledger = parseLedger(text);
    const sources = parseSourceEntries(text, area);

    const stemsByBank = new Map();
    for (const file of bankFilesFrom(text, area)) {
        stemsByBank.set(basename(file), stemsOf(file));
    }

    // stem -> citations. Built as a map so a duplicated stem is caught below
    // rather than silently overwriting another question's evidence.
    const byStem = new Map();
    const owner = new Map();
    const perBank = new Map();

    for (const claim of ledger.claims) {
        for (const ref of claim.questions) {
            if (ref.malformed) {
                throw new GenerationError(`${area}/${claim.id}: malformed question ref "${ref.raw}"`);
            }
            if (!SHOWN_ROLES.has(ref.role)) continue;

            const stems = stemsByBank.get(ref.file);
            if (!stems) {
                throw new GenerationError(
                    `${area}/${claim.id}: ref "${ref.raw}" names ${ref.file}, which the Banks line does not list`,
                );
            }
            const stem = stems[ref.index - 1];
            if (stem === undefined) {
                throw new GenerationError(
                    `${area}/${claim.id}: ref "${ref.raw}" points at question ${ref.index}, but ${ref.file} has ${stems.length}`,
                );
            }

            const previous = owner.get(stem);
            if (previous && previous !== ref.raw.split(':')[0]) {
                throw new GenerationError(
                    `${area}: "${previous}" and "${ref.raw.split(':')[0]}" share an identical question stem, so citations cannot be keyed by text`,
                );
            }
            owner.set(stem, ref.raw.split(':')[0]);

            if (!byStem.has(stem)) byStem.set(stem, []);
            byStem.get(stem).push({
                area,
                claimId: claim.id,
                claim: claim.claim,
                grade: claim.grade,
                // QUIZ-081 shows this in the reveal: a grade without its
                // boundary reads as a verdict on the practice rather than on
                // what one study measured.
                boundary: claim.boundary ?? '',
                role: ref.role,
                sources: claim.sources.map(n => {
                    const source = sources.get(n);
                    if (!source) {
                        throw new GenerationError(`${area}/${claim.id}: cites [${n}], absent from Sources`);
                    }
                    return source;
                }),
            });

            perBank.set(ref.file, (perBank.get(ref.file) ?? new Set()).add(ref.index));
        }
    }

    // Evidence leads, folklore follows, so the UI never has to re-sort.
    for (const citations of byStem.values()) {
        citations.sort((a, b) => (a.role === b.role ? 0 : a.role === 'key' ? -1 : 1));
    }

    return { byStem, perBank };
}

/** Every folklore row of a ledger, keyed or not. QUIZ-492: citationsByStem lists only keyed rows. */
function folkloreOf(area) {
    const ledger = parseLedger(readFileSync(join(LEDGER_DIR, `${area}.md`), 'utf8'));
    return ledger.claims
        .filter(claim => claim.grade === 'folklore')
        .map(claim => ({ claimId: claim.id, claim: claim.claim, boundary: claim.boundary ?? '' }));
}

function renderFolklore(areas) {
    const body = areas
        .map(area => [area, folkloreOf(area)])
        .filter(([, rows]) => rows.length > 0)
        .map(([area, rows]) => `    ${JSON.stringify(area)}: ${indent(JSON.stringify(rows, null, 4), 4)},`)
        .join('\n');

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

function indent(json, spaces) {
    return json.replace(/\n/g, `\n${' '.repeat(spaces)}`);
}

const HEADER = `// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations`;

function renderArea(area, entries) {
    const body = entries
        .map(([stem, citations]) => `    ${JSON.stringify(stem)}: ${indent(JSON.stringify(citations, null, 4), 4)},`)
        .join('\n');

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
    const imports = areas
        .map(area => `import { citations as ${area} } from './citations/${fileNameOf(area)}.js';`)
        .join('\n');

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
${areas.map(area => `    ...${area},`).join('\n')}
});
entriesByStem.sort(([a], [b]) => a.localeCompare(b));

export const citationsByStem: Readonly<Record<string, PracticeCitation[]>> = Object.fromEntries(entriesByStem);
`;
}

/** path -> expected text for every file the generator owns. */
function expectedFiles(areas, byArea) {
    const files = new Map([[OUT_FILE, renderEntry(areas)], [FOLKLORE_FILE, renderFolklore(areas)]]);
    for (const area of areas) {
        const text = renderArea(area, [...byArea.get(area)].sort(([a], [b]) => a.localeCompare(b)));
        const lines = text.split('\n').length;
        if (lines > MAX_LINES) {
            throw new GenerationError(`${area}: its citations file has ${lines} lines, over the ${MAX_LINES} maximum`);
        }
        files.set(join(AREA_DIR, `${fileNameOf(area)}.ts`), text);
    }
    return files;
}

/** Files in the area folder that no area writes, for example after an area is removed. */
function strayAreaFiles(files) {
    if (!existsSync(AREA_DIR)) return [];
    return readdirSync(AREA_DIR)
        .map(name => join(AREA_DIR, name))
        .filter(path => !files.has(path));
}

function main(argv) {
    const areaFlags = argv.reduce((found, arg, i) => (arg === '--area' ? [...found, argv[i + 1]] : found), []);
    const areas = areaFlags.length > 0 ? areaFlags : ENABLED_AREAS;
    const checkOnly = argv.includes('--check');
    const dryRun = argv.includes('--dry-run');

    const byArea = new Map();
    let cited = 0;

    for (const area of areas) {
        const { byStem, perBank } = collectArea(area);
        byArea.set(area, byStem);

        console.log(`${area}:`);
        for (const [bank, indices] of [...perBank].sort()) {
            console.log(`  ${bank.padEnd(20)} ${indices.size} question${indices.size === 1 ? '' : 's'} cited`);
            cited += indices.size;
        }
        if (perBank.size === 0) console.log('  no question references in the ledger yet');
    }

    const files = expectedFiles(areas, byArea);
    const stray = strayAreaFiles(files);

    if (checkOnly) {
        const stale = [...files]
            .filter(([path, text]) => !existsSync(path) || readFileSync(path, 'utf8') !== text)
            .map(([path]) => path);
        if (stale.length > 0 || stray.length > 0) {
            for (const path of [...stale, ...stray]) console.error(`stale: ${path.replace(ROOT, '.')}`);
            console.error('\nThe generated citations are stale. Run: npm run generate:citations');
            return 1;
        }
        console.log(`\n${cited} questions cited, generated files are up to date`);
        return 0;
    }

    const largest = Math.max(...[...files.values()].map(text => text.split('\n').length));

    if (dryRun) {
        console.log(`\n${cited} questions cited, ${files.size} files, largest ${largest} lines (dry run, nothing written)`);
        return 0;
    }

    mkdirSync(AREA_DIR, { recursive: true });
    for (const [path, text] of files) writeFileSync(path, text);
    for (const path of stray) rmSync(path);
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

export { collectArea, parseSourceEntries, bankFilesFrom, GenerationError };
