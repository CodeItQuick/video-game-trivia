// Checks the learning objective catalogues, and the mappings that use them. QUIZ-1324.
//
//   node domain/scripts/validate-objectives.mjs [catalogue.json ...]
//
// With no argument, it checks each catalogue in docs/learning-objectives/. The mapping of a
// catalogue is mappings/<same file name> beside it, and it can be absent.
// docs/learning-objectives/README.md fixes the format of the two files.
//
// It prints the coverage of each catalogue: the objectives of each category, and the findings
// that more than one objective uses. Exits 1 when a catalogue or a mapping has a problem.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL, URL } from 'node:url';
import { asQuestion, readBankFile } from './read-bank.mjs';
import { questionKey } from '../src/question-key.ts';
import { KEYABLE, parseBanks, parseLedger } from '../../.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const CATALOGUES = path.join(ROOT, 'docs/learning-objectives');
const LEDGERS = path.join(ROOT, 'docs/research/practice');

export const ROLES = ['supports', 'limits', 'background', 'unscored-prediction'];
export const BASES = ['observed', 'inferred', 'unknown-mechanism'];
// The ledger allows no use of a claim with one of these grades.
const UNUSABLE = new Set(['unsupported', 'retired']);

const OBJECTIVE_TEXTS = ['id', 'category', 'action', 'principle', 'misconception', 'takeaway'];
const OBJECTIVE_LISTS = ['prerequisites', 'limits'];
const MAPPING_TEXTS = ['questionKey', 'version', 'file', 'objectiveId', 'scenarioId'];
const LESSON_TEXTS = ['lessonId', 'exampleClaimId', 'objectiveId', 'scenarioId', 'questionKey'];
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const isText = value => typeof value === 'string' && value.trim() !== '';
/**
True for <parent>.<short-kebab-name>.
*/
const isNamedBelow = (parent, id) => id.startsWith(`${parent}.`) && KEBAB.test(id.slice(parent.length + 1));
const isObject = value => typeof value === 'object' && value !== null && !Array.isArray(value);
const missingTexts = (entry, fields) => fields.filter(field => !isText(entry[field])).map(field => `${field} is missing or empty`);
const repeated = values => [...new Set(values.filter((value, index) => isText(value) && values.indexOf(value) !== index))];
const objectsOf = value => (Array.isArray(value) ? value.filter(entry => isObject(entry)) : []);

/**
A list that is not there, or that holds something other than objects.
*/
function listProblem(value, name) {
    if (!Array.isArray(value)) return [`${name} is not a list`];
    return value.every(entry => isObject(entry)) ? [] : [`${name} has an entry that is not an object`];
}

function situationProblems(objective) {
    const situations = objectsOf(objective.situations);
    const problems = listProblem(objective.situations, 'situations');
    if (situations.length < 2) problems.push(`has ${situations.length} situation(s), and 2 are necessary`);
    for (const [index, situation] of situations.entries()) {
        const where = `situation ${index + 1}`;
        problems.push(...missingTexts(situation, ['id', 'pattern', 'description']).map(problem => `${where}: ${problem}`));
        if (isText(situation.id) && !isNamedBelow(objective.id, situation.id)) {
            problems.push(`${where}: the id ${situation.id} is not <objective id>.<short-kebab-name>`);
        }
        if (isText(situation.pattern) && !KEBAB.test(situation.pattern)) {
            problems.push(`${where}: the pattern "${situation.pattern}" is not a kebab-case name`);
        }
    }
    const same = repeated(situations.map(situation => situation.description));
    return [...problems, ...same.map(() => 'two situations have the same description')];
}

/**
Why the grade of a claim does not permit its link, or undefined.
*/
function claimProblem(link, claim) {
    if (!claim) return `the ledger has no claim ${link.claimId}`;
    if (UNUSABLE.has(claim.grade) || !claim.grade) return `${claim.id} is ${claim.grade || 'not graded'}, so it can have no role`;
    const isTooWeak = link.role === 'supports' && !KEYABLE.has(claim.grade);
    return isTooWeak ? `${claim.id} is ${claim.grade}, and only a strong or moderate claim supports` : undefined;
}

function evidenceProblems(objective, claims) {
    const evidence = objectsOf(objective.evidence);
    const problems = listProblem(objective.evidence, 'evidence');
    if (evidence.length === 0) problems.push('has no evidence link');
    for (const [index, link] of evidence.entries()) {
        const where = `evidence ${index + 1}`;
        problems.push(...missingTexts(link, ['claimId', 'role', 'basis', 'note']).map(problem => `${where}: ${problem}`));
        if (isText(link.role) && !ROLES.includes(link.role)) problems.push(`${where}: unknown role ${link.role}`);
        if (isText(link.basis) && !BASES.includes(link.basis)) problems.push(`${where}: unknown basis ${link.basis}`);
        if (link.role === 'supports' && link.basis === 'unknown-mechanism') {
            problems.push(`${where}: a link with the basis unknown-mechanism cannot have the role supports`);
        }
        if (!isText(link.claimId)) continue;
        const claim = claims.find(one => one.id === link.claimId);
        const problem = claimProblem(link, claim);
        if (problem) problems.push(`${where}: ${problem}`);
    }
    return problems;
}

