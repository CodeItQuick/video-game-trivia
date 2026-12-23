import { describe, expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';

const [study, benchmark, source, scenario, population, template, age] = await loadRules(
    ['QQ011', 'QQ012', 'QQ020', 'QQ022', 'QQ023', 'QQ024', 'QQ026'],
);
const base = { question: 'What does the cache return first?', a: 'An old value', b: 'An error', c: 'A new value', e: 'An empty list' };
const asked = (setup, question, explanation = '') => ({ ...base, setup, question, explanation });
const others = count => Array.from({ length: count }, (_, index) => ({ ...base, question: `Which n${index} cache fails first?` }));
const repeated = count => Array.from({ length: count }, (_, index) => ({ ...base, question: `What did a ${2010 + index} study find?` }));

it('gives each rule the severity Review, so that no nomination blocks a question', () => {
    const severities = [study, benchmark, source, scenario, population, template, age].map(rule => rule.severity);

    expect(severities).toEqual(['Review', 'Review', 'Review', 'Review', 'Review', 'Review', 'Review']);
});

describe('QQ011, research that the question does not identify', () => {
    it('quotes the words that do not identify the study', () => {
        const issues = issuesOf(study, asked('Your pipeline trusts green runs.', 'What did a 2026 study expose?'));

        expect(issues).toEqual([{ index: 1, field: 'question', message: "'a 2026 study' does not say which research it is" }]);
    });

    it.each([
        ['has a year and a plural', 'Your team adds a linter.', 'What did 2026 studies find?', '2026 studies'],
        ['has a code review in the setup', 'Your team asks for a review.', 'What did a 2026 study find?', 'a 2026 study'],
    ])('nominates a question that %s', (_, setup, question, words) => {
        const issues = issuesOf(study, asked(setup, question));

        expect(issues).toEqual([{ index: 1, field: 'question', message: `'${words}' does not say which research it is` }]);
    });

    it.each([
        ['names its source', 'Your team adds a linter.', 'What did a 2023 Stack Overflow survey find?'],
        ['gives the number of its subjects', 'Your team adds a linter.', 'What did a study of 171 projects find?'],
        ['gives the number of its subjects in one word', 'Your team adds a linter.', 'What did a seven-team experiment find?'],
        ['has its study in the setup', 'Researchers followed 33 developers.', 'What did a second study find?'],
        ['points to a study of the setup', 'A detector reported 640 races.', 'What decides the share that such a study reports?'],
    ])('passes a question that %s', (_, setup, question) => {
        const issues = issuesOf(study, asked(setup, question));

        expect(issues).toEqual([]);
    });
});

describe('QQ012, a benchmark with no name', () => {
    it('names the setup when the benchmark is there', () => {
        const issues = issuesOf(benchmark, asked('You keep a contamination-limited benchmark fresh.', 'How did top models score on it?'));

        expect(issues).toEqual([{ index: 1, field: 'setup', message: "'a contamination-limited benchmark' has no name, and the question asks for its result" }]);
    });

    it.each([
        ['has a name', 'You run a benchmark called LiveBench.', 'How did top models score on it?'],
        ['has a name before it', 'You compare models on HumanEval, a coding benchmark.', 'How did top models score on it?'],
        ['has a name before "is"', 'LiveBench is a public benchmark for models.', 'How did top models score on it?'],
        ['has a name before its measure', 'You rank models by MMLU accuracy, a knowledge benchmark.', 'How did top models score on it?'],
        ['has a name after it', 'You run a new benchmark, LiveBench, each month.', 'How did top models score on it?'],
        ['has a name before it at the start', 'On MMLU, a broad benchmark, you compare models.', 'How did top models score?'],
        ['is one task', 'A team works on a benchmark task.', 'How did the team score?'],
        ['is a set of programs', 'A tool ran on a benchmark suite.', 'What did it find?'],
        ['has no result in the question', 'You build a benchmark for your team.', 'What do you add first?'],
    ])('passes a benchmark that %s', (_, setup, question) => {
        const issues = issuesOf(benchmark, asked(setup, question));

        expect(issues).toEqual([]);
    });

    it.each([
        ['A benchmark ran the same code as JavaScript and as WebAssembly.', 'Which one was faster?'],
        ['In JavaScript, a benchmark compared two loops.', 'What did it find?'],
        ['This is a public benchmark for models.', 'How did top models score on it?'],
        ['In a 2026 benchmark, Claude Opus built web apps.', 'How did the best models score?'],
    ])('does not take another word with a capital for the name in "%s"', (setup, question) => {
        const issues = issuesOf(benchmark, asked(setup, question));

        expect(issues.map(({ field }) => field)).toEqual(['setup']);
    });
});

describe('QQ020, a source that nothing introduced', () => {
    it('quotes the source that the question speaks of as known', () => {
        const issues = issuesOf(source, asked('Your users report crashes.', 'What did the crash data show?'));

        expect(issues).toEqual([{ index: 1, field: 'question', message: "the setup does not introduce 'the crash data'" }]);
    });

    it('quotes the source when the setup has a different everyday word', () => {
        const issues = issuesOf(source, asked('Your team asks for a code review.', 'What did the study show?'));

        expect(issues).toEqual([{ index: 1, field: 'question', message: "the setup does not introduce 'the study'" }]);
    });

    it.each([
        ['the setup has the same everyday word', 'You collect data on crashes.', 'What did the data show?'],
        ['the setup introduces the source', 'A survey asked 200 developers.', 'What did the survey show?'],
        ['the comparison is an act and not a source', 'Your team compares two detectors.', 'How do you run the comparison?'],
    ])('passes when %s', (_, setup, question) => {
        const issues = issuesOf(source, asked(setup, question));

        expect(issues).toEqual([]);
    });
});

describe('QQ022, a scenario that adds nothing', () => {
    it('passes a question of six words and nominates one of seven', () => {
        const setup = 'Your team adds a linter.';

        const issues = issuesOf(scenario, asked(setup, 'What did strict linters change most?'), asked(setup, 'What did strict linters change most often?'));

        expect(issues.map(one => one.index)).toEqual([2]);
    });

    it.each([
        ['points back to the setup', 'Your team adds a linter to a service.', 'What did studies find about this kind of change?'],
        ['takes its topic from the setup', 'Your team adds a linter to a service.', 'What did two large 2024 field studies find?'],
        ['asks for a decision', 'Your team adds a linter to a service.', 'Which rule set do new teams turn on first?'],
        ['is about the research of the setup', 'A team ran an experiment with 40 developers.', 'How much time did linters save new developers?'],
        ['has no setup', '', 'How much time did linters save new developers?'],
    ])('passes a question that %s', (_, setup, question) => {
        const issues = issuesOf(scenario, asked(setup, question));

        expect(issues).toEqual([]);
    });
});

describe('QQ023, evidence about other people', () => {
    it('quotes the people that the question does not mention', () => {
        const issues = issuesOf(population, asked('You train analysts.', 'What helps?', 'The experiment used postgraduate students.'));

        expect(issues).toEqual([{ index: 1, field: 'explanation', message: "the evidence is about 'students', and the question does not say so" }]);
    });

    it.each([
        ['the question mentions them', 'A course uses an assistant.', 'The participants were students.'],
        ['professionals took part too', 'You train analysts.', 'Students and professional developers took part.'],
        ['students wrote the research', 'You train analysts.', 'The sources are a journal paper and two student theses.'],
    ])('passes when %s', (_, setup, explanation) => {
        const issues = issuesOf(population, asked(setup, 'What helps?', explanation));

        expect(issues).toEqual([]);
    });
});

describe('QQ024, a template that is too frequent', () => {
    it('counts one template with different years, and gives the count', () => {
        const issues = issuesOf(template, ...repeated(9), ...others(91));

        expect(issues).toHaveLength(9);
        expect(issues[0]).toEqual({ index: 1, field: 'question', message: "9 of 100 questions start with 'what did a <year>'" });
    });

    it('passes a template at 5 percent of the bank, and nominates one above it', () => {
        const atLimit = issuesOf(template, ...repeated(10), ...others(190));
        const aboveLimit = issuesOf(template, ...repeated(11), ...others(189));

        expect(atLimit).toHaveLength(0);
        expect(aboveLimit).toHaveLength(11);
    });
});

describe('QQ026, an age that only the explanation gives', () => {
    it.each([
        ['2018', 'Of 500 sites in 2018, 65 percent did.'],
        ['older measurements', 'Both are older measurements.'],
        ['a decade ago', 'All eight engines lost data, a decade ago.'],
    ])('quotes the age %s', (words, explanation) => {
        const issues = issuesOf(age, asked('', 'How many sites use compression?', explanation));

        expect(issues).toEqual([{ index: 1, field: 'explanation', message: `only the explanation says how old the result is: '${words}'` }]);
    });

    it.each([
        ['the result is from 2019', 'How many sites use compression?', 'In 2019, 95 percent did.'],
        ['newer evidence is present', 'How many sites use compression?', 'In 2014, 95 percent did, and in 2024, 97 percent did.'],
        ['the question gives a year', 'In 2014, how many sites used compression?', 'In 2014, 95 percent did.'],
        ['the question does not ask for an amount', 'What does compression save?', 'In 2014, it saved traffic.'],
        ['the explanation gives no age', 'How many sites use compression?', 'Most sites did.'],
    ])('passes when %s', (_, question, explanation) => {
        const issues = issuesOf(age, asked('', question, explanation));

        expect(issues).toEqual([]);
    });
});

describe('a question that more than one rule nominates', () => {
    const manyDefects = asked('Your team adds a linter.', 'What risk did a 2026 study of linters expose?', 'The participants were students.');

    it.each([
        ['QQ011', study, "'a 2026 study' does not say which research it is (3 rules nominate this question: QQ011, QQ022, QQ023)"],
        ['QQ023', population, "the evidence is about 'students', and the question does not say so (3 rules nominate this question: QQ011, QQ022, QQ023)"],
    ])('shows the other rules in the message of %s', (_, rule, message) => {
        const issues = issuesOf(rule, manyDefects);

        expect(issues.map(one => one.message)).toEqual([message]);
    });
});
