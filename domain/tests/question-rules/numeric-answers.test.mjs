import { describe, expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';

const [overlap, backward, units] = await loadRules(['QQ002', 'QQ003', 'QQ004']);
const words = { question: 'What did the study find?', a: 'Nothing new', b: 'A small gain', c: 'A clear loss', e: 'No agreement' };
const withPair = (key, wrong) => ({ ...words, c: key, e: wrong });

describe('QQ002', () => {
    it('names the two answers of an overlap', () => {
        const issues = issuesOf(overlap, withPair('Over 25 percent', 'Over 75%'));

        expect(issues).toEqual([{ index: 1, field: 'e', message: "the answer 'Over 75%' overlaps the answer c, 'Over 25 percent'" }]);
    });

    it.each([
        ['two ranges that share one end', '10 to 20 percent', '20 to 30 percent'],
        ['two limits that share one number', 'At most 10', '10 or more'],
        ['a duration in two units', 'Over 200 ms', 'Over 20 seconds'],
        ['money with a scale', 'Less than $2 million', '$500k to $1M'],
        ['a fraction and a percentage', 'More than half', 'Over sixty percent'],
        ['a number of which one answer names the whole', 'Over 50 percent of the calls', 'Over 75 percent'],
        ['a range with a hyphen', '1-5 percent', '4–9 percent'],
        ['the end of the scale', 'Near 100 percent', 'Above 95 percent'],
        ['an exact key inside a range', 'Exactly 30 percent', 'Under half'],
        ['a limit after the number', '50 percent at most', '40 percent or greater'],
        ['money with one scale for two numbers', '$5 to 10 million', 'Over $8 million'],
        ['a range with "between"', 'Between 5 and 10 percent', '8 to 12 percent'],
        ['an open limit inside a range', 'Under 10 percent', '5 to 10 percent'],
        ['a number of 1,000 or more', 'Over 1,000 calls', 'Over 2,000 calls'],
        ['a count out of a total', 'Over nine out of ten', 'Over 95 percent'],
        ['a whole that the wrong answer names', 'Over 75 percent', 'Over 50 percent of the calls'],
    ])('flags %s', (_, key, wrong) => {
        const issues = issuesOf(overlap, withPair(key, wrong));

        expect(issues).toHaveLength(1);
    });

    it.each([
        ['a limit that stops where a range starts', 'Under 10 percent', '10 to 20 percent'],
        ['two open limits at one number', 'Over 10 percent', 'Under 10 percent'],
        ['a range that stops where a limit starts', '10 to 20 percent', 'Over 20 percent'],
        ['a limit that starts where an open limit stops', 'At least 10 percent', 'Under 10 percent'],
        ['a value near 100 that is not a percentage', 'Near 100 calls', 'Above 95 calls'],
        ['a value near a point of the scale', 'Near 90 percent', 'Above 85 percent'],
        ['a fall beside a gain', '-5 percent', 'Over 4 percent'],
        ['a short year', '2016-18', 'Over 17'],
        ['two numbers with "and"', '5 and 10 percent', '6 to 8 percent'],
        ['a point that is approximate', 'About 90 percent', 'Over 80 percent'],
        ['the largest value of a study', 'Up to 40 percent', 'Under 1 percent'],
        ['two directions', 'Over 30 percent faster', 'Over 40 percent slower'],
        ['two units', 'Over 10 percent', 'Over 10 percentage points'],
        ['two ratios', 'Ten to one', 'One to ten'],
        ['an exact wrong answer inside the key', 'Over 80 percent', 'Exactly 100 percent'],
        ['a change from one number to another', 'It rose from 50 to 87 percent', 'It rose from 60 to 70 percent'],
        ['names that hold digits', 'GPT-4 to GPT-5', 'HTTP 429 over HTTP/2'],
        ['money with one scale for two numbers', '$5 to 10 million', 'Over $20 million'],
    ])('does not flag %s', (_, key, wrong) => {
        const issues = issuesOf(overlap, withPair(key, wrong));

        expect(issues).toEqual([]);
    });

    it('does not compare two spans when the question asks for a span', () => {
        const issues = issuesOf(overlap, { ...withPair('2000 to 2025', '2010 to 2012'), question: 'Over which years did the studies appear?' });

        expect(issues).toEqual([]);
    });

    it('compares two spans when the question asks for a range of values', () => {
        const issues = issuesOf(overlap, { ...withPair('5 to 10%', '1 to 5%'), question: 'What range do you give?' });

        expect(issues).toHaveLength(1);
    });

    it('does not compare two ratios when another answer is the reverse of one', () => {
        const issues = issuesOf(overlap, { ...withPair('One to ten', 'One to five'), a: 'Ten to one' });

        expect(issues).toEqual([]);
    });

    it('compares two ranges with a unit when another answer is a ratio', () => {
        const issues = issuesOf(overlap, { ...withPair('10 to 20 percent', '15 to 30 percent'), a: 'Ten to one' });

        expect(issues).toHaveLength(1);
    });
});

describe('QQ003', () => {
    it('quotes the range that starts above its end', () => {
        const issues = issuesOf(backward, { ...words, b: 'A gain of 20 to 10 percent' });

        expect(issues).toEqual([{ index: 1, field: 'b', message: "the range '20 to 10 percent' starts above its end" }]);
    });

    it.each([
        ['equal ends', '10 to 10 percent'],
        ['a second unit that is larger', '500 ms to 2 seconds'],
        ['a scale that the two numbers share', '5 to 10 million'],
        ['a scale of the second number only', '900,000 to 1 million'],
        ['a fall', 'It fell from 50 to 20 percent'],
        ['a ratio', 'About 269 to one'],
        ['a short year', '2016-18'],
        ['a date', '2024-05-01'],
    ])('does not flag %s', (_, b) => {
        const issues = issuesOf(backward, { ...words, b });

        expect(issues).toEqual([]);
    });
});

describe('QQ004', () => {
    it('tells a percentage from percentage points', () => {
        const issues = issuesOf(units, withPair('About 20 percent', 'About 20 percentage points'));

        expect(issues).toEqual([{ index: 1, field: 'c', message: "the answers mix units: percent ('About 20 percent'), percentage points ('About 20 percentage points')" }]);
    });

    it.each([
        ['an hour', 'About an hour', 'About 30 percent'],
        ['an hour after two words', 'No more than an hour', 'About 30 percent'],
        ['an hour as a limit', 'Within an hour', 'About 30 percent'],
        ['a second', 'Over a second', 'About 30 percent'],
        ['a point', 'By a point', 'Exactly double'],
        ['words beside the number', 'Ten percent slower', 'About four times'],
    ])('finds mixed units with %s', (_, key, wrong) => {
        const issues = issuesOf(units, withPair(key, wrong));

        expect(issues.map(({ field, message }) => [field, message.slice(0, 21)])).toEqual([['c', 'the answers mix units']]);
    });

    it.each([
        ['a second thing', 'A second reviewer'],
        ['a point of contact', 'A point of contact'],
        ['a rate', 'Hundreds a day'],
        ['a longer word', 'A day-long outage'],
        ['a number in a longer answer', 'It used up to 3 times the memory of the host'],
    ])('does not read %s as a value on the scale', (_, key) => {
        const issues = issuesOf(units, withPair(key, 'About 30 percent'));

        expect(issues.filter(issue => !issue.isReview)).toEqual([]);
    });

    it('finds one number in two formats', () => {
        const issues = issuesOf(units, withPair('About a quarter', 'About 25 percent'));

        expect(issues).toEqual([{ index: 1, field: 'e', message: "the answer 'About 25 percent' is the same number as the answer c, 'About a quarter'" }]);
    });

    it.each([
        ['25 percent', 'Twenty-five percent'],
        ['90 percent', 'Nine out of ten'],
        ['75 percent', 'Three quarters'],
        ['Up to 50 percent', 'Up to half'],
        ['3 times', 'Triple'],
        ['5 points', '5 percentage points'],
        ['1 second', '1,000 ms'],
        ['1 sec', '1000 milliseconds'],
        ['1 minute', '60 seconds'],
        ['1 min', '60 secs'],
        ['1 hour', '60 minutes'],
        ['1 hr', '60 mins'],
        ['1 day', '24 hours'],
        ['1 week', '7 days'],
        ['1 year', '12 months'],
        ['2 years', '24 months'],
        ['1 dollar', '100 cents'],
        ['A million', '1,000,000'],
    ])('reads %s and %s as one number', (key, wrong) => {
        const issues = issuesOf(units, withPair(key, wrong));

        expect(issues).toEqual([{ index: 1, field: 'e', message: `the answer '${wrong}' is the same number as the answer c, '${key}'` }]);
    });

    it.each([
        ['one text in two cases', '5 percent', '5 Percent'],
        ['a fall and a gain', '-5 percent', '5 percent'],
        ['a point and an approximate point', '5 percent', 'About 5 percent'],
    ])('does not read %s as one number in two formats', (_, key, wrong) => {
        const issues = issuesOf(units, withPair(key, wrong));

        expect(issues).toEqual([]);
    });

    it('names a multiple, a duration and a plain number', () => {
        const issues = issuesOf(units, { ...words, a: 'Double', b: 'An hour', c: '40', e: 'Nothing' });

        expect(issues).toEqual([{ index: 1, field: 'c', message: "the answers mix units: a multiple ('Double'), a duration ('An hour'), a plain number ('40')" }]);
    });

    it('asks for a review of a range that holds an approximate key', () => {
        const issues = issuesOf(units, withPair('About 75 percent', 'Over half'));

        expect(issues).toEqual([{ index: 1, field: 'e', message: "the answer 'Over half' holds the number of the key, 'About 75 percent'", isReview: true }]);
    });

    it('asks for a review of an approximate range', () => {
        const issues = issuesOf(units, { ...words, c: 'About 5 to 20 percent' });

        expect(issues).toEqual([{ index: 1, field: 'c', message: "the range 'About 5 to 20 percent' has no clear ends", isReview: true }]);
    });

    it.each(['1/3', '10^6 rows', '1.2.3 percent'])('asks for a review of %s, which it cannot read', c => {
        const issues = issuesOf(units, { ...words, c });

        expect(issues).toEqual([{ index: 1, field: 'c', message: `the rule cannot read the number in '${c}'`, isReview: true }]);
    });

    it('asks for a review of an answer with two numbers beside answers with one', () => {
        const issues = issuesOf(units, { ...words, a: '10 percent', b: '20 percent', c: '30 percent then 40 percent' });

        expect(issues).toEqual([{ index: 1, field: 'c', message: "the rule cannot read the number in '30 percent then 40 percent'", isReview: true }]);
    });

    it.each(['A few percent', 'Several hours', 'A few thousand', 'Dozens'])('asks for a review of %s beside a number', c => {
        const issues = issuesOf(units, { ...words, c, e: 'About 40' });

        expect(issues).toEqual([{ index: 1, field: 'c', message: `the range '${c}' has no clear ends`, isReview: true }]);
    });

    it('accepts an amount in words when no answer has a number', () => {
        const issues = issuesOf(units, { ...words, c: 'A few hours' });

        expect(issues).toEqual([]);
    });

    it('asks for a review of chance when the setup has a different number', () => {
        const issues = issuesOf(units, { ...words, setup: 'You ask 40 people. Each one can guess.', c: 'Exactly at chance' });

        expect(issues).toHaveLength(1);
    });

    it('asks for a review of chance with no number', () => {
        const issues = issuesOf(units, { ...words, c: 'Exactly at chance' });

        expect(issues).toEqual([{ index: 1, field: 'c', message: "the answer 'Exactly at chance' names chance, and no number says what chance is", isReview: true }]);
    });

    it('accepts chance when the setup gives its number', () => {
        const issues = issuesOf(units, { ...words, setup: 'A random guess is correct in 25 percent of cases.', c: 'Exactly at chance' });

        expect(issues).toEqual([]);
    });

    it.each([
        ['points on one scale in words', { a: 'Nearly all', b: 'About half', c: 'About a quarter', e: 'Almost none' }],
        ['a half beside a multiple', { a: 'About half', b: 'About double', c: 'About tenfold', e: 'No change' }],
        ['zero beside a percentage', { a: 'Exactly zero', b: 'About 5 percent', c: 'About 30 percent', e: 'Nearly all' }],
        ['two durations', { a: 'About 5 minutes', b: 'About 2 hours', c: 'About 3 days', e: 'About a year' }],
        ['names that hold digits', { a: 'GPT-4', b: 'HTTP/1.1', c: 'ISO 27001', e: 'Version 3.2.1' }],
        ['chance as a cause', { a: 'Only by chance', b: 'It raises the chance that it passes', c: 'A clear loss', e: 'A gain' }],
    ])('does not flag %s', (_, answers) => {
        const issues = issuesOf(units, { ...words, ...answers });

        expect(issues).toEqual([]);
    });
});
