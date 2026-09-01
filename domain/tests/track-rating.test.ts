import { describe, it, expect } from 'vitest';
import { trackRating } from '../src/track-rating.js';
import { branchRating, UNPLAYED } from '../src/branch-rating.js';

/** A bank of forty, which is what QUIZ-148 caps every branch to. */
const BANK = 40;

/** A branch rated at a named rung. */
const junior = () => branchRating(10, BANK);
const midLevel = () => branchRating(20, BANK);
const senior = () => branchRating(30, BANK);
const staff = () => branchRating(BANK, BANK);
const notStarted = () => branchRating(0, BANK);

describe('trackRating', () => {
    it('rates a role nobody has started as not started', () => {
        expect(trackRating([notStarted(), notStarted()]))
            .toEqual({ level: 0, label: 'Not started', atStaff: 0, started: 0, rateable: 2 });
    });

    it('rates a role at Staff only once every branch is', () => {
        expect(trackRating([staff(), staff()]))
            .toEqual({ level: 4, label: 'Staff', atStaff: 2, started: 2, rateable: 2 });
    });

    it('rates the role at its weakest branch, not its average', () => {
        expect(trackRating([staff(), junior()]).label).toBe('Junior');
    });

    it('holds the role at not started while one branch is untouched', () => {
        expect(trackRating([staff(), staff(), notStarted()]).level).toBe(0);
    });

    it('counts a branch with no bank neither for nor against the player', () => {
        expect(trackRating([staff(), null]))
            .toEqual({ level: 4, label: 'Staff', atStaff: 1, started: 1, rateable: 1 });
    });

    it('counts the branches at Staff, so one of them cannot read as the role', () => {
        expect(trackRating([staff(), midLevel(), junior()]))
            .toMatchObject({ atStaff: 1, started: 3, rateable: 3 });
    });

    it('counts a branch started once anything on it is answered correctly', () => {
        expect(trackRating([junior(), notStarted()]).started).toBe(1);
    });

    it('does not count a branch answered wrongly throughout as started', () => {
        expect(trackRating([branchRating(0, BANK, { answered: 12, correct: 0 })]).started).toBe(0);
    });

    it('falls to the new branch when the role grows one nobody has sat', () => {
        const before = trackRating([staff()]).level;
        const after = trackRating([staff(), notStarted()]).level;

        expect(after).toBeLessThan(before);
    });

    it('reports the rateable total, so the Staff count has a denominator', () => {
        expect(trackRating([senior(), senior(), null]).rateable).toBe(2);
    });

    it('rates a role with no rateable branch as not started rather than finished', () => {
        expect(trackRating([null, null]))
            .toEqual({ level: 0, label: 'Not started', atStaff: 0, started: 0, rateable: 0 });
        expect(trackRating([])).toEqual({ level: 0, label: 'Not started', atStaff: 0, started: 0, rateable: 0 });
    });

    it('treats the unplayed rating as a branch nobody started', () => {
        expect(trackRating([UNPLAYED]).level).toBe(0);
    });
});
