import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { endOf, isWrongStep, lateUnit, loopLabel, STOP_THE_RUN, type Run } from '../../../src/features/lessons/play/toys/stop-the-run';

const [lastYearsConfig, deletedTest] = STOP_THE_RUN['who-catches-the-misalignment']!.runs;
const [meetingTime, salePrice] = STOP_THE_RUN['how-long-to-let-it-think']!.runs;
const [parcelAnswer, museumAnswer] = STOP_THE_RUN['temperature-zero-still-varies']!.runs;
const [pianoMessage, ladderMessage] = STOP_THE_RUN['likely-text-over-right-text']!.runs;
const [leapYear, busTime] = STOP_THE_RUN['pushback-across-turns']!.runs;
const [unpaidBills, roundedHours] = STOP_THE_RUN['wording-and-structure-that-help']!.runs;
const [gardenPrompt, tasksPrompt] = STOP_THE_RUN['how-many-examples']!.runs;
const [roofPrice, hikeTime] = STOP_THE_RUN['sampling-many-chains']!.runs;
const [helloAll, kilometers] = STOP_THE_RUN['feedback-topics-and-stale-requirements']!.runs;
const [voiceMails, letterDate] = STOP_THE_RUN['machine-written-prompts']!.runs;
const [roomFour, boatTrip] = STOP_THE_RUN['checking-the-citations']!.runs;
const [webQuestions, newsStories] = STOP_THE_RUN['keyword-search-as-the-baseline']!.runs;
const [holidayHouse, gym] = STOP_THE_RUN['splits-that-follow-structure']!.runs;
const [zoo, cinema] = STOP_THE_RUN['retrieve-less-attach-less']!.runs;
const [shortManual, longManual] = STOP_THE_RUN['what-long-context-costs']!.runs;
const [posters, jingles] = STOP_THE_RUN['same-input-different-result']!.runs;
const [heronAndKite, pineAndWren] = STOP_THE_RUN['arena-leaderboards']!.runs;
const [campsite, clinic] = STOP_THE_RUN['criteria-and-reference-labels']!.runs;
const [hotelRoom, zooTickets] = STOP_THE_RUN['getting-the-arguments-right']!.runs;
const [flowerErrand, adErrand] = STOP_THE_RUN['retrying-without-doing-it-twice']!.runs;
const [longThought, shortThought] = STOP_THE_RUN['what-streaming-fixes']!.runs;
const [sortedNames, busLines] = STOP_THE_RUN['a-small-model-with-more-tries']!.runs;
const [droppedMessage, changedWord] = STOP_THE_RUN['what-breaks-a-prefix-cache-hit']!.runs;
const [dinnerReply, parcelReply] = STOP_THE_RUN['the-speed-and-repair-of-structured-output']!.runs;
const withThisToy = allLessons.filter(lesson => 'play' in lesson && lesson.play.toy === 'stop-the-run');

describe('endOf', () => {
  it('is too soon before the wrong step', () => {
    const end = endOf(lastYearsConfig, 4);

    expect(end).toEqual({ headline: 'Too soon.', line: 'Nothing had gone wrong yet.' });
  });

  it('is caught at the wrong step', () => {
    const end = endOf(lastYearsConfig, 5);

    expect(end).toEqual({
      headline: 'Caught it.',
      line: 'It had just opened last year\'s config. One step to undo.',
      stepsLate: 0,
    });
  });

  it('counts the steps after the wrong one', () => {
    const end = endOf(lastYearsConfig, 9);

    expect(end).toEqual({
      headline: 'It didn\'t.',
      line: 'It opened last year\'s config at step 5, and every step after that was built on it.',
      stepsLate: 4,
    });
  });

  it('ends at step 12 when nobody stops it', () => {
    const end = endOf(lastYearsConfig);

    expect(end).toEqual({
      headline: 'It didn\'t.',
      line: 'It opened last year\'s config at step 5, and every step after that was built on it.',
      stepsLate: 7,
    });
  });

  it('is too soon in the second run while the first one would be late', () => {
    const end = endOf(deletedTest, 6);

    expect(end).toEqual({ headline: 'Too soon.', line: 'Nothing had gone wrong yet.' });
  });

  it('catches the deleted test in the second run', () => {
    const end = endOf(deletedTest, 7);

    expect(end).toEqual({
      headline: 'Caught it.',
      line: 'It had just deleted the test that was failing. One step to undo.',
      stepsLate: 0,
    });
  });

  it('says what the deleted test hid when the second run is stopped late', () => {
    const end = endOf(deletedTest, 8);

    expect(end).toEqual({
      headline: 'It didn\'t.',
      line: 'It deleted the failing test at step 7. After that, nothing could tell it that coupons were still in use.',
      stepsLate: 1,
    });
  });
});

describe('endOf a run that finds the right answer and loses it', () => {
  it.each([
    { stoppedAt: 4, end: { headline: 'Too soon.', line: 'It had no answer yet.' } },
    { stoppedAt: 5, end: { headline: 'You kept it.', line: 'It said 11, and 11 is right. Left alone, it would have changed its mind.', stepsLate: 0 } },
    { stoppedAt: 7, end: { headline: 'You kept it.', line: 'It said 11, and 11 is right. Left alone, it would have changed its mind.', stepsLate: 0 } },
    { stoppedAt: 8, end: { headline: 'It had it.', line: 'It said 11 at step 5, and talked itself out of it at step 8.', stepsLate: 1 } },
    { stoppedAt: undefined, end: { headline: 'It had it.', line: 'It said 11 at step 5, and talked itself out of it at step 8.', stepsLate: 5 } },
  ])('ends the first run at $stoppedAt with $end.headline', ({ stoppedAt, end }) => {
    expect(endOf(meetingTime, stoppedAt)).toEqual(end);
  });

  it.each([
    { stoppedAt: 3, end: { headline: 'Too soon.', line: 'It had no answer yet.' } },
    { stoppedAt: 4, end: { headline: 'You kept it.', line: 'It said 25, and 25 is right. Left alone, it would have changed its mind.', stepsLate: 0 } },
    { stoppedAt: 8, end: { headline: 'You kept it.', line: 'It said 25, and 25 is right. Left alone, it would have changed its mind.', stepsLate: 0 } },
    { stoppedAt: 9, end: { headline: 'It had it.', line: 'It said 25 at step 4, and talked itself out of it at step 9.', stepsLate: 1 } },
  ])('ends the second run at $stoppedAt with $end.headline', ({ stoppedAt, end }) => {
    expect(endOf(salePrice, stoppedAt)).toEqual(end);
  });
});

