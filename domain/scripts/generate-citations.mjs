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

const SCRIPT_URL = import.meta.url;
const SCRIPT_PATH = fileURLToPath(SCRIPT_URL);
const SCRIPT_DIR = path.dirname(SCRIPT_PATH);
const ROOT = path.join(SCRIPT_DIR, '../..');
const LEDGER_DIR = path.join(ROOT, 'docs/research/practice');
const OUT_FILE = path.join(ROOT, 'domain/src/generated/practice-citations.ts');
const FOLKLORE_FILE = path.join(ROOT, 'domain/src/generated/folklore-claims.ts');
const AREA_DIR = path.join(ROOT, 'domain/src/generated/citations');

// QUIZ-843: the most lines one generated file may hold. The largest area had
// 12,817 lines on 2026-11-24. An area that passes this needs its own split.
const MAX_LINES = 20_000;

// Areas whose citations reach players. Adding one here is the only code change
// needed to roll out an area; everything else is derived from its ledger.
const ENABLED_AREAS = ['software_testing', 'security', 'system_design', 'agile', 'devops', 'code_quality', 'frontend', 'observability', 'databases', 'llm_fundamentals', 'ai_workflow', 'prompting', 'context_retrieval', 'llm_evaluation', 'llm_apis', 'ai_code_review', 'ai_governance', 'agentic_coding', 'ai_security', 'vibe_coding', 'agent_specs', 'systems_integration', 'customer_discovery', 'solution_scoping', 'pilot_delivery', 'api_design', 'concurrency'];

// Roles worth showing. `d` is the partial-credit slot, which is no longer
// displayed or scored, so a `d` link would cite an answer nobody can pick.
const SHOWN_ROLES = new Set(['key', 'distractor']);

