<script setup lang="ts">
// QUIZ-711. Fades a game round in place. The old round goes inert, so no click or key answers the new one.
defineEmits<{ entered: [] }>();
const makeInert = (element: Element) => { (element as HTMLElement).inert = true; };
</script>
<template>
  <Transition name="question" mode="out-in" @before-leave="makeInert" @enter="$emit('entered')"><slot /></Transition>
</template>
