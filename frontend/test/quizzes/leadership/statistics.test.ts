import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import LeadershipStatistics from '../../../src/quizzes/leadership/Statistics.vue';
import type { LeadershipScores } from '../../../src/quizzes/statistics-types';
import { makeStats } from '../../support/quiz-statistics';

// DF leans furthest from neutral and SC sits on it, so the panel's ordering,
// its strongest lean and its most balanced dimension are all decided by this
// one payload.
const SCORES: LeadershipScores = { DF: 12, AU: 8, TP: -4, SC: 0 };

const mountLeadership = (personalityType?: string, personalityScores?: LeadershipScores) => {
  const stats = makeStats({ personalityType, personalityScores });
  return mount(LeadershipStatistics, { props: { stats } });
};

const mountProfiled = () => mountLeadership('DATS', SCORES);
const profiledText = () => mountProfiled().text();
const unprofiledText = (personalityType: string) => mountLeadership(personalityType, undefined).text();

describe('leadership statistics – no profile', () => {
  it('says so when the sitting recorded no scores', () => {
    expect(unprofiledText('DATS')).toContain(
      'No leadership profile was recorded for this session',
    );
  });

  it('hides the lean commentary without scores', () => {
    expect(unprofiledText('DATS')).not.toContain('Where You Lean');
  });

  it('still shows the four letters when only the style code came back', () => {
    expect(unprofiledText('DATS')).toContain('Your Four Letters');
  });

  it('hides the four letters when the style code is not four letters', () => {
    expect(unprofiledText('DAT')).not.toContain('Your Four Letters');
  });
});

describe('leadership statistics – the style', () => {
  it('shows the four-letter style code', () => {
    expect(profiledText()).toContain('DATS');
  });

  it('shows the readable name for that code', () => {
    expect(profiledText()).toContain('The Directive Delivery Analyst');
  });

  it('labels each of the four letters', () => {
    const letters = mountProfiled().findAll('section')[2].findAll('span');
    const letterTexts = letters.map(letter => letter.text());
    expect(letterTexts).toEqual([
      'D · Directive',
      'A · Analytical',
      'T · Task-Focused',
      'S · Assertive',
    ]);
  });
});

describe('leadership statistics – the leanings', () => {
  it('orders the dimensions by how far they lean, strongest first', () => {
    const poles = mountProfiled().findAll('section')[0].findAll('span.text-sm.text-text-primary');
    const poleNames = poles.map(pole => pole.text());
    expect(poleNames).toEqual([
      'Directive',
      'Analytical',
      'People-Focused',
      'Assertive',
    ]);
  });

  it('names the pole a negative score leans toward', () => {
    expect(profiledText()).toContain('People-Focused');
  });

  it('reads a score sitting on neutral as the positive pole', () => {
    expect(profiledText()).toContain('Assertive');
  });

  it('grades how strongly each dimension leaned', () => {
    const strengths = mountProfiled().findAll('section')[0].findAll('.border-amber');
    const strengthLabels = strengths.map(strength => strength.text());
    expect(strengthLabels).toEqual([
      'Strong',
      'Clear',
      'Slight',
      'Balanced',
    ]);
  });

  it('calls out the dimension that leaned furthest', () => {
    expect(profiledText()).toContain('Your clearest preference is Directive over Facilitative');
  });

  it('calls out the dimension that sat closest to the middle', () => {
    expect(profiledText()).toContain('You sit closest to the middle on Assertive');
  });

  it('says that no end of a dimension is better than the other', () => {
    expect(profiledText()).toContain('There is no better or worse end of any dimension');
  });
});