const QUESTION_STEM = /question:\s*'((?:[^'\\]|\\.)*)'/g;
const ESCAPED_SINGLE_QUOTE = String.raw`\'`;
const ESCAPED_DOUBLE_QUOTE = String.raw`\"`;
const WHITESPACE = /\s/;
const SOURCE_HEAD = /^(\d+)\.\s+\[/;

class GenerationError extends Error {}

/**
`- **Banks:** \`domain/src/x-questions/{a,b}.ts\`` -> ['.../a.ts', '.../b.ts']
*/
function bankFilesFrom(ledgerText, area) {
    const line = ledgerText.match(/^-\s+\*\*Banks:\*\*(.*)$/m);
    const spec = line ? bankSpecOf(line[1]) : '';
    if (!spec) {
        const message = `${area}: ledger has no "Banks:" line`;
        throw new GenerationError(message);
    }

    const open = spec.lastIndexOf('{');
    const close = spec.lastIndexOf('}');
    const paths = hasBracedNames(open, close) ? bracedPaths(spec, open, close) : [spec];

    const absolutePaths = paths.map(relative => {
        const absolute = path.join(ROOT, relative);
        if (!existsSync(absolute)) {
            const message = `${area}: Banks names ${relative}, which does not exist`;
            throw new GenerationError(message);
        }
        return absolute;
    });
    return absolutePaths;
}

/**
The text after `Banks:`, without its backticks.
*/
function bankSpecOf(text) {
    const unquoted = text.replaceAll('`', '');
    const bankSpec = unquoted.trim();
    return bankSpec;
}

/**
True when the braces at open and close hold at least one name.
*/
function hasBracedNames(open, close) {
    if (open === -1) {return false;}
    const namesStart = open + 1;
    return close > namesStart;
}

/**
`dir/{a,b}.ts` with the braces at open and close -> ['dir/a.ts', 'dir/b.ts']
*/
function bracedPaths(spec, open, close) {
    const namesStart = open + 1;
    const namesText = spec.slice(namesStart, close);
    const names = namesText.split(',');
    const expandedPaths = names.map(name => {
        const trimmed = name.trim();
        const suffixStart = close + 1;
        const prefix = spec.slice(0, open);
        const suffix = spec.slice(suffixStart);
        return `${prefix}${trimmed}${suffix}`;
    });
    return expandedPaths;
}

/**
The url and the trailing text after `](` at urlStart. The url ends at the first
`)` that leaves a valid rest, so a url may hold parentheses, for example a
SICI-style DOI. Undefined when no `)` fits.
*/
function urlAndTrailing(text, urlStart) {
    const searchStart = urlStart + 1;
    let urlEnd = text.indexOf(')', searchStart);
    while (urlEnd !== -1) {
        const url = text.slice(urlStart, urlEnd);
        if (WHITESPACE.test(url)) {return;}
        const restStart = urlEnd + 1;
        const untrimmedRest = text.slice(restStart);
        const rest = untrimmedRest.trim();
        if (isEmptyOrParenthesised(rest)) {
            const trailing = rest.slice(1, -1);
            return { url, trailing };
        }
        urlEnd = text.indexOf(')', restStart);
    }
}

/**
True when the text after a url is empty or one parenthesised group.
*/
function isEmptyOrParenthesised(rest) {
    if (rest === '') {return true;}
    if (!rest.startsWith('(')) {return false;}
    const isClosed = rest.endsWith(')');
    return isClosed;
}

/**
`N. [Title](url) (Authors, Year, 12 citations, Venue, DOI: x)` -> its parts,
or undefined. Parsed by index, not by one regex, which backtracks. Each `](`
is tried in order, as the lazy title of the old regex did. QUIZ-881.
*/
function parseSourceLine(line) {
    const text = line.trimEnd();
    const head = SOURCE_HEAD.exec(text);
    if (!head) {return;}
    const titleStart = head[0].length;
    const searchStart = titleStart + 1;
    let titleEnd = text.indexOf('](', searchStart);
    while (titleEnd !== -1) {
        const urlStart = titleEnd + 2;
        const parts = urlAndTrailing(text, urlStart);
        if (parts) {
            const title = text.slice(titleStart, titleEnd);
            return { number: head[1], title, ...parts };
        }
        const nextSearchStart = titleEnd + 1;
        titleEnd = text.indexOf('](', nextSearchStart);
    }
}

function parseSourceEntries(ledgerText, area) {
    const sourcesSection = ledgerText.split(/^##\s+Sources\s*$/m, 2)[1] ?? '';
    const entries = new Map();
    const lines = sourcesSection.split('\n');
    for (const line of lines) {
        const match = parseSourceLine(line);
        if (!match) {continue;}
        const { number, title, url, trailing } = match;
        // "V. Basili et al., 1987, 580 citations, IEEE ..." -> authors, year
        // QUIZ-861: an unknown year is left out, because unicorn/no-null rejects null.
        const yearMatch = trailing.match(/,\s*(\d{4})\s*,/) ?? [];
        const year = Number(yearMatch[1]);
        const authorField = trailing.split(',', 1)[0] ?? '';
        const authors = authorField.trim();
        const n = Number(number);
        const entry = {
            n,
            title,
            url,
            authors,
            ...(year && { year }),
        };
        entries.set(n, entry);
    }
    if (entries.size === 0) {
        const message = `${area}: ledger has no parseable Sources`;
        throw new GenerationError(message);
    }
    return entries;
}

/**
Question stems in file order, so a 1-based ledger index resolves to text.
*/
function stemsOf(bankFile) {
    const source = readFileSync(bankFile, 'utf8');
    const matches = source.matchAll(QUESTION_STEM);
    const stems = matches.map(m => {
        const singleQuotesUnescaped = m[1].replaceAll(ESCAPED_SINGLE_QUOTE, "'");
        const stem = singleQuotesUnescaped.replaceAll(ESCAPED_DOUBLE_QUOTE, '"');
        return stem;
    });
    const stemList = stems.toArray();
    return stemList;
}

/**
The question references of a claim that the UI shows, in ledger order. A
malformed reference fails the run when the loop reaches it, so an earlier
reference reports its own error first.
*/
function* shownReferences(area, claim) {
    for (const reference of claim.questions) {
        if (reference.malformed) {
            const message = `${area}/${claim.id}: malformed question ref "${reference.raw}"`;
            throw new GenerationError(message);
        }
        if (SHOWN_ROLES.has(reference.role)) {yield reference;}
    }
}

/**
The stem text that a reference points at.
*/
function stemOf(area, claim, reference, stemsByBank) {
    const stems = stemsByBank.get(reference.file);
    if (!stems) {
        const message = `${area}/${claim.id}: ref "${reference.raw}" names ${reference.file}, which the Banks line does not list`;
        throw new GenerationError(message);
    }
    const stem = stems[reference.index - 1];
    if (stem === undefined) {
        const message = `${area}/${claim.id}: ref "${reference.raw}" points at question ${reference.index}, but ${reference.file} has ${stems.length}`;
        throw new GenerationError(message);
    }
    return stem;
}

function citationOf(area, claim, reference, sources) {
    const citedSources = claim.sources.map(n => {
        const source = sources.get(n);
        if (!source) {
            const message = `${area}/${claim.id}: cites [${n}], absent from Sources`;
            throw new GenerationError(message);
        }
        return source;
    });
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
        sources: citedSources,
    };
}

function collectArea(area) {
    const ledgerFileName = `${area}.md`;
    const ledgerPath = path.join(LEDGER_DIR, ledgerFileName);
    if (!existsSync(ledgerPath)) {
        const message = `no ledger at ${ledgerPath}`;
        throw new GenerationError(message);
    }

    const text = readFileSync(ledgerPath, 'utf8');
    const ledger = parseLedger(text);
    const sources = parseSourceEntries(text, area);

    const stemsByBank = new Map();
    const bankFiles = bankFilesFrom(text, area);
    for (const file of bankFiles) {
        const bankName = path.basename(file);
        const stems = stemsOf(file);
        stemsByBank.set(bankName, stems);
    }

    // stem -> citations. Built as a map so a duplicated stem is caught below
    // rather than silently overwriting another question's evidence.
    const byStem = new Map();
    const owner = new Map();
    const perBank = new Map();

    for (const claim of ledger.claims) {
        const references = shownReferences(area, claim);
        for (const reference of references) {
            const stem = stemOf(area, claim, reference, stemsByBank);
            const question = reference.raw.split(':', 1)[0];
            const previous = owner.get(stem);
            if (isOwnedByAnother(previous, question)) {
                const message = `${area}: "${previous}" and "${question}" share an identical question stem, so citations cannot be keyed by text`;
                throw new GenerationError(message);
            }
            owner.set(stem, question);

            if (!byStem.has(stem)) {byStem.set(stem, []);}
            const stemCitations = byStem.get(stem);
            const citation = citationOf(area, claim, reference, sources);
            stemCitations.push(citation);

            const bankIndices = perBank.get(reference.file) ?? new Set();
            const updatedIndices = bankIndices.add(reference.index);
            perBank.set(reference.file, updatedIndices);
        }
    }

    // Evidence leads, folklore follows, so the UI never has to re-sort.
    const citationLists = byStem.values();
    for (const citations of citationLists) {
        citations.sort((a, b) => {
            const isBKey = b.role === 'key';
            const isAKey = a.role === 'key';
            const bKeySign = Number(isBKey);
            const aKeySign = Number(isAKey);
            return bKeySign - aKeySign;
        });
    }

    return { byStem, perBank };
}

/**
True when a stem already belongs to a different question.
*/
function isOwnedByAnother(previous, question) {
    const hasPrevious = Boolean(previous);
    return hasPrevious && previous !== question;
}

/**
Every folklore row of a ledger, keyed or not. QUIZ-492: citationsByStem lists only keyed rows.
*/
function folkloreOf(area) {
    const ledgerFileName = `${area}.md`;
    const ledgerPath = path.join(LEDGER_DIR, ledgerFileName);
    const text = readFileSync(ledgerPath, 'utf8');
    const ledger = parseLedger(text);
    const folklore = ledger.claims.filter(claim => claim.grade === 'folklore');
    const folkloreRows = folklore.map(claim => ({ claimId: claim.id, claim: claim.claim, boundary: claim.boundary ?? '' }));
    return folkloreRows;
}

function renderFolklore(areas) {
    const rowsByArea = areas.map(area => {
        const rows = folkloreOf(area);
        return [area, rows];
    });
    const lines = [];
    for (const [area, rows] of rowsByArea) {
        if (rows.length === 0) {continue;}
        const rowsJson = JSON.stringify(rows, undefined, 4);
        const line = `    ${JSON.stringify(area)}: ${indent(rowsJson)},`;
        lines.push(line);
    }
    const body = lines.join('\n');
    const areaList = areas.join(', ');

    return `// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// Edit the ledger and regenerate: npm run generate:citations
// Areas included: ${areaList}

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
    const indented = json.replaceAll('\n', '\n    ');
    return indented;
}

const HEADER = `// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations`;

function renderArea(area, entries) {
    const lines = entries.map(([stem, citations]) => {
        const citationsJson = JSON.stringify(citations, undefined, 4);
        const json = indent(citationsJson);
        const stemJson = JSON.stringify(stem);
        return `    ${stemJson}: ${json},`;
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
    const importLines = areas.map(area => {
        const fileName = fileNameOf(area);
        return `import { citations as ${area} } from './citations/${fileName}.js';`;
    });
    const imports = importLines.join('\n');
    const listLines = areas.map(area => `    ${area},`);
    const areaLines = listLines.join('\n');
    const areaList = areas.join(', ');

    return `${HEADER}
// Areas included: ${areaList}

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
// A stem that two areas share holds the citations of both, so a reader takes
// the ones of its own area. QUIZ-247. The keys are sorted by stem, because
// gradedClaims() keeps the last citation it meets for each claim id.
const citationsPerArea = [
${areaLines}
];
const mergedByStem = new Map<string, PracticeCitation[]>();
for (const areaCitations of citationsPerArea) {
    const areaEntries = Object.entries(areaCitations);
    for (const [stem, stemCitations] of areaEntries) {
        const earlierCitations = mergedByStem.get(stem) ?? [];
        const allCitations = [...earlierCitations, ...stemCitations];
        mergedByStem.set(stem, allCitations);
    }
}
const entriesByStem = [...mergedByStem];
entriesByStem.sort(([a], [b]) => {
    const order = a.localeCompare(b);
    return order;
});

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
        const areaEntries = [...byArea.get(area)];
        const sortedEntries = areaEntries.toSorted(([a], [b]) => {
            const order = a.localeCompare(b);
            return order;
        });
        const text = renderArea(area, sortedEntries);
        const lines = text.split('\n').length;
        if (lines > MAX_LINES) {
            const message = `${area}: its citations file has ${lines} lines, over the ${MAX_LINES} maximum`;
            throw new GenerationError(message);
        }
        const areaFileName = `${fileNameOf(area)}.ts`;
        const areaFile = path.join(AREA_DIR, areaFileName);
        files.set(areaFile, text);
    }
    return files;
}

/**
Files in the area folder that no area writes, for example after an area is removed.
*/
function strayAreaFiles(files) {
    if (!existsSync(AREA_DIR)) {return [];}
    const names = readdirSync(AREA_DIR);
    const present = names.map(name => {
        const areaFile = path.join(AREA_DIR, name);
        return areaFile;
    });
    const strayFiles = present.filter(file => {
        const isWritten = files.has(file);
        return !isWritten;
    });
    return strayFiles;
}

/**
The areas named by `--area` flags, or every enabled area when none is named.
*/
function areasFrom(argv) {
    const named = [];
    const indexedArguments = argv.entries();
    for (const [index, argument] of indexedArguments) {
        if (argument !== '--area') {continue;}
        const areaName = argv[index + 1];
        named.push(areaName);
    }
    return named.length > 0 ? named : ENABLED_AREAS;
}

/**
Prints the cited questions of each bank of an area, and returns their count.
*/
function reportArea(area, perBank) {
    const heading = `${area}:`;
    console.log(heading);
    let cited = 0;
    const banks = [...perBank];
    const byBank = banks.toSorted(([a], [b]) => {
        const isAAfterB = a > b;
        const isABeforeB = a < b;
        const afterSign = Number(isAAfterB);
        const beforeSign = Number(isABeforeB);
        return afterSign - beforeSign;
    });
    for (const [bank, indices] of byBank) {
        const bankLine = `  ${bank.padEnd(20)} ${indices.size} question${indices.size === 1 ? '' : 's'} cited`;
        console.log(bankLine);
        cited += indices.size;
    }
    if (perBank.size === 0) {console.log('  no question references in the ledger yet');}
    return cited;
}

function checkFiles(files, stray, cited) {
    const fileEntries = [...files];
    const staleEntries = fileEntries.filter(([file, text]) => {
        if (!existsSync(file)) {
            return true;
        }
        // Git can check the files out with CRLF. The generated text has LF.
        const onDisk = readFileSync(file, 'utf8');
        const written = onDisk.replaceAll('\r\n', '\n');
        return written !== text;
    });
    const stale = staleEntries.map(([file]) => file);
    const hasStale = stale.length > 0;
    const hasStray = stray.length > 0;
    if (hasStale || hasStray) {
        const outdated = [...stale, ...stray];
        for (const file of outdated) {
            const staleLine = `stale: ${file.replace(ROOT, '.')}`;
            console.error(staleLine);
        }
        console.error('\nThe generated citations are stale. Run: npm run generate:citations');
        return 1;
    }
    const summary = `\n${cited} questions cited, generated files are up to date`;
    console.log(summary);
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

    if (argv.includes('--check')) {
        const exitCode = checkFiles(files, stray, cited);
        return exitCode;
    }

    const texts = files.values();
    const lineCounts = texts.map(text => {
        const lines = text.split('\n');
        return lines.length;
    });
    const largest = Math.max(...lineCounts);

    if (argv.includes('--dry-run')) {
        const summary = `\n${cited} questions cited, ${files.size} files, largest ${largest} lines (dry run, nothing written)`;
        console.log(summary);
        return 0;
    }

    mkdirSync(AREA_DIR, { recursive: true });
    for (const [file, text] of files) {writeFileSync(file, text);}
    for (const file of stray) {rmSync(file);}
    const summary = `\n${cited} questions cited -> ${files.size} files, largest ${largest} lines`;
    console.log(summary);
    return 0;
}

/**
True when node runs this file, not when a test imports it.
*/
function isRunDirectly() {
    const entryUrl = pathToFileURL(process.argv[1]);
    return SCRIPT_URL === entryUrl.href;
}

if (isRunDirectly()) {
    try {
        const cliArguments = process.argv.slice(2);
        const exitCode = main(cliArguments);
        process.exit(exitCode);
    } catch (error) {
        if (error instanceof GenerationError) {
            const message = `generate-citations: ${error.message}`;
            console.error(message);
            process.exit(1);
        }
        throw error;
    }
}

