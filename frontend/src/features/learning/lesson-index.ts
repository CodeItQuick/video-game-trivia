import { onMounted, ref } from 'vue';
import type { LessonIndex } from '../lessons/lesson-types';

/**
Which lessons teach each claim, for the links under an explanation. The links
are extra, so a failure leaves them out and shows no error.
*/
export function useLessonIndex(hostAddress: string) {
  const lessonIndex = ref<LessonIndex>({});
  onMounted(async () => {
    try {
      const response = await fetch(`${hostAddress}/api/lesson-index`);
      if (response.ok) {lessonIndex.value = await response.json();}
    } catch {
      // See above.
    }
  });
  return lessonIndex;
}
