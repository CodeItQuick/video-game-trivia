// QUIZ-698. Said in words, so color is not the only mark of the picked and the correct option.
export const answerLabel = (option: number, picked: number | null, correct: number) =>
  picked === null ? '' : [option === picked && 'Your answer', option === correct && 'Correct answer'].filter(Boolean).join(' · ');
