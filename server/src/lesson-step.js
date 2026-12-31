/**
QUIZ-1419. The step of a lesson that a player opened last, as the store keeps it.

A lesson that is played has other pages than the lesson it took the place of,
so an old step 5 is not the new one. The new one marks the lesson complete.
Its steps are stored from 101 up. The old ones end at 11, and the route
accepts no step over 100.
*/
const PLAYED_OFFSET = 100;

const isPlayed = lesson => 'decide' in lesson;

const storedStep = (lesson, step) => (step && isPlayed(lesson) ? step + PLAYED_OFFSET : step);

/**
An old step answers 1 and not none, because the lesson list then falls back
to the old number that the browser keeps.
*/
const openedStep = (lesson, stored) => {
    if (!stored || !isPlayed(lesson)) {return stored;}
    return stored > PLAYED_OFFSET ? stored - PLAYED_OFFSET : 1;
};

module.exports = { storedStep, openedStep };
