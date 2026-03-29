import { describe, it, expect } from 'vitest';
import { QuestionerFactory } from '../src/questioner-factory.js';
import { Questioner } from '../src/questioner.js';
import { MBTIQuestioner } from '../src/mbti-questioner.js';

describe('QuestionerFactory', () => {
    it('creates a Questioner for developer type', () => {
        const q = QuestionerFactory.create('developer');
        expect(q).toBeInstanceOf(Questioner);
    });

    it('creates an MBTIQuestioner for mbti type', () => {
        const q = QuestionerFactory.create('mbti');
        expect(q).toBeInstanceOf(MBTIQuestioner);
    });

    it('creates a Questioner for unknown types', () => {
        const q = QuestionerFactory.create('unknown-type');
        expect(q).toBeInstanceOf(Questioner);
    });

    it('developer questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('developer');
        expect(q.totalQuestionsNeeded).toBe(10);
    });

    it('mbti questioner has totalQuestionsNeeded of 24', () => {
        const q = QuestionerFactory.create('mbti');
        expect(q.totalQuestionsNeeded).toBe(24);
    });
});