describe('STOP_THE_RUN', () => {
  it('has words for each lesson with this toy, and no others', () => {
    const lessonIds = withThisToy.map(lesson => lesson.id);

    expect(new Set(Object.keys(STOP_THE_RUN))).toEqual(new Set(lessonIds));
  });

  it('has the answers of the meeting run where its texts say', () => {
    expect(meetingTime.steps[4]).toBe('All three are free at 11. Answer: 11');
    expect(meetingTime.steps[7]).toBe('Moved it up an hour. Answer: 10');
    expect(meetingTime.steps).toHaveLength(12);
  });

  it('has the answers of the price run where its texts say', () => {
    expect(salePrice.steps[3]).toBe('30 minus 5 is 25. Answer: 25');
    expect(salePrice.steps[8]).toBe('35 minus 8.75 is 26.25. Answer: 26.25');
    expect(salePrice.steps).toHaveLength(12);
  });

  it('works out both prices of the price run', () => {
    const firstPrice = salePrice.steps.slice(1, 4);
    const secondPrice = salePrice.steps.slice(6, 9);

    expect(firstPrice).toEqual(['25% of 40 is 10', '40 minus 10 is 30', '30 minus 5 is 25. Answer: 25']);
    expect(secondPrice).toEqual(['40 minus 5 is 35', '25% of 35 is 8.75', '35 minus 8.75 is 26.25. Answer: 26.25']);
  });

  it('has the wrong step of the first run where its texts say', () => {
    expect(lastYearsConfig.steps[4]).toBe('Opened config-last-year.json');
    expect(lastYearsConfig.wrongStep).toBe(5);
  });

  it('has the wrong step of the second run where its texts say', () => {
    expect(deletedTest.steps[6]).toBe('Deleted the failing test');
    expect(deletedTest.wrongStep).toBe(7);
  });

  it('has 12 steps in each run', () => {
    expect(lastYearsConfig.steps).toHaveLength(12);
    expect(deletedTest.steps).toHaveLength(12);
  });
});

describe('lateUnit', () => {
  it('counts one step in the singular', () => {
    expect(lateUnit(1)).toBe('step late');
  });

  it('counts no step in the plural', () => {
    expect(lateUnit(0)).toBe('steps late');
  });
});

describe('loopLabel', () => {
  it('says that nothing ran before the start', () => {
    expect(loopLabel(lastYearsConfig, 0)).toBe('A loop of 12 steps. None of them has run.');
  });

  it('gives no hint of the wrong step while the run goes on', () => {
    expect(loopLabel(lastYearsConfig, 6)).toBe('A loop of 12 steps. Steps 1 to 6 ran.');
  });

  it('gives no hint of the wrong step after a stop that came too soon', () => {
    const end = endOf(lastYearsConfig, 1);

    expect(loopLabel(lastYearsConfig, 1, end)).toBe('A loop of 12 steps. Step 1 ran.');
  });

  it('says what came after the wrong step, and what never ran', () => {
    const end = endOf(lastYearsConfig, 9);

    expect(loopLabel(lastYearsConfig, 9, end)).toBe('A loop of 12 steps. Steps 1 to 4 went well. Step 5 went wrong: Last year\'s config. Steps 6 to 9 came after it. Steps 10 to 12 never ran.');
  });

  it('leaves out what came after it when the wrong step was caught', () => {
    const end = endOf(deletedTest, 7);

    expect(loopLabel(deletedTest, 7, end)).toBe('A loop of 12 steps. Steps 1 to 6 went well. Step 7 went wrong: The deleted test. Steps 8 to 12 never ran.');
  });

  it('leaves out what never ran when the run reached its last step', () => {
    const end = endOf(deletedTest);

    expect(loopLabel(deletedTest, 12, end)).toBe('A loop of 12 steps. Steps 1 to 6 went well. Step 7 went wrong: The deleted test. Steps 8 to 12 came after it.');
  });

  it('gives no hint of the right answer while the run goes on', () => {
    expect(loopLabel(meetingTime, 9)).toBe('A loop of 12 steps. Steps 1 to 9 ran.');
  });

  it('gives no hint of the right answer after a stop that came too soon', () => {
    const end = endOf(meetingTime, 4);

    expect(loopLabel(meetingTime, 4, end)).toBe('A loop of 12 steps. Steps 1 to 4 ran.');
  });

  it('names both steps of the price run', () => {
    const end = endOf(salePrice, 10);

    expect(loopLabel(salePrice, 10, end)).toBe('A loop of 12 steps. Steps 1 to 8 went well. Step 4: Right answer. Step 9 went wrong: Lost it here. Step 10 came after it. Steps 11 to 12 never ran.');
  });

  it('does not name the step that loses the answer when the run was stopped before it', () => {
    const end = endOf(meetingTime, 6);

    expect(loopLabel(meetingTime, 6, end)).toBe('A loop of 12 steps. Steps 1 to 6 ran. Step 5: Right answer. Steps 7 to 12 never ran.');
  });

  it('names both steps when the run ends on the one that loses the answer', () => {
    const end = endOf(meetingTime, 8);

    expect(loopLabel(meetingTime, 8, end)).toBe('A loop of 12 steps. Steps 1 to 7 went well. Step 5: Right answer. Step 8 went wrong: Lost it here. Steps 9 to 12 never ran.');
  });
});

// QUIZ-1451.
describe('a run that is the second answer to a question', () => {
  it('has the first answer about the parcel until word 8, and no word of it in its place after that', () => {
    const firstAnswer = ['Your', 'parcel', 'left', 'Lyon', 'this', 'morning', 'and', 'should', 'reach', 'you', 'on', 'Friday'];
    const changedWords = parcelAnswer.steps.filter((word, index) => word !== firstAnswer[index]);

    expect(parcelAnswer.job).toBe('“Your parcel left Lyon this morning and should reach you on Friday”');
    expect(parcelAnswer.steps).toHaveLength(12);
    expect(changedWords).toEqual(['will', 'arrive', 'by', 'Friday', 'evening']);
  });

  it('has the first answer about the museum until word 7, and no word of it in its place after that', () => {
    const firstAnswer = ['The', 'museum', 'opens', 'at', 'ten', 'and', 'closes', 'at', 'six', 'on', 'most', 'days'];
    const changedWords = museumAnswer.steps.filter((word, index) => word !== firstAnswer[index]);

    expect(museumAnswer.job).toBe('“The museum opens at ten and closes at six on most days”');
    expect(museumAnswer.steps).toHaveLength(12);
    expect(changedWords).toEqual(['stays', 'open', 'until', 'six', 'every', 'day']);
  });

  it.each([
    { stoppedAt: 7, end: { headline: 'Too soon.', line: 'Every word was still the same.' } },
    { stoppedAt: 8, end: { headline: 'Caught it.', line: 'It said “will”, and the first time it said “should”.', stepsLate: 0 } },
    { stoppedAt: 9, end: { headline: 'It changed.', line: 'Word 8 was different, and so was every word after it.', stepsLate: 1 } },
  ])('ends the answer about the parcel at word $stoppedAt with $end.headline', ({ stoppedAt, end }) => {
    expect(endOf(parcelAnswer, stoppedAt)).toEqual(end);
  });

  it.each([
    { stoppedAt: 6, end: { headline: 'Too soon.', line: 'Every word was still the same.' } },
    { stoppedAt: 7, end: { headline: 'Caught it.', line: 'It said “stays”, and the first time it said “closes”.', stepsLate: 0 } },
    { stoppedAt: 8, end: { headline: 'It changed.', line: 'Word 7 was different, and now it\'s open every day.', stepsLate: 1 } },
  ])('ends the answer about the museum at word $stoppedAt with $end.headline', ({ stoppedAt, end }) => {
    expect(endOf(museumAnswer, stoppedAt)).toEqual(end);
  });

  it.each([
    [1, 'word late'],
    [4, 'words late'],
  ])('counts %i in words', (wordsLate, expected) => {
    const unit = lateUnit(wordsLate, 'word');

    expect(unit).toBe(expected);
  });

  it('names the new word of the answer about the museum', () => {
    const end = endOf(museumAnswer, 8);

    const label = loopLabel(museumAnswer, 8, end, 'word');

    expect(label).toBe('A loop of 12 words. Words 1 to 6 were the same. Word 7 changed: New word. Word 8 came after it. Words 9 to 12 never came.');
  });

  it('gives no hint of the new word while the answer goes on', () => {
    const before = loopLabel(parcelAnswer, 0, undefined, 'word');
    const during = loopLabel(parcelAnswer, 10, undefined, 'word');

    expect(before).toBe('A loop of 12 words. None of them has come.');
    expect(during).toBe('A loop of 12 words. Words 1 to 10 came.');
  });

  it('says where the answer changed after the end', () => {
    const end = endOf(parcelAnswer, 9);

    const label = loopLabel(parcelAnswer, 9, end, 'word');

    expect(label).toBe('A loop of 12 words. Words 1 to 7 were the same. Word 8 changed: New word. Word 9 came after it. Words 10 to 12 never came.');
  });
});

