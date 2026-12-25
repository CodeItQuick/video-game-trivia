// Puts drafts into the text of a bank file, of its ledger and of its mapping. QUIZ-1337.
//
// Each function takes text and gives text, and `plannedFiles` reads the files. Nothing here writes a file.
// `drafts-to-bank.ts` and `claims-without-question.ts` use it.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { allStems, renderQuestion, stemsOf } from '../../.claude/skills/converting-a-bank-to-categories/scripts/append-questions.mjs';
import { lessonProblems, mappingProblems } from '../../.claude/skills/designing-learning-objectives/scripts/validate-objectives.mjs';
import { checkLedger, countQuestions, DEFAULT_CLAIM_CEILING, parseBanks, parseLedger } from '../../.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs';
import { questionKey, textKey } from '../src/question-key.ts';
import { asQuestion, BANKS_FOLDER, readBankFile, readBankText } from './read-bank.mjs';

const POSITION = /^[ \t]*\/\/ position (\d+)\b[ \t]*(\S*)/gm;
// A question starts at an opening brace of its own, below its comments.
const QUESTION_START = /^(?: {4}\/\/.*\r?\n)* {4}\{\r?$/gm;
const LEDGER_ROW = /^\| ([a-z_]+-\d+) \|/;
const REFERENCE = /^`(.+)#(\d+):\w+`$/;
const LEDGERS = 'docs/research/practice';
const CATALOGUES = 'docs/learning-objectives';

const eolOf = text => (text.includes('\r\n') ? '\r\n' : '\n');
const byPosition = (one, other) => one.position - other.position;
const textIfThere = file => (existsSync(file) ? readFileSync(file, 'utf8') : undefined);

/**
The ledger area of a bank folder: `vibe-coding-questions` has the area `vibe_coding`.
*/
export const areaOfBank = folder => folder.replace(/-questions$/, '').replaceAll('-', '_');
export const ledgerFile = (root, area) => path.join(root, LEDGERS, `${area}.md`);

/**
The drafts of the files, by position. A comment `// position 12 <situation id>` stands before each question, and the
situation can be absent. An error names the file.
*/
export function readDrafts(files) {
    const drafts = files.flatMap(file => {
        const places = readFileSync(file, 'utf8').matchAll(POSITION).toArray();
        const { questions } = readBankFile(file);
        if (places.length !== questions.length || questions.length === 0) {
            throw new Error(`${file} has ${places.length} comment(s) "// position <number>" and ${questions.length} question(s)`);
        }
        return questions.map((raw, index) => ({ position: Number(places[index][1]), situation: places[index][2] || undefined, raw }));
    });
    return drafts.toSorted(byPosition);
}

/**
A position replaces a question of the bank, or it is the next one after the last.
*/
export function positionProblems(drafts, count) {
    const positions = drafts.map(draft => draft.position);
    const repeated = new Set(positions.filter((position, index) => positions.indexOf(position) !== index));
    const appended = [...new Set(positions)].filter(position => position > count);
    return [
        ...[...repeated].map(position => `#${position} has two drafts, and a question is never inserted`),
        ...(positions.includes(0) ? ['#0 is not a position: the first one is 1'] : []),
        ...appended.filter((position, index) => position !== count + 1 + index).map(position => `#${position} leaves a gap: the bank ends at #${count}`),
    ];
}

/**
The bank with the drafts at their positions. Each other question keeps its bytes, and so does a draft that changes nothing.
*/
export function withDrafts(bankText, drafts) {
    const eol = eolOf(bankText);
    const { questions } = readBankText(bankText);
    const starts = bankText.matchAll(QUESTION_START).map(match => match.index).toArray();
    const end = bankText.lastIndexOf(`${eol}];`) + eol.length;
    if (starts.length === 0 || starts.length !== questions.length || end < starts.at(-1)) {
        throw new Error(`the bank has ${questions.length} question(s), and ${starts.length} start with a brace on a line of its own`);
    }
    const parts = starts.map((start, index) => bankText.slice(start, starts[index + 1] ?? end));
    const expected = [...questions];
    if (drafts.some(draft => draft.position > parts.length)) {parts.push(parts.pop().replace(/\}(\s*)$/, '},$1'));}
    for (const { position, raw } of drafts) {
        if (isDeepStrictEqual(questions[position - 1], raw)) {continue;}
        parts[position - 1] = renderQuestion(raw).replaceAll('\n', () => eol) + eol;
        expected[position - 1] = raw;
    }
    const text = bankText.slice(0, starts[0]) + parts.join('') + bankText.slice(end);
    // The generator of the citations finds a stem with a regular expression, and the server reads the file.
    if (!isDeepStrictEqual(readBankText(text).questions, expected)) {throw new Error('the written bank does not hold the same questions as the drafts');}
    const lost = drafts.filter(({ position, raw }) => stemsOf(text)[position - 1] !== raw.question);
    if (lost.length > 0) {throw new Error(`generate-citations.mjs does not read the question at ${lost.map(draft => draft.position).join(', ')}`);}
    return text;
}