function objectiveProblems(objective, area, { claims, categories }) {
    const problems = missingTexts(objective, OBJECTIVE_TEXTS);
    for (const field of OBJECTIVE_LISTS) {
        const list = objective[field];
        if (!Array.isArray(list) || list.length === 0 || list.some(entry => !isText(entry))) {
            problems.push(`${field} is not a list of one or more texts`);
        }
    }
    if (isText(objective.id) && !isNamedBelow(area, objective.id)) {
        problems.push(`the id is not ${area}.<short-kebab-name>`);
    }
    if (isText(objective.category) && !categories.includes(objective.category)) {
        problems.push(`the bank has no category "${objective.category}"`);
    }
    return [...problems, ...situationProblems(objective), ...evidenceProblems(objective, claims)];
}

/**
Every problem of one catalogue. `claims` comes from the ledger, and `categories` from the bank.
*/
export function catalogueProblems(catalogue, { area, claims, categories }) {
    if (!isObject(catalogue)) return ['the file does not hold one object'];
    const objectives = objectsOf(catalogue.objectives);
    const situations = objectives.flatMap(objective => objectsOf(objective.situations));
    return [
        ...(catalogue.area === area ? [] : [`area is ${JSON.stringify(catalogue.area)}, and the file name gives "${area}"`]),
        ...listProblem(catalogue.objectives, 'objectives'),
        ...(objectives.length === 0 ? ['has no objective'] : []),
        ...repeated(objectives.map(objective => objective.id)).map(id => `the objective id ${id} is there more than one time`),
        ...repeated(situations.map(situation => situation.id)).map(id => `the situation id ${id} is there more than one time`),
        ...objectives.flatMap((objective, index) => {
            const where = isText(objective.id) ? objective.id : `objective ${index + 1}`;
            return objectiveProblems(objective, area, { claims, categories }).map(problem => `${where}: ${problem}`);
        }),
    ];
}

/**
Every problem of one mapping. `bankKeys` gives the question keys of each bank file.
*/
export function mappingProblems(mapping, catalogue, { area, bankKeys }) {
    if (!isObject(mapping)) return ['the file does not hold one object'];
    const questions = objectsOf(mapping.questions);
    const objectives = objectsOf(catalogue?.objectives);
    return [
        ...(mapping.area === area ? [] : [`area is ${JSON.stringify(mapping.area)}, and the file name gives "${area}"`]),
        ...listProblem(mapping.questions, 'questions'),
        ...repeated(questions.map(question => question.questionKey)).map(key => `the question ${key} is there more than one time`),
        ...questions.flatMap((question, index) => {
            const where = `question ${index + 1}`;
            const problems = missingTexts(question, MAPPING_TEXTS);
            const objective = objectives.find(one => one.id === question.objectiveId);
            if (!objective && isText(question.objectiveId)) problems.push(`the catalogue has no objective ${question.objectiveId}`);
            if (objective && isText(question.scenarioId) && objectsOf(objective.situations).every(one => one.id !== question.scenarioId)) {
                problems.push(`${objective.id} has no situation ${question.scenarioId}`);
            }
            if (isText(question.file) && !Object.hasOwn(bankKeys, question.file)) problems.push(`the bank has no file ${question.file}`);
            else if (isText(question.file) && isText(question.questionKey) && !bankKeys[question.file].includes(question.questionKey)) {
                problems.push(`${question.file} has no question ${question.questionKey}`);
            }
            return problems.map(problem => `${where}: ${problem}`);
        }),
    ];
}

/**
Every problem of the `lessons` list of one mapping, which is optional. QUIZ-1331. An entry joins the worked example
of a lesson to a mapped question on the same objective, in a different situation.
*/
export function lessonProblems(mapping, catalogue, lessons) {
    if (!isObject(mapping) || mapping.lessons === undefined) return [];
    const objectives = objectsOf(catalogue?.objectives);
    return [
        ...listProblem(mapping.lessons, 'lessons'),
        ...objectsOf(mapping.lessons).flatMap((entry, index) => {
            const problems = missingTexts(entry, LESSON_TEXTS);
            // A missing field has its own problem, so its reference is not checked.
            if (problems.length === 0) problems.push(...lessonReferenceProblems(entry, mapping, objectives, lessons));
            return problems.map(problem => `lesson ${index + 1}: ${problem}`);
        }),
    ];
}

