import { defineComponent, h } from 'vue';
import RankedGameOver from './RankedGameOver.vue';

/**
A rank shown while the final MMR is under `below`. The last band is `below: Infinity`.

A quiz starts at 2000 and plans two junior, five mid and three senior questions (QUIZ-1350). With tiers
worth 100, 200, 300 and 400, ten correct answers end at 4100, so the top rank starts at 3700.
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
export const rankedGameOver = (results: RankedResults) => {
  const propertyTypes = { finalMmr: { type: Number, required: true as const } };
  const setup = (properties: { finalMmr: number }) => {
    const render = () => {
      const viewProperties = { ...results, finalMmr: properties.finalMmr };
      const view = h(RankedGameOver, viewProperties);
      return view;
    };
    return render;
  };
  const definition = { props: propertyTypes, setup };
  const component = defineComponent(definition);
  return component;
};
