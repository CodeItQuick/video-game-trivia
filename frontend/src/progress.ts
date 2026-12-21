/**
The words and states of a player's progress, shared by the track card, the
chapter and the progress page, so each says a score and a state the same way.
E78 to E81.
*/

/**
One finished quiz sitting. QUIZ-1115.
*/
export type Attempt = { correct: number; total: number; finishedAt: string };

/**
The attempts of one quiz, newest first, as `/api/track` sends them. QUIZ-1116.
*/
export type QuizSummary = { attempts: number; latest: Attempt; best: Attempt; history: Attempt[] };

/**
A topic of a branch, as `/api/track` sends it.
*/
export type ProgressTopic = {
  title: string;
  lessonCount: number;
  lessonsCompleted: number;
  passed?: boolean;
  taken?: boolean;
  quiz?: QuizSummary | null;
};

export type TopicState = 'not-started' | 'in-progress' | 'complete';

const percentOf = (attempt: Attempt): number => Math.round((attempt.correct / attempt.total) * 100);

/**
QUIZ-1116. A score in one form everywhere: `7/10 (70%)`.
*/
export const scoreText = (attempt: Attempt): string => `${attempt.correct}/${attempt.total} (${percentOf(attempt)}%)`;

/**
QUIZ-1136. The same score, as a screen reader says it.
*/
export const spokenScore = (attempt: Attempt): string => `${attempt.correct} out of ${attempt.total}, ${percentOf(attempt)} percent`;

/**
QUIZ-1116. A finish date such as `19 Dec 2026`.
*/
export const dateText = (isoTime: string): string => {
  const finished = new Date(isoTime);
  const date = finished.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  return date;
};

/**
QUIZ-1117. A finish time such as `19 Dec 2026, 09:12`.
*/
export const dateTimeText = (isoTime: string): string => {
  const finished = new Date(isoTime);
  const time = finished.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  return `${dateText(isoTime)}, ${time}`;
};

export const attemptsText = (count: number): string => (count === 1 ? '1 attempt' : `${count} attempts`);

/**
QUIZ-1121. A topic is complete when all its lessons are complete and its quiz is passed.
*/
export const isTopicComplete = (topic: ProgressTopic): boolean => topic.passed === true && topic.lessonsCompleted === topic.lessonCount;

/**
QUIZ-1134. Complete, in progress once a lesson or its quiz is done, else not started.
*/
export const topicState = (topic: ProgressTopic): TopicState => {
  if (isTopicComplete(topic)) {return 'complete';}
  const isStarted = topic.lessonsCompleted > 0 || topic.taken === true;
  return isStarted ? 'in-progress' : 'not-started';
};

export const TOPIC_STATE_WORDS: Record<TopicState, string> = {
  'not-started': 'Not started',
  'in-progress': 'In progress',
  complete: 'Complete',
};

/**
QUIZ-1136. What a screen reader says for one topic row.
*/
const quizSpoken = (topic: ProgressTopic): string => {
  if (topic.quiz) {
    const outcome = topic.passed ? 'passed' : 'taken';
    return `Topic quiz ${outcome}, latest score ${spokenScore(topic.quiz.latest)}`;
  }
  return topic.taken ? 'Topic quiz passed' : 'Topic quiz not attempted';
};

export const topicSpoken = (title: string, topic: ProgressTopic): string => {
  const lessons = `${topic.lessonsCompleted} of ${topic.lessonCount} lessons completed`;
  return `${title}. ${TOPIC_STATE_WORDS[topicState(topic)]}. ${lessons}. ${quizSpoken(topic)}.`;
};
