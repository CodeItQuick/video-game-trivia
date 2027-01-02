"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz752Lessons = exports.howManyItemsAndHowSure = exports.whereTheItemsComeFrom = exports.criteriaAndReferenceLabels = exports.quiz751Lessons = exports.howTeamsEvaluateToday = exports.arenaLeaderboards = exports.errorsInTheAnswerKey = exports.quiz750Lessons = exports.whatAReportedGapSays = exports.whatABenchmarkMeasures = exports.freshAndRewrittenTestItems = exports.quiz749Lessons = exports.howToDetectLeak = exports.whatContaminationDoesToScore = exports.howTestItemsLeak = exports.quiz748Lessons = exports.modelChangesUnderItsName = exports.howToRankCloseModels = exports.whatPassRateCounts = exports.quiz747Lessons = exports.sameInputDifferentResult = exports.whenJudgesAgree = exports.judgeGradesCorrectness = exports.quiz746Lessons = exports.aJudgeAgainstHumanLabels = exports.aJudgeOrAnOverlapMetric = exports.fixesForJudgeBias = exports.quiz745Lessons = exports.whatAJudgeKnowsAboutTheAuthor = exports.surfaceOverSubstance = exports.orderTemplateAndBaseline = void 0;
// The lessons of Evaluating LLM Output, in eight batches (E52). The plan is
// docs/notes/2026-11-13-llm-evaluation-lesson-plan.md.
// ---- QUIZ-745: lessons 1 to 3, Judge Bias & Mitigation. ----
exports.orderTemplateAndBaseline = {
    id: 'order-template-and-baseline',
    area: 'llm_evaluation',
    title: 'Two answers, one winner',
    claimIds: ['llm_evaluation-04', 'llm_evaluation-85', 'llm_evaluation-65', 'llm_evaluation-64'],
    bet: { saidIn: 'Said about an AI that compares answers', belief: 'It read both answers, so it doesn\'t matter which came first.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In a 2023 study with ChatGPT and GPT-4 as graders, the order alone let a chatbot called Vicuna beat ChatGPT on 66 of 80 questions. Averaging over both orders brought the grades closer to those of people.',
        claimId: 'llm_evaluation-65',
        note: 'Nothing here is made up. Vicuna was another chatbot of that time.',
    },
    decide: {
        who: 'Alba',
        ask: 'An AI picks the better of two poems for our library contest. I checked ten pairs, and 5 times the weaker poem won. I paste them in as they arrive. What do I change?',
        job: {
            title: 'Ten pairs of poems',
            unit: 'went to the better poem',
            before: { label: 'Each pair once', good: 5 },
            after: { label: 'Each pair both ways', good: 9 },
        },
        options: [
            {
                text: 'Run each pair twice, with the order swapped.',
                reply: 'In some pairs the winner changed with the order, and I read those myself. Now 9 of 10 go to the better poem.',
                right: true,
            },
            {
                text: 'Keep the order, and tell it to read both poems.',
                reply: 'It says that it read them both, to the last line. 5 of 10 still go to the weaker poem.',
            },
            {
                text: 'Run more pairs the same way. It\'ll even out.',
                reply: 'I ran a hundred. The weaker poem still wins in half of them.',
            },
        ],
        walkedIn: 'It read them both.',
        leaving: 'The order alone can pick the winner. Ask in both orders, and compare.',
    },
    boss: {
        belief: 'It read them both.',
        leaving: 'The order alone can pick the winner. Ask in both orders, and compare.',
        excuses: ['I read every word of both!', 'Somebody has to go first.', 'It just happened to be number one.'],
    },
    prove: ['llm_evaluation-65', 'llm_evaluation-04'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.surfaceOverSubstance = {
    id: 'surface-over-substance',
    area: 'llm_evaluation',
    title: 'Five out of five',
    claimIds: ['llm_evaluation-06', 'llm_evaluation-07', 'llm_evaluation-08', 'llm_evaluation-84', 'llm_evaluation-82', 'llm_evaluation-83'],
    bet: { saidIn: 'Said about an AI grader', belief: 'It only grades the content. It doesn\'t fall for looks.' },
    play: {
        toy: 'move-the-lens',
        study: 'In 2024, researchers ran thousands of tests with AI graders and with people. Things that have nothing to do with quality, such as made-up sources and signs of authority, swayed both.',
        claimId: 'llm_evaluation-84',
        note: 'The tips and the grades are made up. The study is real.',
    },
    decide: {
        who: 'Nils',
        ask: 'An AI grades our ferry crews\' safety reports. I read ten that got top marks, and 5 of them never mention the life vests. They do look very professional. What do I do?',
        job: {
            title: 'Ten reports with top marks',
            unit: 'had everything in them',
            before: { label: 'Graded as a whole', good: 5 },
            after: { label: 'Checked against our list', good: 9 },
        },
        options: [
            {
                text: 'Ask it once more if the content is really good.',
                reply: 'It said yes, and praised the clear headings. 5 of 10 top reports still leave out the vests.',
            },
            {
                text: 'Tell it to pay no attention to the looks.',
                reply: 'It said that it wouldn\'t. 5 of 10 top reports still leave out the vests.',
            },
            {
                text: 'Give it our list, and have it look for each point.',
                reply: 'Now a report without the vests doesn\'t get through, however good it looks. 9 of 10 top reports have everything.',
                right: true,
            },
        ],
        walkedIn: 'It only looks at the content.',
        leaving: 'A good look can earn a good grade. Check for the things that have to be in there.',
    },
    boss: {
        belief: 'It only looks at the content.',
        leaving: 'A good look can earn a good grade. Check for the things that have to be in there.',
        excuses: ['But it has footnotes!', 'Look at those neat headings.', 'It sounds like a real expert.'],
    },
    prove: ['llm_evaluation-84', 'llm_evaluation-82'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatAJudgeKnowsAboutTheAuthor = {
    id: 'what-a-judge-knows-about-the-author',
    area: 'llm_evaluation',
    title: 'A blind test',
    claimIds: ['llm_evaluation-05', 'llm_evaluation-66', 'llm_evaluation-67'],
    bet: { saidIn: 'Said before comparing two models', belief: 'We hid the names, so it can\'t favor its own.' },
    play: {
        toy: 'shield',
        study: 'In a 2024 study, GPT-4 and Llama 2 could recognize their own texts. The better a model knew its own, the more it preferred them.',
        claimId: 'llm_evaluation-66',
        note: 'The pairs and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Samira',
        ask: 'Our AI compares its own audio tours with a rival\'s, with no names shown. It nearly always takes its own. Our museum visitors agree with only 5 of 10 picks. What do I change?',
        job: {
            title: 'Ten tours it picked',
            unit: 'matched our visitors',
            before: { label: 'Our AI picks', good: 5 },
            after: { label: 'An outsider picks', good: 9 },
        },
        options: [
            {
                text: 'Nothing. It can\'t know which tour is its own.',
                reply: 'It took its own again, nearly every time. Our visitors still agree with 5 of 10 picks.',
            },
            {
                text: 'Let a model from a third company pick.',
                reply: 'It made neither tour, and it takes the rival\'s quite often. Our visitors agree with 9 of 10 picks.',
                right: true,
            },
            {
                text: 'Hide the titles as well, and shuffle the order.',
                reply: 'No title gives them away now, and it still finds its own. Our visitors agree with 5 of 10 picks.',
            },
        ],
        walkedIn: 'It can\'t see the names.',
        leaving: 'A grader can know its own work without a name. Let another company\'s model compare.',
    },
    boss: {
        belief: 'It can\'t see the names.',
        leaving: 'A grader can know its own work without a name. Let another company\'s model compare.',
        excuses: ['I have no idea who wrote this.', 'What a lovely style! So familiar.', 'I\'d never pick my own. Well, hardly ever.'],
    },
    prove: ['llm_evaluation-66', 'llm_evaluation-05'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz745Lessons = [exports.orderTemplateAndBaseline, exports.surfaceOverSubstance, exports.whatAJudgeKnowsAboutTheAuthor];
// ---- End of QUIZ-745. ----
// ---- QUIZ-746: lessons 4 to 6, Judge Bias & Mitigation and Judge Validation. ----
exports.fixesForJudgeBias = {
    id: 'fixes-for-judge-bias',
    area: 'llm_evaluation',
    title: 'Let them vote',
    claimIds: ['llm_evaluation-19', 'llm_evaluation-68', 'llm_evaluation-13', 'llm_evaluation-14', 'llm_evaluation-69', 'llm_evaluation-47'],
    bet: { saidIn: 'Said about an AI grader that slipped', belief: 'One grader can be wrong. Three graders can\'t.' },
    play: {
        toy: 'temperature',
        study: 'In 2026, a strict panel of three AI graders, from three different model families, still accepted 55% of the answers that gamed the test. In 2025, a majority vote of 14 graders didn\'t stop them from being too kind.',
        claimId: 'llm_evaluation-13',
        note: 'The tower and the counts are made up. The studies are real.',
    },
    decide: {
        who: 'Viktor',
        ask: 'Three AI graders check the nut warnings on our school lunch menus. They all passed ten menus, and on 5 of those a warning is missing. Do we need more graders?',
        job: {
            title: 'Ten lunch menus',
            unit: 'had the right warnings',
            before: { label: 'Three graders vote', good: 5 },
            after: { label: 'They check the recipes', good: 9 },
        },
        options: [
            {
                text: 'Yes, add two more. Five can\'t all miss it.',
                reply: 'They can. All five passed the same ten menus, and 5 of them still have a warning missing.',
            },
            {
                text: 'No. Give them the recipes to check against.',
                reply: 'Now they can see where the nuts are. 9 of 10 menus have the right warnings.',
                right: true,
            },
            {
                text: 'No, but swap one for another company\'s model.',
                reply: 'The new one passed the same ten menus. 5 of them still have a warning missing.',
            },
        ],
        walkedIn: 'Three can\'t all be wrong.',
        leaving: 'Graders can share a blind spot. Give them facts to check against, and not just more votes.',
    },
    boss: {
        belief: 'Three can\'t all be wrong.',
        leaving: 'Graders can share a blind spot. Give them facts to check against, and not just more votes.',
        excuses: ['We took a vote!', 'Three against one. You lose.', 'Go on, ask my friends.'],
    },
    prove: ['llm_evaluation-13'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.aJudgeOrAnOverlapMetric = {
    id: 'a-judge-or-an-overlap-metric',
    area: 'llm_evaluation',
    title: 'Compare it with our answer',
    claimIds: ['llm_evaluation-106', 'llm_evaluation-107', 'llm_evaluation-15', 'llm_evaluation-108', 'llm_evaluation-110'],
    bet: { saidIn: 'Said while checking a bot\'s replies', belief: 'It uses nearly the same words as our answer, so it\'s right.' },
    play: {
        toy: 'move-the-lens',
        study: 'In 2025, researchers scored medical answers by how many words they shared with a correct one. Good answers in other words lost points, and an answer with a critical mistake could still score high.',
        claimId: 'llm_evaluation-107',
        note: 'The replies and the scores are made up. The study is real.',
    },
    decide: {
        who: 'Joana',
        ask: 'Our bot tells people their library fine. A script passes a reply when it shares 90% of the words with ours. I read ten that passed, and 5 name the wrong amount. What now?',
        job: {
            title: 'Ten library fines',
            unit: 'named the right amount',
            before: { label: 'Passed on shared words', good: 5 },
            after: { label: 'Passed on the amount', good: 9 },
        },
        options: [
            {
                text: 'Check the amount, and not the shared words.',
                reply: 'A reply passes now when our amount is in it, in any words. One named a second amount, too, so 9 of 10 are right.',
                right: true,
            },
            {
                text: 'Ask for 95% of our words, and not just 90%.',
                reply: 'The wrong ones share 97%. 5 of 10 that pass still name the wrong amount.',
            },
            {
                text: 'Tell the bot to stay closer to our wording.',
                reply: 'It copies whole sentences now, with its own amounts in them. 5 of 10 are still wrong.',
            },
        ],
        walkedIn: 'It\'s nearly word for word.',
        leaving: 'Nearly the same words can say something else. Check the number, the day or the name.',
    },
    boss: {
        belief: 'It\'s nearly word for word.',
        leaving: 'Nearly the same words can say something else. Check the number, the day or the name.',
        excuses: ['Only one word is different!', 'I copied it so nicely.', 'Close enough, isn\'t it?'],
    },
    prove: ['llm_evaluation-107'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.aJudgeAgainstHumanLabels = {
    id: 'a-judge-against-human-labels',
    area: 'llm_evaluation',
    title: '95 out of 100',
    claimIds: ['llm_evaluation-02', 'llm_evaluation-03', 'llm_evaluation-125', 'llm_evaluation-17', 'llm_evaluation-16', 'llm_evaluation-43'],
    bet: { saidIn: 'Said after testing an AI grader', belief: 'It agrees with us 95% of the time. It\'s a good grader.' },
    play: {
        toy: 'temperature',
        study: 'A 2026 study of 21 AI graders took out the matches that luck alone would bring. Their agreement came out 33 to 41 points lower.',
        claimId: 'llm_evaluation-03',
        note: 'The grader and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Henrik',
        ask: 'An AI checks photos of our climbing harnesses. It agreed with our trainers on 95 of 100 photos. This week ten bad ones came in, and it stopped only 1. What do I do?',
        job: {
            title: 'Ten bad harnesses',
            unit: 'were stopped',
            before: { label: 'The AI that agreed on 95', good: 1 },
            after: { label: 'The AI that won the new test', good: 9 },
        },
        options: [
            {
                text: 'Keep it. With 95 of 100, this was just bad luck.',
                reply: 'Ten more bad ones came in, and it stopped 1. That\'s a lot of bad luck.',
            },
            {
                text: 'Test it again, on 1,000 photos like the first ones.',
                reply: 'It agrees on 950 of 1,000, so it looks as good as before. It still stops only 1 of 10 bad ones.',
            },
            {
                text: 'Test it on as many bad ones as good ones.',
                reply: 'It was hardly better than a coin, because it passes nearly everything. Another AI did well on that test, and it stops 9 of 10.',
                right: true,
            },
        ],
        walkedIn: 'It agrees with us, so it\'s good.',
        leaving: 'When nearly everything is fine, “fine” is nearly always a match. Test a grader on plenty of bad ones.',
    },
    boss: {
        belief: 'It agrees with us, so it\'s good.',
        leaving: 'When nearly everything is fine, “fine” is nearly always a match. Test a grader on plenty of bad ones.',
        excuses: ['Look at that number!', 'We hardly ever argue.', 'Bad ones? What bad ones?'],
    },
    prove: ['llm_evaluation-03'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz746Lessons = [exports.fixesForJudgeBias, exports.aJudgeOrAnOverlapMetric, exports.aJudgeAgainstHumanLabels];
// ---- End of QUIZ-746. ----
// ---- QUIZ-747: lessons 7 to 9, Judge Validation and Repeatability. ----
exports.judgeGradesCorrectness = {
    id: 'can-a-judge-grade-correctness',
    area: 'llm_evaluation',
    title: 'Right or wrong?',
    claimIds: ['llm_evaluation-09', 'llm_evaluation-10', 'llm_evaluation-11', 'llm_evaluation-12', 'llm_evaluation-105', 'llm_evaluation-46'],
    bet: { saidIn: 'Said while setting up an AI grader', belief: 'It\'s a strong model. It can tell right from wrong.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2025, 14 AI models graded feedback on 366 Python programs. They passed 96% of the good feedback, and caught less than 25% of the bad.',
        claimId: 'llm_evaluation-10',
        note: 'Nothing here is made up. In other studies, AI graders gave wrong answers too much credit as well.',
    },
    decide: {
        who: 'Leila',
        ask: 'A strong AI checks the train connections that our bot suggests. To test it, I slipped in ten that don\'t exist. It passed 7 of them. How do I make it catch more?',
        job: {
            title: 'Ten made-up connections',
            unit: 'were caught',
            before: { label: 'From what it knows', good: 3 },
            after: { label: 'With the timetable', good: 9 },
        },
        options: [
            {
                text: 'Take an even stronger one. It\'ll know better.',
                reply: 'It explains itself beautifully. It also passed 7 of the 10.',
            },
            {
                text: 'Tell it to be much stricter from now on.',
                reply: 'It\'s stricter with the real ones, too. It still passes 7 of the 10.',
            },
            {
                text: 'Give it the timetable to compare them with.',
                reply: 'Now it doesn\'t have to know them by heart. It caught 9 of the 10.',
                right: true,
            },
        ],
        walkedIn: 'It can tell right from wrong.',
        leaving: 'An AI grader can pass most wrong answers, too. Give it something to compare them with.',
    },
    boss: {
        belief: 'It can tell right from wrong.',
        leaving: 'An AI grader can pass most wrong answers, too. Give it something to compare them with.',
        excuses: ['It looked right to me!', 'I\'m a very big model, you know.', 'Why would anybody hand in a wrong one?'],
    },
    prove: ['llm_evaluation-10', 'llm_evaluation-11'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whenJudgesAgree = {
    id: 'when-judges-agree-with-each-other',
    area: 'llm_evaluation',
    title: 'When a grader repeats itself',
    claimIds: ['llm_evaluation-70', 'llm_evaluation-78', 'llm_evaluation-126', 'llm_evaluation-81', 'llm_evaluation-63', 'llm_evaluation-79'],
    bet: { saidIn: 'Said about an AI grader', belief: 'It gave the same grade ten times. It must be right.' },
    play: {
        toy: 'find-the-target',
        study: 'In 2026, the steadiest of six AI judges gave the same verdict every time. It was right 51% of the time.',
        claimId: 'llm_evaluation-81',
        note: 'These ten grades are made up. The study is real.',
    },
    decide: {
        who: 'Mia',
        ask: 'Our AI grader read this week\'s 200 replies twice and gave the same grades both times. Can I stop checking them by hand?',
        job: {
            title: 'Ten replies it graded',
            unit: 'graded right',
            before: { label: 'Taking its word', good: 5 },
            after: { label: 'After you checked it', good: 9 },
        },
        options: [
            {
                text: 'Yes. It agrees with itself every time.',
                reply: 'A customer just complained about a reply that got full marks. I ran it again, and it got full marks again.',
            },
            {
                text: 'Run it ten times and take the most common grade.',
                reply: 'All ten runs came out the same. So the most common grade is the same wrong one.',
            },
            {
                text: 'Grade 20 of them yourself first, then compare.',
                reply: 'It matched me on 10 of the 20. It gives every polite reply full marks, even the wrong ones. I\'ve fixed its instructions.',
                right: true,
            },
        ],
        walkedIn: 'The same grade every time means it\'s right.',
        leaving: 'The same grade every time means it\'s steady. Check it against a person.',
    },
    boss: {
        belief: 'The same grade every time means it\'s right.',
        leaving: 'The same grade every time means it\'s steady. Check it against a person.',
        excuses: ['Ten out of ten!', 'It never changes its mind.', 'It sounds so sure.'],
    },
    prove: ['llm_evaluation-81'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.sameInputDifferentResult = {
    id: 'same-input-different-result',
    area: 'llm_evaluation',
    title: 'A against B',
    claimIds: ['llm_evaluation-21', 'llm_evaluation-23', 'llm_evaluation-50', 'llm_evaluation-80'],
    bet: { saidIn: 'Said after one comparison', belief: 'We compared them once, and B won. So B is better.' },
    play: {
        toy: 'stop-the-run',
        study: 'In a 2026 study, two AI graders got the same pairs again and again. In 13.6% of the identical trials the verdict flipped, and it took about 11 trials for the majority to settle on the stable verdict.',
        claimId: 'llm_evaluation-80',
        note: 'The posters, the jingles and the votes are made up. The study is real.',
    },
    decide: {
        who: 'Dario',
        ask: 'An AI compared two signs for each of our ten bus stops, once. I asked it again the next day, and only 5 of the 10 winners were the same. Which signs do I print?',
        job: {
            title: 'Ten bus stops',
            unit: 'kept the same winner',
            before: { label: 'With one vote each', good: 5 },
            after: { label: 'With eleven votes each', good: 9 },
        },
        options: [
            {
                text: 'The first winners. It did compare them.',
                reply: 'I printed them. Then I asked once more, and only 5 of 10 were still the winner.',
            },
            {
                text: 'Ask eleven times, and print what wins most often.',
                reply: 'I counted eleven votes on two days. 9 of 10 stops had the same winner both times.',
                right: true,
            },
            {
                text: 'The second winners. They\'re the latest.',
                reply: 'I printed those. On the third day, only 5 of 10 were still the winner.',
            },
        ],
        walkedIn: 'It won, so it\'s better.',
        leaving: 'One comparison can flip the next time. Ask several times, and count.',
    },
    boss: {
        belief: 'It won, so it\'s better.',
        leaving: 'One comparison can flip the next time. Ask several times, and count.',
        excuses: ['A win is a win!', 'We don\'t need a rematch.', 'I saw it win with my own eyes.'],
    },
    prove: ['llm_evaluation-80'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz747Lessons = [exports.judgeGradesCorrectness, exports.whenJudgesAgree, exports.sameInputDifferentResult];
// ---- End of QUIZ-747. ----
// ---- QUIZ-748: lessons 10 to 12, Repeatability. ----
exports.whatPassRateCounts = {
    id: 'what-a-pass-rate-counts',
    area: 'llm_evaluation',
    title: 'Ten tries',
    claimIds: ['llm_evaluation-24', 'llm_evaluation-25', 'llm_evaluation-52', 'llm_evaluation-114', 'llm_evaluation-115', 'llm_evaluation-48'],
    bet: { saidIn: 'Said about a test result', belief: 'It got there within ten tries, so it can do it.' },
    play: {
        toy: 'temperature',
        study: 'In 2025, researchers looked at scores that count a question as solved when any of many tries is right. With few possible answers, such a score rewards lucky guesses. When a share of the tries had to be right, the methods came out in another order.',
        claimId: 'llm_evaluation-114',
        note: 'The bridge is made up, and the counts are what blind guessing gives. The study is real.',
    },
    decide: {
        who: 'Wanda',
        ask: 'Our bot tells visitors which of six bins to use. It got ten tries per thing in the test, and found nearly every bin. Here, 6 of 10 things end up in the wrong one. What now?',
        job: {
            title: 'Ten things to recycle',
            unit: 'went into the right bin',
            before: { label: 'The best with ten tries', good: 4 },
            after: { label: 'The best with one try', good: 9 },
        },
        options: [
            {
                text: 'Test a few bots, and count only the first tries.',
                reply: 'Ours got 4 of 10 that way, and another one got 9. That\'s the one in the hall now.',
                right: true,
            },
            {
                text: 'Leave it. It found the bins, so it can do it.',
                reply: 'It\'s had another week. 6 of 10 things are still in the wrong bin.',
            },
            {
                text: 'Test it with fifty tries, to be quite sure.',
                reply: 'It found every single bin. In the hall, 6 of 10 things are still in the wrong one.',
            },
        ],
        walkedIn: 'It got there in the end.',
        leaving: 'One hit in many tries can be luck. Count how often a single try is right.',
    },
    boss: {
        belief: 'It got there in the end.',
        leaving: 'One hit in many tries can be luck. Count how often a single try is right.',
        excuses: ['See? One of them was right!', 'Let me try again. And again.', 'A hit is a hit.'],
    },
    prove: ['llm_evaluation-114', 'llm_evaluation-24'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howToRankCloseModels = {
    id: 'how-to-rank-close-models',
    area: 'llm_evaluation',
    title: 'First place',
    claimIds: ['llm_evaluation-49', 'llm_evaluation-53', 'llm_evaluation-51', 'llm_evaluation-113', 'llm_evaluation-96'],
    bet: { saidIn: 'Said in front of a ranking', belief: 'It scored two points more, so it\'s the better one.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2025, eight leading models took a math test with 12 parts, three times. In 10 of the parts, a single run put at least two models in another order than most of the runs did.',
        claimId: 'llm_evaluation-49',
        note: 'Nothing here is made up. A big lead can survive a single run.',
    },
    decide: {
        who: 'Ciro',
        ask: 'Each month we test two AIs once, and the higher score writes our weather texts. They\'re a point or two apart. When I test again a week later, 5 of 10 choices look wrong. What now?',
        job: {
            title: 'Ten monthly choices',
            unit: 'still held a week later',
            before: { label: 'After one test each', good: 5 },
            after: { label: 'After five tests each', good: 9 },
        },
        options: [
            {
                text: 'Test each five times, and only switch for a clear lead.',
                reply: 'Most months we stay with the one we have. 9 of 10 choices still held a week later.',
                right: true,
            },
            {
                text: 'Trust the first score. Two points more is more.',
                reply: 'We switched again, and back again. 5 of 10 choices still look wrong a week later.',
            },
            {
                text: 'Give the scores two decimals, so they\'re exact.',
                reply: 'It was 81.25 to 79.50. A week later the other one led, and 5 of 10 choices still look wrong.',
            },
        ],
        walkedIn: 'More points, better model.',
        leaving: 'A small lead can flip in the next run. Test again before you switch.',
    },
    boss: {
        belief: 'More points, better model.',
        leaving: 'A small lead can flip in the next run. Test again before you switch.',
        excuses: ['Two points are two points!', 'It\'s right there on the chart.', 'First place is first place.'],
    },
    prove: ['llm_evaluation-49'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.modelChangesUnderItsName = {
    id: 'the-model-changes-under-its-name',
    area: 'llm_evaluation',
    title: 'Back in March',
    claimIds: ['llm_evaluation-54', 'llm_evaluation-99', 'llm_evaluation-100'],
    bet: { saidIn: 'Said about a model in use', belief: 'We tested it in March, so we know what it does.' },
    play: {
        toy: 'find-the-target',
        study: 'In 2026, researchers tested three families of hosted models every week for ten weeks. One stayed the same, one got better and one got worse.',
        claimId: 'llm_evaluation-54',
        note: 'The dots are made up. They show a model that gets worse. The study is real.',
    },
    decide: {
        who: 'Marit',
        ask: 'In March, an AI read 9 of 10 handwritten cake orders correctly. We changed nothing. This week, 5 of 10 cakes have the wrong name on them. Where do I look first?',
        job: {
            title: 'Ten birthday cakes',
            unit: 'had the right name',
            before: { label: 'The AI we tested in March', good: 5 },
            after: { label: 'The AI we tested this week', good: 9 },
        },
        options: [
            {
                text: 'At our handwriting. We did test the AI.',
                reply: 'We all write in capitals now. 5 of 10 cakes still have the wrong name.',
            },
            {
                text: 'At the prompt. Make it longer and clearer.',
                reply: 'It\'s twice as long. 5 of 10 cakes still have the wrong name.',
            },
            {
                text: 'At the AI. Give it the orders from March again.',
                reply: 'It gets only half of those right now. We tested another one this week, and 9 of 10 cakes are right.',
                right: true,
            },
        ],
        walkedIn: 'We tested it in March.',
        leaving: 'An old test can go out of date. Run the same cases again from time to time.',
    },
    boss: {
        belief: 'We tested it in March.',
        leaving: 'An old test can go out of date. Run the same cases again from time to time.',
        excuses: ['I have the report right here!', 'Tested once, tested forever.', 'Nothing has changed. I\'d know.'],
    },
    prove: ['llm_evaluation-54'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz748Lessons = [exports.whatPassRateCounts, exports.howToRankCloseModels, exports.modelChangesUnderItsName];
// ---- End of QUIZ-748. ----
// ---- QUIZ-749: lessons 13 to 15, Benchmark Contamination. ----
exports.howTestItemsLeak = {
    id: 'how-test-items-leak-into-training',
    area: 'llm_evaluation',
    title: 'Zero results',
    claimIds: ['llm_evaluation-26', 'llm_evaluation-93', 'llm_evaluation-119', 'llm_evaluation-29', 'llm_evaluation-116', 'llm_evaluation-44'],
    bet: { saidIn: 'Said after a search', belief: 'We searched the training data for our test. It\'s clean.' },
    play: {
        toy: 'move-the-lens',
        study: 'In 2023, a model trained on reworded test questions matched GPT-4 on those tests. Searches for matching text missed questions like these, and translated ones got past them, too.',
        claimId: 'llm_evaluation-29',
        note: 'The lines and the two tests are made up. The studies are real.',
    },
    decide: {
        who: 'Elif',
        ask: 'Our museum bot got 95 of 100 on our test, and a search found no test question in its training chats. With visitors, 5 of 10 answers are wrong. What do I do?',
        job: {
            title: 'Ten museum visitors',
            unit: 'got the right answer',
            before: { label: 'With the test we trusted', good: 5 },
            after: { label: 'After we cleaned the chats', good: 9 },
        },
        options: [
            {
                text: 'Keep the test. The search came back empty.',
                reply: 'We kept it. It still says 95, and 5 of 10 visitors still get a wrong answer.',
            },
            {
                text: 'Look for chats that mean the same.',
                reply: 'I found 40, in other words. Trained without them, it got 58, and we saw what to fix. 9 of 10 answers are right now.',
                right: true,
            },
            {
                text: 'Search again, and ignore capitals and commas.',
                reply: 'Zero again. The test still says 95, and 5 of 10 visitors still get a wrong answer.',
            },
        ],
        walkedIn: 'The search found nothing.',
        leaving: 'A search for the same words can miss the same question in other words. Look for the meaning, too.',
    },
    boss: {
        belief: 'The search found nothing.',
        leaving: 'A search for the same words can miss the same question in other words. Look for the meaning, too.',
        excuses: ['I typed it in exactly!', 'Zero results means zero.', 'Who would bother to translate it?'],
    },
    prove: ['llm_evaluation-29'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatContaminationDoesToScore = {
    id: 'what-contamination-does-to-a-score',
    area: 'llm_evaluation',
    title: 'Minus ten',
    claimIds: ['llm_evaluation-27', 'llm_evaluation-28', 'llm_evaluation-92'],
    bet: { saidIn: 'Said about a leaked test', belief: 'It has seen the test, so take ten points off.' },
    play: {
        toy: 'temperature',
        study: 'In 2025, researchers leaked translation test sentences to a small model and to one eight times as big. The leak lifted the big one\'s score 2.5 times as much.',
        claimId: 'llm_evaluation-28',
        note: 'The sizes and the points are made up. The study is real, and it was about translation only.',
    },
    decide: {
        who: 'Rune',
        ask: 'An AI got 90 on a public test that it had seen. I took ten off, and 80 was good enough for our clinic letters. Now 5 of 10 have a mistake. What do I do?',
        job: {
            title: 'Ten clinic letters',
            unit: 'had no mistake',
            before: { label: 'Chosen with ten points off', good: 5 },
            after: { label: 'Chosen on our own letters', good: 9 },
        },
        options: [
            {
                text: 'Take off 20 instead. Ten wasn\'t enough.',
                reply: 'At 70 it still looked better than the others, so we kept it. 5 of 10 letters still have a mistake.',
            },
            {
                text: 'Test a few AIs on letters they haven\'t seen.',
                reply: 'This one got 55 of 100, and another one got 91. With that one, 9 of 10 letters have no mistake.',
                right: true,
            },
            {
                text: 'Keep it. Ten off is fair, so it\'s the letters.',
                reply: 'I looked at the letters, and they\'re ordinary ones. 5 of 10 still have a mistake.',
            },
        ],
        walkedIn: 'Just take ten off.',
        leaving: 'The score can\'t tell you how much a leak helped. Test with questions that the model hasn\'t seen.',
    },
    boss: {
        belief: 'Just take ten off.',
        leaving: 'The score can\'t tell you how much a leak helped. Test with questions that the model hasn\'t seen.',
        excuses: ['Ten sounds about right.', 'Fine, then fifteen.', 'It worked for the last one.'],
    },
    prove: ['llm_evaluation-27', 'llm_evaluation-28'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howToDetectLeak = {
    id: 'how-to-detect-a-leak-in-a-trained-model',
    area: 'llm_evaluation',
    title: 'The detector has spoken',
    claimIds: ['llm_evaluation-30', 'llm_evaluation-86', 'llm_evaluation-87', 'llm_evaluation-118', 'llm_evaluation-117', 'llm_evaluation-88'],
    bet: { saidIn: 'Said after running a tool', belief: 'The detector says it never saw our test. That settles it.' },
    play: {
        toy: 'draw-your-guess',
        study: 'Detectors that only see a model from the outside could hardly tell which texts it was trained on. They did about as well as a coin on the newest models of 2026, and hardly better on others in 2024.',
        claimId: 'llm_evaluation-86',
        note: 'Nothing here is made up. The 2026 study gives this as a score of about 0.5, which means 50 of 100 pairs.',
    },
    decide: {
        who: 'Carla',
        ask: 'Our bakery\'s allergy bot got 94 on our test, and a detector says that it never saw the questions. With customers, 5 of 10 answers are wrong. What do I do?',
        job: {
            title: 'Ten allergy questions',
            unit: 'got the right answer',
            before: { label: 'Chosen with the detector', good: 5 },
            after: { label: 'Chosen on new questions', good: 9 },
        },
        options: [
            {
                text: 'Write new questions, and test a few bots on them.',
                reply: 'Ours got 52, and another bot got 93. With that one, 9 of 10 answers are right.',
                right: true,
            },
            {
                text: 'Trust the 94. The detector says that it\'s clean.',
                reply: 'I trusted it for another week. 5 of 10 answers are still wrong.',
            },
            {
                text: 'Run a second detector, and compare the two.',
                reply: 'Both say that it never saw the test. 5 of 10 answers are still wrong.',
            },
        ],
        walkedIn: 'The detector says no.',
        leaving: 'A detector may do no better than a coin. Test with new questions that nobody has seen.',
    },
    boss: {
        belief: 'The detector says no.',
        leaving: 'A detector may do no better than a coin. Test with new questions that nobody has seen.',
        excuses: ['The light is green!', 'It sounded so scientific.', 'Then I\'ll run it again.'],
    },
    prove: ['llm_evaluation-86', 'llm_evaluation-117'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz749Lessons = [exports.howTestItemsLeak, exports.whatContaminationDoesToScore, exports.howToDetectLeak];
// ---- End of QUIZ-749. ----
// ---- QUIZ-750: lessons 16 to 18, Benchmark Contamination and Benchmark Validity. ----
exports.freshAndRewrittenTestItems = {
    id: 'fresh-and-rewritten-test-items',
    area: 'llm_evaluation',
    title: 'The famous one',
    claimIds: ['llm_evaluation-90', 'llm_evaluation-91', 'llm_evaluation-89', 'llm_evaluation-31', 'llm_evaluation-120'],
    bet: { saidIn: 'Said after a good demo', belief: 'It solved the famous one, so it can solve any like it.' },
    play: {
        toy: 'find-the-target',
        study: 'A study from 2025 told known coding problems again as new stories, with the same solution. The models that it tested scored lower on those.',
        claimId: 'llm_evaluation-89',
        note: 'The dots are made up. The study is real.',
    },
    decide: {
        who: 'Yusuf',
        ask: 'The AI solves the famous fence-post puzzle every time. So I let it count the posts for our customers\' fences, and 5 of 10 counts are wrong. What do I do?',
        job: {
            title: 'Ten fences',
            unit: 'had the right count',
            before: { label: 'The AI that knows the puzzle', good: 5 },
            after: { label: 'The AI that passed on our fences', good: 9 },
        },
        options: [
            {
                text: 'Keep going. It solved the puzzle, so it can count.',
                reply: 'It still solves the puzzle. 5 of 10 fences still have the wrong count.',
            },
            {
                text: 'Put the famous puzzle in the prompt as a reminder.',
                reply: 'It solved the puzzle again, and then got 5 of 10 fences wrong.',
            },
            {
                text: 'Test a few AIs on our old fences.',
                reply: 'This one got 11 of 20, and another one got 19. With that one, 9 of 10 counts are right.',
                right: true,
            },
        ],
        walkedIn: 'It solved the famous one.',
        leaving: 'It may just know the famous one. Test it on problems of your own.',
    },
    boss: {
        belief: 'It solved the famous one.',
        leaving: 'It may just know the famous one. Test it on problems of your own.',
        excuses: ['But that one is really hard!', 'Everybody tests with it.', 'It answered so fast!'],
    },
    prove: ['llm_evaluation-89', 'llm_evaluation-31'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatABenchmarkMeasures = {
    id: 'what-a-benchmark-measures',
    area: 'llm_evaluation',
    title: 'Number one',
    claimIds: ['llm_evaluation-37', 'llm_evaluation-36', 'llm_evaluation-56', 'llm_evaluation-57', 'llm_evaluation-45'],
    bet: { saidIn: 'Said while choosing a model', belief: 'It\'s top of the leaderboard, so it\'s the best one for us.' },
    play: {
        toy: 'find-the-target',
        study: 'In 2026, researchers compared 23 models on four general tests and on eight other tasks. The test scores could predict the results for only a narrow set of tasks.',
        claimId: 'llm_evaluation-37',
        note: 'The dots are made up. The study is real, and its general tests were about common sense.',
    },
    decide: {
        who: 'Agnes',
        ask: 'Our library took the AI at the top of a leaderboard. It writes the letters about late books, and 5 of 10 name the wrong fine. What do I do?',
        job: {
            title: 'Ten letters about late books',
            unit: 'named the right fine',
            before: { label: 'The top of the leaderboard', good: 5 },
            after: { label: 'The best on our old letters', good: 9 },
        },
        options: [
            {
                text: 'Stay with it. It\'s the best one there is.',
                reply: 'It\'s still at the top of the list. 5 of 10 letters still name the wrong fine.',
            },
            {
                text: 'Take the winner of another leaderboard.',
                reply: 'That\'s another AI, with another prize. 5 of 10 letters still name the wrong fine.',
            },
            {
                text: 'Test three AIs on 50 of our old letters.',
                reply: 'The one from 12th place did best. 9 of 10 of its letters name the right fine.',
                right: true,
            },
        ],
        walkedIn: 'It\'s number one.',
        leaving: 'A leaderboard has its own questions. Test the models on your own work.',
    },
    boss: {
        belief: 'It\'s number one.',
        leaving: 'A leaderboard has its own questions. Test the models on your own work.',
        excuses: ['It has a gold medal!', 'Who\'s ever heard of number 12?', 'The chart says so.'],
    },
    prove: ['llm_evaluation-37', 'llm_evaluation-36'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatAReportedGapSays = {
    id: 'what-a-reported-gap-says',
    area: 'llm_evaluation',
    title: 'Two scores, one test',
    claimIds: ['llm_evaluation-34', 'llm_evaluation-35', 'llm_evaluation-121', 'llm_evaluation-122'],
    bet: { saidIn: 'Said while reading two reports', belief: 'Same questions, same test. So we can compare the scores.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2024, researchers changed small things in a well-known test, such as the order of the answer choices, or how the answer gets picked. A model moved up to 8 places on the leaderboard.',
        claimId: 'llm_evaluation-35',
        note: 'Nothing here is made up. The models were open ones from 2024.',
    },
    decide: {
        who: 'Diego',
        ask: 'Two teams tested AIs for our hotel desk with the same multiple-choice questions. Theirs got 82 and ours 76, so we took theirs. Now 5 of 10 guests get a wrong answer. What now?',
        job: {
            title: 'Ten hotel guests',
            unit: 'got the right answer',
            before: { label: 'The winner of two tests', good: 5 },
            after: { label: 'The winner of one test', good: 9 },
        },
        options: [
            {
                text: 'Nothing. They were the same questions, so 82 beats 76.',
                reply: 'We kept theirs. 5 of 10 guests still get a wrong answer.',
            },
            {
                text: 'Run both AIs again, with the same script.',
                reply: 'In their version, the right answer always came first. With one script ours won, and 9 of 10 guests get a right answer.',
                right: true,
            },
            {
                text: 'Have both teams add 100 more questions to the test.',
                reply: 'Each team added them in its own way. Theirs won again, and 5 of 10 guests still get a wrong answer.',
            },
        ],
        walkedIn: 'It was the same test.',
        leaving: 'The same questions can give another score in another setup. Run both models in the same one.',
    },
    boss: {
        belief: 'It was the same test.',
        leaving: 'The same questions can give another score in another setup. Run both models in the same one.',
        excuses: ['A question is a question.', 'Six points is six points.', 'I can read a table, thank you.'],
    },
    prove: ['llm_evaluation-35'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz750Lessons = [exports.freshAndRewrittenTestItems, exports.whatABenchmarkMeasures, exports.whatAReportedGapSays];
// ---- End of QUIZ-750. ----
// ---- QUIZ-751: lessons 19 to 21, Benchmark Validity and Building Eval Sets. ----
exports.errorsInTheAnswerKey = {
    id: 'errors-in-the-answer-key',
    area: 'llm_evaluation',
    title: 'Marked wrong',
    claimIds: ['llm_evaluation-101', 'llm_evaluation-102', 'llm_evaluation-104', 'llm_evaluation-103'],
    bet: { saidIn: 'Said while grading', belief: 'It doesn\'t match the answer key, so it\'s wrong.' },
    play: {
        toy: 'move-the-lens',
        study: 'In 2024, researchers checked MMLU, one of the best-known tests for AI. They estimated that 6.49% of its questions are wrong, and 57% in its part about viruses.',
        claimId: 'llm_evaluation-101',
        note: 'The two tests are made up. The study is real.',
    },
    decide: {
        who: 'Hanna',
        ask: 'Our bot answers questions about the old town. By the answer key, only 5 of 10 answers are right. Our city guide says that the bot is pretty good. What do I do?',
        job: {
            title: 'Ten answers about the town',
            unit: 'were marked right',
            before: { label: 'With the old key', good: 5 },
            after: { label: 'With the corrected key', good: 9 },
        },
        options: [
            {
                text: 'Look up the five that don\'t match.',
                reply: 'Four of them were mistakes in the key. I corrected it, and 9 of 10 are marked right.',
                right: true,
            },
            {
                text: 'Teach the bot what the key says.',
                reply: 'It says what the key says now. Our guide tells me that four of the dates are wrong.',
            },
            {
                text: 'Get a stronger bot, and keep the key.',
                reply: 'It\'s a stronger one, and the key still marks 5 of its 10 answers wrong.',
            },
        ],
        walkedIn: 'The key says no.',
        leaving: 'An answer key can be wrong, too. Look up some of the misses before you blame the model.',
    },
    boss: {
        belief: 'The key says no.',
        leaving: 'An answer key can be wrong, too. Look up some of the misses before you blame the model.',
        excuses: ['It\'s printed right there!', 'Somebody must have checked it.', 'That\'s why it\'s called a key.'],
    },
    prove: ['llm_evaluation-101', 'llm_evaluation-102'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.arenaLeaderboards = {
    id: 'arena-leaderboards',
    area: 'llm_evaluation',
    title: 'Who\'s on top?',
    claimIds: ['llm_evaluation-61', 'llm_evaluation-59', 'llm_evaluation-58', 'llm_evaluation-60', 'llm_evaluation-62', 'llm_evaluation-94'],
    bet: { saidIn: 'Said about a public leaderboard', belief: 'With that many votes, a few bad ones don\'t matter.' },
    play: {
        toy: 'stop-the-run',
        study: 'In 2025, researchers put hundreds of rigged votes among 1.7 million real ones from a public leaderboard. The model that they wanted to help moved up.',
        claimId: 'llm_evaluation-58',
        note: 'The models, the votes and the scores are made up. The study is real.',
    },
    decide: {
        who: 'Milo',
        ask: 'Users of our recipe app vote on AI answers, and the winners go live. We have 40,000 votes, some of them careless clicks. 5 of 10 winners are bad. What do I do?',
        job: {
            title: 'Ten winners',
            unit: 'were good answers',
            before: { label: 'With all the votes', good: 5 },
            after: { label: 'Without the careless clicks', good: 9 },
        },
        options: [
            {
                text: 'Take out votes cast in under a second.',
                reply: 'That was 3 in 100 votes. Four of the winners changed, and 9 of 10 are good now.',
                right: true,
            },
            {
                text: 'Leave them in. 40,000 votes drown them out.',
                reply: 'We left them in. 5 of 10 winners are still bad answers.',
            },
            {
                text: 'Wait until we have 80,000 votes.',
                reply: 'We have them now, and twice as many careless clicks. 5 of 10 winners are still bad.',
            },
        ],
        walkedIn: 'It\'s only a few votes.',
        leaving: 'A few bad votes can decide a close race. Check the votes before you trust the winner.',
    },
    boss: {
        belief: 'It\'s only a few votes.',
        leaving: 'A few bad votes can decide a close race. Check the votes before you trust the winner.',
        excuses: ['We have thousands more!', 'They cancel each other out.', 'Who would cheat at this?'],
    },
    prove: ['llm_evaluation-58', 'llm_evaluation-59'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howTeamsEvaluateToday = {
    id: 'how-teams-evaluate-today',
    area: 'llm_evaluation',
    title: 'Forty check marks',
    claimIds: ['llm_evaluation-38', 'llm_evaluation-39', 'llm_evaluation-123', 'llm_evaluation-109', 'llm_evaluation-40'],
    bet: { saidIn: 'Said before a release', belief: 'All our tests are green, so the AI part works.' },
    play: {
        toy: 'pull-a-page',
        study: 'In 2026, researchers read 2,572 tests of open-source AI agents. Most of them tested one small piece, used stand-ins for other parts, and checked little of the result.',
        claimId: 'llm_evaluation-39',
        note: 'The cinema and its tests are made up. The study is real.',
    },
    decide: {
        who: 'Zeynep',
        ask: 'All 80 tests of our garden bot are green. I changed its prompt, and now 5 of 10 watering plans are wrong. The tests are still green. What do I do?',
        job: {
            title: 'Ten watering plans',
            unit: 'were right',
            before: { label: 'With 80 green tests', good: 5 },
            after: { label: 'With tests that ask the AI', good: 9 },
        },
        options: [
            {
                text: 'Look somewhere else. Green means that the bot works.',
                reply: 'I looked everywhere else. 5 of 10 plans still drown the cactus.',
            },
            {
                text: 'Write 80 more tests like the ones we have.',
                reply: 'All 160 are green. 5 of 10 plans are still wrong.',
            },
            {
                text: 'Add tests that ask the real AI for a plan.',
                reply: 'Half of them were red right away. I fixed the prompt, and 9 of 10 plans are right.',
                right: true,
            },
        ],
        walkedIn: 'The tests are green.',
        leaving: 'Green tests may never have asked the AI. Add some that do, and check what it says.',
    },
    boss: {
        belief: 'The tests are green.',
        leaving: 'Green tests may never have asked the AI. Add some that do, and check what it says.',
        excuses: ['Look at all that green!', 'Eighty tests can\'t be wrong.', 'It worked in the demo.'],
    },
    prove: ['llm_evaluation-39'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz751Lessons = [exports.errorsInTheAnswerKey, exports.arenaLeaderboards, exports.howTeamsEvaluateToday];
// ---- End of QUIZ-751. ----
// ---- QUIZ-752: lessons 22 to 24, Building Eval Sets. ----
exports.criteriaAndReferenceLabels = {
    id: 'criteria-and-reference-labels',
    area: 'llm_evaluation',
    title: 'Three rules',
    claimIds: ['llm_evaluation-74', 'llm_evaluation-111', 'llm_evaluation-124', 'llm_evaluation-127', 'llm_evaluation-128', 'llm_evaluation-97'],
    bet: { saidIn: 'Said at the end of a meeting', belief: 'Agree on the grading rules first. Then it\'s just work.' },
    play: {
        toy: 'stop-the-run',
        study: 'In two studies from 2024, people graded what an AI had written. Their rules changed while they graded, because grading was how they worked out what they wanted.',
        claimId: 'llm_evaluation-74',
        note: 'The replies and the rules are made up. The studies are real.',
    },
    decide: {
        who: 'Arne',
        ask: 'We set three grading rules for our theater bot before it wrote anything. Now 5 of 10 replies that pass are ones we\'d never send. What do I do?',
        job: {
            title: 'Ten replies that passed',
            unit: 'were fine to send',
            before: { label: 'With the first three rules', good: 5 },
            after: { label: 'With two more rules', good: 9 },
        },
        options: [
            {
                text: 'Stick to the rules. We all agreed on them.',
                reply: 'We stuck to them. 5 of 10 replies that pass still tell how the play ends.',
            },
            {
                text: 'Read 50 replies, and add the rules we missed.',
                reply: 'We missed two, about spoilers and about jokes. 9 of 10 replies that pass are fine now.',
                right: true,
            },
            {
                text: 'Find graders who follow the rules more closely.',
                reply: 'They follow every word. 5 of 10 replies that pass are still ones we\'d never send.',
            },
        ],
        walkedIn: 'The rules are settled.',
        leaving: 'You find missing rules while you grade. Read some replies first, and grade them all again when a rule changes.',
    },
    boss: {
        belief: 'The rules are settled.',
        leaving: 'You find missing rules while you grade. Read some replies first, and grade them all again when a rule changes.',
        excuses: ['We had a whole meeting!', 'There\'s no rule against it.', 'It\'s in the document.'],
    },
    prove: ['llm_evaluation-74'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whereTheItemsComeFrom = {
    id: 'where-the-items-come-from',
    area: 'llm_evaluation',
    title: 'A test in a minute',
    claimIds: ['llm_evaluation-75', 'llm_evaluation-76', 'llm_evaluation-77', 'llm_evaluation-73', 'llm_evaluation-41', 'llm_evaluation-95'],
    bet: { saidIn: 'Said when nobody has time', belief: 'Let an AI write the test. It has no favorites.' },
    play: {
        toy: 'temperature',
        study: 'In 2025, researchers let models write tests, for translation and for chat. Each model came out first on its own test.',
        claimId: 'llm_evaluation-76',
        note: 'The seven models and the counts are made up. The study is real. In a 2024 study, smaller models favored their own tests, and larger ones didn\'t.',
    },
    decide: {
        who: 'Lucia',
        ask: 'An AI wrote the test for our zoo\'s ticket bot, and I took the model that won it. Now 5 of 10 visitors get a wrong answer. What do I change?',
        job: {
            title: 'Ten zoo visitors',
            unit: 'got the right answer',
            before: { label: 'The winner of the AI\'s test', good: 5 },
            after: { label: 'The winner on visitors\' questions', good: 9 },
        },
        options: [
            {
                text: 'Nothing in the test. An AI has no favorites.',
                reply: 'I left it as it is. The model that won had written the test, and 5 of 10 answers are still wrong.',
            },
            {
                text: 'Make a new test from what visitors have asked.',
                reply: 'Another model won that one, and 9 of 10 visitors get a right answer.',
                right: true,
            },
            {
                text: 'Ask the same AI for 500 more questions.',
                reply: 'It wrote them in a minute, and the same model won. 5 of 10 answers are still wrong.',
            },
        ],
        walkedIn: 'It has no favorites.',
        leaving: 'A model can do better on a test that it wrote. Test with questions from real people.',
    },
    boss: {
        belief: 'It has no favorites.',
        leaving: 'A model can do better on a test that it wrote. Test with questions from real people.',
        excuses: ['I\'d never vote for myself.', 'It\'s only a machine.', 'It wrote 500 in a minute!'],
    },
    prove: ['llm_evaluation-76'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howManyItemsAndHowSure = {
    id: 'how-many-items-and-how-sure',
    area: 'llm_evaluation',
    title: 'One small line',
    claimIds: ['llm_evaluation-112', 'llm_evaluation-33', 'llm_evaluation-55', 'llm_evaluation-72'],
    bet: { saidIn: 'Said before a tiny edit', belief: 'It\'s one helpful line. It can\'t break anything.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2026, researchers added general advice to a prompt that worked. On one search task, a small model fell from 26 right answers to 9, out of 30.',
        claimId: 'llm_evaluation-112',
        note: 'Nothing here is made up. It was one small model, Qwen 2.5 7B, on one task.',
    },
    decide: {
        who: 'Piet',
        ask: 'I added “Keep it brief” to our ski school bot, and its greetings got better. Now 5 of 10 lesson plans leave something out. What do I do?',
        job: {
            title: 'Ten lesson plans',
            unit: 'were complete',
            before: { label: 'With the new line', good: 5 },
            after: { label: 'With the line for greetings only', good: 9 },
        },
        options: [
            {
                text: 'Test the line on everything the bot does.',
                reply: 'Only the plans got worse. The line is for greetings only now, and 9 of 10 plans are complete.',
                right: true,
            },
            {
                text: 'Leave the line. Three words can\'t do that.',
                reply: 'I left it, and gave the plans a new form. 5 of 10 still leave something out.',
            },
            {
                text: 'Add another line: “Don\'t leave anything out.”',
                reply: 'The greetings are long again. 5 of 10 plans still leave something out.',
            },
        ],
        walkedIn: 'It\'s only one line.',
        leaving: 'A helpful line can break something else. After each edit, run all of your test cases, and have plenty of them.',
    },
    boss: {
        belief: 'It\'s only one line.',
        leaving: 'A helpful line can break something else. After each edit, run all of your test cases, and have plenty of them.',
        excuses: ['But it\'s such good advice!', 'It fixed the greetings.', 'It must be something else.'],
    },
    prove: ['llm_evaluation-112'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz752Lessons = [exports.criteriaAndReferenceLabels, exports.whereTheItemsComeFrom, exports.howManyItemsAndHowSure];
// ---- End of QUIZ-752. ----
