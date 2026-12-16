// QUIZ-698. Said in words, so color is not the only mark of the picked and the correct option.
export const answerLabel = (option: number, picked: number | null, correct: number) => {
  if (picked === null) {return '';}
  const marks = [option === picked && 'Your answer', option === correct && 'Correct answer'];
  const shownMarks = marks.filter(Boolean);
  const label = shownMarks.join(' · ');
  return label;
};
