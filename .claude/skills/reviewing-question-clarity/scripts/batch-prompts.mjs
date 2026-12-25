// Writes one prompt for many questions, so that they share the startup cost of one agent. QUIZ-1322.
//
//   node batch-prompts.mjs <review folder> --kinds blind --out <prompt folder> [--size 10]
//   node batch-prompts.mjs <review folder> --kinds scope,explanation,objective --out <prompt folder> [--size 10]
//
// The text comes from the briefs in references/, word for word, with a list of questions in place
// of one question. Each review still goes to its own file, so the scripts that check a review do not
// change. A review that exists is not asked for again.
//
// A blind reviewer must not see a key. So `blind` never shares a prompt with another kind.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { tierOf } from '../../../../server/src/domain/dist/question-intent.js';

const REFERENCES = fileURLToPath(new URL('../references/', import.meta.url));
const TYPES = fileURLToPath(new URL('../../sharpening-quiz-questions/references/assessment-types.md', import.meta.url));
const slashed = file => resolve(file).replaceAll('\\', '/');

export const KINDS = {
    blind: { brief: 'reviewer-brief.md', input: 'blind.json', output: 'reviews' },
    scope: { brief: 'evidence-scope-brief.md', input: 'scope/scope.json', output: 'scope/scope-reviews' },
    explanation: { brief: 'explanation-brief.md', input: 'explanations.json', output: 'explanation-reviews' },
    objective: { brief: 'objective-brief.md', input: 'objectives.json', output: 'comparisons' },
};

/** Lists of almost the same length, each with `size` items or fewer. */
export function batchesOf(items, size) {
    const count = Math.ceil(items.length / size);
    return Array.from({ length: count }, (_, index) => items.slice(Math.round(index * items.length / count), Math.round((index + 1) * items.length / count)));
}

/** The text of a brief between its two lines. */
export const bodyOf = brief => brief.replaceAll('\r\n', '\n').split(/\n---(?:\n|$)/)[1].trim();

/** The setups that hold a block, a table or a list, as the author wrote their lines, because JSON writes a line break as `\n`. QUIZ-1344. */
function setupsWithLines(questions) {
    const setups = questions.filter(one => one.setup?.includes('\n')).map(({ position, setup }) => `The setup of position ${position}, with its line breaks:\n\n${setup}\n`);
    return setups.map(text => `\n${text}`).join('');
}

/** The brief of one kind for the questions of one batch. */
export function promptOf(kind, body, questions, folder) {
    const output = slashed(join(folder, KINDS[kind].output));
    const filled = body
        .replace(/```json\n<(?:THE|ONE) QUESTION OBJECT FROM [^>]+>\n```/, () => 'It is one entry of the list "Questions" at the end of this part.')
        .replace(/<OUTPUT FILE[^>]*>/, () => `${output}/<position>.json`)
        .replace(/<objectives\.json[^>]*>/, () => 'the list "Questions" at the end of this part')
        .replace(/<assessment-types\.md[^>]*>/, () => slashed(TYPES))
        .replace('<COMPARISONS FOLDER>', () => output);
    if (/<(?:OUTPUT FILE|THE QUESTION|ONE QUESTION|COMPARISONS|objectives|assessment-types)/.test(filled)) throw new Error(`${kind}: the brief has a placeholder that this script does not fill`);
    return `${filled}\n\n## Questions\n\n\`\`\`json\n${JSON.stringify(questions, null, 1)}\n\`\`\`\n${setupsWithLines(questions)}`;
}

const INTRODUCTION = (count, kinds) => `You do ${kinds.length === 1 ? 'one review' : `${kinds.length} reviews`} of each of ${count} quiz questions. The
instructions below speak of one question. Do all their steps for the first question, then for the
next one. Judge each question alone:

- Do not compare it with the other questions, and use no fact from another question.
- Give the last question the same care as the first. Do not reuse the words of an earlier review.
- The questions have no target for how many pass or fail.
- Write one file for each question, with the position of the question as its name. You can write
  some files in one step. Report one sentence when all files are written.
`;