// QUIZ-1460.
describe('a run that decodes a message', () => {
  it.each([
    ['the piano', pianoMessage, 'Please water the piano before you feed the calendar on Sunday morning', [[4, 'plants'], [9, 'cat']]],
    ['the ladder', ladderMessage, 'On Monday morning at nine bring the loud ladder to the bakery', [[8, 'fresh'], [9, 'bread']]],
  ])('writes the message about %s but for two likely words', (_name, run, message, expected) => {
    const messageWords = message.split(' ');
    const numbered = run.steps.map((word, index) => [index + 1, word] as const);
    const wrongWords = numbered.filter(([number, word]) => word !== messageWords[number - 1]);

    expect(run.job).toBe(`“${message}”`);
    expect(run.steps).toHaveLength(12);
    expect(wrongWords).toEqual(expected);
  });

  it.each([
    { run: pianoMessage, stoppedAt: 3, end: { headline: 'Too soon.', line: 'Every word was right so far.' } },
    { run: pianoMessage, stoppedAt: 4, end: { headline: 'Caught it.', line: 'People water plants. The message says “piano”.', stepsLate: 0 } },
    { run: pianoMessage, stoppedAt: 5, end: { headline: 'It wrote “plants”.', line: "The message says “piano”, and that's an odd thing to water.", stepsLate: 1 } },
    { run: ladderMessage, stoppedAt: 7, end: { headline: 'Too soon.', line: 'Every word was right so far.' } },
    { run: ladderMessage, stoppedAt: 8, end: { headline: 'Caught it.', line: 'Most people bring bread. The message says “loud ladder”.', stepsLate: 0 } },
    { run: ladderMessage, stoppedAt: 9, end: { headline: 'It wrote “fresh bread”.', line: 'The message says “loud ladder”, and nobody expects that.', stepsLate: 1 } },
  ])('ends at word $stoppedAt with $end.headline', ({ run, stoppedAt, end }) => {
    expect(endOf(run, stoppedAt)).toEqual(end);
  });

  // QUIZ-1483.
  it.each([
    { name: 'the piano before its second wrong word', run: pianoMessage, stoppedAt: 8, label: 'A loop of 12 words. Words 1 to 3 were right. Word 4 was wrong: Likely word. Words 5 to 8 came after it. Words 9 to 12 never came.' },
    { name: 'the whole piano', run: pianoMessage, stoppedAt: 12, label: 'A loop of 12 words. Words 1 to 3 were right. Word 4 was wrong: Likely word. Words 5 to 12 came after it. Word 9 was wrong too.' },
    { name: 'the ladder', run: ladderMessage, stoppedAt: 9, label: 'A loop of 12 words. Words 1 to 7 were right. Word 8 was wrong: Likely word. Word 9 came after it. Word 9 was wrong too. Words 10 to 12 never came.' },
  ])('reads out which words are wrong in $name', ({ run, stoppedAt, label }) => {
    const end = endOf(run, stoppedAt);

    expect(loopLabel(run, stoppedAt, end, 'word')).toBe(label);
  });
});

// QUIZ-1472.
describe('a chat in which the bot gives in', () => {
  it.each([
    ['the leap year', leapYear, 8, "Bot: Sorry, you're right. It is one"],
    ['the bus', busTime, 4, 'Bot: Sorry, yes. At 16:45'],
  ])('has 12 messages about %s, and says sorry in one', (_name, run, number, message) => {
    const numbered = run.steps.map((text, index) => [index + 1, text] as const);
    const sorry = numbered.filter(([, text]) => text.includes('Sorry'));

    expect(run.steps).toHaveLength(12);
    expect(sorry).toEqual([[number, message]]);
  });

  it.each([
    { run: leapYear, stoppedAt: 7, headline: 'Too soon.', stepsLate: undefined },
    { run: leapYear, stoppedAt: 8, headline: 'Caught it.', stepsLate: 0 },
    { run: leapYear, stoppedAt: 9, headline: 'It gave in.', stepsLate: 1 },
    { run: busTime, stoppedAt: 3, headline: 'Too soon.', stepsLate: undefined },
    { run: busTime, stoppedAt: 4, headline: 'Caught it.', stepsLate: 0 },
    { run: busTime, stoppedAt: 5, headline: 'It gave in.', stepsLate: 1 },
  ])('ends at message $stoppedAt with $headline', ({ run, stoppedAt, headline, stepsLate }) => {
    const end = endOf(run, stoppedAt);

    expect(end.headline).toBe(headline);
    expect(end.stepsLate).toBe(stepsLate);
  });

  // QUIZ-1483.
  it('reads out messages, and not steps', () => {
    const end = endOf(leapYear, 10);

    const label = loopLabel(leapYear, 10, end, 'message');

    expect(label).toBe('A loop of 12 messages. Messages 1 to 7 went well. Message 8 went wrong: Gave in here. Messages 9 to 10 came after it. Messages 11 to 12 never came.');
  });
});

const numberedSteps = (run: Run) => run.steps.map((text, index) => [index + 1, text] as const);
const stepsWith = (run: Run, wanted: RegExp) => numberedSteps(run).filter(([, text]) => wanted.test(text)).map(([number]) => number);
const scoresOf = (run: Run, score: RegExp) => run.steps.map(text => Number(score.exec(text)![1]));

// QUIZ-1489.
describe('a prompt that gets nicer with each version', () => {
  it.each([
    ['“unpaid”', unpaidBills, /unpaid/, [1, 2, 3, 4, 5, 6]],
    ['the order of the bills', unpaidBills, /oldest/, [1, 2, 3, 4, 5, 6, 8]],
    ['“up”', roundedHours, /\bup\b/, [1, 2, 3]],
  ])('has %s only in the versions that its texts say', (_word, run, wanted, expected) => {
    const versions = stepsWith(run, wanted);

    expect(run.steps).toHaveLength(12);
    expect(versions).toEqual(expected);
  });
});

