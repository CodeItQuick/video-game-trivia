import { onMounted, onUnmounted } from 'vue';

/**
QUIZ-1244. The time that a question is on the screen, in milliseconds. The time
in a hidden tab is left out. Call it from a component's setup, and `restart` it
for each question.
*/
export function useActiveTime() {
  let counted = 0;
  let visibleSince: number | undefined;

  const elapsed = () => Math.round(counted + (visibleSince === undefined ? 0 : performance.now() - visibleSince));
  const resume = () => {
    visibleSince = document.hidden ? undefined : performance.now();
  };
  const restart = () => {
    counted = 0;
    resume();
  };
  const onVisibilityChange = () => {
    counted = elapsed();
    resume();
  };

  onMounted(() => document.addEventListener('visibilitychange', onVisibilityChange));
  onUnmounted(() => document.removeEventListener('visibilitychange', onVisibilityChange));
  return { restart, elapsed };
}
