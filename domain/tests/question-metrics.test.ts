import { describe, expect, it } from 'vitest';
import { abandonRateOf, accuracyOf, activeMsAt, discriminationOf, distractorsOf, per100, questionMetrics, type PlayerAnswer } from '../src/question-metrics';
import { answer } from './support/answers';

const of = (playerId: string, fields: Parameters<typeof answer>[0] = {}): PlayerAnswer => ({ ...answer(fields), playerId });
const shown = (playerId: string) => ({ playerId, sessionId: 'sitting-1', questionerType: 'security', questionKey: 'question-a' });
const times = (count: number, fields: Parameters<typeof answer>[0]) => Array.from({ length: count }, () => answer(fields));

// Each player answers question-a, and two more questions that give the score of the rest.
const sitting = (playerId: string, isCorrect: boolean, isRestCorrect: boolean): PlayerAnswer[] => [
    of(playerId, { isCorrect }),
    of(playerId, { questionKey: 'question-b', isCorrect: isRestCorrect }),
    of(playerId, { questionKey: 'question-c', isCorrect: isRestCorrect }),
];
const discriminate = (sittings: PlayerAnswer[][]) => discriminationOf(
    sittings.flatMap(answers => answers.slice(0, 1)),
    new Map(sittings.map((answers, index) => [JSON.stringify([['ann', 'bob'][index], 'sitting-1']), answers])),
);

describe('accuracyOf', () => {
    it('is the share of the answers that are correct', () => {
        const answers = [answer({ isCorrect: true }), answer(), answer(), answer()];

        const accuracy = accuracyOf(answers);
        expect(accuracy).toEqual({ value: 0.25, sample: 4, isEnough: false });
    });

    it('has no value when there is no answer', () => {
        const accuracy = accuracyOf([]);
        expect(accuracy).toEqual({ value: undefined, sample: 0, isEnough: false });
    });

    it.each([
        { count: 29, isEnough: false },
        { count: 30, isEnough: true },
    ])('says if $count answers are enough', ({ count, isEnough }) => {
        const accuracy = accuracyOf(times(count, { isCorrect: true }));
        expect(accuracy.isEnough).toBe(isEnough);
    });
});

describe('activeMsAt', () => {
    const answers = [9000, 1000, 2000, 10_000, 3000, 4000, 5000, 6000, 7000, 8000].map(activeMs => answer({ activeMs }));

    it.each([
        { name: 'median', share: 0.5, value: 5000 },
        { name: '90th percentile', share: 0.9, value: 9000 },
    ])('gives the $name', ({ share, value }) => {
        const time = activeMsAt(share, answers);
        expect(time).toEqual({ value, sample: 10, isEnough: false });
    });

    it('leaves out an answer with no time', () => {
        const time = activeMsAt(0.5, [answer({ activeMs: 4000 }), answer()]);
        expect(time).toEqual({ value: 4000, sample: 1, isEnough: false });
    });
});

describe('abandonRateOf', () => {
    it('counts a display as abandoned when that player gave no answer in that sitting', () => {
        const displays = [shown('ann'), shown('bob')];
        const answers = [of('ann'), of('bob', { sessionId: 'sitting-2' })];

        const rate = abandonRateOf(displays, answers);
        expect(rate).toEqual({ value: 0.5, sample: 2, isEnough: false });
    });
});

describe('per100', () => {
    it('gives the reports for each 100 exposures', () => {
        const rate = per100(3, 60);
        expect(rate).toEqual({ value: 5, sample: 60, isEnough: true });
    });

    it('has no value for a report with no exposure', () => {
        const rate = per100(1, 0);
        expect(rate).toEqual({ value: undefined, sample: 0, isEnough: false });
    });
});

describe('distractorsOf', () => {
    const answerOrder = ['A parameterized query', 'A longer password', 'A firewall', 'A backup'];

    it('gives the share of each wrong answer, and names one that few players pick', () => {
        const answers = [
            ...times(27, { chosenAnswer: 'A parameterized query', answerOrder }),
            ...times(12, { chosenAnswer: 'A longer password', answerOrder }),
            ...times(1, { chosenAnswer: 'A firewall', answerOrder }),
        ];

        const distractors = distractorsOf(answers);
        expect(distractors).toEqual([
            { answer: 'A longer password', share: 0.3, sample: 40, isRare: false },
            { answer: 'A firewall', share: 0.025, sample: 40, isRare: true },
            { answer: 'A backup', share: 0, sample: 40, isRare: true },
        ]);
    });

    it('calls no answer rare when few players answered', () => {
        const distractors = distractorsOf([answer({ chosenAnswer: 'A firewall', answerOrder })]);
        expect(distractors.map(distractor => distractor.isRare)).toEqual([false, false, false]);
    });

    it('leaves out a wrong answer of an older wording', () => {
        const answers = [answer({ chosenAnswer: 'Longer password' }), answer({ chosenAnswer: 'A firewall', answerOrder })];

        const distractors = distractorsOf(answers);
        expect(distractors).toEqual([
            { answer: 'A longer password', share: 0, sample: 1, isRare: false },
            { answer: 'A firewall', share: 1, sample: 1, isRare: false },
            { answer: 'A backup', share: 0, sample: 1, isRare: false },
        ]);
    });
});