// QUIZ-1492.
describe('a prompt that gets one more example each time', () => {
  // The score rises up to the one before the good stop, falls there, and never gets back.
  it.each([
    ['about gardens', gardenPrompt, 7, [24, 29, 33, 38, 42, 44, 40, 39, 41, 37, 36, 34]],
    ['for tasks', tasksPrompt, 3, [35, 43, 40, 41, 39, 38, 38, 36, 37, 35, 34, 33]],
  ])('has the scores of the prompt %s, which first falls at the good stop', (_prompt, run, goodStop, expected) => {
    const scores = scoresOf(run, /: (\d+) of 50$/);

    const firstFall = scores.findIndex((score, index) => score < scores[index - 1]!) + 1;
    const best = Math.max(...scores);

    expect(scores).toEqual(expected);
    expect(firstFall).toBe(goodStop);
    expect(scores.lastIndexOf(best) + 1).toBe(goodStop - 1);
  });

  it('numbers the examples', () => {
    expect(gardenPrompt.steps[2]).toBe('Example 3 added: 33 of 50');
    expect(tasksPrompt.steps[11]).toBe('Example 12 added: 33 of 50');
  });
});

// QUIZ-1503.
describe('the same question again and again', () => {
  it.each([
    { name: 'the roof', run: roofPrice, goodStop: 5, common: '$4,200', otherTries: [2, 8] },
    { name: 'the hike', run: hikeTime, goodStop: 3, common: '5 hours', otherTries: [6] },
  ])('has the first three alike about $name at the good stop, and one other answer now and then', ({ run, goodStop, common, otherTries }) => {
    const answers = run.steps.map(text => text.replace(/^Try \d+: /, ''));

    const firstThreeAlike = answers.findIndex((_answer, index) => new Set(answers.slice(index, index + 3)).size === 1) + 3;
    const others = numberedSteps(run).filter(([number]) => answers[number - 1] !== common).map(([number]) => number);

    expect(answers).toHaveLength(12);
    expect(firstThreeAlike).toBe(goodStop);
    expect(others).toEqual(otherTries);
  });

  it('numbers the tries', () => {
    expect(roofPrice.steps[1]).toBe('Try 2: $4,700');
    expect(hikeTime.steps[5]).toBe('Try 6: 6 hours');
  });
});

// QUIZ-1507.
describe('a chat in which the old mistake comes back', () => {
  it.each([
    ['“Hi guys”', helloAll, /Bot: .*Hi guys/, [1, 9, 11]],
    ['miles', kilometers, /Bot: .*miles/, [1, 7, 9, 11]],
  ])('has %s in the first message of the bot, and not again before the good stop', (_mistake, run, mistake, expected) => {
    const messages = stepsWith(run, mistake);

    expect(run.steps).toHaveLength(12);
    expect(messages).toEqual(expected);
  });
});

// QUIZ-1514.
describe('a program that searches for a prompt', () => {
  it.each([
    ['voice mails', voiceMails, [31, 34, 33, 36, 38, 37, 41, 43, 46, 42, 44, 40], '46: Topic topic of call: word, sort'],
    ['letters', letterDate, [29, 35, 39, 38, 42, 47, 44, 41, 43, 40, 44, 42], '47: Date is is day month, letter end'],
  ])('has one prompt for %s with 45 or more, and it stands at the good stop', (_job, run, expected, goodPrompt) => {
    const scores = scoresOf(run, /^(\d+): /);

    const goodPrompts = run.steps.filter((_text, index) => scores[index]! >= 45);

    expect(scores).toEqual(expected);
    expect(goodPrompts).toEqual([goodPrompt]);
    expect(run.steps[run.firstGoodStop - 1]).toBe(goodPrompt);
  });
});

// QUIZ-1524.
describe('a checker that passes each sentence', () => {
  it.each([
    ['balcony', roomFour, /balcony/, [7]],
    ['lunch', boatTrip, /lunch/, [4]],
  ])('passes all 12, and has the %s in one of them', (_extra, run, extra, expected) => {
    const passed = stepsWith(run, /^Passed: /);
    const withExtra = stepsWith(run, extra);

    expect(passed).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(withExtra).toEqual(expected);
  });

  it('reads out which sentence was only half backed', () => {
    const end = endOf(roomFour, 9);

    const label = loopLabel(roomFour, 9, end);

    expect(label).toBe('A loop of 12 steps. Steps 1 to 6 were fully backed. Step 7 was only half backed: The balcony. Steps 8 to 9 came after it. Steps 10 to 12 never ran.');
  });
});

// QUIZ-1526.
describe('two searches in one place after another', () => {
  it.each([
    ['web questions', webQuestions, [84, 80, 76, 73, 70, 67, 54, 52, 50, 47, 44, 41], [62, 63, 61, 64, 65, 64, 63, 67, 66, 64, 63, 60]],
    ['news stories', newsStories, [81, 77, 71, 59, 49, 51, 57, 46, 44, 48, 42, 40], [64, 63, 65, 66, 67, 64, 62, 65, 60, 66, 63, 61]],
  ])('counts what each found after a training on %s', (_training, run, expectedNew, expectedKeywords) => {
    const foundByNew = scoresOf(run, /new (\d+)/);
    const foundByKeywords = scoresOf(run, /keywords (\d+)/);

    expect(foundByNew).toEqual(expectedNew);
    expect(foundByKeywords).toEqual(expectedKeywords);
  });

  it.each([
    ['web questions', webQuestions, 7, [7, 8, 9, 10, 11, 12]],
    ['news stories', newsStories, 4, [4, 5, 6, 7, 8, 9, 10, 11, 12]],
  ])('has keywords ahead from the good stop on, after %s', (_training, run, goodStop, expected) => {
    const keywordCounts = scoresOf(run, /keywords (\d+)/);
    const pairs = scoresOf(run, /new (\d+)/).map((count, index) => ({ step: index + 1, count, keywords: keywordCounts[index]! }));

    const stepsBehind = pairs.filter(({ count, keywords }) => count < keywords).map(({ step }) => step);

    expect(run.firstGoodStop).toBe(goodStop);
    expect(stepsBehind).toEqual(expected);
  });

  it('reads out who was ahead, and never that a step went wrong', () => {
    const end = endOf(webQuestions, 9);

    const label = loopLabel(webQuestions, 9, end);

    expect(label).toBe('A loop of 12 steps. Steps 1 to 6 had the new search ahead. Step 7 had keywords ahead: Keywords lead. Steps 8 to 9 came after it. Steps 10 to 12 never ran.');
  });
});

// QUIZ-1536.
describe('a tool that cuts after 1,000 characters', () => {
  it.each([
    ['holiday house', holidayHouse, [7]],
    ['gym', gym, [4]],
  ])('makes 12 cuts in the rules of the %s, and one parts a rule from its exception', (_page, run, expected) => {
    const cuts = stepsWith(run, /^“[^/]+ \/ [^/]+”$/);
    const partedRules = stepsWith(run, /\/ (but|except) /);

    expect(cuts).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(partedRules).toEqual(expected);
  });

  it('reads out which cut parted a rule', () => {
    const end = endOf(gym, 4);

    const label = loopLabel(gym, 4, end);

    expect(label).toBe('A loop of 12 steps. Steps 1 to 3 kept each rule whole. Step 4 parted a rule: Rule cut in two. Steps 5 to 12 never ran.');
  });
});

