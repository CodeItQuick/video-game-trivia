import { expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';

const [acronyms, negatives, shortAnswers] = await loadRules(['QQ010', 'QQ013', 'QQ017']);
const base = {
    question: 'What does the cache return first?',
    a: 'The old value of the order',
    b: 'An error for each order',
    c: 'The new value of the order',
    e: 'An empty list of orders',
};

it('QQ010 names an unknown acronym one time, at its first field', () => {
    const issues = issuesOf(acronyms, { ...base, setup: 'Your team missed its SLO.', c: 'The SLOs of the team' });

    expect(issues).toEqual([{ index: 1, field: 'setup', message: "'SLO' has no definition in the question, and it is not a known acronym" }]);
});

it.each([
    ['a gloss before it', { setup: 'Your team has a target (SLO) for the cache.' }],
    ['a gloss after it', { setup: 'Your team has an SLO (a target) for the cache.' }],
    ['a gloss in an answer', { setup: 'Your team missed its SLO.', c: 'The SLO, a target for the service' }],
    ['the words of its letters', { setup: 'The service level objective is 99 percent.', c: 'The SLO of the team' }],
    ['the kind of thing it is', { setup: 'You test the model on the BEIR benchmark.' }],
    ['a gloss with "which"', { setup: 'Your team has an SLO, which is a target.' }],
    ['a gloss after one more word', { setup: 'Your team uses an SLO target, a limit for the cache.' }],
    ['the kind after a comma', { setup: 'You ask about the BEIR, the first benchmark.' }],
    ['the kind before it', { setup: 'You run the benchmark BEIR.' }],
    ['a target with this name', { setup: 'Your team has a target called SLO.' }],
    ['a sentence that says what it is', { setup: 'The SLO is a target.' }],
    ['a sentence that says what it means', { setup: 'SLO means a target.' }],
    ['one gloss for a list of two', { setup: 'Your team tracks SLO and SLI, two targets.' }],
    ['a question that asks for its meaning', { question: 'What does SLO stand for?' }],
])('QQ010 accepts %s', (_, change) => {
    const issues = issuesOf(acronyms, { ...base, ...change });

    expect(issues).toEqual([]);
});

it.each([
    ['a known plural with a number', 'GPT-4 calls two APIs.'],
    ['a name with small letters', 'SWE-bench runs on GitHub.'],
    ['a name with a small word', 'You start SWE-agent on the task.'],
    ['a product and a protocol', 'The client uses JDBC and MQTT.'],
    ['code', 'You set `SLO` in the file.'],
    ['a block of code', 'You run this:\n```bash\necho SLO\n```\nIt stops.'],
    ['a table', 'You see this:\n| Name | Value |\n| --- | --- |\n| SLO | 99 |'],
    ['a formula in brackets', String.raw`You solve \(SLO = 1\) first.`],
    ['a formula in square brackets', String.raw`You solve \[SLO = 1\] first.`],
    ['a formula in dollar signs', 'You solve $SLO = 1$ first.'],
    ['a formula in two dollar signs', 'You solve $$SLO = 1$$ first.'],
])('QQ010 does not read %s as an unknown acronym', (_, setup) => {
    const issues = issuesOf(acronyms, { ...base, setup });

    expect(issues).toEqual([]);
});

it.each([
    ['the words between two amounts of money', 'You pay $5 for the SLO and $10 for the rest.'],
    ['the next clause', 'With no SLO, the team waits.'],
    ['a kind of thing after a preposition', 'You set an SLO for the database.'],
    ['a report about it', 'You open the SLO report.'],
    ['the start of the sentence', 'After an SLO breach, a page wakes you.'],
    ['the start of a sentence with two clauses', 'After an SLO breach, a page wakes you, and you fix it.'],
])('QQ010 does not take %s for a gloss', (_, setup) => {
    const issues = issuesOf(acronyms, { ...base, setup });

    expect(issues.map(({ field }) => field)).toEqual(['setup']);
});

it('QQ010 does not take the clause after a list for its gloss', () => {
    const issues = issuesOf(acronyms, { ...base, setup: 'After you miss the SLO and SLI, two teams wait.' });

    expect(issues.map(({ message }) => message)).toEqual([
        "'SLO' has no definition in the question, and it is not a known acronym",
        "'SLI' has no definition in the question, and it is not a known acronym",
    ]);
});

it('QQ010 accepts a gloss between two commas after the start of the sentence', () => {
    const issues = issuesOf(acronyms, { ...base, setup: 'After an SLO breach, a missed target, the pager wakes you.' });

    expect(issues).toEqual([]);
});

it('QQ013 finds a sentence that denies an absence', () => {
    const issues = issuesOf(negatives, { ...base, setup: 'Stateless does not mean there is no state.' });

    expect(issues).toHaveLength(1);
});

it('QQ013 quotes the two negatives and the sentence', () => {
    const issues = issuesOf(negatives, { ...base, setup: 'The cache works. The bundler keeps code that it cannot prove unreachable.' });

    expect(issues).toEqual([{ index: 1, field: 'setup', message: "'cannot prove unreachable' has two negatives in 'The bundler keeps code that it cannot prove unreachable.'" }]);
});

it.each([
    'The test does not fail to run.',
    'The test never fails to break.',
    'The change is not unimportant.',
    'The team cannot name no owner.',
    'The change makes the test less unreliable.',
])('QQ013 finds the two negatives in %s', setup => {
    const issues = issuesOf(negatives, { ...base, setup });

    expect(issues.map(({ field }) => field)).toEqual(['setup']);
});

it.each([
    ['one negative in each step of a list', 'This happens:\n1. The build does not fail\n2. The test is unstable'],
    ['one negative on each side of a block of code', 'The build does not fail\n```log\nok\n```\nThe test is unstable'],
    ['one negative in each of two clauses', 'The test does not run, and no log exists.'],
    ['a clause that holds "must not" before a second "must not"', 'Data that the model must not reveal must not reach it.'],
    ['a clause that ends before "do not"', 'Meetings that you were not in do not count.'],
    ['a denied place before "has no"', 'The result for JavaScript but not for WebAssembly has no replication.'],
    ['a word that starts with "un" and is not a negative', 'The team does not understand unit tests.'],
    ['"not only"', 'The cache does not only store no-cache headers.'],
    ['a condition with "without"', 'You cannot deploy without a review.'],
])('QQ013 accepts %s', (_, setup) => {
    const issues = issuesOf(negatives, { ...base, setup });

    expect(issues).toEqual([]);
});

it('QQ013 finds a negative answer to a negative question', () => {
    const issues = issuesOf(negatives, { ...base, question: 'Which practice is not recommended?', c: 'Not to review small changes' });

    expect(issues).toEqual([{ index: 1, field: 'c', message: "the negative answer 'Not to review small changes' replies to the negative question 'Which practice is not recommended?'" }]);
});

it('QQ013 accepts a negative answer to a question with no negative', () => {
    const issues = issuesOf(negatives, { ...base, question: 'Which practice helps?', c: 'Not to review small changes' });

    expect(issues).toEqual([]);
});

it.each([
    ['a noun phrase', 'Leftover data'],
    ['one word', 'Stale'],
    ['a short clause', 'It doubles'],
    ['a contrast', 'Speed, not cost'],
    ['a reply with yes', 'Yes, slightly'],
    ['a number', 'About 1,000'],
    ['four words', 'It improves, very imperfectly'],
])('QQ017 accepts %s', (_, c) => {
    const issues = issuesOf(shortAnswers, { ...base, c });

    expect(issues).toEqual([]);
});

it('QQ017 accepts a comma that most answers of the question share', () => {
    const issues = issuesOf(shortAnswers, { ...base, a: 'Faster, less accurate', b: 'Slower, less accurate', c: 'Faster, more accurate' });

    expect(issues).toEqual([]);
});

it('QQ017 finds the comma that two answers of the question have', () => {
    const issues = issuesOf(shortAnswers, { ...base, a: 'Smaller, faster', c: 'Larger, slower' });

    expect(issues).toEqual([
        { index: 1, field: 'a', message: "the answer 'Smaller, faster' has 2 words and leaves out how its two parts connect" },
        { index: 1, field: 'c', message: "the answer 'Larger, slower' has 2 words and leaves out how its two parts connect" },
    ]);
});
