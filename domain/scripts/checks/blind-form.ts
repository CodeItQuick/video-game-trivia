import { hash } from 'node:crypto';
import type { RawQuestion } from '../../src/questioners/tiered-questioner.js';
import type { QuestionIntent } from '../../src/question-intent.js';
import { keyOf } from './question-check.js';

const SLOTS = ['a', 'b', 'c', 'e'] as const;
const LABELS = ['A', 'B', 'C', 'D'];

export type Positioned = { position: number; raw: RawQuestion };

/**
What a reviewer reads: the words that a player sees, and nothing else.
*/
export type BlindQuestion = {
    position: number;
    questionKey: string;
    setup: string;
    question: string;
    answers: { label: string; text: string }[];
};

/**
What the reviewer must not read: the slot behind each label, the correct label
and the written intent, which `compare-objectives.mjs` reads after the review.
*/
export type BlindKey = {
    position: number;
    questionKey: string;
    slots: Record<string, string>;
    correct: string;
    tags: string[];
    intent?: QuestionIntent;
};

/**
The blind form of each question, and the key to it. QUIZ-1221. In a bank file
the correct answer is always the slot `c`, so the answers get a new order and
new labels. The order of one question depends on the seed and on the key of
the question only, so a new question in the file moves no other question.
*/
export function blindForm(questions: Positioned[], seed: string): { blind: BlindQuestion[]; key: BlindKey[] } {
    const blind: BlindQuestion[] = [];
    const key: BlindKey[] = [];
    for (const { position, raw } of questions) {
        const questionKey = keyOf(raw);
        const rankOf = (slot: string): string => hash('sha1', `${seed}:${questionKey}:${slot}`, 'hex');
        const order = [...SLOTS];
        order.sort((first, second) => rankOf(first).localeCompare(rankOf(second)));
        const answers = order.map((slot, index) => ({ label: LABELS[index]!, text: raw[slot] }));
        const slots = Object.fromEntries(order.map((slot, index) => [LABELS[index]!, slot]));
        blind.push({ position, questionKey, setup: raw.setup ?? '', question: raw.question, answers });
        key.push({ position, questionKey, slots, correct: LABELS[order.indexOf('c')]!, tags: raw.tags ?? [], ...(raw.intent && { intent: raw.intent }) });
    }
    return { blind, key };
}