/**
The references that the intent of a draft asks for, as `claim id` and `reference`.
*/
function referencesOf(file, { position, raw }) {
    const keys = raw.intent?.evidenceClaimIds ?? [];
    const beliefs = (raw.intent?.distractors ?? []).map(one => one.evidenceClaimId).filter(id => id && !keys.includes(id));
    return [
        ...keys.map(claimId => ({ claimId, reference: `\`${file}#${position}:key\`` })),
        ...[...new Set(beliefs)].map(claimId => ({ claimId, reference: `\`${file}#${position}:distractor\`` })),
    ];
}

/**
The ledger with the references of the drafts in the last column. The old references of their positions go away.
*/
export function withReferences(ledgerText, file, drafts) {
    const positions = new Set(drafts.map(draft => draft.position));
    const wanted = drafts.flatMap(draft => referencesOf(file, draft));
    const lines = ledgerText.split('\n').map(line => {
        const claimId = LEDGER_ROW.exec(line)?.[1];
        if (!claimId) {return line;}
        const cells = line.split('|');
        const old = cells.at(-2).split(',').map(reference => reference.trim()).filter(reference => reference.startsWith('`'));
        const ofClaim = wanted.filter(one => one.claimId === claimId).map(one => one.reference);
        const kept = old.filter(reference => {
            const [, bank, position] = REFERENCE.exec(reference) ?? [];
            return bank !== file || !positions.has(Number(position)) || ofClaim.includes(reference);
        });
        const next = [...kept, ...ofClaim.filter(reference => !kept.includes(reference))];
        if (isDeepStrictEqual(old, next)) {return line;}
        cells[cells.length - 2] = ` ${next.join(', ') || '—'} `;
        return cells.join('|');
    });
    return lines.join('\n');
}

/**
The mapping with an entry for each draft. A draft that names no situation keeps the one of the question that it replaces.
A lesson that points at a replaced question points at the new one.
*/
export function withEntries(mapping, { file, questions, drafts, catalogue }) {
    const problems = [];
    const entries = [...mapping.questions];
    const newKeys = new Map();
    const added = [];
    for (const { position, situation, raw } of drafts) {
        const old = questions[position - 1];
        const oldKey = old && questionKey(asQuestion(old));
        const at = mapping.questions.findIndex(entry => entry.file === file && entry.questionKey === oldKey);
        const scenarioId = situation ?? mapping.questions[at]?.scenarioId;
        const objective = catalogue.objectives.find(one => one.situations.some(other => other.id === scenarioId));
        if (!objective) {
            problems.push(scenarioId
                ? `#${position}: the catalogue has no situation ${scenarioId}`
                : `#${position}: no situation. Write it in the comment: // position ${position} <situation id>`);
            continue;
        }
        const one = asQuestion(raw);
        const entry = { questionKey: questionKey(one), version: textKey(one), file, objectiveId: objective.id, scenarioId };
        if (at === -1) {added.push(entry);}
        else {entries[at] = entry;}
        newKeys.set(oldKey, entry.questionKey);
    }
    const last = entries.findLastIndex(entry => entry.file === file);
    entries.splice(last === -1 ? entries.length : last + 1, 0, ...added);
    const lessons = mapping.lessons?.map(lesson => ({ ...lesson, questionKey: newKeys.get(lesson.questionKey) ?? lesson.questionKey }));
    return { mapping: { ...mapping, questions: entries, ...(lessons && { lessons }) }, problems };
}

