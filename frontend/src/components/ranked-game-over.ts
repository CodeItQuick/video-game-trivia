import { defineComponent, h } from 'vue';
import RankedGameOver from './RankedGameOver.vue';

/**
A rank shown while the final MMR is under `below`. The last band is `below: Infinity`.
*/
export interface RankBand {
  below: number;
  title: string;
}

export interface RankedResults {
  /**
  Completes "You completed the … by answering 10 questions!".
  */
  quizName: string;
  ranks: RankBand[];
}

/**
QUIZ-718. The results screen of a quiz whose only differences are its rank
titles and its name. The game-over page passes `finalMmr` alone, so the
quiz's data is bound here, in its definition.
*/
export const rankedGameOver = (results: RankedResults) => defineComponent({
  props: { finalMmr: { type: Number, required: true } },
  setup: properties => () => h(RankedGameOver, { ...results, finalMmr: properties.finalMmr }),
});
