import { describe, expect, it } from 'vitest';
import { flagsOf } from '../../scripts/question-coverage/flags.mjs';
import { placed } from '../../scripts/read-bank.mjs';

const base = { question: 'What do you do next?', a: 'Ship it', b: 'Stop it', c: 'Test it', e: 'Rewrite it' };
const flagsFor = (...raws) => flagsOf(placed('area-questions/mid.ts', raws));

describe('the incidental figures', () => {
    it('flags the size of a study that nothing uses', () => {
        const { incidentalFigures } = flagsFor({ ...base, setup: 'A 2025 survey asked 1,527 coders how they check code.' });

        expect(incidentalFigures.map(one => one.message)).toEqual(['the setup names a study and gives 1,527, and nothing says that the answer needs it']);
    });

    it('flags a numeric key that only the study gives', () => {
        const { incidentalFigures } = flagsFor({ ...base, setup: 'A 2025 study counted prompts.', a: '5 percent', b: '25 percent', c: '60 percent', e: '90 percent' });

        expect(incidentalFigures.map(one => one.message)).toEqual(["the key '60 percent' is a figure of a study, and the setup gives no figure to work it out"]);
    });

    it.each([
        ['figures of the task, with no study', { setup: 'The app stored 97 of 100 orders.' }],
        ['a figure of a trial that the essential context names', { setup: 'In a trial, 30 of the deployments worked.', intent: { essentialContext: ['30 deployments worked'] } }],
        ['a figure that an answer uses', { setup: 'A benchmark gave the model 20 tasks.', c: 'Run the 20 tasks again' }],
        ['a year and a label only', { setup: 'In a 2025 study, group 2 had no tests.' }],
        ['the number of a trial', { setup: 'In trial 1 the tool chose, and in trial 2 you chose. Who chooses in trial 3?' }],
        ['a free trial', { setup: 'The free trial permits 40 runs.' }],
        ['a code review with a size', { setup: 'A code review read 40 lines.' }],
        ['an answer that the given figures decide', { setup: 'In a trial, 5 of 10 runs failed.', question: 'Of the 5 of 10, how many fail in 20?', a: '5', b: '20', c: '10', e: '1' }],
    ])('does not flag %s', (_, fields) => {
        expect(flagsFor({ ...base, ...fields }).incidentalFigures).toEqual([]);
    });
});

describe('the repeated templates', () => {
    it('flags five questions with the same first words, and not four', () => {
        const five = Array.from({ length: 5 }, () => base);
        const four = Array.from({ length: 4 }, () => ({ ...base, question: 'Which plan fits it best?' }));

        const { repeatedTemplates } = flagsFor(...five, ...four);

        expect(repeatedTemplates.map(one => one.message)).toEqual(["5 of 9 questions start with 'what do you do'"]);
        expect(repeatedTemplates[0].questions.map(one => one.index)).toEqual([1, 2, 3, 4, 5]);
    });
});

describe('the repeated scenarios', () => {
    it('joins setups that tell one story, also through a third one', () => {
        const { repeatedScenarios } = flagsFor(
            { ...base, setup: 'alpha bravo charlie delta echo foxtrot' },
            { ...base, setup: 'golf hotel india juliet kilo lima' },
            { ...base, setup: 'echo foxtrot golf hotel alpha bravo india juliet' },
            { ...base, setup: 'mike november oscar papa quebec romeo' },
        );

        expect(repeatedScenarios).toHaveLength(1);
        expect(repeatedScenarios[0].questions.map(one => one.index)).toEqual([1, 2, 3]);
    });

    it('does not compare empty setups', () => {
        expect(flagsFor(base, base).repeatedScenarios).toEqual([]);
    });

    const inShop = file => placed(file, [base]).map(one => ({ ...one, mapping: { scenarioId: 'area.goal.shop' } }));

    it('flags two questions of one tier that the mapping gives one scenario', () => {
        const questions = [...inShop('area-questions/mid.ts'), ...inShop('area-questions/mid.ts'), ...inShop('area-questions/staff.ts')];

        expect(flagsOf(questions).repeatedScenarios.map(one => one.message)).toEqual(['2 questions of one tier have the scenario area.goal.shop']);
    });

    it('does not flag one question in each of two tiers', () => {
        expect(flagsOf([...inShop('area-questions/mid.ts'), ...inShop('area-questions/staff.ts')]).repeatedScenarios).toEqual([]);
    });
});