/** One prompt for one batch. */
export function batchPrompt(parts, folder) {
    const kinds = Object.keys(parts);
    const texts = kinds.map((kind, index) => {
        const { body, questions } = parts[kind];
        return `# ${kinds.length === 1 ? 'The review' : `Part ${index + 1} of ${kinds.length}: finish it before you start the next part`}\n\n${promptOf(kind, body, questions, folder)}`;
    });
    const count = new Set(kinds.flatMap(kind => parts[kind].questions.map(one => one.position))).size;
    return `${INTRODUCTION(count, kinds)}\n${texts.join('\n')}`;
}

/** Stops when the path in a blind prompt shows the tier, because the reviewer judges the difficulty without it. QUIZ-1342. */
function refuseTierInPath(folder) {
    const { bank, file } = JSON.parse(readFileSync(join(folder, KINDS.blind.input), 'utf8'));
    const name = basename(file ?? '', '.ts');
    const isShown = tierOf(`${bank}/${file}`) && slashed(folder).split('/').some(part => `-${part}-`.includes(`-${name}-`));
    if (isShown) throw new Error(`${folder}: the path shows '${name}', the tier of the questions, to the blind reviewer. Copy the folder to a path with a neutral name, and copy the reviews back`);
}

function openQuestions(folder, kind) {
    const input = join(folder, KINDS[kind].input);
    if (!existsSync(input)) throw new Error(`${input}: does not exist. Prepare the ${kind} review first`);
    return JSON.parse(readFileSync(input, 'utf8')).questions.filter(one => !existsSync(join(folder, KINDS[kind].output, `${one.position}.json`)));
}

function main() {
    const { values, positionals: [folder] } = parseArgs({
        allowPositionals: true,
        options: { kinds: { type: 'string' }, out: { type: 'string' }, size: { type: 'string', default: '10' } },
    });
    const kinds = values.kinds?.split(',') ?? [];
    const size = Number(values.size);
    if (!folder || !values.out || kinds.length === 0 || !Number.isInteger(size) || size < 1) throw new Error('usage: node batch-prompts.mjs <review folder> --kinds <blind | scope,explanation,objective> --out <prompt folder> [--size 10]');
    const unknown = kinds.filter(kind => !Object.hasOwn(KINDS, kind));
    if (unknown.length > 0) throw new Error(`unknown kind: ${unknown.join(', ')}. The kinds are ${Object.keys(KINDS).join(', ')}`);
    if (kinds.includes('blind') && kinds.length > 1) throw new Error('blind shares no prompt with another kind, because the other kinds show the key');

    const open = Object.fromEntries(kinds.map(kind => [kind, openQuestions(folder, kind)]));
    const positions = [...new Set(Object.values(open).flat().map(one => one.position))].sort((a, b) => a - b);
    if (kinds.includes('blind') && positions.length > 0) refuseTierInPath(folder);
    mkdirSync(values.out, { recursive: true });
    kinds.forEach(kind => mkdirSync(join(folder, KINDS[kind].output), { recursive: true }));
    batchesOf(positions, size).forEach((batch, index) => {
        const parts = Object.fromEntries(kinds
            .map(kind => [kind, { body: bodyOf(readFileSync(join(REFERENCES, KINDS[kind].brief), 'utf8')), questions: open[kind].filter(one => batch.includes(one.position)) }])
            .filter(([, { questions }]) => questions.length > 0));
        const file = join(values.out, `${kinds.join('-')}-${index + 1}.md`);
        writeFileSync(file, batchPrompt(parts, folder));
        console.log(`${slashed(file)}  ${batch.map(position => `#${position}`).join(', ')}`);
    });
    if (positions.length === 0) console.log('No question is open.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    try {
        main();
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
