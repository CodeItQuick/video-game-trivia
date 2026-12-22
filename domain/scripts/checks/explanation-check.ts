import { hash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { RawQuestion } from '../../src/questioners/tiered-questioner.js';
import { wordsOf } from '../read-bank.mjs';
import type { BankFile } from './question-check.js';

const explanationOf = (raw: RawQuestion): string => (raw.explanation ?? '').trim();

/**
The hash of what an explanation review reads: the setup, the question, the four
answers and the explanation. An approval belongs to this hash and not to the key
of the question, because an authored `id` keeps the key through a rewrite. ADR 0006.
*/
export function explanationKeyOf(raw: RawQuestion): string {
    const text = JSON.stringify([wordsOf(raw), explanationOf(raw)]);
    const digest = hash('sha1', text, 'base64');
    return digest.slice(0, 12);
}

type ExplanationResult = { explanationKey: string; status: string };

function resultsOf(file: string): ExplanationResult[] {
    try {
        const { results } = JSON.parse(readFileSync(file, 'utf8')) as { results?: ExplanationResult[] };
        if (!Array.isArray(results)) {throw new TypeError('it has no list of results');}
        return results;
    } catch (error) {
        throw new Error(`cannot read ${file}: ${(error as Error).message}`, { cause: error });
    }
}

/**
The status of each reviewed explanation, by its key, from each
explanation-results.json under the folder. When two files disagree about one
text, the status that is not `approved` wins.
*/
export function explanationStatuses(reviewsFolder: string): Map<string, string> {
    const statuses = new Map<string, string>();
    if (!existsSync(reviewsFolder)) {return statuses;}
    const names = readdirSync(reviewsFolder, { recursive: true, encoding: 'utf8' });
    const resultFiles = names.filter(one => path.basename(one) === 'explanation-results.json');
    for (const name of resultFiles) {
        const results = resultsOf(path.join(reviewsFolder, name));
        for (const { explanationKey, status } of results) {
            const known = statuses.get(explanationKey) ?? 'approved';
            statuses.set(explanationKey, known === 'approved' ? status : known);
        }
    }
    return statuses;
}

/**
Rule QQ031. A new or changed question has an explanation, and a review approved
that explanation for the present words. A rewrite gives a new key, so no old
approval fits it. QUIZ-1226.
*/
export function explanationProblems(current: BankFile, base: RawQuestion[], statuses: ReadonlyMap<string, string>): string[] {
    const keysInBase = new Set(base.map(raw => explanationKeyOf(raw)));
    const wordsInBase = new Set(base.map(raw => wordsOf(raw)));
    const problems: string[] = [];
    for (const [index, raw] of current.questions.entries()) {
        const explanationKey = explanationKeyOf(raw);
        if (keysInBase.has(explanationKey)) {continue;}
        const where = `QQ031 ${current.file} #${index + 1}`;
        const status = statuses.get(explanationKey);
        if (explanationOf(raw) === '') {
            problems.push(wordsInBase.has(wordsOf(raw))
                ? `${where}: the explanation of the question was deleted`
                : `${where}: a new or changed question has no explanation`);
        } else if (!status) {
            problems.push(`${where}: no review approved the explanation for the present words. Run the explanation review of reviewing-question-clarity`);
        } else if (status !== 'approved') {
            problems.push(`${where}: the explanation review gave the status '${status}'. Correct the explanation, and review it again`);
        }
    }
    return problems;
}