const keyCount = claim => claim.questions.filter(reference => reference.role === 'key').length;

/**
The problems of the ledger that the drafts cause: a claim that keys too many questions, and each failure of validate-ledger.mjs.
*/
function ledgerProblems(oldText, newText, bankFile, count, root) {
    const old = parseLedger(oldText);
    const next = parseLedger(newText);
    const counts = countQuestions(parseBanks(oldText).map(bank => path.join(root, bank)));
    const name = path.basename(bankFile);
    const nextCounts = Object.hasOwn(counts, name) ? { ...counts, [name]: count } : counts;
    const known = new Set(checkLedger(old, { questionCounts: counts }).failures);
    const crowded = next.claims.filter((claim, index) => {
        const ceiling = next.ceilings[claim.id]?.limit ?? DEFAULT_CLAIM_CEILING;
        return keyCount(claim) > ceiling && keyCount(claim) > keyCount(old.claims[index]);
    });
    return [
        ...checkLedger(next, { questionCounts: nextCounts }).failures.filter(failure => !known.has(failure)),
        ...crowded.map(claim => `${claim.id}: ${keyCount(claim)} questions key this claim, which is too many. Choose another claim`),
    ];
}

const keysOf = questions => questions.map(raw => questionKey(asQuestion(raw)));

function mappingPlan({ root, area, folder, name, questions, drafts, next, lessons, eol }) {
    const catalogueText = textIfThere(path.join(root, CATALOGUES, `${area}.json`));
    if (catalogueText === undefined) {return { problems: [], files: [] };}
    const catalogue = JSON.parse(catalogueText);
    const file = path.join(root, CATALOGUES, 'mappings', `${area}.json`);
    const oldText = textIfThere(file);
    const old = oldText === undefined ? { area, questions: [] } : JSON.parse(oldText);
    const mappingEol = oldText === undefined ? eol : eolOf(oldText);
    const textOf = mapping => `${JSON.stringify(mapping, undefined, 2)}\n`.replaceAll('\n', () => mappingEol);
    if (oldText !== undefined && textOf(old) !== oldText) {
        return { problems: [`${file} has not the layout of JSON.stringify with 2 spaces, so an entry cannot change alone`], files: [] };
    }
    const { mapping, problems } = withEntries(old, { file: name, questions, drafts, catalogue });
    const bankKeys = Object.fromEntries(readdirSync(folder).filter(one => one.endsWith('.ts'))
        .map(one => [one, keysOf(one === name ? questions : readBankFile(path.join(folder, one)).questions)]));
    const problemsOf = (one, keys) => [...mappingProblems(one, catalogue, { area, bankKeys: keys }), ...lessonProblems(one, catalogue, lessons)];
    const known = new Set(problemsOf(old, bankKeys));
    const inMapping = problemsOf(mapping, { ...bankKeys, [name]: keysOf(next) }).filter(problem => !known.has(problem));
    return { problems: [...problems, ...inMapping.map(problem => `mapping: ${problem}`)], files: [{ file, text: textOf(mapping), old: oldText }], mapping };
}

