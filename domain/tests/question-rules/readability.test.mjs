import { expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';
import { plainCounts } from '../../scripts/question-rules/rules/readability.mjs';
import { placed } from '../../scripts/read-bank.mjs';

const [acronyms, negatives, sentences, budgets, shortAnswers] = await loadRules(['QQ010', 'QQ013', 'QQ015', 'QQ016', 'QQ017']);
const base = {
    question: 'What does the cache return first?',
    a: 'The old value of the order',
    b: 'An error for each order',
    c: 'The new value of the order',
    e: 'An empty list of orders',
};
const words = count => Array.from({ length: count }, () => 'word').join(' ');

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
])('QQ010 does not read %s as an unknown acronym', (_, setup) => {
    const issues = issuesOf(acronyms, { ...base, setup });

    expect(issues).toEqual([]);
});

it('QQ010 does not take the next clause for a gloss', () => {
    const issues = issuesOf(acronyms, { ...base, setup: 'With no SLO, the team waits.' });

    expect(issues.map(({ field }) => field)).toEqual(['setup']);
});

it('QQ010 does not take a kind of thing after a preposition for a gloss', () => {
    const issues = issuesOf(acronyms, { ...base, setup: 'You set an SLO for the database.' });

    expect(issues.map(({ field }) => field)).toEqual(['setup']);
});