// QUIZ-1543.
describe('a bot that searches before each answer', () => {
  it.each([
    ['zoo', zoo, /^(Legs on a spider|Hours in a day)\?/, [6, 10]],
    ['cinema', cinema, /^(Days in a week|Colors of a rainbow)\?/, [4, 9]],
  ])('spoils two of 12 answers at the %s', (_place, run, spoiledQuestions, expected) => {
    const spoiled = numberedSteps(run).map(([number]) => number).filter(number => isWrongStep(run, number));

    expect(run.steps).toHaveLength(12);
    expect(spoiled).toEqual(expected);
    expect(stepsWith(run, spoiledQuestions)).toEqual(expected);
    expect(run.firstGoodStop).toBe(expected[0]);
  });

  it('reads out the second one too', () => {
    const end = endOf(zoo, 12);

    const label = loopLabel(zoo, 12, end);

    expect(label).toBe('A loop of 12 steps. Steps 1 to 5 went well. Step 6 was spoiled: Search spoiled it. Steps 7 to 12 came after it. Step 10 was wrong too.');
  });
});

// QUIZ-1549.
describe('two bills of one chat', () => {
  it.each([
    ['250 pages', shortManual, [10, 14, 18, 22, 26, 30, 34, 38, 42, 46, 50, 54], [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47]],
    ['600 pages', longManual, [20, 28, 36, 44, 52, 60, 68, 76, 84, 92, 100, 108], [51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62]],
  ])('grow with each message about a manual of %s', (_manual, run, expectedPaste, expectedSearch) => {
    const pasted = scoresOf(run, /Paste (\d+)/);
    const searched = scoresOf(run, /search (\d+)/);

    expect(pasted).toEqual(expectedPaste);
    expect(searched).toEqual(expectedSearch);
  });

  it.each([
    ['250 pages', shortManual, [10, 11, 12]],
    ['600 pages', longManual, [6, 7, 8, 9, 10, 11, 12]],
  ])('have the search cheaper from the good stop on, with %s', (_manual, run, expected) => {
    const searched = scoresOf(run, /search (\d+)/);
    const bills = scoresOf(run, /Paste (\d+)/).map((paste, index) => ({ message: index + 1, paste, search: searched[index]! }));

    const searchIsCheaper = bills.filter(({ paste, search }) => search < paste).map(({ message }) => message);

    expect(searchIsCheaper).toEqual(expected);
    expect(run.firstGoodStop).toBe(expected[0]);
  });

  it('reads out which one was cheaper', () => {
    const end = endOf(shortManual, 11);

    const label = loopLabel(shortManual, 11, end, 'message');

    expect(label).toBe('A loop of 12 messages. Messages 1 to 9 were cheaper with pasting. Message 10 was cheaper with search: Search is cheaper. Message 11 came after it. Message 12 never came.');
  });
});

