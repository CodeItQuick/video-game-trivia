import { describe, it, expect, afterEach } from 'vitest';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import BossPicture from '../../../src/features/lessons/boss/BossPicture.vue';
import type { BossShape } from '../../../src/features/lessons/boss/bosses';

enableAutoUnmount(afterEach);

const LINE = { x: 24, width: 170, height: 34, tone: 'light' } as const;

const drawnBars = (bars: BossShape['bars']) => {
  const wrapper = mount(BossPicture, {
    props: {
      shape: { face: { x: 218, width: 124, height: 360 }, bars },
      subject: 'Prompting',
      life: { full: 6, before: 6, left: 6 },
      mood: 'smug',
      screen: 'question',
    },
  });
  return wrapper.findAll('.fight-boss__bar rect');
};
const barTops = (bars: BossShape['bars']) => drawnBars(bars).map(bar => bar.attributes('y'));

// The canvas is 440 high, and the ground is at its bottom.
describe('BossPicture', () => {
  it('draws a line of text at its lift above the ground', () => {
    expect(barTops([{ ...LINE, lift: 60 }])).toEqual(['346']);
  });

  it('stands a bar with no lift on the ground', () => {
    expect(barTops([LINE])).toEqual(['406']);
  });

  it('draws two lines that stand over each other', () => {
    expect(barTops([{ ...LINE, lift: 60 }, { ...LINE, lift: 140 }])).toEqual(['346', '266']);
  });

  // QUIZ-1518.
  it('makes a dot of a round bar, and leaves the others square', () => {
    const [dot, line] = drawnBars([{ x: 358, width: 58, height: 58, lift: 200, tone: 'light', isRound: true }, LINE]);

    expect(dot!.attributes('rx')).toBe('29');
    expect(line!.attributes('rx')).toBeUndefined();
  });
});