it.each([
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

it('QQ015 ends a sentence at a block of code on its own lines', () => {
    const lead = Array.from({ length: 15 }, () => 'word').join(' ');

    const issues = issuesOf(sentences, { ...base, setup: `${lead}:\n\`\`\`js\nrun();\n\`\`\`\n${lead}.` });

    expect(issues).toEqual([]);
});

// QUIZ-1345.
it('QQ015 reads each step of a list as a sentence, without its number', () => {
    const step = Array.from({ length: 25 }, () => 'word').join(' ');

    const issues = issuesOf(sentences, { ...base, setup: `This happens:\n1. ${step}\n2. ${step}\nThe site stops.` });

    expect(issues).toEqual([]);
});

it('QQ015 does not end a sentence at code inside it', () => {
    const lead = Array.from({ length: 15 }, () => 'word').join(' ');

    const issues = issuesOf(sentences, { ...base, setup: `${lead} \`run\` ${lead}.` });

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

it('QQ015 accepts a sentence at each limit', () => {
    const issues = issuesOf(sentences, {
        ...base,
        setup: `${words(25)}. The cache (in memory) fails after the deploy because it is full.`,
        explanation: `${words(40)}.`,
    });

    expect(issues).toEqual([]);
});

it('QQ015 has one word limit for the setup and one for the explanation', () => {
    const issues = issuesOf(sentences, { ...base, setup: `${words(26)}.`, explanation: `${words(41)}.` });

    expect(issues.map(({ field, message }) => [field, message.split(' in ', 1)[0]])).toEqual([
        ['setup', '26 words (limit 25)'],
        ['explanation', '41 words (limit 40)'],
    ]);
});

it('QQ015 counts the clauses of one sentence, and not of the whole field', () => {
    const issues = issuesOf(sentences, { ...base, setup: 'It fails when it is full. It fails because it is slow. It fails after a deploy.' });

    expect(issues).toEqual([]);
});

it('QQ015 does not count the word that asks the question as a clause', () => {
    const issues = issuesOf(sentences, { ...base, question: 'Which cache fails after the deploy because it is full?' });

    expect(issues).toEqual([]);
});

it('QQ015 counts two parentheses, and not a call or an acronym', () => {
    const issues = issuesOf(sentences, {
        ...base,
        setup: 'The service level objective (SLO) of all(), O(n) and race(first) is high.',
        explanation: 'The cache (in memory) and the disk (on the server) failed.',
    });

    expect(issues).toEqual([{ index: 1, field: 'explanation', message: "2 parentheses (limit 1) in 'The cache (in memory) and the disk (on the server) failed.'" }]);
});

it('QQ015 finds five technical terms in ten words', () => {
    const issues = issuesOf(sentences, { ...base, setup: 'The shard replica mutex blocks a snapshot transaction.' });

    expect(issues).toEqual([{ index: 1, field: 'setup', message: "5 technical terms in 'The shard replica mutex blocks a snapshot transaction.' (limit 4) in 'The shard replica mutex blocks a snapshot transaction.'" }]);
});

it('QQ015 accepts four technical terms and a list of HTTP methods', () => {
    const issues = issuesOf(sentences, { ...base, setup: 'The shard replica mutex blocks a snapshot. The API has GET, PUT, POST, PATCH and DELETE.' });

    expect(issues).toEqual([]);
});

it.each([
    ['a formula in brackets', String.raw`\(x = ${words(30)}\)`],
    ['a formula in square brackets', String.raw`\[x = ${words(30)}\]`],
    ['a formula in two dollar signs', `$$x = ${words(30)}$$`],
])('QQ015 leaves %s out of the word count', (_, formula) => {
    const issues = issuesOf(sentences, { ...base, setup: `${formula} ${words(25)}.` });

    expect(issues).toEqual([]);
});

it('QQ015 leaves code and math out of the word count, and keeps an amount of money', () => {
    const inCode = `\`\`\`\n${words(30)}\n\`\`\` ${words(25)}.`;
    const inMath = `$x = ${words(30)}$ ${words(25)}.`;
    const issues = issuesOf(sentences, { ...base, setup: inCode }, { ...base, setup: inMath }, { ...base, setup: `$5-$10 ${words(25)}.` });

    expect(issues.map(({ index, message }) => [index, message.split(' in ', 1)[0]])).toEqual([[3, '26 words (limit 25)']]);
});

it('QQ015 reports the sentence length of each part and a reading grade', () => {
    const questions = placed('example-questions/example.ts', [{ ...base, setup: 'The cache is full. It fails.', explanation: `${words(26)}.` }]);

    const report = sentences.report(questions, sentences.settings);

    expect(report).toEqual({
        setup: '3.0 words in a sentence on average, longest 4, 0 of 2 over 25, reading grade -3.4 (information only)',
        question: '6.0 words in a sentence on average, longest 6, 0 of 1 over 25, reading grade 2.8 (information only)',
        answer: '5.5 words in a sentence on average, longest 6, 0 of 4 over 25',
        explanation: '26.0 words in a sentence on average, longest 26, 1 of 1 over 25, reading grade 10.4 (information only)',
    });
});

it('the counts for a reading grade leave out technical terms, acronyms, code and tables', () => {
    const [question] = placed('example-questions/example.ts', [{ ...base, setup: 'The mutex blocks `run()`.\n| Run | Time |\n', question: 'Why does the API wait?' }]);

    expect(plainCounts(question, sentences.settings)).toEqual({ letters: 23, words: 6, sentences: 2 });
});

it('QQ016 accepts a value at a limit and names a value past it', () => {
    const atLimit = issuesOf(budgets, { ...base, format: 'standard', setup: words(60) });
    const pastLimit = issuesOf(budgets, { ...base, format: 'standard', setup: words(61) });

    expect(atLimit).toEqual([]);
    expect(pastLimit).toEqual([{ index: 1, field: 'setup', message: 'setup is 61w (limit 60): cut what changes no reasoning and keep each necessary fact, or write the reason in word-budgets.json' }]);
});

it('QQ016 names the answer that is too long', () => {
    const issues = issuesOf(budgets, { ...base, format: 'standard', b: words(16) });

    expect(issues.map(({ field }) => field)).toEqual(['b']);
});

it('QQ016 measures the question sentence against its format', () => {
    const issues = issuesOf(budgets, { question: `${words(11)}?`, a: 'One', b: 'Two', c: 'Three', e: 'Four' });

    expect(issues).toEqual([{ index: 1, field: 'question', message: "question is 11w (limit 10 for the format 'short')" }]);
});

it('QQ016 reports a value past a target and gives no issue', () => {
    const raw = { ...base, format: 'standard', setup: words(41) };

    const issues = issuesOf(budgets, raw);
    const report = budgets.report(placed('example-questions/example.ts', [raw]), budgets.settings);

    expect(issues).toEqual([]);
    expect(report).toEqual({ 'questions past a limit': 0, 'questions past a target only': 1 });
});

it('QQ016 takes the format from the words of the answers with their code', () => {
    const code = '`run the test and stop`';

    const issues = issuesOf(budgets, { question: `${words(12)}?`, a: code, b: code, c: code, e: code });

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