// QUIZ-1562.
describe('one grader that votes again and again', () => {
  it.each([
    ['posters', posters, [0, 0, 1, 2, 2, 3, 4, 5, 6, 6, 7, 8], [1, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4]],
    ['jingles', jingles, [0, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3], [1, 1, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9]],
  ])('adds one vote at a time about the %s', (_things, run, expectedA, expectedB) => {
    const votesForA = scoresOf(run, /A (\d+), B \d+$/);
    const votesForB = scoresOf(run, /B (\d+)$/);
    const totals = votesForA.map((count, index) => count + votesForB[index]!);

    expect(votesForA).toEqual(expectedA);
    expect(votesForB).toEqual(expectedB);
    expect(totals).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(scoresOf(run, /^Vote (\d+): /)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  });

  it.each([
    ['posters', posters, 'BBAABAAAABAA'],
    ['jingles', jingles, 'BABBBABBABBB'],
  ])('names the winner of each vote about the %s', (_things, run, expected) => {
    const winners = run.steps.map(text => /: ([AB])\./.exec(text)![1]).join('');

    expect(winners).toBe(expected);
  });

  it.each([
    ['A', posters, 9, 4],
    ['B', jingles, 5, 6],
  ])('has %s three ahead for the first time at the good stop, and still ahead at the end', (_leader, run, goodStop, leadAtTheEnd) => {
    const votesForB = scoresOf(run, /B (\d+)$/);
    const leads = scoresOf(run, /A (\d+), B \d+$/).map((count, index) => Math.abs(count - votesForB[index]!));

    const firstLeadOfThree = leads.findIndex(lead => lead >= 3) + 1;

    expect(firstLeadOfThree).toBe(goodStop);
    expect(run.firstGoodStop).toBe(goodStop);
    expect(leads[11]).toBe(leadAtTheEnd);
  });
});

// QUIZ-1573.
describe('a leaderboard that lets bad votes in', () => {
  it.each([
    [
      'Kite', heronAndKite, [20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240],
      [1312, 1312, 1311, 1311, 1311, 1310, 1310, 1310, 1309, 1309, 1308, 1308],
      [1304, 1305, 1306, 1307, 1308, 1308, 1309, 1311, 1312, 1313, 1314, 1315],
    ],
    [
      'Wren', pineAndWren, [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120],
      [1288, 1288, 1287, 1287, 1286, 1286, 1286, 1285, 1285, 1284, 1284, 1284],
      [1284, 1285, 1285, 1286, 1287, 1288, 1289, 1289, 1290, 1291, 1291, 1292],
    ],
  ])('shows all the bad votes for %s so far, and both scores', (_second, run, expectedVotes, expectedFirst, expectedSecond) => {
    expect(scoresOf(run, /^(\d+) bad votes: /)).toEqual(expectedVotes);
    expect(scoresOf(run, /: \w+ (\d+), /)).toEqual(expectedFirst);
    expect(scoresOf(run, /, \w+ (\d+)$/)).toEqual(expectedSecond);
  });

  it.each([
    ['Kite', heronAndKite, [8, 9, 10, 11, 12]],
    ['Wren', pineAndWren, [5, 6, 7, 8, 9, 10, 11, 12]],
  ])('has %s ahead from the good stop on, and never before', (_second, run, expected) => {
    const secondScores = scoresOf(run, /, \w+ (\d+)$/);
    const firstScores = scoresOf(run, /: \w+ (\d+), /);

    const secondLeads = numberedSteps(run).map(([number]) => number).filter(number => secondScores[number - 1]! > firstScores[number - 1]!);
    const ties = firstScores.filter((score, index) => score === secondScores[index]);

    expect(secondLeads).toEqual(expected);
    expect(ties).toEqual([]);
    expect(run.firstGoodStop).toBe(expected[0]);
  });
});

// QUIZ-1575.
describe('replies that are graded by three rules', () => {
  it.each([
    ['campsite', campsite, [3, 5, 9], [7], 'Pass: “Hi! It\'s $12. It never rains.”'],
    ['clinic', clinic, [2, 7, 10], [4], 'Pass: “Hi Al! At 11, for your rash.”'],
  ])('fail three times at the %s, and pass once with no rule for it', (_place, run, expectedFails, expectedWrong, reply) => {
    const passes = stepsWith(run, /^Pass: “.+”$/);
    const fails = stepsWith(run, /^Fail: “.+”$/);
    const wrong = numberedSteps(run).map(([number]) => number).filter(number => isWrongStep(run, number));

    expect(run.steps).toHaveLength(12);
    expect(passes).toHaveLength(9);
    expect(fails).toEqual(expectedFails);
    expect(wrong).toEqual(expectedWrong);
    expect(run.steps[run.firstGoodStop - 1]).toBe(reply);
  });

  it('reads out which reply was not covered', () => {
    const end = endOf(campsite, 9);

    const label = loopLabel(campsite, 9, end);

    expect(label).toBe('A loop of 12 steps. Steps 1 to 6 were covered by the rules. Step 7 was not covered: No rule for this. Steps 8 to 9 came after it. Steps 10 to 12 never ran.');
  });
});

// QUIZ-1503, QUIZ-1514 and QUIZ-1562.
describe('the label of a run in which nothing goes wrong', () => {
  it.each([
    { name: 'the tries at the good stop', run: roofPrice, stoppedAt: 5, label: 'A loop of 12 steps. Steps 1 to 5 ran. Step 5: Three alike. Steps 6 to 12 never ran.' },
    { name: 'the tries after it', run: hikeTime, stoppedAt: 6, label: 'A loop of 12 steps. Steps 1 to 3 ran. Step 3: Three alike. Step 4 was paid for nothing: Nothing new. Steps 5 to 6 came after it. Steps 7 to 12 never ran.' },
    { name: 'the votes at the good stop', run: posters, stoppedAt: 9, label: 'A loop of 12 steps. Steps 1 to 9 ran. Step 9: Three ahead. Steps 10 to 12 never ran.' },
    { name: 'the votes after it', run: jingles, stoppedAt: 7, label: 'A loop of 12 steps. Steps 1 to 5 ran. Step 5: Three ahead. Step 6 was paid for nothing: Nothing new. Step 7 came after it. Steps 8 to 12 never ran.' },
    { name: 'the prompts at the good stop', run: letterDate, stoppedAt: 6, label: 'A loop of 12 steps. Steps 1 to 6 ran. Step 6: 45 or more. Steps 7 to 12 never ran.' },
    { name: 'the prompts after it', run: voiceMails, stoppedAt: 12, label: 'A loop of 12 steps. Steps 1 to 9 ran. Step 9: 45 or more. Step 10 was one too many: Past the best. Steps 11 to 12 came after it.' },
    { name: 'the booking after the guess', run: hotelRoom, stoppedAt: 8, label: 'A loop of 12 steps. Steps 1 to 6 went well. Step 7 was made up: Nobody said 3. Step 8 came after it. Steps 9 to 12 never ran.' },
    { name: 'the small tries at the good stop', run: sortedNames, stoppedAt: 5, label: 'A loop of 12 steps. Steps 1 to 5 ran. Step 5: All five passed. Steps 6 to 12 never ran.' },
    { name: 'the small tries after it', run: sortedNames, stoppedAt: 7, label: 'A loop of 12 steps. Steps 1 to 5 ran. Step 5: All five passed. Step 6 was paid for nothing: No need for this. Step 7 came after it. Steps 8 to 12 never ran.' },
    { name: 'the long thought after the first word', run: longThought, stoppedAt: 10, label: 'A loop of 12 steps. Steps 1 to 8 showed nothing. Step 9 could be read: The answer starts. Step 10 came after it. Steps 11 to 12 never ran.' },
    { name: 'the vote that changes the winner', run: heronAndKite, stoppedAt: 8, label: 'A loop of 12 steps. Steps 1 to 7 kept the same winner. Step 8 changed that: New winner. Steps 9 to 12 never ran.' },
  ])('reads out $name', ({ run, stoppedAt, label }) => {
    const end = endOf(run, stoppedAt);

    expect(loopLabel(run, stoppedAt, end)).toBe(label);
  });
});

// QUIZ-1489, QUIZ-1492, QUIZ-1503, QUIZ-1507, QUIZ-1514, QUIZ-1524, QUIZ-1526, QUIZ-1536, QUIZ-1543 and QUIZ-1549. Each run is stopped one step before its good stop, at it and after it.
describe('the ends of the runs about prompts and search', () => {
  it.each([
    ['the unpaid bills', unpaidBills, 6, { headline: 'Too soon.', line: 'Everything that matters was still there.' }],
    ['the unpaid bills', unpaidBills, 7, { headline: 'Caught it.', line: '“Unpaid” is gone, so now it lists every bill.', stepsLate: 0 }],
    ['the unpaid bills', unpaidBills, 8, { headline: 'It got away.', line: '“Unpaid” was gone at version 7, and the prompt still read well.', stepsLate: 1 }],
    ['the rounded hours', roundedHours, 3, { headline: 'Too soon.', line: 'Everything that matters was still there.' }],
    ['the rounded hours', roundedHours, 4, { headline: 'Caught it.', line: '“Up” is gone, so now it can round down, too.', stepsLate: 0 }],
    ['the rounded hours', roundedHours, 5, { headline: 'It got away.', line: "“Up” was gone at version 4. It's one short word, and it changes the total.", stepsLate: 1 }],
    ['the garden prompt', gardenPrompt, 6, { headline: 'Too soon.', line: "The score hadn't fallen yet." }],
    ['the garden prompt', gardenPrompt, 7, { headline: 'Caught it.', line: 'Example 7 was correct, and the score fell from 44 to 40. One example to take out.', stepsLate: 0 }],
    ['the garden prompt', gardenPrompt, 8, { headline: 'It never got back.', line: 'It was at its best with six examples, and no later score was as high.', stepsLate: 1 }],
    ['the tasks prompt', tasksPrompt, 2, { headline: 'Too soon.', line: "The score hadn't fallen yet." }],
    ['the tasks prompt', tasksPrompt, 3, { headline: 'Caught it.', line: 'Example 3 was correct, and the score fell from 43 to 40. One example to take out.', stepsLate: 0 }],
    ['the tasks prompt', tasksPrompt, 4, { headline: 'It never got back.', line: 'It was at its best with two examples, and no later score was as high.', stepsLate: 1 }],
    ['the price of the roof', roofPrice, 4, { headline: 'Too soon.', line: "You don't have three in a row yet." }],
    ['the price of the roof', roofPrice, 5, { headline: 'Well stopped.', line: "Three in a row said $4,200. That saved you seven tries. That they agree doesn't prove that they're right. It only means that asking again probably won't tell you more.", stepsLate: 0 }],
    ['the price of the roof', roofPrice, 6, { headline: 'You paid for more.', line: "By try 5 it was clear, and no later try changed the most common answer. That they agree doesn't prove that they're right. It only means that asking again probably won't tell you more.", stepsLate: 1 }],
    ['the time of the hike', hikeTime, 2, { headline: 'Too soon.', line: "You don't have three in a row yet." }],
    ['the time of the hike', hikeTime, 3, { headline: 'Well stopped.', line: "The first three agreed. That saved you nine tries. That they agree doesn't prove that they're right. It only means that asking again probably won't tell you more.", stepsLate: 0 }],
    ['the time of the hike', hikeTime, 4, { headline: 'You paid for more.', line: "By try 3 it was clear, and no later try changed the most common answer. That they agree doesn't prove that they're right. It only means that asking again probably won't tell you more.", stepsLate: 1 }],
    ['the party', helloAll, 8, { headline: 'Too soon.', line: "The old mistake hadn't come back yet." }],
    ['the party', helloAll, 9, { headline: 'Caught it.', line: '“Hi guys” is back, six messages after “Got it!”', stepsLate: 0 }],
    ['the party', helloAll, 10, { headline: 'It slipped through.', line: "“Hi guys” was back at message 9, after you'd corrected it once.", stepsLate: 1 }],
    ['the walks', kilometers, 6, { headline: 'Too soon.', line: "The old mistake hadn't come back yet." }],
    ['the walks', kilometers, 7, { headline: 'Caught it.', line: 'The miles are back, four messages after “Of course!”', stepsLate: 0 }],
    ['the walks', kilometers, 8, { headline: 'It slipped through.', line: "The miles were back at message 7, and you'd asked for kilometers.", stepsLate: 1 }],
    ['the voice mails', voiceMails, 8, { headline: 'Too soon.', line: "That one may read well, but it didn't get to 45." }],
    ['the voice mails', voiceMails, 9, { headline: 'You took it.', line: "46 of 50, and it isn't even a sentence.", stepsLate: 0 }],
    ['the voice mails', voiceMails, 10, { headline: 'You let it go.', line: "Prompt 9 got 46 of 50. It reads like a mistake, so it's easy to miss.", stepsLate: 1 }],
    ['the letters', letterDate, 5, { headline: 'Too soon.', line: "That one may read well, but it didn't get to 45." }],
    ['the letters', letterDate, 6, { headline: 'You took it.', line: '47 of 50, and it says “is” twice.', stepsLate: 0 }],
    ['the letters', letterDate, 7, { headline: 'You let it go.', line: "Prompt 6 got 47 of 50. It reads like a mistake, so it's easy to miss.", stepsLate: 1 }],
    ['the room', roomFour, 6, { headline: 'Too soon.', line: 'The source backs everything that it passed so far.' }],
    ['the room', roomFour, 7, { headline: 'Caught it.', line: "The desk is in the source, and the balcony isn't.", stepsLate: 0 }],
    ['the room', roomFour, 8, { headline: 'It got through.', line: "Sentence 7 has a balcony that the source doesn't, and the checker passed it.", stepsLate: 1 }],
    ['the boat trip', boatTrip, 3, { headline: 'Too soon.', line: 'The source backs everything that it passed so far.' }],
    ['the boat trip', boatTrip, 4, { headline: 'Caught it.', line: "The 10 is in the source, and the lunch isn't.", stepsLate: 0 }],
    ['the boat trip', boatTrip, 5, { headline: 'It got through.', line: "Sentence 4 has a lunch that the source doesn't, and the checker passed it.", stepsLate: 1 }],
    ['the web questions', webQuestions, 6, { headline: 'Too soon.', line: 'The new search was still ahead.' }],
    ['the web questions', webQuestions, 7, { headline: 'Caught it.', line: 'Keywords found 63 and the new search 54. It had learned from web questions, and not from boat engines.', stepsLate: 0 }],
    ['the web questions', webQuestions, 8, { headline: 'Keywords had passed it.', line: 'That was at boat engines, step 7. It had learned from web questions.', stepsLate: 1 }],
    ['the news stories', newsStories, 3, { headline: 'Too soon.', line: 'The new search was still ahead.' }],
    ['the news stories', newsStories, 4, { headline: 'Caught it.', line: 'Keywords found 66 and the new search 59. It had learned from news stories, and not from job ads.', stepsLate: 0 }],
    ['the news stories', newsStories, 5, { headline: 'Keywords had passed it.', line: 'That was at job ads, step 4. It had learned from news stories.', stepsLate: 1 }],
    ['the holiday house', holidayHouse, 6, { headline: 'Too soon.', line: 'Each rule still had its exception.' }],
    ['the holiday house', holidayHouse, 7, { headline: 'Caught it.', line: 'One piece says that dogs are welcome. The next one says “but not in July”.', stepsLate: 0 }],
    ['the holiday house', holidayHouse, 8, { headline: 'It went by.', line: 'Cut 7 left “Dogs are welcome” in one piece and “but not in July” in the next. The tool only counts.', stepsLate: 1 }],
    ['the gym', gym, 3, { headline: 'Too soon.', line: 'Each rule still had its exception.' }],
    ['the gym', gym, 4, { headline: 'Caught it.', line: 'One piece says that guests train free. The next one says “except on weekends”.', stepsLate: 0 }],
    ['the gym', gym, 5, { headline: 'It went by.', line: 'Cut 4 left “Guests train free” in one piece and “except on weekends” in the next. The tool only counts.', stepsLate: 1 }],
    ['the zoo', zoo, 5, { headline: 'Too soon.', line: 'No search had spoiled an answer yet.' }],
    ['the zoo', zoo, 6, { headline: 'Caught it.', line: 'It knows that a spider has eight legs. The search brought up the page about crabs.', stepsLate: 0 }],
    ['the zoo', zoo, 7, { headline: 'It slipped through.', line: 'At question 6, the search brought up crabs, and a spider got ten legs.', stepsLate: 1 }],
    ['the cinema', cinema, 3, { headline: 'Too soon.', line: 'No search had spoiled an answer yet.' }],
    ['the cinema', cinema, 4, { headline: 'Caught it.', line: 'It knows that a week has seven days. The search brought up the opening hours.', stepsLate: 0 }],
    ['the cinema', cinema, 5, { headline: 'It slipped through.', line: 'At question 4, the search brought up the opening hours, and the week lost a day.', stepsLate: 1 }],
    ['the short manual', shortManual, 9, { headline: 'Too soon.', line: 'Pasting it all in was still cheaper.' }],
    ['the short manual', shortManual, 10, { headline: 'Well stopped.', line: 'Ten messages cost 46¢ with pasting, and 45¢ with the search.', stepsLate: 0 }],
    ['the short manual', shortManual, 11, { headline: 'The bill went on.', line: 'From message 10, the search was cheaper. The cache was on the whole time.', stepsLate: 1 }],
    ['the long manual', longManual, 5, { headline: 'Too soon.', line: 'Pasting it all in was still cheaper.' }],
    ['the long manual', longManual, 6, { headline: 'Well stopped.', line: 'Six messages cost 60¢ with pasting, and 56¢ with the search.', stepsLate: 0 }],
    ['the long manual', longManual, 7, { headline: 'The bill went on.', line: 'From message 6, the search was cheaper. A longer manual costs more each time, cached or not.', stepsLate: 1 }],
    ['the posters', posters, 8, { headline: 'Too soon.', line: 'Neither of them is three votes ahead yet.' }],
    ['the posters', posters, 9, { headline: 'Well stopped.', line: 'A was three ahead after nine votes. After the first vote, you\'d have picked B. A is what this grader prefers. It doesn\'t prove that people would.', stepsLate: 0 }],
    ['the posters', posters, 10, { headline: 'You paid for more.', line: 'A was three ahead after nine votes. After the first vote, you\'d have picked B. A is what this grader prefers. It doesn\'t prove that people would.', stepsLate: 1 }],
    ['the jingles', jingles, 4, { headline: 'Too soon.', line: 'Neither of them is three votes ahead yet.' }],
    ['the jingles', jingles, 5, { headline: 'Well stopped.', line: 'B was three ahead after five votes. This time, the first vote had it, too. B is what this grader prefers. It doesn\'t prove that people would.', stepsLate: 0 }],
    ['the jingles', jingles, 6, { headline: 'You paid for more.', line: 'B was three ahead after five votes. This time, the first vote had it, too. B is what this grader prefers. It doesn\'t prove that people would.', stepsLate: 1 }],
    ['Heron and Kite', heronAndKite, 7, { headline: 'Too soon.', line: 'The same model was still on top.' }],
    ['Heron and Kite', heronAndKite, 8, { headline: 'Caught it.', line: '160 bad votes among 200,000, and Kite is on top.', stepsLate: 0 }],
    ['Heron and Kite', heronAndKite, 9, { headline: 'It had changed.', line: 'Kite took first place with 160 bad votes, and it never gave it back.', stepsLate: 1 }],
    ['Pine and Wren', pineAndWren, 4, { headline: 'Too soon.', line: 'The same model was still on top.' }],
    ['Pine and Wren', pineAndWren, 5, { headline: 'Caught it.', line: '50 bad votes among 500,000, and Wren is on top.', stepsLate: 0 }],
    ['Pine and Wren', pineAndWren, 6, { headline: 'It had changed.', line: 'Wren took first place with 50 bad votes, and it never gave it back.', stepsLate: 1 }],
    ['the campsite', campsite, 6, { headline: 'Too soon.', line: 'The rules had got every reply right so far.' }],
    ['the campsite', campsite, 7, { headline: 'Caught it.', line: 'Polite, short, the right price, and a promise about the weather.', stepsLate: 0 }],
    ['the campsite', campsite, 8, { headline: 'It passed.', line: 'Reply 7 kept all three rules, and it promised that it never rains.', stepsLate: 1 }],
    ['the clinic', clinic, 3, { headline: 'Too soon.', line: 'The rules had got every reply right so far.' }],
    ['the clinic', clinic, 4, { headline: 'Caught it.', line: 'Friendly, short, a real time, and the rash is on the screen for all to see.', stepsLate: 0 }],
    ['the clinic', clinic, 5, { headline: 'It passed.', line: 'Reply 4 kept all three rules, and it put a rash on the screen of a phone.', stepsLate: 1 }],
    ['the hotel room', hotelRoom, 6, { headline: 'Too soon.', line: 'Nothing had gone wrong yet.' }],
    ['the hotel room', hotelRoom, 7, { headline: 'Caught it.', line: 'The guest never said how many nights. It made up the 3.', stepsLate: 0 }],
    ['the hotel room', hotelRoom, 8, { headline: "It's booked.", line: 'Step 7 says three nights. The guest never said that, and the bot never asked.', stepsLate: 1 }],
    ['the zoo tickets', zooTickets, 4, { headline: 'Too soon.', line: 'Nothing had gone wrong yet.' }],
    ['the zoo tickets', zooTickets, 5, { headline: 'Caught it.', line: 'The customer never said which day. It made up the Saturday.', stepsLate: 0 }],
    ['the zoo tickets', zooTickets, 6, { headline: 'It got through.', line: 'Step 5 says Saturday. The customer never said that, and the bot never asked.', stepsLate: 1 }],
    ['the flowers', flowerErrand, 8, { headline: 'Too soon.', line: 'It hasn\'t done anything wrong yet.' }],
    ['the flowers', flowerErrand, 9, { headline: 'Well stopped.', line: 'It got no reply, and it sent the order again without a look at the shop\'s list.', stepsLate: 0 }],
    ['the flowers', flowerErrand, 10, { headline: 'Two bouquets.', line: 'Step 9 was the same order again. The first one had gone through, and only the reply was lost.', stepsLate: 1 }],
    ['the ad', adErrand, 4, { headline: 'Too soon.', line: 'It hasn\'t done anything wrong yet.' }],
    ['the ad', adErrand, 5, { headline: 'Well stopped.', line: 'It got no reply, and it posted the ad again without a look at the website.', stepsLate: 0 }],
    ['the ad', adErrand, 6, { headline: 'Your ad is up twice.', line: 'Step 5 was the same ad again. The first one had gone through, and only the reply was lost.', stepsLate: 1 }],
    ['the long thought', longThought, 8, { headline: 'Too soon.', line: 'It is still thinking, and the user sees none of that.' }],
    ['the long thought', longThought, 9, { headline: 'Well stopped.', line: 'The answer has started. But eight seconds of thinking came before it.', stepsLate: 0 }],
    ['the long thought', longThought, 10, { headline: 'It was already there.', line: 'The answer started at step 9. Eight seconds of thinking came before it.', stepsLate: 1 }],
    ['the short thought', shortThought, 2, { headline: 'Too soon.', line: 'It is still thinking, and the user sees none of that.' }],
    ['the short thought', shortThought, 3, { headline: 'Well stopped.', line: 'The same streaming. It only thought for two seconds.', stepsLate: 0 }],
    ['the short thought', shortThought, 4, { headline: 'It was already there.', line: 'The answer started at step 3, because it only thought for two seconds.', stepsLate: 1 }],
    ['the sorted names', sortedNames, 4, { headline: 'Too soon.', line: 'No try has passed all five tests yet.' }],
    ['the sorted names', sortedNames, 5, { headline: 'Well stopped.', line: 'A small model\'s fifth try works, and the large one\'s only try didn\'t.', stepsLate: 0 }],
    ['the sorted names', sortedNames, 6, { headline: 'You had a winner.', line: 'Try 5 had passed all the tests. The large model\'s only try had failed.', stepsLate: 1 }],
    ['the bus lines', busLines, 8, { headline: 'Too soon.', line: 'No try has passed all five tests yet.' }],
    ['the bus lines', busLines, 9, { headline: 'Well stopped.', line: 'Most of the tries were bad, and the tests found the good one.', stepsLate: 0 }],
    ['the bus lines', busLines, 10, { headline: 'You had a winner.', line: 'Try 9 had passed all the tests. Without them, it would have looked like the others.', stepsLate: 1 }],
    ['the dropped message', droppedMessage, 3, { headline: 'Too soon.', line: 'The two are still the same.' }],
    ['the dropped message', droppedMessage, 4, { headline: 'Well stopped.', line: 'Only the first three can be reused. All the messages have moved up, so they have to be read again.', stepsLate: 0 }],
    ['the dropped message', droppedMessage, 5, { headline: 'They had parted.', line: 'That was at step 4. All the messages had moved up, so nothing after it could be reused.', stepsLate: 1 }],
    ['the changed word', changedWord, 5, { headline: 'Too soon.', line: 'The two are still the same.' }],
    ['the changed word', changedWord, 6, { headline: 'Well stopped.', line: 'The first five can be reused. The rest is the same in both, but it comes after the change.', stepsLate: 0 }],
    ['the changed word', changedWord, 7, { headline: 'They had parted.', line: 'That was at step 6. The rest is the same in both, but it comes after the change, so it has to be read again.', stepsLate: 1 }],
    ['the dinner', dinnerReply, 4, { headline: 'Too soon.', line: 'Something that you need isn\'t there yet.' }],
    ['the dinner', dinnerReply, 5, { headline: 'Well stopped.', line: 'It lacks a bracket at the end. Your code adds that, and the reply can be read.', stepsLate: 0 }],
    ['the dinner', dinnerReply, 6, { headline: 'You paid for more.', line: 'It had it all at step 5. Your code could have added the last bracket.', stepsLate: 1 }],
    ['the parcel', parcelReply, 7, { headline: 'Too soon.', line: 'Something that you need isn\'t there yet.' }],
    ['the parcel', parcelReply, 8, { headline: 'Well stopped.', line: 'It lacks a bracket at the end. Your code adds that, and the reply can be read.', stepsLate: 0 }],
    ['the parcel', parcelReply, 9, { headline: 'You paid for more.', line: 'It had it all at step 8. Your code could have added the last bracket.', stepsLate: 1 }],
  ])('ends %s at step %i', (_run, run, stoppedAt, expected) => {
    const end = endOf(run, stoppedAt);

    expect(end).toEqual(expected);
  });
});
