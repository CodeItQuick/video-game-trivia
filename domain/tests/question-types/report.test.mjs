import { describe, expect, it } from 'vitest';
import { checkTargets, compareWithTarget, targetFor } from '../../scripts/question-types/report.mjs';

const half = { diagnosis: 50, prediction: 50 };
const mostlyDiagnosis = { diagnosis: 90, prediction: 10 };
const diagnoses = count => Array.from({ length: count }, () => 'diagnosis');
const statesOf = (types, target) => compareWithTarget(types, target).types.map(one => one.state);

describe('the types of a bank against its target', () => {
    it('has the share of the typed questions, and counts the others as unclassified', () => {
        const report = compareWithTarget(['diagnosis', 'diagnosis', 'diagnosis', 'prediction', undefined, undefined], half);

        expect(report).toEqual({
            questions: 6,
            unclassified: 2,
            types: [
                { type: 'diagnosis', count: 3, share: 0.75, target: 50, state: 'over' },
                { type: 'prediction', count: 1, share: 0.25, target: 50, state: 'under' },
            ],
            writeFirst: ['prediction'],
        });
    });

    it('accepts a difference of less than one question', () => {
        expect(statesOf(['diagnosis', 'diagnosis', 'prediction'], half)).toEqual(['on target', 'on target']);
    });

    it('names a difference of exactly one question', () => {
        expect(statesOf(diagnoses(10), mostlyDiagnosis)).toEqual(['over', 'under']);
    });

    it('accepts a missing type while the bank is too small for one question of it', () => {
        expect(statesOf(diagnoses(9), mostlyDiagnosis)).toEqual(['on target', 'on target']);
    });

    it('puts the type with the largest shortage first', () => {
        const target = { diagnosis: 20, prediction: 50, calibration: 30 };

        expect(compareWithTarget(['diagnosis', 'diagnosis'], target).writeFirst).toEqual(['prediction', 'calibration']);
    });

    it('gives the largest target first to a bank with no typed question', () => {
        const report = compareWithTarget([undefined], { prediction: 10, diagnosis: 90 });

        expect(report.types.map(one => one.share)).toEqual([undefined, undefined]);
        expect(report.writeFirst).toEqual(['diagnosis', 'prediction']);
    });
});

describe('the target of a group', () => {
    const config = { default: half, roles: {}, branches: { security: half }, quizTypes: { security: mostlyDiagnosis } };

    it('is the first own target', () => {
        expect(targetFor([['quizTypes', 'security'], ['branches', 'security']], config)).toEqual({ source: 'quizTypes security', target: { diagnosis: 90, prediction: 10 } });
        expect(targetFor([['quizTypes', 'devops'], ['branches', 'security']], config).source).toBe('branches security');
    });

    it('is the default for a group with none', () => {
        expect(targetFor([['roles', 'backend']], config)).toEqual({ source: 'default', target: { diagnosis: 50, prediction: 50 } });
    });
});

describe('a target that the report cannot use', () => {
    const types = ['diagnosis', 'prediction'];
    const known = { roles: ['backend'] };
    const problemOf = config => () => checkTargets({ default: half, roles: {}, ...config }, types, known);

    it('is not in a correct file', () => {
        expect(problemOf({ roles: { backend: mostlyDiagnosis } })).not.toThrow();
    });

    it.each([
        ['misses a type', { default: { diagnosis: 100 } }, 'the target of default and the list of assessment types differ in: prediction'],
        ['has an unknown type', { default: { ...half, recall: 0 } }, 'the target of default and the list of assessment types differ in: recall'],
        ['does not add up to 100', { roles: { backend: { diagnosis: 50, prediction: 40 } } }, 'the target of roles backend adds up to 90% and not to 100%'],
        ['has a negative value', { default: { diagnosis: 110, prediction: -10 } }, 'the target of default holds a value that is not a whole percentage'],
        ['names an unknown role', { roles: { frontend: half } }, "roles of the targets names 'frontend', which does not exist"],
    ])('%s', (_, config, message) => {
        expect(problemOf(config)).toThrow(message);
    });
});
