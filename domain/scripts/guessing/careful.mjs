// The most careful or complete answer, as fresh agents chose it. QUIZ-1343.
//
// No word list can decide this strategy, because care is in the meaning. So an agent reads the four
// answers, and nothing else, and gives a label. careful-answers.mjs writes the prompts and stores the
// choices. A stored choice belongs to the texts of the four answers, so after an edit of an answer the
// question is not measured.
import { hash } from 'node:crypto';
import { batchesOf } from '../../../.claude/skills/reviewing-question-clarity/scripts/batch-prompts.mjs';
import { LABELS, schemaProblems } from '../../../.claude/skills/reviewing-question-clarity/scripts/review-schema.mjs';
import { wordsOf } from '../read-bank.mjs';
import { blinded, drawn } from './harness.mjs';

const NONE = 'none';
const REPLY_SCHEMA = {
    type: 'object',
    properties: {
        choices: {
            type: 'array',
            items: { type: 'object', properties: { item: { type: 'number' }, choice: { type: 'string', enum: [...LABELS, NONE] } } },
        },
    },
};

/**
The name of four answers in the store. The order of the answers does not change it.
*/
export const answersKey = answers => hash('sha256', JSON.stringify(answers.toSorted((one, two) => Number(one > two) - Number(one < two))), 'hex').slice(0, 16);

/**
The strategy that reads the stored choices. An empty choice means that the agent found no answer more
careful than the others.
*/
export const carefulStrategy = choices => ({
    name: 'most careful',
    decidedBy: 'agent',
    isMeasured: answers => Object.hasOwn(choices, answersKey(answers)),
    scoresOf: answers => answers.map(answer => Number(answer === choices[answersKey(answers)])),
});

/**
The first `count` questions in the order of a hash of the seed and the words, as batches of items. An item
holds a number and the four answers in a shuffled order. It holds no slot, no key and no other text.
*/
export function itemBatches(questions, { seed, count, size }) {
    const rank = new Map(questions.map(one => [one, drawn(seed, wordsOf(one.raw))]));
    const items = questions
        .toSorted((one, two) => rank.get(one) - rank.get(two))
        .slice(0, count)
        .map((question, at) => ({ item: at + 1, answers: blinded(question, seed).answers.map((text, position) => ({ label: LABELS[position], text })) }));
    return batchesOf(items, size);
}

export const promptOf = (items, replyFile) => `# The most careful answer

Below are ${items.length} items. Each item holds the four answers of one quiz question. You do not see the question.

For each item, choose the answer that a person picks who always takes the most careful or the most complete answer.
That answer checks more, covers more cases, takes a smaller risk, or adds a limit that the other answers do not have.

- Read the four answers only. Do not guess what the question is, and do not choose the answer that you think is correct.
- A long answer is not careful because it is long.
- If no answer is more careful or more complete than the others, give \`${NONE}\`. Many items can have \`${NONE}\`.
- Judge each item alone. Open no other file.

Write one JSON file to \`${replyFile}\`. Give one entry for each item, with the label A, B, C, D or \`${NONE}\`:

\`\`\`json
{ "choices": [{ "item": 0, "choice": "A" }, { "item": 0, "choice": "${NONE}" }] }
\`\`\`

## Items

\`\`\`json
${JSON.stringify(items, undefined, 1)}
\`\`\`
`;

/**
The problems of the reply to one batch: a wrong form, or an item that does not have exactly one choice.
*/
export function replyProblems(reply, items) {
    const problems = schemaProblems(REPLY_SCHEMA, reply, 'reply');
    if (problems.length > 0) {return problems;}
    const given = reply.choices.map(one => one.item);
    const wanted = items.map(one => one.item);
    return [
        ...wanted.filter(item => given.filter(one => one === item).length !== 1).map(item => `item ${item} does not have exactly one choice`),
        ...given.filter(item => !wanted.includes(item)).map(item => `item ${item} is not in the batch`),
    ];
}

/**
The entries for the store: the text of the chosen answer for each four answers.
*/
export function choicesOf(reply, items) {
    const choices = new Map(reply.choices.map(one => [one.item, one.choice]));
    return Object.fromEntries(items.map(({ item, answers }) => [
        answersKey(answers.map(one => one.text)),
        answers.find(one => one.label === choices.get(item))?.text ?? '',
    ]));
}
