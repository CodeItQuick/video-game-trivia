import type { QuizDefinition } from '../quiz-registry/quiz-registry';
import { sentenceCase } from '../progress';

/**
QUIZ-1400. What the cover of a quiz says, the same beside the questions and
beside the results. A topic leads when there is one, under the name of its quiz.
The trailing "Quiz" of a label repeats what the screen already says (QUIZ-630).
*/
export const quizCover = (quiz: QuizDefinition, topic?: string | null): { subject: string; title: string; eyebrow?: string } => {
  const subject = quiz.questionerType;
  const quizName = quiz.label.replace(/ Quiz$/, '');
  if (quiz.answerStyle === 'likert') {return { subject, title: quizName, eyebrow: 'Personality Assessment' };}
  if (!topic) {return { subject, title: quizName };}
  const title = sentenceCase(topic);
  return { subject, title, eyebrow: quizName };
};
