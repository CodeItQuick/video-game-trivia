import { hash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { RawQuestion } from '../../src/questioners/tiered-questioner.js';
import { wordsOf } from '../read-bank.mjs';
import type { BankFile } from './question-check.js';

const explanationOf = (raw: RawQuestion): string => (raw.explanation ?? '').trim();

/**
The hash of what an explanation review reads: the setup, the question, the four
answers, the explanation and the ids of the evidence claims. An approval belongs to
this hash and not to the key of the question, because an authored `id` keeps the key
through a rewrite. ADR 0006. A question with no claim has the hash that it had before
the claims were part of it, so its recorded approval stays valid. QUIZ-1279. The version
of the brief is not a part of the hash, so an approval of an older brief stays valid for
an unchanged question. Rule QQ031 does not take it for a new or changed one. QUIZ-1327.
*/
export function explanationKeyOf(raw: RawQuestion): string {
    const claims = [...(raw.intent?.evidenceClaimIds ?? [])];
    claims.sort((one, two) => one.localeCompare(two));
    const text = JSON.stringify([wordsOf(raw), explanationOf(raw), ...(claims.length > 0 ? [claims] : [])]);
    const digest = hash('sha1', text, 'base64');
    return digest.slice(0, 12);
}

type ExplanationResult = { explanationKey: string; status: string; promptVersion?: string };

const APPROVED = 'approved';
const APPROVED_BY_OLDER = 'approved by an older brief';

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
text, the status that is not `approved` wins. With `presentVersion`, an approval of another
version of the brief has a status of its own, and an approval of the present version wins over it.
*/
export function explanationStatuses(reviewsFolder: string, presentVersion?: string): Map<string, string> {
    const statuses = new Map<string, string>();
    if (!existsSync(reviewsFolder)) {return statuses;}
    const names = readdirSync(reviewsFolder, { recursive: true, encoding: 'utf8' });
    const resultFiles = names.filter(one => path.basename(one) === 'explanation-results.json');
    for (const name of resultFiles) {
        const results = resultsOf(path.join(reviewsFolder, name));
        for (const { explanationKey, status, promptVersion } of results) {
            const isOlder = presentVersion !== undefined && promptVersion !== presentVersion;
            const found = status === APPROVED && isOlder ? APPROVED_BY_OLDER : status;
            const known = statuses.get(explanationKey) ?? APPROVED_BY_OLDER;
            const isReplaced = known === APPROVED_BY_OLDER || (known === APPROVED && found !== APPROVED_BY_OLDER);
            if (isReplaced) {statuses.set(explanationKey, found);}
        }
    }
    return statuses;
}

const textOf = (raw: RawQuestion): string => JSON.stringify([wordsOf(raw), explanationOf(raw)]);

/**
Rule QQ031. A new or changed question has an explanation, and a review approved
that explanation for the present words and evidence claims, with the present brief when
`statuses` knows it. A change gives a new key, so no old approval fits it. QUIZ-1226. An old text that no review read needs no review
when only its claims change, because an author can then add a claim to an old question.
*/
export function explanationProblems(current: BankFile, base: RawQuestion[], statuses: ReadonlyMap<string, string>): string[] {
    const keysInBase = new Set(base.map(raw => explanationKeyOf(raw)));
    const wordsInBase = new Set(base.map(raw => wordsOf(raw)));
    const textsWithoutReview = new Set(base.filter(raw => !statuses.has(explanationKeyOf(raw))).map(raw => textOf(raw)));
    const problems: string[] = [];
    for (const [index, raw] of current.questions.entries()) {
        const explanationKey = explanationKeyOf(raw);
        if (keysInBase.has(explanationKey)) {continue;}
        const where = `QQ031 ${current.file} #${index + 1}`;
        const status = statuses.get(explanationKey);
        if (!status && textsWithoutReview.has(textOf(raw))) {continue;}
        if (explanationOf(raw) === '') {
            problems.push(wordsInBase.has(wordsOf(raw))
                ? `${where}: the explanation of the question was deleted`
                : `${where}: a new or changed question has no explanation`);
        } else if (!status) {
            problems.push(`${where}: no review approved the explanation for the present words and evidence claims. Run the explanation review of reviewing-question-clarity`);
        } else if (status === APPROVED_BY_OLDER) {
            problems.push(`${where}: an older brief approved the explanation, and a new or changed question needs the present brief. Run the explanation review of reviewing-question-clarity`);
        } else if (status !== APPROVED) {
            problems.push(`${where}: the explanation review gave the status '${status}'. Correct the explanation, and review it again`);
        }
    }
    return problems;
}
