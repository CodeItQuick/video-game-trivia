import { describe, it, expect, beforeEach } from 'vitest';
import { readyApp } from './support/app.js';

/**
 * QUIZ-118. The role and its branches, served from the domain graph rather than
 * assembled in the component that draws it.
 */
let app;

beforeEach(async () => {
    app = (await readyApp()).fastify;
});

const track = async (query = '') =>
    await app.inject({ method: 'GET', url: `/api/track${query}` });

describe('GET /api/track', () => {
    it('serves the backend developer track', async () => {
        const body = JSON.parse((await track('?track=backend-developer')).body);

        expect(body.id).toBe('backend-developer');
        expect(body.label).toBe('Backend Developer');
        expect(body.branches).toHaveLength(13);
    });

    it('defaults to the backend developer track when none is named', async () => {
        const body = JSON.parse((await track()).body);

        expect(body.id).toBe('backend-developer');
    });

    it('gives every branch the fields the page draws', async () => {
        const body = JSON.parse((await track()).body);

        for (const branch of body.branches) {
            expect(Object.keys(branch).sort())
                .toEqual(['built', 'cohort', 'dependsOn', 'id', 'label', 'questionerType', 'rating']);
        }
    });

    it('marks a branch with a bank as built and one without as not', async () => {
        const { branches } = JSON.parse((await track()).body);
        const find = (id) => branches.find(branch => branch.id === id);

        expect(find('fundamentals')).toMatchObject({ questionerType: 'developer', built: true });
        expect(find('databases')).toMatchObject({ questionerType: null, built: false });
    });

    it('names only branches of this track in dependsOn', async () => {
        const { branches } = JSON.parse((await track()).body);
        const ids = new Set(branches.map(branch => branch.id));

        for (const branch of branches) {
            for (const required of branch.dependsOn) expect(ids.has(required)).toBe(true);
        }
    });

    it('answers 404 for a track that does not exist', async () => {
        const response = await track('?track=astronaut');

        expect(response.statusCode).toBe(404);
        expect(JSON.parse(response.body)).toEqual({ error: 'Track not available' });
    });
});
