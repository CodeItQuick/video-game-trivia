import absentValues from './absent.json';
import { countOf } from './learning';

const { absent } = absentValues;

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

/**
QUIZ-689. A topic title is a bank category in title case, which the quiz tags
and the links also use, so only what is shown changes case.
ponytail: lowers every later letter; an acronym in a category would need a list.
*/
export const sentenceCase = (title: string): string => title.charAt(0) + title.slice(1).toLowerCase();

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
QUIZ-1127. The attempt count beside a best score: `2 tries`.
*/
export const triesText = (count: number): string => (count === 1 ? '1 try' : `${count} tries`);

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
QUIZ-1136. What a screen reader says for one topic row. The state has its
own word beside it, so it is not said here too.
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
  return `${title}. ${lessons}. ${quizSpoken(topic)}.`;
};

/**
A lesson of a topic, as `/api/track` sends it. QUIZ-1119, QUIZ-1132.
*/
export type ProgressLesson = { id: string; title: string; completed: boolean; completedAt?: string | null };

/**
A branch with what the progress measures need. QUIZ-1122.
*/
export type ProgressBranch = {
  id: string;
  label: string;
  questionerType: string | null;
  lessonCount: number;
  lessonsCompleted: number;
  topics?: (ProgressTopic & { lessons?: ProgressLesson[] })[];
  branchQuiz?: QuizSummary | null;
  nextLesson?: { id: string; title: string; topic: string | null } | null;
  progress?: { complete: boolean } | null;
};

export type Count = { done: number; total: number };

const shareOf = (attempt: Attempt): number => attempt.correct / attempt.total;

/**
QUIZ-1122. The five measures of a branch, each apart. The average uses the
latest attempt of each attempted topic, and leaves out a topic never attempted.
*/
export const branchMeasures = (branch: ProgressBranch) => {
  const topics = branch.topics ?? [];
  const latestShares = topics.filter(topic => topic.quiz).map(topic => shareOf(topic.quiz!.latest));
  const shareSum = latestShares.reduce((sum, share) => sum + share, 0);
  const averageLatest = latestShares.length > 0 ? Math.round((shareSum / latestShares.length) * 100) : absent;
  return {
    lessons: { done: branch.lessonsCompleted, total: branch.lessonCount },
    topicQuizzes: { done: topics.filter(topic => topic.taken === true).length, total: topics.length },
    averageLatest,
    topicsComplete: { done: topics.filter(topic => isTopicComplete(topic)).length, total: topics.length },
    branchQuiz: branch.branchQuiz ?? absent,
  };
};

const sumOf = (counts: Count[]): Count => ({
  done: counts.reduce((sum, count) => sum + count.done, 0),
  total: counts.reduce((sum, count) => sum + count.total, 0),
});

/**
QUIZ-1123. Lessons, topics, quizzes and branches complete across every
branch of the role. A quiz counts once when taken, so a retake adds nothing.
*/
export const roleCounts = (branches: ProgressBranch[]) => {
  const built = branches.filter(branch => branch.questionerType !== null);
  const perBranch = built.map(branch => branchMeasures(branch));
  return {
    lessons: sumOf(branches.map(branch => ({ done: branch.lessonsCompleted, total: branch.lessonCount }))),
    topics: sumOf(perBranch.map(measures => measures.topicsComplete)),
    quizzes: sumOf(perBranch.map((measures, index) => ({
      done: measures.topicQuizzes.done + (built[index]!.branchQuiz ? 1 : 0),
      total: measures.topicQuizzes.total + 1,
    }))),
    branches: { done: built.filter(branch => branch.progress?.complete === true).length, total: built.length },
  };
};

export type Activity = { kind: 'lesson' | 'quiz'; title: string; at: string; score?: Attempt };

const ACTIVITY_LIMIT = 10;

/**
QUIZ-1132. The last ten lesson completions and quiz attempts of a branch,
newest first. A second read of a lesson keeps its first time, so it adds no row.
*/
export const branchActivity = (branch: ProgressBranch): Activity[] => {
  const topics = branch.topics ?? [];
  const lessons = topics.flatMap(topic => topic.lessons ?? [])
    .filter(lesson => lesson.completedAt)
    .map(lesson => ({ kind: 'lesson' as const, title: lesson.title, at: lesson.completedAt! }));
  const topicQuizzes = topics.flatMap(topic => (topic.quiz?.history ?? [])
    .map(attempt => ({ kind: 'quiz' as const, title: `Topic quiz: ${topic.title}`, at: attempt.finishedAt, score: attempt })));
  const branchQuizzes = (branch.branchQuiz?.history ?? [])
    .map(attempt => ({ kind: 'quiz' as const, title: 'Subject quiz', at: attempt.finishedAt, score: attempt }));
  const activity = [...lessons, ...topicQuizzes, ...branchQuizzes];
  activity.sort((first, second) => second.at.localeCompare(first.at));
  return activity.slice(0, ACTIVITY_LIMIT);
};

/**
QUIZ-1138. The first topic, in reading order, whose quiz is not passed. For
a branch whose lessons are all complete.
*/
export const firstUnpassedTopic = (branch: ProgressBranch): ProgressTopic | undefined =>
  (branch.topics ?? []).find(topic => topic.passed !== true);

// A subject with no lessons still says when it is started and when it is complete.
const quizOnlyStatus = (branch: ProgressBranch): string => {
  if (branch.progress?.complete) {return 'Complete';}
  const hasQuiz = Boolean(branch.branchQuiz) || (branch.topics ?? []).some(topic => topic.taken);
  return hasQuiz ? 'Quiz taken' : 'Quizzes only for now';
};

/**
QUIZ-1396. The state of a subject in words. The rules are the first table under
"The words of a status" in docs/design/catalogue.md, and the first that fits wins.
*/
export const subjectStatus = (branch: ProgressBranch & { built: boolean }): string => {
  if (!branch.built) {return 'No bank yet';}
  if (branch.lessonCount === 0) {return quizOnlyStatus(branch);}
  const lessons = countOf(branch.lessonCount, 'lesson');
  if (branch.progress?.complete) {return `Complete, ${lessons}`;}
  return branch.lessonsCompleted > 0 ? `${branch.lessonsCompleted} of ${lessons}` : lessons;
};

/**
QUIZ-1396. The same for a topic, from the second table.
*/
export const topicNote = (topic: ProgressTopic): string => {
  if (topic.quiz) {return `Quiz ${topic.quiz.latest.correct} of ${topic.quiz.latest.total}`;}
  if (topic.taken) {return 'Quiz passed';}
  if (topic.lessonCount === 0) {return 'Quiz';}
  return topic.lessonsCompleted > 0 ? `${topic.lessonsCompleted} of ${topic.lessonCount}` : countOf(topic.lessonCount, 'lesson');
};
