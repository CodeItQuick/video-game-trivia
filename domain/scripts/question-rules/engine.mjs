// Finds the rules of the `rules` folder and runs them. QUIZ-1215.
//
// No list of the rules exists. A rule is a file, so that two people can add two
// rules with no edit to one shared file.
import { readdirSync, readFileSync } from 'node:fs';
import { URL } from 'node:url';
import { placed } from '../read-bank.mjs';

const RULES = new URL('rules/', import.meta.url);
const SEVERITIES = ['Error', 'Warning', 'Review'];
const FIELDS = ['setup', 'question', 'a', 'b', 'c', 'e', 'explanation', 'tags', 'intent'];

/**
Joins each rule with its severity, its settings and its accepted questions. A
configuration that cannot work is an error here, because a rule with no severity
or an acceptance with no reason hides a defect later.
*/
export function configured(name, rules, config) {
    return rules.map(rule => {
        const severity = config.severity?.[rule.id];
        if (!SEVERITIES.includes(severity)) {throw new Error(`${name}.json: the severity of ${rule.id} is '${severity}', and not one of ${SEVERITIES.join(', ')}`);}
        const accepted = (config.accepted ?? []).filter(one => one.rule === rule.id);
        for (const one of accepted) {
            if (!one.file || !one.question || !one.reason?.trim()) {throw new Error(`${name}.json: an accepted question of ${rule.id} needs a file, a question and a reason`);}
        }
        return { ...rule, severity, category: config.category?.[rule.id], accepted, settings: config.settings ?? {} };
    });
}

/**
Each rule of the folder, in the order of its id. `only` names the ids to keep.
*/
export async function loadRules(only) {
    const names = readdirSync(RULES).filter(name => name.endsWith('.mjs')).map(name => name.replace(/\.mjs$/, ''));
    const loaded = await Promise.all(names.map(async name => {
        const { rules } = await import(new URL(`${name}.mjs`, RULES).href);
        const config = readFileSync(new URL(`${name}.json`, RULES), 'utf8');
        return configured(name, rules, JSON.parse(config));
    }));
    const all = loaded.flat().toSorted((one, two) => one.id.localeCompare(two.id));
    const repeated = all.find((rule, index) => all[index + 1]?.id === rule.id);
    if (repeated) {throw new Error(`two rules have the id ${repeated.id}`);}
    const unknown = only?.filter(id => all.every(rule => rule.id !== id)) ?? [];
    if (unknown.length > 0) {throw new Error(`no rule has the id ${unknown.join(', ')}`);}
    return only ? all.filter(rule => only.includes(rule.id)) : all;
}

function found(rule, banks) {
    const ofQuestions = rule.checkQuestion
        ? banks.flat().flatMap(question => rule.checkQuestion(question, rule.settings).map(issue => ({ question, ...issue })))
        : [];
    const ofBanks = rule.checkBank ? banks.flatMap(questions => rule.checkBank(questions, rule.settings)) : [];
    const all = [...ofQuestions, ...ofBanks];
    const wrong = all.find(issue => !FIELDS.includes(issue.field));
    if (wrong) {throw new Error(`${rule.id} names the field '${wrong.field}', and not one of ${FIELDS.join(', ')}`);}
    return all;
}

/**
The issues and the reports of the rules on the questions. A rule on a whole bank reads
each question of `questions`, and the result holds only the questions that `isAsked`
accepts.
*/
export function checkBanks(rules, questions, { isAsked, pathInRepository }) {
    const banks = Map.groupBy(questions, one => one.bank).values().toArray();
    const order = new Map(questions.map((one, index) => [one, index]));
    const asked = questions.filter(one => isAsked(one));
    const issues = rules
        .flatMap(rule => found(rule, banks).map(issue => ({ rule, ...issue })))
        .filter(({ question }) => isAsked(question))
        .toSorted((one, two) => order.get(one.question) - order.get(two.question))
        .map(({ rule, question, field, message, isReview }) => {
            const file = pathInRepository(question.file);
            const acceptance = rule.accepted.find(one => one.file === file && one.question === question.question);
            return { rule: rule.id, severity: isReview ? 'Review' : rule.severity, bank: question.bank, file, index: question.index, field, message, accepted: acceptance?.reason };
        });
    const withReport = rules.filter(rule => rule.report);
    const reports = Object.fromEntries(withReport.map(rule => [rule.id, rule.report(asked, rule.settings)]));
    return { issues, reports };
}

/**
The issues of one rule on question texts, for a test and for the two examples of a rule.
*/
export function issuesOf(rule, ...raws) {
    const questions = placed('example-questions/example.ts', raws);
    const issues = found(rule, [questions]);
    return issues.map(({ question, field, message, isReview }) => ({ index: question.index, field, message, isReview }));
}
