// Checks the files of the question skills. QUIZ-1194.
//
//   node .claude/skills/sharpening-quiz-questions/scripts/validate-question-skills.mjs
//   node .claude/skills/sharpening-quiz-questions/scripts/validate-question-skills.mjs --root <repo>
//
// Exits 1 when a skill has a problem. Each problem line names the file.
//
// It reads the SKILL.md of each skill in QUESTION_SKILLS and checks three things:
// the YAML frontmatter, each script, document and skill that the file names, and
// the answer slots of each worked example.
//
// It also compares the assessment types that the authoring skill teaches with
// ASSESSMENT_TYPES in domain/src/question-intent.ts. A type that is in the list and
// not in the skill has no instructions, so an author guesses. QUIZ-1235.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const QUESTION_SKILLS = [
    'sharpening-quiz-questions',
    'evidence-based-practice-questions',
    'keying-a-bank-to-its-ledger',
    'converting-a-bank-to-categories',
    'research-backed-questions',
    'reviewing-question-clarity',
];

const BLOCK_SCALAR = /^[|>][+-]?$/;
const PLAIN_START = /^[[\]{},&*!|>'"%@`#]|^[-?:]\s/;
const PATH_ROOTS = String.raw`\.claude|docs|domain|server|frontend|e2e|scripts|references|assets`;
const PATH = new RegExp(String.raw`(?<![\w./<>*$-])((?:${PATH_ROOTS})/[^\s\`'"()[\],;]+)`, 'g');
const BARE_SCRIPT = /(?<![\w./<>*$-])([\w-]+\.mjs)\b/g;
// ponytail: a backticked name counts as a skill only when it starts with a gerund
// or ends with -questions, which is how each skill of this repo is named. A skill
// with another name shape is not checked; widen the pattern when one appears.
// A name that ends with a number is a claim id, such as prompting-26.
const SKILL_NAME = /`((?:[a-z]+ing-[a-z0-9-]*[a-z])|(?:[a-z0-9-]+-questions))`/g;
const HIDDEN_SLOT = /^\s*(?:[abce]:\s*'[^']*'\s+)*([df]):\s*['"]/;

/** The problems of one scalar value, as YAML reads it. */
function scalarProblems(key, field) {
    const { value, body } = field;
    if (BLOCK_SCALAR.test(value)) return [];
    if (value.startsWith('"') || value.startsWith("'")) {
        const quote = value[0];
        const closed = value.length > 1 && value.endsWith(quote) && body.length === 0;
        return closed ? [] : [`${key} starts with a quote that is not closed`];
    }
    const text = [value, ...body].join(' ');
    const special = /:\s|:$/.test(text) ? '": "' : / #/.test(text) ? '" #"' : PLAIN_START.test(text) ? text[0] : '';
    if (!special) return [];
    return [`${key} has the special YAML character ${special} and is not quoted or a multiline string`];
}

/** Reads the frontmatter block. Returns its fields and its problems. */
export function readFrontmatter(text) {
    const lines = text.split(/\r?\n/);
    if (lines[0] !== '---') return { fields: {}, problems: ['has no YAML frontmatter'] };
    const end = lines.indexOf('---', 1);
    if (end === -1) return { fields: {}, problems: ['has frontmatter that is not closed'] };

    const fields = {};
    const problems = [];
    let key = null;
    for (const line of lines.slice(1, end)) {
        if (!line.trim()) continue;
        if (/^\s/.test(line)) {
            if (key) fields[key].body.push(line.trim());
            else problems.push(`frontmatter line belongs to no key: "${line.trim()}"`);
            continue;
        }
        const match = line.match(/^([A-Za-z][\w-]*):(?:\s+(.*))?$/);
        if (!match) {
            problems.push(`frontmatter line is not "key: value": "${line}"`);
            key = null;
            continue;
        }
        key = match[1];
        fields[key] = { value: (match[2] ?? '').trim(), body: [] };
    }

    for (const required of ['name', 'description']) {
        const field = fields[required];
        if (!field || (!field.value && field.body.length === 0)) problems.push(`frontmatter has no ${required}`);
    }
    for (const [name, field] of Object.entries(fields)) problems.push(...scalarProblems(name, field));
    return { fields, problems };
}

/** A path as the file names it, without a line number, a question index or a full stop. */
function cleanPath(raw) {
    return raw.replace(/[#:]\d.*$/, '').replace(/[.:]+$/, '');
}

function isPlaceholder(path) {
    return /[<>*${}]/.test(path);
}

function scriptFolders(root) {
    const skills = join(root, '.claude', 'skills');
    const folders = existsSync(skills) ? readdirSync(skills).map(name => join(skills, name, 'scripts')) : [];
    return [...folders, join(root, 'domain', 'scripts')];
}

/** Each script, document and skill that the text names and that is not on disk. */
export function missingReferences(text, skillDir, root) {
    const problems = new Set();

    for (const [, raw] of text.matchAll(PATH)) {
        const path = cleanPath(raw);
        if (isPlaceholder(raw) || isPlaceholder(path)) continue;
        if (!existsSync(join(skillDir, path)) && !existsSync(join(root, path))) problems.add(`names ${path}, which does not exist`);
    }

    const folders = scriptFolders(root);
    for (const [, script] of text.matchAll(BARE_SCRIPT)) {
        if (!folders.some(folder => existsSync(join(folder, script)))) problems.add(`names the script ${script}, which no scripts folder holds`);
    }

    for (const [, name] of text.matchAll(SKILL_NAME)) {
        const isSkill = existsSync(join(root, '.claude', 'skills', name, 'SKILL.md'));
        const isBank = existsSync(join(root, 'domain', 'src', name));
        if (!isSkill && !isBank) problems.add(`names the skill ${name}, which does not exist`);
    }
    return [...problems];
}

/** A worked example that shows the slot d or f. The app shows a, b, c and e only. */
export function hiddenSlots(text) {
    const problems = [];
    let inFence = false;
    text.split(/\r?\n/).forEach((line, index) => {
        if (line.trimStart().startsWith('```')) {
            inFence = !inFence;
            return;
        }
        const slot = inFence && line.match(HIDDEN_SLOT);
        if (slot) problems.push(`line ${index + 1} shows the answer slot ${slot[1]}, which the app never displays`);
    });
    return problems;
}

const TYPE_LIST = 'domain/src/question-intent.ts';
const TYPE_SECTIONS = '.claude/skills/sharpening-quiz-questions/references/assessment-types.md';
const TYPE_EXAMPLES = '.claude/skills/sharpening-quiz-questions/examples/assessment-types.ts';
const EXAMPLES_OF_EACH_TYPE = 3;

/** Each assessment type that the list, the reference file and the examples do not share. */
export function assessmentTypeProblems(root) {
    const absent = [TYPE_LIST, TYPE_SECTIONS, TYPE_EXAMPLES].filter(file => !existsSync(join(root, file)));
    if (absent.length) return absent.map(file => `${file}: does not exist`);

    const read = file => readFileSync(join(root, file), 'utf8');
    const list = read(TYPE_LIST).match(/ASSESSMENT_TYPES\b[^=]*=\s*\[([^\]]*)\]/)?.[1] ?? '';
    const types = [...list.matchAll(/'([^']+)'/g)].map(match => match[1]);
    if (!types.length) return [`${TYPE_LIST}: has no ASSESSMENT_TYPES list that this script can read`];

    const sections = [...read(TYPE_SECTIONS).matchAll(/^## `([^`]+)`/gm)].map(match => match[1]);
    const examples = [...read(TYPE_EXAMPLES).matchAll(/^\s*assessmentType: '([^']+)'/gm)].map(match => match[1]);
    const countOf = type => examples.filter(example => example === type).length;
    const unknown = names => [...new Set(names)].filter(name => !types.includes(name));

    return [
        ...types.filter(type => !sections.includes(type)).map(type => `${TYPE_SECTIONS}: has no section for the type ${type}`),
        ...types.filter(type => countOf(type) < EXAMPLES_OF_EACH_TYPE)
            .map(type => `${TYPE_EXAMPLES}: has ${countOf(type)} example(s) of the type ${type}, and ${EXAMPLES_OF_EACH_TYPE} are necessary`),
        ...unknown(sections).map(name => `${TYPE_SECTIONS}: has a section for ${name}, which is not in ${TYPE_LIST}`),
        ...unknown(examples).map(name => `${TYPE_EXAMPLES}: has an example of ${name}, which is not in ${TYPE_LIST}`),
    ];
}

/** Every problem of one skill, each as "<file>: <problem>". */
export function checkSkill(root, name) {
    const skillDir = join(root, '.claude', 'skills', name);
    const file = `.claude/skills/${name}/SKILL.md`;
    const path = join(skillDir, 'SKILL.md');
    if (!existsSync(path)) return [`${file}: does not exist`];

    const text = readFileSync(path, 'utf8');
    const problems = [
        ...readFrontmatter(text).problems,
        ...missingReferences(text, skillDir, root),
        ...hiddenSlots(text),
    ];
    return problems.map(problem => `${file}: ${problem}`);
}

function main(argv) {
    const rootFlag = argv.indexOf('--root');
    const here = dirname(fileURLToPath(import.meta.url));
    const root = rootFlag === -1 ? resolve(here, '..', '..', '..', '..') : resolve(argv[rootFlag + 1]);

    const problems = [...QUESTION_SKILLS.flatMap(name => checkSkill(root, name)), ...assessmentTypeProblems(root)];
    for (const problem of problems) console.log(problem);
    console.log(`\n${QUESTION_SKILLS.length} question skills checked, ${problems.length} problem(s)`);
    return problems.length ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv));