function tierProblems({ position, raw }, tierRatings, categories) {
    const tags = Array.isArray(raw.tags) ? raw.tags : [];
    return [
        ...(tierRatings.has(raw.mmr) ? [] : [`mmr is ${raw.mmr}, and this tier has ${[...tierRatings].join(', ')}`]),
        ...(tags.length === 2 && tags.every(tag => typeof tag === 'string' && tag.trim() !== '') ? [] : ['a question has exactly two tags']),
        ...(categories && !categories.has(tags[0]) ? [`the first tag '${tags[0]}' is no category of the bank`] : []),
        ...(raw.explanation?.trim() ? [] : ['no explanation']),
    ].map(problem => `#${position}: ${problem}`);
}

function stemProblems(root, place, drafts, next) {
    const owners = allStems(path.join(root, BANKS_FOLDER), place);
    const twinOf = ({ position, raw }) => next.findIndex((one, index) => one.question === raw.question && index !== position - 1) + 1;
    const ownerOf = draft => owners.get(draft.raw.question) ?? (twinOf(draft) > 0 && `${place} #${twinOf(draft)}`);
    return drafts.filter(draft => ownerOf(draft))
        .map(draft => `#${draft.position}: the question "${draft.raw.question}" is also in ${ownerOf(draft)}`);
}

/**
The new text of the bank, the ledger and the mapping, with each problem that the checks here find.
The intents are for the caller, because their checks are in TypeScript.
*/
export function plannedFiles({ root, bankFile, drafts, lessons }) {
    const folder = path.dirname(bankFile);
    const name = path.basename(bankFile);
    const place = `${path.basename(folder)}/${name}`;
    const area = areaOfBank(path.basename(folder));
    const bankText = readFileSync(bankFile, 'utf8');
    const { questions } = readBankText(bankText);
    const misplaced = positionProblems(drafts, questions.length);
    if (misplaced.length > 0) {return { problems: misplaced, files: [], questions, next: questions };}

    const text = withDrafts(bankText, drafts);
    const next = readBankText(text).questions;
    const names = readdirSync(folder);
    // Each category holds a question of each tier, so the first tags of the file are the categories.
    const categories = names.some(one => one.endsWith('-categories.ts')) ? new Set(questions.map(raw => raw.tags[0])) : undefined;
    const tierRatings = new Set(questions.map(raw => raw.mmr));

    const ledger = ledgerFile(root, area);
    const ledgerText = textIfThere(ledger);
    const newLedger = ledgerText && withReferences(ledgerText, name, drafts);
    const mapping = mappingPlan({ root, area, folder, name, questions, drafts, next, lessons, eol: eolOf(bankText) });
    return {
        questions,
        next,
        mapping: mapping.mapping,
        claims: new Map(parseLedger(ledgerText ?? '').claims.map(claim => [claim.id, claim.grade])),
        problems: [
            ...drafts.flatMap(draft => tierProblems(draft, tierRatings, categories)),
            ...stemProblems(root, place, drafts, next),
            ...(ledgerText ? ledgerProblems(ledgerText, newLedger, bankFile, next.length, root) : []),
            ...mapping.problems,
        ],
        files: [
            { file: bankFile, text, old: bankText },
            ...(ledgerText ? [{ file: ledger, text: newLedger, old: ledgerText }] : []),
            ...mapping.files,
        ].filter(one => one.text !== one.old),
    };
}

/**
The claims that the questions of a ledger use, in the form of the generated citations.
*/
export function citationsOfLedger(ledgerText) {
    const { area, claims } = parseLedger(ledgerText);
    const uses = claims.flatMap(claim => claim.questions
        // generate-citations.mjs shows no other role.
        .filter(reference => reference.role === 'key' || reference.role === 'distractor')
        .map(({ file, index, role }) => ({ question: `${area}/${file}#${index}`, citation: { area, claimId: claim.id, claim: claim.claim, grade: claim.grade, boundary: claim.boundary, role, sources: [] } })));
    const byQuestion = Map.groupBy(uses, use => use.question);
    return Object.fromEntries([...byQuestion].map(([question, ofQuestion]) => [question, ofQuestion.map(use => use.citation)]));
}