describe('distractorsOf, with two versions of a question under one key', () => {
    it('counts only the answers to the present choices', () => {
        const older = ['A parameterized query', 'A longer password', 'A firewall', 'A copy'];
        const present = ['A backup', 'A firewall', 'A parameterized query', 'A longer password'];
        const answers = [
            ...times(6, { chosenAnswer: 'A parameterized query', answerOrder: older }),
            ...times(2, { chosenAnswer: 'A copy', answerOrder: older }),
            ...times(3, { chosenAnswer: 'A parameterized query', answerOrder: present }),
            ...times(1, { chosenAnswer: 'A backup', answerOrder: ['A longer password', 'A parameterized query', 'A firewall', 'A backup'] }),
        ];

        const distractors = distractorsOf(answers);

        expect(distractors).toEqual([
            { answer: 'A longer password', share: 0, sample: 4, isRare: false },
            { answer: 'A firewall', share: 0, sample: 4, isRare: false },
            { answer: 'A backup', share: 0.25, sample: 4, isRare: false },
        ]);
    });
});

describe('discriminationOf', () => {
    it.each([
        { name: 'the strong player is right', strong: true, value: 1 },
        { name: 'the weak player is right', strong: false, value: -1 },
    ])('is $value when only $name', ({ strong, value }) => {
        const discrimination = discriminate([sitting('ann', strong, true), sitting('bob', !strong, false)]);
        expect(discrimination).toEqual({ value, sample: 2, isEnough: false });
    });

    it('has no value when each player gave the same result', () => {
        const discrimination = discriminate([sitting('ann', true, true), sitting('bob', true, false)]);
        expect(discrimination).toEqual({ value: undefined, sample: 2, isEnough: false });
    });

    it('leaves out a sitting with no other question', () => {
        const discrimination = discriminate([[of('ann')]]);
        expect(discrimination).toEqual({ value: undefined, sample: 0, isEnough: false });
    });
});

describe('questionMetrics', () => {
    it('separates the first try of each player from a repeat', () => {
        const answers = [of('ann'), of('ann', { sessionId: 'sitting-2', isCorrect: true }), of('bob')];

        const [metrics] = questionMetrics({ answers, displays: [], reports: [] });
        expect(metrics.firstTryAccuracy).toMatchObject({ value: 0, sample: 2 });
        expect(metrics.repeatAccuracy).toMatchObject({ value: 1, sample: 1 });
    });

    it('counts an answer after an earlier row as a repeat, and not the earlier row', () => {
        const answers = [of('ann', { source: 'earlier' }), of('ann', { sessionId: 'sitting-2' })];

        const [metrics] = questionMetrics({ answers, displays: [], reports: [] });
        expect([metrics.firstTryAccuracy.sample, metrics.repeatAccuracy.sample]).toEqual([0, 1]);
    });

    it('gives each version of a question its own metrics', () => {
        const answers = [of('ann'), of('ann', { questionKey: 'question-a-2', isCorrect: true })];

        const metrics = questionMetrics({ answers, displays: [], reports: [] });
        expect(metrics.map(one => [one.questionKey, one.firstTryAccuracy.value])).toEqual([['question-a', 0], ['question-a-2', 1]]);
    });

    it('counts one exposure for a display and its answer, and separates confusion from other feedback', () => {
        const reports = ['several-correct', 'too-easy'].map(reason => ({ questionerType: 'security', questionKey: 'question-a', reason }));

        const [metrics] = questionMetrics({ answers: [of('ann')], displays: [shown('ann'), shown('bob')], reports });
        expect(metrics).toMatchObject({ exposures: 2, confusionPer100: { value: 50 }, feedbackPer100: { value: 100 }, abandonRate: { value: 0.5 } });
    });

    it('takes the score of the rest from the quiz, and not from practice', () => {
        const answers = [of('ann'), of('ann', { questionKey: 'question-b', source: 'practice' })];

        const [metrics] = questionMetrics({ answers, displays: [], reports: [] });
        expect(metrics.discrimination.sample).toBe(0);
    });

    it('names no player', () => {
        const metrics = questionMetrics({ answers: [of('ann')], displays: [shown('ann')], reports: [] });
        expect(JSON.stringify(metrics)).not.toContain('ann');
    });
});
