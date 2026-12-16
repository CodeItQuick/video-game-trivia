/**
QUIZ-671, QUIZ-705. The title in `index.html`, and a tab title that names the
screen before it. A screen reader announces the title after each page
load, so the title says where the reader is.
*/
export const SITE_TITLE = 'Developer Quizzes';

export const pageTitle = (...parts: string[]): string => {
  const titleParts = [...parts, SITE_TITLE];
  const title = titleParts.join(' · ');
  return title;
};
