import { mount } from '@vue/test-utils';
import GameLobby from '../../src/features/lobby/GameLobby.vue';
import { HOST } from './api';

/**
 * The lobby, pointed at the stub host. `gameInstance` is what the page shows
 * instead of the quiz cards once a game is already running.
 */
export const mountLobby = (gameInstance = false) =>
  mount(GameLobby, { props: { gameInstance, hostAddress: HOST } });
