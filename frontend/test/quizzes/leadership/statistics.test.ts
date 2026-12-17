import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import LeadershipStatistics from '../../../src/quizzes/leadership/QuizStatistics.vue';
import type { LeadershipScores } from '../../../src/quizzes/statistics-types';
import { makeStats } from '../../support/quiz-statistics';

// DF leans furthest from neutral and SC sits on it, so the panel's ordering,
// its strongest lean and its most balanced dimension are all decided by this
// one payload.
const SCORES = { DF: 12, AU: 8, TP: -4, SC: 0 } satisfies LeadershipScores;

const mountLeadership = (personalityType?: string, personalityScores?: Record<string, number>) => {
  const stats = makeStats({ personalityType, personalityScores });
  const wrapper = mount(LeadershipStatistics, { props: { stats } });
  return wrapper;
};

const mountProfiled = () => mountLeadership('DATS', SCORES);
const profiledText = () => {
  const wrapper = mountProfiled();
  const text = wrapper.text();
  return text;
};
const unprofiledText = (personalityType: string) => {
  const wrapper = mountLeadership(personalityType, undefined);
  const text = wrapper.text();
  return text;
};

describe('leadership statistics – no profile', () => {
  it('says so when the sitting recorded no scores', () => {
    const text = unprofiledText('DATS');
    expect(text).toContain(
      'No leadership profile was recorded for this session',
    );
  });

  it('hides the lean commentary without scores', () => {
    const text = unprofiledText('DATS');
    expect(text).not.toContain('Where You Lean');
  });

  it('still shows the four letters when only the style code came back', () => {
    const text = unprofiledText('DATS');
    expect(text).toContain('Your Four Letters');
  });

  it('hides the four letters when the style code is not four letters', () => {
    const text = unprofiledText('DAT');
    expect(text).not.toContain('Your Four Letters');
  });
});

describe('leadership statistics – the style', () => {
  it('shows the four-letter style code', () => {
    const text = profiledText();
    expect(text).toContain('DATS');
  });

  it('shows the readable name for that code', () => {
    const text = profiledText();
    expect(text).toContain('The Directive Delivery Analyst');
  });

  it('labels each of the four letters', () => {
    const wrapper = mountProfiled();
    const sections = wrapper.findAll('section');
    const lettersSection = sections[2]!;
    const letters = lettersSection.findAll('span');
    const letterTexts = letters.map(letter => {
      const letterText = letter.text();
      return letterText;
    });
    expect(letterTexts).toEqual([
      'D · Directive',
      'A · Analytical',
      'T · Task-Focused',
      'S · Assertive',
    ]);
  });
});

// What the panel says about the leanings in SCORES.
const LEANING_COMMENTARY: [string, string][] = [
  ['names the pole a negative score leans toward', 'People-Focused'],
  ['reads a score sitting on neutral as the positive pole', 'Assertive'],
  ['calls out the dimension that leaned furthest', 'Your clearest preference is Directive over Facilitative'],
  ['calls out the dimension that sat closest to the middle', 'You sit closest to the middle on Assertive'],
  ['says that no end of a dimension is better than the other', 'There is no better or worse end of any dimension'],
];

describe('leadership statistics – the leanings', () => {
  it('orders the dimensions by how far they lean, strongest first', () => {
    const wrapper = mountProfiled();
    const sections = wrapper.findAll('section');
    const leaningsSection = sections[0]!;
    const poles = leaningsSection.findAll('span.text-sm.text-text-primary');
    const poleNames = poles.map(pole => {
      const poleText = pole.text();
      return poleText;
    });
    expect(poleNames).toEqual([
      'Directive',
      'Analytical',
      'People-Focused',
      'Assertive',
    ]);
  });

  for (const [testName, shownText] of LEANING_COMMENTARY) {
    it(testName, () => {
      const text = profiledText();
      expect(text).toContain(shownText);
    });
  }

  it('grades how strongly each dimension leaned', () => {
    const wrapper = mountProfiled();
    const sections = wrapper.findAll('section');
    const leaningsSection = sections[0]!;
    const strengths = leaningsSection.findAll('.border-amber');
    const strengthLabels = strengths.map(strength => {
      const strengthText = strength.text();
      return strengthText;
    });
    expect(strengthLabels).toEqual([
      'Strong',
      'Clear',
      'Slight',
      'Balanced',
    ]);
  });
});
