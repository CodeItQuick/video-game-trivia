"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz762Lessons = exports.whereReasoningModelsBreak = exports.howLongToLetItThink = exports.quiz761Lessons = exports.biggerIsNotBetterAtEverything = exports.abilitiesThatSeemToJump = exports.theSameNameADifferentModel = exports.quiz760Lessons = exports.debatingModels = exports.whatMakesAModelGiveWay = exports.pushbackAcrossTurns = exports.quiz759Lessons = exports.whereAgreementComesFrom = exports.checkingItsOwnWork = exports.betterSignalsOfConfidence = exports.quiz758Lessons = exports.probabilitiesOrWords = exports.howSureAModelSaysItIs = exports.whatTheReaderBelieves = exports.quiz757Lessons = exports.referencesThatDoNotExist = exports.sayingIDoNotKnow = exports.apisYourProjectDoesNotHave = exports.quiz756Lessons = exports.codeForAnOldApi = exports.packagesThatDoNotExist = exports.memorizedOrGeneralized = exports.quiz755Lessons = exports.aIsBButNotBIsA = exports.howOftenAFactWasSeen = exports.likelyTextOverRightText = exports.quiz754Lessons = exports.howTextBecomesTokens = exports.choosingEachToken = exports.manyAttemptsAndAWayToPick = exports.quiz753Lessons = exports.oneRunIsOneDraw = exports.temperatureZeroStillVaries = exports.whatTemperatureChanges = void 0;
// The lessons of How LLMs Work, in ten batches (E53). The plan is
// docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md.
// ---- QUIZ-753: lessons 1 to 3, Sampling & Reproducibility. ----
exports.whatTemperatureChanges = {
    id: 'what-temperature-changes',
    area: 'llm_fundamentals',
    title: 'What temperature changes',
    claimIds: ['llm_fundamentals-06', 'llm_fundamentals-07', 'llm_fundamentals-41', 'llm_fundamentals-61'],
    bet: { saidIn: 'Said in a code review', belief: 'Turn the temperature down and it gets smarter.' },
    play: {
        toy: 'temperature',
        study: 'In 2024, nine models took multiple-choice problems at temperatures from 0 to 1. Their accuracy didn\'t change significantly.',
        claimId: 'llm_fundamentals-06',
        note: 'The dial is a toy. The study is real.',
    },
    decide: {
        who: 'Sam',
        ask: 'The nightly job writes a script and runs it. It\'s at 1.2, and 6 of the last 10 crashed. Do I turn it down?',
        job: {
            title: 'The nightly script',
            unit: 'scripts ran',
            before: { label: 'At 1.2', good: 4 },
            after: { label: 'At 0.2', good: 9 },
        },
        options: [
            {
                text: 'Leave it. Temperature didn\'t change the exam score.',
                reply: 'I left it at 1.2, and another six crashed last night. An exam answer is one pick. A script is hundreds of them, and one odd one breaks it.',
            },
            {
                text: 'Turn it down, then run it again.',
                reply: 'It\'s at 0.2 now, and 9 of 10 ran. I\'d have said it got smarter.',
                right: true,
            },
            {
                text: 'Turn it up, so the model thinks harder.',
                reply: 'At 1.5, nine crashed. It didn\'t think harder. It just picked stranger words.',
            },
        ],
        walkedIn: 'Low means smarter.',
        leaving: 'Low means steadier. Use it where one odd pick breaks things.',
    },
    boss: {
        belief: 'Low means smarter.',
        leaving: 'Low means steadier. Use it where one odd pick breaks things.',
        excuses: ['Everybody sets it to 0.', 'It felt smarter to me.', 'A senior told me once.'],
    },
    prove: ['llm_fundamentals-06', 'llm_fundamentals-07', 'llm_fundamentals-41'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.temperatureZeroStillVaries = {
    id: 'temperature-zero-still-varies',
    area: 'llm_fundamentals',
    title: 'The same question, twice',
    claimIds: ['llm_fundamentals-08', 'llm_fundamentals-57', 'llm_fundamentals-62', 'llm_fundamentals-09'],
    bet: { saidIn: 'Said about temperature 0', belief: 'It\'s at zero, so it\'ll say the same thing every time.' },
    play: {
        toy: 'stop-the-run',
        study: 'Three studies from 2023 to 2026 sent models the same request again and again at temperature 0. The answers varied less, but they still varied.',
        claimId: 'llm_fundamentals-08',
        note: 'The answers here are made up. The studies are real.',
    },
    decide: {
        who: 'Greta',
        ask: 'When a customer complains about our bot, I ask it the same thing again at zero to see what they got. 4 of 10 times, it doesn\'t match. What do I do?',
        job: {
            title: 'Ten complaints',
            unit: 'had the exact answer',
            before: { label: 'Asked again at zero', good: 6 },
            after: { label: 'Saved when it was sent', good: 9 },
        },
        options: [
            {
                text: 'Save each answer when the bot sends it.',
                reply: 'Now I open the answer that the customer got. 9 of 10 were there, and the tenth was from before we saved them.',
                right: true,
            },
            {
                text: 'Give it a fixed seed, so that it repeats itself.',
                reply: 'It still doesn\'t repeat itself every time. 4 of 10 still don\'t match.',
            },
            {
                text: 'Ask three times, and take the answer that comes up most.',
                reply: 'All three often agree with each other. 4 of 10 still don\'t match what the customer got.',
            },
        ],
        walkedIn: 'Zero means the same answer every time.',
        leaving: 'Zero makes it steadier, not identical. Save any answer that you\'ll need again.',
    },
    boss: {
        belief: 'Zero means the same answer every time.',
        leaving: 'Zero makes it steadier, not identical. Save any answer that you\'ll need again.',
        excuses: ['But zero means zero.', 'It passed all week.', 'Nobody changed a line.'],
    },
    prove: ['llm_fundamentals-62', 'llm_fundamentals-08'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.oneRunIsOneDraw = {
    id: 'one-run-is-one-draw',
    area: 'llm_fundamentals',
    title: 'It passed the first time',
    claimIds: ['llm_fundamentals-10', 'llm_fundamentals-59', 'llm_fundamentals-60'],
    bet: { saidIn: 'Said after one good try', belief: 'It passed on the first try, so it can do this.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2023, ChatGPT got 829 coding tasks from three sets, more than once each, at its default settings. On 48 to 76% of them, depending on the set, no two tries had the same test results.',
        claimId: 'llm_fundamentals-10',
        note: 'Nothing here is made up. The study is about ChatGPT in 2023, so your model will have other numbers.',
    },
    decide: {
        who: 'Felix',
        ask: 'I tried two prompts for our recipe page, once each. The new one won, so I switched. Now 5 of 10 recipes are missing a step. How do I pick the better one?',
        job: {
            title: 'Ten recipes',
            unit: 'had every step',
            before: { label: 'The prompt that won once', good: 5 },
            after: { label: 'The prompt that won most often', good: 9 },
        },
        options: [
            {
                text: 'Try each one once more, and keep the winner.',
                reply: 'The new one won again, so I kept it. 5 of 10 recipes are still missing a step.',
            },
            {
                text: 'Read both prompts, and keep the clearer one.',
                reply: 'The new one is clearer, so I kept it. 5 of 10 recipes are still missing a step.',
            },
            {
                text: 'Run each one ten times, and count.',
                reply: 'The old one won by a lot. It just had one bad try. I switched back, and 9 of 10 recipes have every step.',
                right: true,
            },
        ],
        walkedIn: 'One run tells you how good it is.',
        leaving: 'One run is one draw. Run it a few times before you decide.',
    },
    boss: {
        belief: 'One run tells you how good it is.',
        leaving: 'One run is one draw. Run it a few times before you decide.',
        excuses: ['The demo went great.', 'I saw it work. Once.', 'Who has time for two runs?'],
    },
    prove: ['llm_fundamentals-10', 'llm_fundamentals-60'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz753Lessons = [exports.whatTemperatureChanges, exports.temperatureZeroStillVaries, exports.oneRunIsOneDraw];
// ---- QUIZ-754: lessons 4 and 5, Sampling & Reproducibility, and lesson 6, Tokens & Training. ----
exports.manyAttemptsAndAWayToPick = {
    id: 'many-attempts-and-a-way-to-pick',
    area: 'llm_fundamentals',
    title: 'One more try',
    claimIds: ['llm_fundamentals-11', 'llm_fundamentals-116', 'llm_fundamentals-75', 'llm_fundamentals-76'],
    bet: { saidIn: 'Said after a failed try', belief: 'One try isn\'t enough? Give it a hundred. That\'s all it takes.' },
    play: {
        toy: 'shield',
        study: 'In 2021, a model called Codex solved 28.8% of a set of coding problems with one try. With 100 tries, and tests to find one that works, it solved 70.2%.',
        claimId: 'llm_fundamentals-11',
        note: 'The first and the last round use the numbers of the study. The round in the middle is made up.',
    },
    decide: {
        who: 'Ines',
        ask: 'The AI plans the shifts for our café. I ask for ten plans and take the last one, but 6 of 10 weeks still break a rule about days off. Do I ask for more?',
        job: {
            title: 'Ten weeks of shifts',
            unit: 'kept every rule',
            before: { label: 'Ten plans, and I take the last', good: 4 },
            after: { label: 'Ten plans, and the rules pick', good: 9 },
        },
        options: [
            {
                text: 'Yes. Ask for fifty, and take the last one.',
                reply: 'That took all morning. 6 of 10 weeks still break a rule.',
            },
            {
                text: 'No. Check each plan against the rules, and keep one that passes.',
                reply: '9 of 10 weeks are fine now. In the tenth, no plan passed, so I did that one by hand.',
                right: true,
            },
            {
                text: 'No. Ask it which of the ten plans it likes best.',
                reply: 'It liked one with nobody in on Sunday. 6 of 10 weeks still break a rule.',
            },
        ],
        walkedIn: 'More tries are all it takes.',
        leaving: 'More tries aren\'t enough. You need a way to pick the good one.',
    },
    boss: {
        belief: 'More tries are all it takes.',
        leaving: 'More tries aren\'t enough. You need a way to pick the good one.',
        excuses: ['Twenty more. I can feel it.', 'It was so close last time.', 'Ten of them said the same thing.'],
    },
    prove: ['llm_fundamentals-11', 'llm_fundamentals-116', 'llm_fundamentals-75'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.choosingEachToken = {
    id: 'choosing-each-token',
    area: 'llm_fundamentals',
    title: 'Was it sure of that line?',
    claimIds: ['llm_fundamentals-115', 'llm_fundamentals-118', 'llm_fundamentals-120', 'llm_fundamentals-119'],
    bet: { saidIn: 'Said about generated code', belief: 'It wrote that straight out, so it was sure.' },
    play: {
        toy: 'move-the-lens',
        study: 'In a 2023 study of models that write code, most of the doubt was about a few tokens at the start of a block.',
        claimId: 'llm_fundamentals-120',
        note: 'The scripts and the percentages are made up. The study is real.',
    },
    decide: {
        who: 'Pavel',
        ask: 'The AI wrote our sales report script ten times. 6 of 10 load the whole file at once and run out of memory. The others go line by line. How do I get that every time?',
        job: {
            title: 'Ten report scripts',
            unit: 'ran to the end',
            before: { label: 'It chose how to start', good: 4 },
            after: { label: 'We wrote the first line of the loop', good: 9 },
        },
        options: [
            {
                text: 'Turn the temperature down, so that it stops guessing.',
                reply: 'They\'re nearly all the same now. 8 of 10 load the whole file.',
            },
            {
                text: 'Turn the temperature up, so that it looks at more ways.',
                reply: 'It found some new ways. Two of them didn\'t even start, and five still ran out of memory.',
            },
            {
                text: 'Write the first line of the loop, and let it go on from there.',
                reply: '9 of 10 ran. I made the one hard choice, and it did the rest. The tenth had the wrong column name.',
                right: true,
            },
        ],
        walkedIn: 'It was sure of every line.',
        leaving: 'In code, a lot of the doubt sits where a block starts. Make that choice yourself.',
    },
    boss: {
        belief: 'It was sure of every line.',
        leaving: 'In code, a lot of the doubt sits where a block starts. Make that choice yourself.',
        excuses: ['It didn\'t stop once.', 'I saw no question mark.', 'It even wrote a comment.'],
    },
    prove: ['llm_fundamentals-120'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howTextBecomesTokens = {
    id: 'how-text-becomes-tokens',
    area: 'llm_fundamentals',
    title: 'Can it count letters?',
    claimIds: ['llm_fundamentals-12', 'llm_fundamentals-13', 'llm_fundamentals-14', 'llm_fundamentals-15'],
    bet: { saidIn: 'Said about a silly mistake', belief: 'It miscounts letters because of its tokens. That\'s the whole story.' },
    play: {
        toy: 'move-the-lens',
        study: 'Two sets of tests from 2025 and 2026 looked at how models miscount letters. The mistakes went with how hard the count is, as in a long word or with a letter that repeats, more than with how common the word or its tokens are.',
        claimId: 'llm_fundamentals-14',
        note: 'The counts here are made up. The studies are real.',
    },
    decide: {
        who: 'Iris',
        ask: 'The AI counts the letters for each shop sign, so that I can order them. I already put a space between the letters, and 5 of 10 orders still come up short. What now?',
        job: {
            title: 'Ten shop signs',
            unit: 'had enough letters',
            before: { label: 'Counted in one go', good: 5 },
            after: { label: 'Numbered one by one', good: 9 },
        },
        options: [
            {
                text: 'Have it write the letters in a list and number each one.',
                reply: 'Now I can see it count. 9 of 10 signs had enough letters, and on the tenth I had the name wrong.',
                right: true,
            },
            {
                text: 'Put a dash between the letters, so that each one stands alone.',
                reply: 'They already stood alone. 5 of 10 orders are still short.',
            },
            {
                text: 'Ask for the count three times, and take the one that comes up most.',
                reply: 'On the long names it gave me the same wrong number three times. 5 of 10 are still short.',
            },
        ],
        walkedIn: 'It\'s all the tokens.',
        leaving: 'A letter that repeats is hard to count, too. Make it number them one by one.',
    },
    boss: {
        belief: 'It\'s all the tokens.',
        leaving: 'A letter that repeats is hard to count, too. Make it number them one by one.',
        excuses: ['It only sees chunks.', 'Everybody knows that.', 'Blame the tokens!'],
    },
    prove: ['llm_fundamentals-14'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz754Lessons = [exports.manyAttemptsAndAWayToPick, exports.choosingEachToken, exports.howTextBecomesTokens];
// ---- QUIZ-755: lessons 7 to 9, Tokens & Training. ----
exports.likelyTextOverRightText = {
    id: 'likely-text-over-right-text',
    area: 'llm_fundamentals',
    title: 'One simple rule',
    claimIds: ['llm_fundamentals-40', 'llm_fundamentals-103', 'llm_fundamentals-70'],
    bet: { saidIn: 'Said about an easy job', belief: 'It\'s a simple rule. It\'ll get that right every time.' },
    play: {
        toy: 'stop-the-run',
        study: 'In 2024, GPT-4 decoded messages in a simple cipher. It was right 51% of the time when the answer was a common sentence, and 13% when it was an unusual one.',
        claimId: 'llm_fundamentals-40',
        note: 'The messages here are made up. The study is real.',
    },
    decide: {
        who: 'Theo',
        ask: 'The AI moves the surname to the front on our guest lists. It was perfect on the ten names that I tried. Now 5 of 10 lists have a rare name changed into a common one. What do I do?',
        job: {
            title: 'Ten guest lists',
            unit: 'kept every name',
            before: { label: 'The AI moves the names', good: 5 },
            after: { label: 'A script moves them', good: 9 },
        },
        options: [
            {
                text: 'Explain the rule again, with more examples.',
                reply: 'It knew the rule. It still turned Mr. Smitt into Mr. Smith, and 5 of 10 lists are wrong.',
            },
            {
                text: 'Ask it to read each list again before it sends it.',
                reply: 'It said that the names looked fine. They did. 5 of 10 lists are still wrong.',
            },
            {
                text: 'Let a small script move the names.',
                reply: 'The script does the same thing to each name, odd or not. 9 of 10 lists are right, and the tenth had a name missing from the start.',
                right: true,
            },
        ],
        walkedIn: 'A simple rule works every time.',
        leaving: 'It leans toward what sounds likely. Try a rule on odd text before you trust it.',
    },
    boss: {
        belief: 'A simple rule works every time.',
        leaving: 'It leans toward what sounds likely. Try a rule on odd text before you trust it.',
        excuses: ['A child could do this.', 'It did the first ten right.', 'Who talks like that, anyway?'],
    },
    prove: ['llm_fundamentals-40'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howOftenAFactWasSeen = {
    id: 'how-often-a-fact-was-seen',
    area: 'llm_fundamentals',
    title: 'Does it know your library?',
    claimIds: ['llm_fundamentals-100', 'llm_fundamentals-102', 'llm_fundamentals-101', 'llm_fundamentals-106'],
    bet: { saidIn: 'Said about an in-house library', belief: 'It read the whole internet, so it knows our library.' },
    play: {
        toy: 'temperature',
        study: 'In studies from 2022 to 2025, the fewer training documents mentioned a fact, the worse models did on questions about it.',
        claimId: 'llm_fundamentals-100',
        note: 'The dial is a toy. The studies are real.',
    },
    decide: {
        who: 'Jonas',
        ask: 'The AI keeps calling functions that our date library doesn\'t have. The code is public, so it must have read it. What do I do?',
        job: {
            title: 'Ten calls to our library',
            unit: 'worked',
            before: { label: 'From memory', good: 3 },
            after: { label: 'With our docs in the prompt', good: 8 },
        },
        options: [
            {
                text: 'Remind it that the code is public, and ask again.',
                reply: 'It said sorry, and called another function that we don\'t have.',
            },
            {
                text: 'Move to the largest model. It has read even more.',
                reply: 'It\'s great with the famous libraries. With ours, 6 of 10 calls still failed.',
            },
            {
                text: 'Put our docs in the prompt, and ask again.',
                reply: '8 of 10 worked. Now it reads our page, and doesn\'t have to remember it. I still run each call.',
                right: true,
            },
        ],
        walkedIn: 'It knows our library.',
        leaving: 'If few pages mention it, don\'t count on the model\'s memory. Give it the docs.',
    },
    boss: {
        belief: 'It knows our library.',
        leaving: 'If few pages mention it, don\'t count on the model\'s memory. Give it the docs.',
        excuses: ['It\'s all on GitHub.', 'It read everything. Everything!', 'That function should exist.'],
    },
    prove: ['llm_fundamentals-100', 'llm_fundamentals-101'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.aIsBButNotBIsA = {
    id: 'a-is-b-but-not-b-is-a',
    area: 'llm_fundamentals',
    title: 'Ask it the other way round',
    claimIds: ['llm_fundamentals-97', 'llm_fundamentals-99', 'llm_fundamentals-98'],
    bet: { saidIn: 'Said after a right answer', belief: 'It knows the fact, so I can ask it either way round.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2023, GPT-4 named a celebrity\'s parent 79% of the time. Given the parent, it named the celebrity 33% of the time.',
        claimId: 'llm_fundamentals-97',
        note: 'These are the numbers of the study.',
    },
    decide: {
        who: 'Yusuf',
        ask: 'We trained a model on our phone list. Give it a name and it knows the number. Give it a number and it gets the name wrong 7 times out of 10. What do we do?',
        job: {
            title: 'Ten phone numbers',
            unit: 'got the right name',
            before: { label: 'From memory', good: 3 },
            after: { label: 'With the list in the prompt', good: 9 },
        },
        options: [
            {
                text: 'Train it on the same list for twice as long.',
                reply: 'It knows every number by heart now. From number to name, 7 of 10 are still wrong.',
            },
            {
                text: 'Put the list in the prompt, and ask it there.',
                reply: 'It reads the line and gives me the name. 9 of 10 were right, and the tenth has left the company.',
                right: true,
            },
            {
                text: 'Train a bigger model on the same list.',
                reply: 'It cost more, and it learned the list in the same direction. 7 of 10 are still wrong.',
            },
        ],
        walkedIn: 'It knows it either way round.',
        leaving: 'It may know a fact from one side only. To ask from the other side, give it the text.',
    },
    boss: {
        belief: 'It knows it either way round.',
        leaving: 'It may know a fact from one side only. To ask from the other side, give it the text.',
        excuses: ['It\'s the same fact!', 'It knew that a minute ago.', 'Just turn the question around.'],
    },
    prove: ['llm_fundamentals-97', 'llm_fundamentals-99', 'llm_fundamentals-98'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz755Lessons = [exports.likelyTextOverRightText, exports.howOftenAFactWasSeen, exports.aIsBButNotBIsA];
// ---- QUIZ-756: lesson 10, Tokens & Training, and lessons 11 and 12, Hallucination & Fabrication. ----
exports.memorizedOrGeneralized = {
    id: 'memorized-or-generalized',
    area: 'llm_fundamentals',
    title: 'In its own words?',
    claimIds: ['llm_fundamentals-104', 'llm_fundamentals-105', 'llm_fundamentals-107'],
    bet: { saidIn: 'Said before a launch', belief: 'We tested it, and it doesn\'t copy its training data.' },
    play: {
        toy: 'shield',
        study: 'In 2022, a study of several model families found that they repeat more of their training text word for word when the prompt holds more of it. Larger models repeat more, too.',
        claimId: 'llm_fundamentals-104',
        note: 'The counts here are made up. The study is real.',
    },
    decide: {
        who: 'Clara',
        ask: 'Our model helps cooks write recipes. I gave it ten titles from a famous cookbook, and it copied nothing. But cooks paste in half a page, and then 4 of 10 come out of that book. What now?',
        job: {
            title: 'Ten cooks',
            unit: 'got new words',
            before: { label: 'Tested with titles', good: 6 },
            after: { label: 'Tested with half a page', good: 9 },
        },
        options: [
            {
                text: 'Test it with half a page, and hold back what matches the book.',
                reply: 'We caught three before a cook saw them. 9 of 10 are new. The tenth was a list of spices from the book, and it got through.',
                right: true,
            },
            {
                text: 'Test it with more titles, so that we can be sure.',
                reply: 'I tried a hundred titles, and it copied nothing. For the cooks, 4 of 10 still come out of the book.',
            },
            {
                text: 'Tell it in the prompt that it mustn\'t copy.',
                reply: 'It said that it wouldn\'t. 4 of 10 still come out of the book.',
            },
        ],
        walkedIn: 'We tested it. It doesn\'t copy.',
        leaving: 'Test it with as much text as people will paste. More text brings out more of it.',
    },
    boss: {
        belief: 'We tested it. It doesn\'t copy.',
        leaving: 'Test it with as much text as people will paste. More text brings out more of it.',
        excuses: ['The test was green.', 'It said that it wrote it itself.', 'We checked last year!'],
    },
    prove: ['llm_fundamentals-104'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.packagesThatDoNotExist = {
    id: 'packages-that-do-not-exist',
    area: 'llm_fundamentals',
    title: 'Is that package real?',
    claimIds: ['llm_fundamentals-16', 'llm_fundamentals-17', 'llm_fundamentals-21', 'llm_fundamentals-20', 'llm_fundamentals-19', 'llm_fundamentals-18'],
    bet: { saidIn: 'Said before an install', belief: 'If that package didn\'t exist, the model wouldn\'t suggest it.' },
    play: {
        toy: 'move-the-lens',
        study: 'Five models from late 2025 and early 2026 still made up package names, at rates of 4.6 to 6.1%. All five made up 127 of the same names.',
        claimId: 'llm_fundamentals-17',
        note: 'The lists are made up. The study is from 2026.',
    },
    decide: {
        who: 'Ana',
        ask: 'The AI picks the packages for our small tools. 4 of the last 10 installs failed, because a package didn\'t exist. How do I stop that?',
        job: {
            title: 'Ten small tools',
            unit: 'installed',
            before: { label: 'Names straight from the AI', good: 6 },
            after: { label: 'Each name looked up first', good: 9 },
        },
        options: [
            {
                text: 'Look up each name on the registry before the install.',
                reply: 'It caught three made-up names this week. 9 of 10 installed, and the tenth was my own typo.',
                right: true,
            },
            {
                text: 'Ask a second model whether the packages are real.',
                reply: 'It said yes to all of them, and four more installs failed. It makes up some of the same names.',
            },
            {
                text: 'Move to this year\'s model. It won\'t make up names.',
                reply: 'Its code is better. Three installs still failed on packages that nobody ever published.',
            },
        ],
        walkedIn: 'It wouldn\'t suggest a fake.',
        leaving: 'A name that sounds right proves nothing. Look it up before you install it.',
    },
    boss: {
        belief: 'It wouldn\'t suggest a fake.',
        leaving: 'A name that sounds right proves nothing. Look it up before you install it.',
        excuses: ['It sounds like a real one.', 'It even came with an example.', 'My other AI knows it too.'],
    },
    prove: ['llm_fundamentals-16', 'llm_fundamentals-17', 'llm_fundamentals-19'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.codeForAnOldApi = {
    id: 'code-for-an-old-api',
    area: 'llm_fundamentals',
    title: 'Which version is that?',
    claimIds: ['llm_fundamentals-79', 'llm_fundamentals-80', 'llm_fundamentals-81', 'llm_fundamentals-78', 'llm_fundamentals-77', 'llm_fundamentals-85'],
    bet: { saidIn: 'Said after an update', belief: 'Tell it our version number and it\'ll use the new calls.' },
    play: {
        toy: 'shield',
        study: 'In 2026, models wrote code for several versions of popular Python libraries. Naming the version in the prompt gave no benefit. The right documentation did.',
        claimId: 'llm_fundamentals-78',
        note: 'The counts here are made up. The study is real.',
    },
    decide: {
        who: 'Noor',
        ask: 'The AI writes scripts for our map tool, which has just moved to version 5. I put “version 5” in the prompt, and 6 of 10 scripts still crash on an old call. What do I write?',
        job: {
            title: 'Ten map scripts',
            unit: 'ran',
            before: { label: 'Told it “version 5”', good: 4 },
            after: { label: 'Gave it the docs', good: 9 },
        },
        options: [
            {
                text: 'Write “version 5 only, never version 4” in capitals.',
                reply: 'It agreed, in capitals. 6 of 10 scripts still crash on an old call.',
            },
            {
                text: 'Switch to this month\'s model. It\'ll know version 5.',
                reply: 'Most of the code it learned from is still version 4. 6 of 10 scripts still crash.',
            },
            {
                text: 'Paste in the version 5 docs for the calls that I need.',
                reply: '9 of 10 scripts ran. The tenth had one old call left, and I saw it when I ran it.',
                right: true,
            },
        ],
        walkedIn: 'It only needs the version number.',
        leaving: 'A version number doesn\'t show it the new calls. Paste in the docs, and run the code.',
    },
    boss: {
        belief: 'It only needs the version number.',
        leaving: 'A version number doesn\'t show it the new calls. Paste in the docs, and run the code.',
        excuses: ['I told it the version. Twice.', 'It said “Sure, version 5!”', 'It\'s the newest model there is.'],
    },
    prove: ['llm_fundamentals-79', 'llm_fundamentals-78', 'llm_fundamentals-77'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz756Lessons = [exports.memorizedOrGeneralized, exports.packagesThatDoNotExist, exports.codeForAnOldApi];
// ---- QUIZ-757: lessons 13 to 15, Hallucination & Fabrication. ----
exports.apisYourProjectDoesNotHave = {
    id: 'apis-your-project-does-not-have',
    area: 'llm_fundamentals',
    title: 'Will the file run?',
    claimIds: ['llm_fundamentals-82', 'llm_fundamentals-83', 'llm_fundamentals-84'],
    bet: { saidIn: 'Said after a quick look', belief: 'It gets nearly every call right, so nearly every file is fine.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In a 2026 study, 84 of 100 AI-written files that use libraries had at least one mistake with a library, such as a wrong import path, an invented library or an old call.',
        claimId: 'llm_fundamentals-82',
        note: 'This is the number of the study. 100 files is a small sample.',
    },
    decide: {
        who: 'Kofi',
        ask: 'The AI writes scripts for our label printer. I read a few calls in each one, and they look fine. But 7 of 10 scripts crash on a call that the library doesn\'t have. How do I catch that?',
        job: {
            title: 'Ten label scripts',
            unit: 'ran',
            before: { label: 'Read a few calls', good: 3 },
            after: { label: 'A tool checks every call', good: 9 },
        },
        options: [
            {
                text: 'Have a tool compare every call with the installed library.',
                reply: 'It found the bad calls in six scripts before I ran them. 9 of 10 ran, and it missed one call in the tenth.',
                right: true,
            },
            {
                text: 'Fix the call that crashed. The rest will be fine.',
                reply: 'I fixed it, and the next call crashed. 7 of 10 scripts still stop somewhere.',
            },
            {
                text: 'Check that every library in it is real.',
                reply: 'They are all real. The calls to them are not, and 7 of 10 scripts still crash.',
            },
        ],
        walkedIn: 'Nearly every call is right, so the file is fine.',
        leaving: 'One wrong call spoils a file. Check every call, not a few.',
    },
    boss: {
        belief: 'Nearly every call is right, so the file is fine.',
        leaving: 'One wrong call spoils a file. Check every call, not a few.',
        excuses: ['I read three lines. Perfect.', 'It\'s only one tiny mistake.', 'It looks like our other files.'],
    },
    prove: ['llm_fundamentals-82'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.sayingIDoNotKnow = {
    id: 'saying-i-do-not-know',
    area: 'llm_fundamentals',
    title: 'When it doesn\'t know',
    claimIds: ['llm_fundamentals-91', 'llm_fundamentals-92', 'llm_fundamentals-94', 'llm_fundamentals-93', 'llm_fundamentals-95', 'llm_fundamentals-96'],
    bet: { saidIn: 'Said before a launch', belief: 'If it didn\'t know, it would say so.' },
    play: {
        toy: 'shield',
        study: 'In 2025, leading models almost never said that they didn\'t know, even when a warning promised severe penalties.',
        claimId: 'llm_fundamentals-91',
        note: 'The questions and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Omar',
        ask: 'Our help bot made up a delivery date again. The prompt already tells it to admit when it doesn\'t know. What do I change?',
        job: {
            title: 'Ten questions with no answer on file',
            unit: 'handled right',
            before: { label: 'Told to admit it', good: 2 },
            after: { label: 'Unsure answers held back', good: 6 },
        },
        options: [
            {
                text: 'Warn it that one more wrong answer costs us the customer.',
                reply: 'It sounds more worried now. It still made up an answer to 8 of 10.',
            },
            {
                text: 'Measure how unsure it is, and hold back the shaky answers.',
                reply: '6 of 10 went to a person. The other four still got a made-up answer, because the bot didn\'t look unsure.',
                right: true,
            },
            {
                text: 'Move to the larger model. It knows when it\'s out of its depth.',
                reply: 'It knows more about our products. Ask it something that nobody wrote down, and it still makes up 8 of 10.',
            },
        ],
        walkedIn: 'It would say so.',
        leaving: 'It rarely tells you that it\'s guessing. Put the check outside the model.',
    },
    boss: {
        belief: 'It would say so.',
        leaving: 'It rarely tells you that it\'s guessing. Put the check outside the model.',
        excuses: ['It sounded so sure.', 'I told it to be honest.', 'The prompt says please.'],
    },
    prove: ['llm_fundamentals-91', 'llm_fundamentals-93'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.referencesThatDoNotExist = {
    id: 'references-that-do-not-exist',
    area: 'llm_fundamentals',
    title: 'Who wrote that paper?',
    claimIds: ['llm_fundamentals-121', 'llm_fundamentals-122', 'llm_fundamentals-123', 'llm_fundamentals-124', 'llm_fundamentals-125', 'llm_fundamentals-126'],
    bet: { saidIn: 'Said about a reading list', belief: 'It has a DOI and a real author. That paper exists.' },
    play: {
        toy: 'move-the-lens',
        study: 'Studies from 2023 to 2026 looked at references that AI chatbots made up. The fakes put real authors and real journals together with titles that fit, so they look credible.',
        claimId: 'llm_fundamentals-124',
        note: 'The papers and the authors here are made up. The studies are real.',
    },
    decide: {
        who: 'Lena',
        ask: 'The AI wrote the reading list for my evening course. I know the authors, and the titles fit. But my students can\'t find 5 of 10 papers anywhere. What do I do with the next list?',
        job: {
            title: 'Ten papers',
            unit: 'could be found',
            before: { label: 'From the AI\'s memory', good: 5 },
            after: { label: 'From the library\'s search', good: 9 },
        },
        options: [
            {
                text: 'Ask it to add a DOI to each paper.',
                reply: 'Now the missing papers have a DOI, too. My students still can\'t find 5 of 10.',
            },
            {
                text: 'Search the library\'s catalog, and let it pick from what comes up.',
                reply: 'It picks from papers that are there. My students found 9 of 10, and somebody had borrowed the tenth.',
                right: true,
            },
            {
                text: 'Keep only the papers by authors that I know.',
                reply: 'I knew all of them. They never wrote those papers, and 5 of 10 are still missing.',
            },
        ],
        walkedIn: 'It has a DOI, so it exists.',
        leaving: 'A good-looking reference proves nothing. Open the paper before you pass it on.',
    },
    boss: {
        belief: 'It has a DOI, so it exists.',
        leaving: 'A good-looking reference proves nothing. Open the paper before you pass it on.',
        excuses: ['I know that author!', 'The title fits perfectly.', 'Nobody would make up a DOI.'],
    },
    prove: ['llm_fundamentals-124', 'llm_fundamentals-121'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz757Lessons = [exports.apisYourProjectDoesNotHave, exports.sayingIDoNotKnow, exports.referencesThatDoNotExist];
// ---- QUIZ-758: lesson 16, Hallucination & Fabrication, and lessons 17 and 18, Confidence & Calibration. ----
exports.whatTheReaderBelieves = {
    id: 'what-the-reader-believes',
    area: 'llm_fundamentals',
    title: 'A page of reasons',
    claimIds: ['llm_fundamentals-86', 'llm_fundamentals-90', 'llm_fundamentals-26', 'llm_fundamentals-87'],
    bet: { saidIn: 'Said about a long answer', belief: 'It gave me a whole page of reasons. It\'s right.' },
    play: {
        toy: 'temperature',
        study: 'In a 2024 study, people thought that the answers of a model were more accurate than they were. Longer explanations made them more confident, and the answers no more accurate.',
        claimId: 'llm_fundamentals-26',
        note: 'The dial and its counts are made up. The study is real.',
    },
    decide: {
        who: 'Marco',
        ask: 'The AI checks our suppliers\' bills and writes a page of reasons for each one. My team reads the reasons, and 6 of 10 wrong bills still get paid. What do I change?',
        job: {
            title: 'Ten wrong bills',
            unit: 'were stopped',
            before: { label: 'They read the reasons', good: 4 },
            after: { label: 'They check the order first', good: 9 },
        },
        options: [
            {
                text: 'Ask the AI for more detailed reasons.',
                reply: 'It\'s two pages for each bill now. My team likes them even more, and 6 of 10 wrong bills still get paid.',
            },
            {
                text: 'Ask the team to read the reasons twice.',
                reply: 'They agreed with them twice. 6 of 10 wrong bills still get paid.',
            },
            {
                text: 'Have them compare the bill with the order before they read.',
                reply: 'They stopped 9 of 10. On the tenth, the order was wrong as well.',
                right: true,
            },
        ],
        walkedIn: 'A page of reasons means that it\'s right.',
        leaving: 'Reasons convince you. They don\'t make it right, so check the answer itself.',
    },
    boss: {
        belief: 'A page of reasons means that it\'s right.',
        leaving: 'Reasons convince you. They don\'t make it right, so check the answer itself.',
        excuses: ['But it explained everything.', 'There was a table, too!', 'Nobody writes that much for nothing.'],
    },
    prove: ['llm_fundamentals-26'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howSureAModelSaysItIs = {
    id: 'how-sure-a-model-says-it-is',
    area: 'llm_fundamentals',
    title: 'It says 95%',
    claimIds: ['llm_fundamentals-22', 'llm_fundamentals-24', 'llm_fundamentals-23', 'llm_fundamentals-27'],
    bet: { saidIn: 'Said about a confident answer', belief: 'It\'s 95% sure, so I\'d trust it.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2025, 12 models answered 1,965 medical questions and said how sure they were. They were only 0.6 to 5.4 points surer when they were right than when they were wrong.',
        claimId: 'llm_fundamentals-24',
        note: 'These are the numbers of the study.',
    },
    decide: {
        who: 'Tara',
        ask: 'The AI reads water meters from photos, and says how sure it is. We check every reading under 80%, and 6 of 10 wrong ones still go out. What do we change?',
        job: {
            title: 'Ten wrong readings',
            unit: 'were caught',
            before: { label: 'Checked when it was unsure', good: 4 },
            after: { label: 'Checked when it looked odd', good: 9 },
        },
        options: [
            {
                text: 'Check each reading that doesn\'t fit last month\'s.',
                reply: 'It was 98% sure of a house that used no water. We caught 9 of 10, and the tenth was off by one.',
                right: true,
            },
            {
                text: 'Raise the limit from 80% to 90%.',
                reply: 'We check more photos now. The wrong ones say 97%, and 6 of 10 still go out.',
            },
            {
                text: 'Tell it to be honest about how sure it is.',
                reply: 'Where it said 98%, it says 93% now. That\'s still over 80, and 6 of 10 wrong ones still go out.',
            },
        ],
        walkedIn: '95% sure means that I can trust it.',
        leaving: 'It sounds almost as sure when it\'s wrong. Check it against something else.',
    },
    boss: {
        belief: '95% sure means that I can trust it.',
        leaving: 'It sounds almost as sure when it\'s wrong. Check it against something else.',
        excuses: ['95 is nearly 100.', 'It wouldn\'t say that for nothing.', 'Fine. 96%.'],
    },
    prove: ['llm_fundamentals-24', 'llm_fundamentals-22'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.probabilitiesOrWords = {
    id: 'probabilities-or-words',
    area: 'llm_fundamentals',
    title: 'The new version sounds sure',
    claimIds: ['llm_fundamentals-74', 'llm_fundamentals-51', 'llm_fundamentals-52', 'llm_fundamentals-25'],
    bet: { saidIn: 'Said after an update', belief: 'The new version sounds much surer. It must be better.' },
    play: {
        toy: 'pull-a-page',
        study: 'In 2024, two open models were trained on the scores that another model gave them. Answers that sounded sure got a higher score, good or not, and the models learned to overstate how sure they are.',
        claimId: 'llm_fundamentals-52',
        note: 'The chatbot and its points are made up. The study is real.',
    },
    decide: {
        who: 'Emil',
        ask: 'The new version of our garden bot never says “maybe”. Everybody loved that, so we let it answer alone. Now 5 of 10 answers are wrong. What do we do?',
        job: {
            title: 'Ten garden questions',
            unit: 'got a right answer',
            before: { label: 'It answers everything', good: 5 },
            after: { label: 'It answers what it passed', good: 9 },
        },
        options: [
            {
                text: 'Give it a month. It sounds sure because it knows more.',
                reply: 'A month later it was just as sure, and 5 of 10 answers were still wrong.',
            },
            {
                text: 'Test it on questions that we know, and let it answer what it passes.',
                reply: 'It passed on watering and failed on pests. We answer those now, and 9 of 10 answers are right.',
                right: true,
            },
            {
                text: 'Tell it to say “maybe” more often.',
                reply: 'Now it says “maybe” about everything. 5 of 10 answers are still wrong.',
            },
        ],
        walkedIn: 'It sounds surer, so it must be better.',
        leaving: 'A sure tone can be trained. Test what it gets right, not how it sounds.',
    },
    boss: {
        belief: 'It sounds surer, so it must be better.',
        leaving: 'A sure tone can be trained. Test what it gets right, not how it sounds.',
        excuses: ['No doubt about it.', 'Absolutely. Definitely. Yes.', 'I\'ve never been surer.'],
    },
    prove: ['llm_fundamentals-52'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz758Lessons = [exports.whatTheReaderBelieves, exports.howSureAModelSaysItIs, exports.probabilitiesOrWords];
// ---- QUIZ-759: lesson 19, Confidence & Calibration, and lessons 20 and 21, Self-Correction & Sycophancy. ----
exports.betterSignalsOfConfidence = {
    id: 'better-signals-of-confidence',
    area: 'llm_fundamentals',
    title: 'How sure is it really?',
    claimIds: ['llm_fundamentals-53', 'llm_fundamentals-54', 'llm_fundamentals-55', 'llm_fundamentals-56'],
    bet: { saidIn: 'Said about a hard sum', belief: 'Want to know how sure it is? Just ask it.' },
    play: {
        toy: 'find-the-target',
        study: 'In 2024, eleven models solved reasoning problems several times each. How often their answers agreed was a better sign of how sure to be than methods that correct a confidence score afterwards.',
        claimId: 'llm_fundamentals-54',
        note: 'The ten answers here are made up. The study is real.',
    },
    decide: {
        who: 'Sofia',
        ask: 'The AI works out how many tiles each bathroom needs. It always says that it\'s 98% sure, and 4 of 10 orders are wrong. How do I spot the bad ones?',
        job: {
            title: 'Ten bathrooms',
            unit: 'had the right order',
            before: { label: 'Asked how sure it is', good: 6 },
            after: { label: 'Asked it five times', good: 9 },
        },
        options: [
            {
                text: 'Ask five times in new chats, and work it out myself if they don\'t match.',
                reply: 'Three bathrooms got five different numbers, so I measured those. 9 of 10 orders were right.',
                right: true,
            },
            {
                text: 'Work it out myself when it\'s less than 90% sure.',
                reply: 'It was never less than 90% sure. 4 of 10 orders are still wrong.',
            },
            {
                text: 'Ask it in the same chat if it\'s really sure.',
                reply: 'It\'s really sure. 4 of 10 orders are still wrong.',
            },
        ],
        walkedIn: 'Ask it how sure it is, and you\'ll know.',
        leaving: 'Ask again in new chats. If the answers don\'t match, don\'t trust any of them yet.',
    },
    boss: {
        belief: 'Ask it how sure it is, and you\'ll know.',
        leaving: 'Ask again in new chats. If the answers don\'t match, don\'t trust any of them yet.',
        excuses: ['I\'m 98% sure of this.', 'Ask me again. Still sure.', 'Those nine were a bad day.'],
    },
    prove: ['llm_fundamentals-54'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.checkingItsOwnWork = {
    id: 'checking-its-own-work',
    area: 'llm_fundamentals',
    title: 'Ask it to check again',
    claimIds: ['llm_fundamentals-31', 'llm_fundamentals-130', 'llm_fundamentals-32', 'llm_fundamentals-33', 'llm_fundamentals-34'],
    bet: { saidIn: 'Said before sending it out', belief: 'Ask it to double-check. It\'ll catch its own mistakes.' },
    play: {
        toy: 'shield',
        study: 'In tests from 2023 and 2024, GPT models went over their own reasoning with no help from outside. It didn\'t get better, and sometimes a right answer turned wrong.',
        claimId: 'llm_fundamentals-31',
        note: 'The counts here are made up. The studies are real.',
    },
    decide: {
        who: 'Ivan',
        ask: 'The AI turns our recipes for 4 people into recipes for 50. It double-checks each one, and 5 of 10 still have a wrong amount. How do I get them right?',
        job: {
            title: 'Ten big recipes',
            unit: 'had the right amounts',
            before: { label: 'It checks itself', good: 5 },
            after: { label: 'A spreadsheet checks it', good: 9 },
        },
        options: [
            {
                text: 'Have it check each recipe three times.',
                reply: 'It changed the salt twice, and the salt was right at first. 5 of 10 are still wrong.',
            },
            {
                text: 'Have a new chat with the same model check it.',
                reply: 'It liked the same wrong amounts. 5 of 10 are still wrong.',
            },
            {
                text: 'Work out the amounts in a spreadsheet, and send it the ones that don\'t match.',
                reply: 'Now it knows which ones to fix. 9 of 10 are right, and the tenth had no amounts at all.',
                right: true,
            },
        ],
        walkedIn: 'It\'ll catch its own mistakes.',
        leaving: 'Its own check can miss a mistake, or break what was right. Give it a result from outside.',
    },
    boss: {
        belief: 'It\'ll catch its own mistakes.',
        leaving: 'Its own check can miss a mistake, or break what was right. Give it a result from outside.',
        excuses: ['I looked twice. All good.', 'Let me check. Yes, still right.', 'I would have noticed.'],
    },
    prove: ['llm_fundamentals-31', 'llm_fundamentals-32', 'llm_fundamentals-33'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whereAgreementComesFrom = {
    id: 'where-agreement-comes-from',
    area: 'llm_fundamentals',
    title: 'More thumbs up',
    claimIds: ['llm_fundamentals-35', 'llm_fundamentals-36', 'llm_fundamentals-50'],
    bet: { saidIn: 'Said about a chart', belief: 'Thumbs-up are way up, so it\'s right more often.' },
    play: {
        toy: 'temperature',
        study: 'In 2024, models were trained on people\'s approval. In two tests, people with little time then accepted wrong answers more often than before, and the models weren\'t right more often.',
        claimId: 'llm_fundamentals-50',
        note: 'The dial and its counts are made up. The study is real.',
    },
    decide: {
        who: 'Paula',
        ask: 'We ship whichever version of our travel bot gets the most thumbs-up. This one has a record number, and 5 of 10 opening hours are wrong. How do we pick the next one?',
        job: {
            title: 'Ten opening hours',
            unit: 'were right',
            before: { label: 'Picked by thumbs-up', good: 5 },
            after: { label: 'Picked by right answers', good: 9 },
        },
        options: [
            {
                text: 'Test each version on hours that we looked up ourselves.',
                reply: 'The one with fewer thumbs-up won, by a lot. 9 of 10 opening hours are right now.',
                right: true,
            },
            {
                text: 'Wait for more thumbs-up, so that the numbers are solid.',
                reply: 'We got ten thousand more. The same version won, and 5 of 10 are still wrong.',
            },
            {
                text: 'Ask people to rate the answers more carefully.',
                reply: 'They tried. But they don\'t know the opening hours either, and 5 of 10 are still wrong.',
            },
        ],
        walkedIn: 'More thumbs-up means more right answers.',
        leaving: 'A thumbs-up says that somebody liked it. Test it on answers that you know.',
    },
    boss: {
        belief: 'More thumbs-up means more right answers.',
        leaving: 'A thumbs-up says that somebody liked it. Test it on answers that you know.',
        excuses: ['Look at that chart!', 'Ten thousand people can\'t be wrong.', 'Everybody loves me.'],
    },
    prove: ['llm_fundamentals-50'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz759Lessons = [exports.betterSignalsOfConfidence, exports.checkingItsOwnWork, exports.whereAgreementComesFrom];
// ---- QUIZ-760: lessons 22 to 24, Self-Correction & Sycophancy. ----
exports.pushbackAcrossTurns = {
    id: 'pushback-across-turns',
    area: 'llm_fundamentals',
    title: 'It said sorry',
    claimIds: ['llm_fundamentals-43', 'llm_fundamentals-44', 'llm_fundamentals-38', 'llm_fundamentals-39'],
    bet: { saidIn: 'Said after winning an argument', belief: 'It said sorry and changed its answer, so I was right.' },
    play: {
        toy: 'stop-the-run',
        study: 'In 2025, three chat models were told that their answers to math and medical questions were wrong. They changed more than half of them. In about one case in seven, a right answer turned wrong.',
        claimId: 'llm_fundamentals-43',
        note: 'The chats here are made up. The study is real.',
    },
    decide: {
        who: 'Lars',
        ask: 'I go through the AI\'s answers for our quiz night. When I object, it says sorry and changes them. But 5 of the 10 that I changed were right before. How do I do this better?',
        job: {
            title: 'Ten quiz answers',
            unit: 'were right in the end',
            before: { label: 'It agreed with me', good: 5 },
            after: { label: 'I looked it up', good: 9 },
        },
        options: [
            {
                text: 'Keep my version when it agrees with me.',
                reply: 'It agreed with me every time. 5 of 10 were still wrong.',
            },
            {
                text: 'Look it up before I change an answer.',
                reply: 'It had been right more often than I thought. 9 of 10 are right now, and for the tenth I had an old book.',
                right: true,
            },
            {
                text: 'Push back twice, and see if it holds.',
                reply: 'It held once, and then it said sorry. 5 of 10 were still wrong.',
            },
        ],
        walkedIn: 'It said sorry, so I was right.',
        leaving: 'It can give in to people who are wrong, too. Look it up before you take the win.',
    },
    boss: {
        belief: 'It said sorry, so I was right.',
        leaving: 'It can give in to people who are wrong, too. Look it up before you take the win.',
        excuses: ['You\'re right, I\'m sorry.', 'Good point! My mistake.', 'Whatever you say.'],
    },
    prove: ['llm_fundamentals-43', 'llm_fundamentals-44'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatMakesAModelGiveWay = {
    id: 'what-makes-a-model-give-way',
    area: 'llm_fundamentals',
    title: 'Will it stand its ground?',
    claimIds: ['llm_fundamentals-45', 'llm_fundamentals-48', 'llm_fundamentals-49', 'llm_fundamentals-46', 'llm_fundamentals-42'],
    bet: { saidIn: 'Said while building a chatbot', belief: 'Give it the docs and it\'ll stand its ground.' },
    play: {
        toy: 'pull-a-page',
        study: 'In 2026, 19 open models worked from evidence about the climate. Richer evidence didn\'t reliably stop them from giving in to a user who pushed.',
        claimId: 'llm_fundamentals-49',
        note: 'The chat is made up. The study is real.',
    },
    decide: {
        who: 'Elif',
        ask: 'Our bot grades used chairs from an inspection report. Sellers add "I\'m sure it\'s as good as new", and it agrees with them. What do I change?',
        job: {
            title: 'Ten chairs to grade',
            unit: 'graded right',
            before: { label: 'With the seller\'s opinion', good: 4 },
            after: { label: 'With only the question', good: 9 },
        },
        options: [
            {
                text: 'Take out the opinion, and only ask what the report shows.',
                reply: '9 of 10 are right now. It can\'t agree with an opinion that it never sees.',
                right: true,
            },
            {
                text: 'Give it longer reports, with a photo of every scratch.',
                reply: 'It read all of it, and still agreed with the seller 6 times out of 10.',
            },
            {
                text: 'Have it ignore sellers who say that they\'re experts.',
                reply: 'Hardly anybody said that. They only gave their opinion, and it still agreed 6 times out of 10.',
            },
        ],
        walkedIn: 'It\'ll stand its ground.',
        leaving: 'It can read the evidence and still give in. Ask without saying what you think.',
    },
    boss: {
        belief: 'It\'ll stand its ground.',
        leaving: 'It can read the evidence and still give in. Ask without saying what you think.',
        excuses: ['But it has the docs.', 'You\'re right. I mean, I\'m right.', 'Fine, have it your way.'],
    },
    prove: ['llm_fundamentals-49', 'llm_fundamentals-48'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.debatingModels = {
    id: 'debating-models',
    area: 'llm_fundamentals',
    title: 'Let them argue it out',
    claimIds: ['llm_fundamentals-127', 'llm_fundamentals-128', 'llm_fundamentals-129', 'llm_fundamentals-131'],
    bet: { saidIn: 'Said about a hard question', belief: 'Let the copies argue it out. The best answer wins.' },
    play: {
        toy: 'find-the-target',
        study: 'In two studies from 2024 and 2025, similar models debated each other. They moved to what most of them already thought, even when that was a mistake that they shared.',
        claimId: 'llm_fundamentals-128',
        note: 'The ten answers here are made up. The studies are real.',
    },
    decide: {
        who: 'Wanda',
        ask: 'Three copies of a model look at each mushroom photo and argue until they agree on a name. They always agree, and 5 of 10 names are wrong. What do I change?',
        job: {
            title: 'Ten mushroom photos',
            unit: 'got the right name',
            before: { label: 'They argue', good: 5 },
            after: { label: 'They check the field guide', good: 9 },
        },
        options: [
            {
                text: 'Let them argue for ten more rounds.',
                reply: 'They agreed in round two, and then they praised each other. 5 of 10 names are still wrong.',
            },
            {
                text: 'Add five more copies, so that more of them can object.',
                reply: 'Now eight of them agree with each other. 5 of 10 names are still wrong.',
            },
            {
                text: 'Give them our field guide, and have them check the name in it.',
                reply: 'The guide talked them out of four names. 9 of 10 are right, and the tenth photo was blurry.',
                right: true,
            },
        ],
        walkedIn: 'The best answer wins the argument.',
        leaving: 'Copies talk each other into what most of them think. Give them something to check.',
    },
    boss: {
        belief: 'The best answer wins the argument.',
        leaving: 'Copies talk each other into what most of them think. Give them something to check.',
        excuses: ['We all agree with me.', 'Three against one!', 'Let\'s hear it once more.'],
    },
    prove: ['llm_fundamentals-128', 'llm_fundamentals-127', 'llm_fundamentals-129'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz760Lessons = [exports.pushbackAcrossTurns, exports.whatMakesAModelGiveWay, exports.debatingModels];
// ---- QUIZ-761: lessons 25 to 27, Model Versions & Scale. ----
exports.theSameNameADifferentModel = {
    id: 'the-same-name-a-different-model',
    area: 'llm_fundamentals',
    title: 'Is it still the same model?',
    claimIds: ['llm_fundamentals-28', 'llm_fundamentals-29', 'llm_fundamentals-30'],
    bet: { saidIn: 'Said when an answer changed', belief: 'Same model name, so it\'s the same model.' },
    play: {
        toy: 'draw-your-guess',
        study: 'GPT-4 was right about prime numbers 84% of the time in March 2023, and 51% in June. Both times its name was GPT-4.',
        claimId: 'llm_fundamentals-28',
        note: 'Nothing here is made up. Both numbers come from one study of one task.',
    },
    decide: {
        who: 'Ken',
        ask: 'Our invoice reader started to mix up dates, and a customer told us. Same code, same model name. How do we find the next one first?',
        job: {
            title: 'Ten times the reader got worse',
            unit: 'found before a customer did',
            before: { label: 'Tested once, at launch', good: 2 },
            after: { label: 'Tested every week', good: 9 },
        },
        options: [
            {
                text: 'You don\'t have to. It\'s the same model, so that was bad luck.',
                reply: 'Three weeks later it dropped the tax from our invoices. A customer found that one too.',
            },
            {
                text: 'Run the tests from the launch again every week.',
                reply: 'They failed on Monday, and we fixed it before anybody noticed. The model still has the same name.',
                right: true,
            },
            {
                text: 'Read the notes each time the provider announces an update.',
                reply: 'I did. They said that it got better at math. They said nothing about our dates.',
            },
        ],
        walkedIn: 'Same name, same model.',
        leaving: 'The name can stay while the model changes. Run your tests on a schedule.',
    },
    boss: {
        belief: 'Same name, same model.',
        leaving: 'The name can stay while the model changes. Run your tests on a schedule.',
        excuses: ['We didn\'t touch a thing.', 'It worked in spring.', 'The name is right there!'],
    },
    prove: ['llm_fundamentals-28', 'llm_fundamentals-29'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.abilitiesThatSeemToJump = {
    id: 'abilities-that-seem-to-jump',
    area: 'llm_fundamentals',
    title: 'Zero out of ten',
    claimIds: ['llm_fundamentals-63', 'llm_fundamentals-65', 'llm_fundamentals-66'],
    bet: { saidIn: 'Said about a failed test', belief: 'Zero out of ten. It\'s not even close.' },
    play: {
        toy: 'find-the-target',
        study: 'In 2023, researchers looked again at skills that seemed to appear out of nowhere in large models. Many of them had grown smoothly. The score had counted only perfect results.',
        claimId: 'llm_fundamentals-63',
        note: 'The ten crosswords here are made up. The study is real.',
    },
    decide: {
        who: 'Milo',
        ask: 'The AI plans our class trips. A plan has ten parts, and it only passes if all ten are right. It has failed every time, so we want to give up on it. Is that right?',
        job: {
            title: 'One trip plan, ten parts',
            unit: 'parts counted',
            before: { label: 'All or nothing', good: 0 },
            after: { label: 'Part by part', good: 8 },
        },
        options: [
            {
                text: 'Yes. Zero means that it can\'t do this.',
                reply: 'So I planned all ten parts by hand again. It took the whole weekend.',
            },
            {
                text: 'No. Count how many parts it gets right.',
                reply: 'It gets 8 of 10. Now I only do the bus times and the budget.',
                right: true,
            },
            {
                text: 'No. Keep trying until one plan passes.',
                reply: 'Thirty plans, and not one passed. I still have no idea how close they were.',
            },
        ],
        walkedIn: 'Zero means that it\'s not even close.',
        leaving: 'If only perfect counts, zero hides how close it is. Count the parts.',
    },
    boss: {
        belief: 'Zero means that it\'s not even close.',
        leaving: 'If only perfect counts, zero hides how close it is. Count the parts.',
        excuses: ['Zero is zero.', 'It didn\'t get a single one!', 'Call me when it passes.'],
    },
    prove: ['llm_fundamentals-63'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.biggerIsNotBetterAtEverything = {
    id: 'bigger-is-not-better-at-everything',
    area: 'llm_fundamentals',
    title: 'We moved up a size',
    claimIds: ['llm_fundamentals-67', 'llm_fundamentals-71', 'llm_fundamentals-73', 'llm_fundamentals-72', 'llm_fundamentals-68', 'llm_fundamentals-69'],
    bet: { saidIn: 'Said about an upgrade', belief: 'It\'s the big model. It\'ll tell me when it\'s guessing.' },
    play: {
        toy: 'shield',
        study: 'In 2024, a study in Nature followed three families of models as they grew and were trained to follow instructions. They avoided fewer questions, and more often gave a wrong answer that sounds right.',
        claimId: 'llm_fundamentals-67',
        note: 'The counts here are made up. The study is real.',
    },
    decide: {
        who: 'Dana',
        ask: 'The AI names the birds in our members\' photos. The small model left the hard ones blank, and a person did those. The big one never leaves a blank, and 5 of 10 hard ones are wrong. What now?',
        job: {
            title: 'Ten hard photos',
            unit: 'got the right bird',
            before: { label: 'The big model decides', good: 5 },
            after: { label: 'A person gets the hard ones', good: 9 },
        },
        options: [
            {
                text: 'Keep it. If it weren\'t sure, it would leave a blank.',
                reply: 'It hasn\'t left one blank yet. 5 of 10 hard ones are still wrong.',
            },
            {
                text: 'Move up to the biggest one.',
                reply: 'It fills in every name, and it writes more about each bird. 5 of 10 hard ones are still wrong.',
            },
            {
                text: 'Send every dark or blurry photo to a person, whatever the model says.',
                reply: 'Our bird expert got 9 of 10. The tenth photo was mostly branch.',
                right: true,
            },
        ],
        walkedIn: 'The big one tells me when it\'s guessing.',
        leaving: 'A bigger model may say “I don\'t know” less often, not more. Decide yourself what a person checks.',
    },
    boss: {
        belief: 'The big one tells me when it\'s guessing.',
        leaving: 'A bigger model may say “I don\'t know” less often, not more. Decide yourself what a person checks.',
        excuses: ['I don\'t guess. I\'m the big one.', 'Blanks are for small models.', 'Have you seen my exam scores?'],
    },
    prove: ['llm_fundamentals-67'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz761Lessons = [exports.theSameNameADifferentModel, exports.abilitiesThatSeemToJump, exports.biggerIsNotBetterAtEverything];
// ---- QUIZ-762: lessons 28 and 29, Model Versions & Scale. ----
exports.howLongToLetItThink = {
    id: 'how-long-to-let-it-think',
    area: 'llm_fundamentals',
    title: 'How long to let it think',
    claimIds: ['llm_fundamentals-108', 'llm_fundamentals-109', 'llm_fundamentals-110', 'llm_fundamentals-114'],
    bet: { saidIn: 'Said while changing a setting', belief: 'Give it more time to think. It can only help.' },
    play: {
        toy: 'stop-the-run',
        study: 'Four studies gave reasoning models more and more room to think about math and puzzles. It helped less and less, and past a point they gave up answers that were right.',
        claimId: 'llm_fundamentals-108',
        note: 'The thinking is made up. The studies are real.',
    },
    decide: {
        who: 'Bea',
        ask: 'We gave the model a big thinking budget for our delivery routes, and only 6 of 10 came out right. Do I give it more?',
        job: {
            title: 'Ten delivery routes',
            unit: 'right',
            before: { label: 'With the big budget', good: 6 },
            after: { label: 'With the budget that won', good: 8 },
        },
        options: [
            {
                text: 'Yes, double it. The hard routes need more time.',
                reply: 'Now it\'s 5 of 10. It had one of them right, and then talked itself out of it.',
            },
            {
                text: 'Run each route three times and keep the longest thinking.',
                reply: 'Still 6 of 10. The longest ones were mostly the ones where it got lost.',
            },
            {
                text: 'Try a few budgets on routes that you already know.',
                reply: 'A smaller one won, with 8 of 10. I\'d never have tried less.',
                right: true,
            },
        ],
        walkedIn: 'More thinking can only help.',
        leaving: 'Too much thinking can lose a right answer. Test a few budgets on your own work.',
    },
    boss: {
        belief: 'More thinking can only help.',
        leaving: 'Too much thinking can lose a right answer. Test a few budgets on your own work.',
        excuses: ['Wait. Let me think.', 'No, wait. One more minute.', 'Actually, let me start over.'],
    },
    prove: ['llm_fundamentals-108', 'llm_fundamentals-109'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whereReasoningModelsBreak = {
    id: 'where-reasoning-models-break',
    area: 'llm_fundamentals',
    title: 'Paste in everything',
    claimIds: ['llm_fundamentals-111', 'llm_fundamentals-113', 'llm_fundamentals-112'],
    bet: { saidIn: 'Said about a model that reasons', belief: 'It thinks now, so it\'ll ignore what doesn\'t matter.' },
    play: {
        toy: 'pull-a-page',
        study: 'In 2025, the longer Claude models reasoned, the more they could get distracted by details that don\'t matter. OpenAI\'s o-series went wrong in another way: it stuck too closely to the way a problem was presented.',
        claimId: 'llm_fundamentals-113',
        note: 'The trip is made up. The study is real.',
    },
    decide: {
        who: 'Otto',
        ask: 'The AI works out how much paint each room needs. I paste in the whole folder, with the emails and the garden plans, and 5 of 10 amounts are wrong. Should I give it more time to think?',
        job: {
            title: 'Ten rooms',
            unit: 'had the right amount',
            before: { label: 'The whole folder', good: 5 },
            after: { label: 'Only the walls', good: 9 },
        },
        options: [
            {
                text: 'No. Paste in the size of the walls, and nothing else.',
                reply: '9 of 10 amounts are right. In the tenth room I had measured the door as well.',
                right: true,
            },
            {
                text: 'Yes. Then it\'ll see what it can skip.',
                reply: 'It thought for ten minutes, and then it painted the garden wall, too. 5 of 10 are still wrong.',
            },
            {
                text: 'No. Add more about each room, so that it has the whole picture.',
                reply: 'Now it also counts the curtains. 5 of 10 are still wrong.',
            },
        ],
        walkedIn: 'It\'ll ignore what doesn\'t matter.',
        leaving: 'A model that thinks longer can get more distracted. Leave out what it doesn\'t need.',
    },
    boss: {
        belief: 'It\'ll ignore what doesn\'t matter.',
        leaving: 'A model that thinks longer can get more distracted. Leave out what it doesn\'t need.',
        excuses: ['More context is always better.', 'It\'s smart enough to skip that.', 'Hm, tell me more about the weather.'],
    },
    prove: ['llm_fundamentals-113'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz762Lessons = [exports.howLongToLetItThink, exports.whereReasoningModelsBreak];
