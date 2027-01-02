<script setup lang="ts">
/**
QUIZ-1428, QUIZ-1429. The boss: a bar chart whose tallest bar has a face. It loses one bar for
each point of `life`. What it does depends on its mood: `hurt` shakes, `laughs` lunges on the
result of a hit, and `out` goes flat.
*/
import { computed } from 'vue';
import type { BossMood, FightScreen } from './boss-mood';
import BossFace from './BossFace.vue';
import { CANVAS, faceMiddleOf, type BossShape } from './bosses';
import type { Life } from './fight';

const { shape, subject, life, mood, screen, isRising = false, look } = defineProps<{
  shape: BossShape;
  subject: string;
  life: Life;
  mood: BossMood;
  screen: FightScreen;
  // The boss comes up from the ground when the fight starts.
  isRising?: boolean;
  // How far down the answers the player looks, from 0 to 1.
  look?: number;
}>();

const FACE_BELOW_TOP = 92;
const FALL_APART = 90;
// How far along the top of a bar each of its eyes stands.
const BAR_EYES = [0.3, 0.7];
const LOOKS: Record<BossMood, string> = {
  smug: 'It looks sure of itself.',
  worried: 'It looks worried.',
  hurt: 'It just got hit.',
  laughs: 'It’s laughing at you.',
  out: 'It’s flat on the floor.',
};

const faceMiddle = computed(() => faceMiddleOf(shape));
const facePlace = computed(() => {
  const eyeLevel = CANVAS.height - shape.face.height + FACE_BELOW_TOP;
  return `translate(${faceMiddle.value} ${eyeLevel})`;
});
const label = computed(() => `The boss, built from the cover of ${subject}. ${LOOKS[mood]}`);

const bars = computed(() => {
  const goneBefore = life.full - life.before;
  const goneNow = life.full - life.left;
  const drawn = shape.bars.map((bar, index) => ({
    ...bar,
    top: CANVAS.height - (bar.lift ?? 0) - bar.height,
    isGone: index < goneBefore,
    isFalling: index >= goneBefore && index < goneNow,
    motion: { '--way': index % 2 === 0 ? 1 : -1, '--fall-delay': `${(index - goneBefore) * FALL_APART}ms` },
  }));
  return drawn;
});

const motion = computed(() => ({
  'fight-boss--rises': isRising,
  'fight-boss--shakes': mood === 'hurt',
  'fight-boss--lunges': mood === 'laughs' && screen === 'result',
  'fight-boss--breathes': screen !== 'result' && mood !== 'out',
  'fight-boss--flat': mood === 'out',
}));
// The same for a right and a wrong answer, so the eyes give nothing away.
const eyes = computed(() => (look === undefined ? {} : { '--look-x': '9px', '--look-y': `${-6 + look * 15}px` }));
</script>

<template>
  <svg class="fight-boss" :class="motion" :viewBox="`0 0 ${CANVAS.width} ${CANVAS.height}`" role="img" :aria-label="label" :style="eyes">
    <g class="fight-boss__all">
      <g
        v-for="(bar, index) in bars"
        :key="index"
        class="fight-boss__bar"
        :class="{ 'fight-boss__bar--gone': bar.isGone, 'fight-boss__bar--falls': bar.isFalling }"
        :style="bar.motion"
      >
        <rect :x="bar.x" :y="bar.top" :width="bar.width" :height="bar.height" :rx="bar.isRound ? bar.width / 2 : undefined" :fill="`var(--cover-${bar.tone})`" />
        <template v-if="shape.isWatching">
          <circle v-for="side in BAR_EYES" :key="side" :cx="bar.x + bar.width * side" :cy="bar.top + 26" r="4.5" class="fight-boss__eye" />
        </template>
      </g>
      <g class="fight-boss__core" :style="{ '--feet': `${faceMiddle}px` }">
        <rect
          :x="shape.face.x"
          :y="CANVAS.height - shape.face.height"
          :width="shape.face.width"
          :height="shape.face.height"
          rx="6"
          fill="var(--cover-highlight)"
        />
        <g :transform="facePlace">
          <BossFace :mood="mood" />
        </g>
      </g>
    </g>
  </svg>
</template>

<!-- The rule of each class is the end state, and the animation leads to it. So a fight that
     does not move, in BeliefFight.vue, needs no rule of its own here. -->
<style scoped>
.fight-boss {
  display: block;
  width: 100%;
  max-width: 520px;
  margin: 0 auto;
  overflow: visible;
}

.fight-boss__all {
  transform-box: view-box;
  transform-origin: 50% 100%;
}

.fight-boss__core {
  transform-box: view-box;
  transform-origin: var(--feet) 440px;
}

.fight-boss__eye {
  fill: var(--color-text-primary);
}

.fight-boss__bar--gone,
.fight-boss__bar--falls {
  opacity: 0;
}

.fight-boss__bar--falls {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: fall 900ms var(--ease-out) var(--fall-delay) backwards;
}

.fight-boss--flat .fight-boss__core {
  transform: scale(1.3, 0.4);
  animation: squash 700ms var(--ease-out) 250ms backwards;
}

.fight-boss--rises .fight-boss__all {
  animation: rise 700ms var(--ease-out);
}

/* Two breaths for each question, because motion next to text has to stop within 5 seconds (WCAG 2.2.2). */
.fight-boss--breathes .fight-boss__core {
  animation: breathe 2.4s ease-in-out 2;
}

.fight-boss--shakes .fight-boss__all {
  animation: shake 450ms linear;
}

.fight-boss--lunges .fight-boss__all {
  animation: lunge 600ms var(--ease-out);
}

@keyframes rise {
  from { transform: translateY(105%); }
}

@keyframes breathe {
  50% { transform: scale(1.012, 0.985); }
}

@keyframes shake {
  15% { transform: translateX(-22px) rotate(-2deg); }
  35% { transform: translateX(18px) rotate(2deg); }
  60% { transform: translateX(-10px); }
  80% { transform: translateX(6px); }
}

@keyframes lunge {
  20% { transform: translateX(-40px) scale(0.96); }
  48% { transform: translateX(110px) scale(1.12) rotate(4deg); }
}

@keyframes fall {
  0% { opacity: 1; transform: none; }
  25% { opacity: 1; transform: translate(calc(var(--way) * 34px), -46px) rotate(calc(var(--way) * 18deg)); }
  100% { opacity: 0; transform: translate(calc(var(--way) * 110px), 280px) rotate(calc(var(--way) * 130deg)); }
}

@keyframes squash {
  0% { transform: none; }
  35% { transform: translateY(-40px) scale(0.94, 1.08); }
}
</style>
