import { withTrack } from '../../lesson-link';
import { quizRegistry } from '../../quiz-registry/quiz-registry';
import type { ProgressTopic, QuizSummary } from '../../progress';

/**
A subject of a track, as `/api/track` sends it, and what the panel and the cards
both say about one.
*/

interface BranchRating {
  /**
  0 is a branch never started. 1 to 4 are Junior through Staff.
  */
  level: 0 | 1 | 2 | 3 | 4;
  label: string;
  /**
  The net MMR earned here, floored at zero. QUIZ-150.
  */
  progress: number;
  /**
  The progress that completes this branch. QUIZ-151.
  */
  threshold: number;
}

/**
QUIZ-1119. A topic with one entry a lesson, for one bar each.
*/
export type Topic = ProgressTopic & { lessons?: { id: string; title: string; completed: boolean }[] };

export interface TrackBranch {
  id: string;
  label: string;
  questionerType: string | null;
  dependsOn: string[];
  built: boolean;
  /**
  How many lessons teach this branch. QUIZ-540.
  */
  lessonCount: number;
  /**
  How many of them this player has completed. QUIZ-662.
  */
  lessonsCompleted: number;
  /**
  QUIZ-889. The topics in reading order, with the lessons of each.
  */
  topics?: Topic[];
  /**
  QUIZ-1118. The whole-branch quiz. Null when never taken.
  */
  branchQuiz?: QuizSummary | null;
  /**
  QUIZ-1120. The first lesson not yet completed. Null when all are.
  */
  nextLesson?: { id: string; title: string; topic: string | null } | null;
  /**
  Null on a branch with no bank: there is nothing to have reached.
  */
  rating: BranchRating | null;
  /**
  Null on a branch with no bank. QUIZ-150.
  */
  progress: { progress: number; complete: boolean } | null;
  /**
  QUIZ-953. The branch needs a subscription that this player does not have.
  */
  locked?: boolean;
}

/**
What this branch's quiz measures, from the registry. Empty on an unbuilt branch.
*/
export const measures = (branch: TrackBranch): string =>
  quizRegistry.find(quiz => quiz.questionerType === branch.questionerType)?.description ?? '';

/**
QUIZ-540. The lessons area is the branch id with '_' for '-'.
*/
export const chapterHref = (branch: TrackBranch, trackId?: string): string => {
  const area = branch.id.replaceAll('-', '_');
  const chapter = `?lessons=${area}`;
  return withTrack(chapter, trackId);
};

/**
QUIZ-1119. A topic name opens its own section of the chapter.
*/
export const topicHref = (branch: TrackBranch, topic: Topic, trackId?: string): string =>
  `${chapterHref(branch, trackId)}#${encodeURIComponent(topic.title)}`;

/**
The text of the button that starts the whole-branch quiz. `starting` is what is
starting on the page, if anything.
*/
export const branchQuizLabel = (branch: TrackBranch, starting?: string): string => {
  if (starting === branch.id) {return 'Starting…';}
  return branch.branchQuiz ? 'Retake the whole-branch quiz' : 'Take the whole-branch quiz';
};
