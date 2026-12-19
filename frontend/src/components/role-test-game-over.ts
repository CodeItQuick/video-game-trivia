import { defineComponent, h } from 'vue';
import RoleTestGameOver from './RoleTestGameOver.vue';

/**
QUIZ-1009. The results screen of a role test, bound to its role name, as
`rankedGameOver` binds a branch quiz. The game-over page passes `finalMmr` alone.
*/
export const roleTestGameOver = (roleName: string) => {
  const propertyTypes = { finalMmr: { type: Number, required: true as const } };
  const setup = (properties: { finalMmr: number }) => {
    const render = () => {
      const view = h(RoleTestGameOver, { roleName, finalMmr: properties.finalMmr });
      return view;
    };
    return render;
  };
  const definition = { props: propertyTypes, setup };
  const component = defineComponent(definition);
  return component;
};