function lessonReferenceProblems(entry, mapping, objectives, lessons) {
    const problems = [];
    const lesson = lessons.find(one => one.id === entry.lessonId);
    const finding = lesson?.findings?.find(one => one.claimId === entry.exampleClaimId);
    if (!lesson) problems.push(`the area has no lesson ${entry.lessonId}`);
    else if (!finding?.aside) problems.push(`${entry.lessonId} has no example in the aside of a finding on ${entry.exampleClaimId}`);

    const objective = objectives.find(one => one.id === entry.objectiveId);
    if (objective) {
        if (objectsOf(objective.situations).every(one => one.id !== entry.scenarioId)) problems.push(`${objective.id} has no situation ${entry.scenarioId}`);
        if (finding?.aside && objectsOf(objective.evidence).every(one => one.claimId !== entry.exampleClaimId)) problems.push(`${entry.exampleClaimId} is not evidence of ${objective.id}`);
    }
    else {problems.push(`the catalogue has no objective ${entry.objectiveId}`);}

    const question = objectsOf(mapping.questions).find(one => one.questionKey === entry.questionKey);
    if (!question) problems.push(`the mapping has no question ${entry.questionKey}`);
    else if (question.objectiveId !== entry.objectiveId) problems.push(`the question ${entry.questionKey} has the objective ${question.objectiveId}`);
    else if (question.scenarioId === entry.scenarioId) {
        problems.push(`the lesson and the question ${entry.questionKey} use the same situation ${entry.scenarioId}`);
    }
    return problems;
}

/**
The number of objectives in each category, then each finding that two or more objectives use.
*/
export function coverageLines(catalogue, categories) {
    const { objectives } = catalogue;
    const claimIds = objectives.flatMap(objective => [...new Set(objective.evidence.map(link => link.claimId))]);
    return [
        ...categories.map(category => `  ${category}: ${objectives.filter(objective => objective.category === category).length} objective(s)`),
        ...repeated(claimIds).map(id => `  ${id}: used by ${claimIds.filter(one => one === id).length} objectives`),
    ];
}

function readJson(file) {
    try {
        return JSON.parse(readFileSync(file, 'utf8'));
    } catch (error) {
        throw new Error(`cannot read ${shown(file)}: ${error.message}`, { cause: error });
    }
}

const shown = file => path.relative(ROOT, file).replaceAll('\\', '/');

async function readArea(area) {
    const file = path.join(LEDGERS, `${area}.md`);
    if (!existsSync(file)) throw new Error(`the area ${area} has no ledger ${shown(file)}`);
    const text = readFileSync(file, 'utf8');
    const banks = parseBanks(text);
    if (banks.length === 0) throw new Error(`${shown(file)} has no Banks line`);

    const folder = path.join(ROOT, path.dirname(banks[0]));
    const categoryFile = existsSync(folder) && readdirSync(folder).find(name => name.endsWith('-categories.ts'));
    if (!categoryFile) throw new Error(`${shown(folder)} has no categories file`);
    const categories = Object.values(await import(pathToFileURL(path.join(folder, categoryFile)).href)).find(value => Array.isArray(value));
    if (!categories) throw new Error(`${categoryFile} exports no list of categories`);
    return { area, claims: parseLedger(text).claims, categories, banks: banks.map(bank => path.join(ROOT, bank)) };
}

/**
The lessons of an area. The file name is the area in kebab-case, as the skill writing-a-lesson says.
*/
async function readLessons(area) {
    const file = path.join(ROOT, 'domain/src/lessons', `${area.replaceAll('_', '-')}.ts`);
    return existsSync(file) ? Object.values(await import(pathToFileURL(file).href)).filter(value => isObject(value)) : [];
}

async function checkFile(file) {
    const context = await readArea(path.basename(file, '.json'));
    const catalogue = readJson(file);
    const problems = catalogueProblems(catalogue, context).map(problem => `${shown(file)}: ${problem}`);
    if (problems.length === 0) console.log([shown(file), ...coverageLines(catalogue, context.categories)].join('\n'));

    const mappingFile = path.join(path.dirname(file), 'mappings', path.basename(file));
    if (!existsSync(mappingFile)) return problems;
    const bankKeys = Object.fromEntries(context.banks.map(bank => [path.basename(bank), readBankFile(bank).questions.map(raw => questionKey(asQuestion(raw)))]));
    const mapping = readJson(mappingFile);
    const inMapping = [
        ...mappingProblems(mapping, catalogue, { area: context.area, bankKeys }),
        ...lessonProblems(mapping, catalogue, await readLessons(context.area)),
    ];
    return [...problems, ...inMapping.map(problem => `${shown(mappingFile)}: ${problem}`)];
}

async function main(arguments_) {
    const files = arguments_.length > 0
        ? arguments_.map(file => path.resolve(file))
        : readdirSync(CATALOGUES).filter(name => name.endsWith('.json')).map(name => path.join(CATALOGUES, name));
    const problems = [];
    let unreadable = 0;
    for (const file of files) {
        // A file that nobody can read is one problem, and it does not hide the problems of the others.
        try {
            problems.push(...(await checkFile(file)));
        } catch (error) {
            console.error(error.message);
            unreadable += 1;
        }
    }
    for (const problem of problems) console.log(problem);
    console.log(`\n${files.length} catalogue(s) checked, ${problems.length + unreadable} problem(s)`);
    return problems.length + unreadable > 0 ? 1 : 0;
}

// No top-level await, because the domain commands load this file with `require`. QUIZ-1337.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    // eslint-disable-next-line unicorn/prefer-await, unicorn/prefer-then-catch, unicorn/prefer-top-level-await
    main(process.argv.slice(2)).then(code => { process.exitCode = code; }, error => {
        console.error(error.message);
        process.exitCode = 1;
    });
}
