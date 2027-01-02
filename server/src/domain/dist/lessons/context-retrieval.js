"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz778Lessons = exports.documentationForAnUnfamiliarLibrary = exports.cuttingAndOrderingCodeContext = exports.quiz777Lessons = exports.structureOverSimilarCode = exports.theWholeRepositoryIsTooMuch = exports.quiz776Lessons = exports.contextFromTheRestOfTheRepository = exports.whatLongContextCosts = exports.longContextOrRetrieval = exports.quiz775Lessons = exports.whatANeedleTestMisses = exports.placementInARealPipeline = exports.theAdvertisedWindowAndTheRealOne = exports.quiz774Lessons = exports.lostInTheMiddle = exports.retrieveLessAttachLess = exports.duplicatesAndDiversity = exports.quiz773Lessons = exports.compressingWhatYouRetrieved = exports.fewerTokensBetterAnswers = exports.nearMissesHurtMost = exports.quiz772Lessons = exports.morePassagesThenWorseAnswers = exports.whatEachChunkCarries = exports.semanticChunkingWorthIt = exports.quiz771Lessons = exports.splitsThatFollowStructure = exports.chunkingMovesTheScore = exports.noBestChunkSize = exports.quiz770Lessons = exports.preparationBeforeTheChunker = exports.readingAVectorSearchBenchmark = exports.theIndexSetsSpeedNotQuality = exports.quiz769Lessons = exports.theLimitOfOneVector = exports.whatAnEmbeddingMisses = exports.whereRetrievalEffortPays = exports.quiz768Lessons = exports.keywordAndDenseTogether = exports.keywordSearchAsTheBaseline = exports.howToJudgeARetrievalSystem = exports.quiz767Lessons = exports.checkingTheCitations = exports.citationsThatDoNotBackTheAnswer = exports.whenTheSourcesCannotAnswer = exports.quiz766Lessons = exports.whenRetrievalMakesItWorse = exports.fewerMadeUpAnswersNotNone = exports.whatRetrievalBuys = void 0;
// The lessons of Context & Retrieval, in thirteen batches (E54). The plan is
// docs/notes/2026-11-21-context-retrieval-lesson-plan.md. Each batch writes its
// lessons in its own marked section and exports its own array.
// ---- QUIZ-766: lessons 1 to 3, Grounding in Sources. ----
exports.whatRetrievalBuys = {
    id: 'what-retrieval-buys',
    area: 'context_retrieval',
    title: 'An open-book exam',
    claimIds: ['context_retrieval-01', 'context_retrieval-02', 'context_retrieval-67', 'context_retrieval-66', 'context_retrieval-108'],
    bet: { saidIn: 'Said while planning a bot', belief: 'Let it look things up, and its score will jump.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2026, five open models answered biomedical questions. Letting them search first added only 1 to 2 points. Which model it was mattered far more than how it searched, or where.',
        claimId: 'context_retrieval-66',
        note: 'Nothing here is made up. This is one study, of one subject that these models already knew.',
    },
    decide: {
        who: 'Nora',
        ask: 'Our bot answers questions about baking, such as why bread sinks. I let it search 20 cookbooks. It finds good pages, and 4 of 10 answers are still wrong. What do I change?',
        job: {
            title: 'Ten baking questions',
            unit: 'got a right answer',
            before: { label: 'With the cookbooks', good: 6 },
            after: { label: 'With another model, too', good: 9 },
        },
        options: [
            {
                text: 'Try another model on the same ten questions.',
                reply: 'The second one that I tried got 9 of 10. The cookbooks are the same as before.',
                right: true,
            },
            {
                text: 'Give it more pages from each search.',
                reply: 'It reads ten pages now, and not three. 4 of 10 answers are still wrong.',
            },
            {
                text: 'Add 20 more cookbooks to the search.',
                reply: 'It has 40 books to look in. 4 of 10 answers are still wrong.',
            },
        ],
        walkedIn: 'Search makes the score jump.',
        leaving: 'Search can help with what a model doesn\'t know. If it knows the subject, try another model.',
    },
    boss: {
        belief: 'Search makes the score jump.',
        leaving: 'Search can help with what a model doesn\'t know. If it knows the subject, try another model.',
        excuses: ['It can look up anything now!', 'Just wait for the next page.', 'One more book will do it.'],
    },
    prove: ['context_retrieval-66'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.fewerMadeUpAnswersNotNone = {
    id: 'fewer-made-up-answers-not-none',
    area: 'context_retrieval',
    title: 'Straight from the source',
    claimIds: ['context_retrieval-03', 'context_retrieval-04', 'context_retrieval-05', 'context_retrieval-71', 'context_retrieval-44'],
    bet: { saidIn: 'Said when search went live', belief: 'It reads our real documents now. It can\'t make things up.' },
    play: {
        toy: 'shield',
        study: 'In 2024, researchers tested AI tools for lawyers that search legal documents before they answer. On 17 to 33% of the questions, the tools still made something up.',
        claimId: 'context_retrieval-03',
        note: 'The pool and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Idris',
        ask: 'Our ferry bot reads our real rules before it answers. 3 of 10 answers still promise something that we don\'t offer. What do I do?',
        job: {
            title: 'Ten answers',
            unit: 'promised only what we offer',
            before: { label: 'With the real rules', good: 7 },
            after: { label: 'With a check after it, too', good: 9 },
        },
        options: [
            {
                text: 'Nothing. It reads the real rules, so those were flukes.',
                reply: 'The next ten had three more. One of them promised a free breakfast.',
            },
            {
                text: 'Add a line that says “Don\'t make anything up.”',
                reply: 'It said that it never would. 3 of 10 still promise something we don\'t offer.',
            },
            {
                text: 'Check each answer against the rules before it goes out.',
                reply: 'The check took out two free breakfasts. 9 of 10 are fine, and I still read some myself.',
                right: true,
            },
        ],
        walkedIn: 'It can\'t make things up.',
        leaving: 'Real documents usually mean fewer made-up answers, and not none. Check what it writes against them.',
    },
    boss: {
        belief: 'It can\'t make things up.',
        leaving: 'Real documents usually mean fewer made-up answers, and not none. Check what it writes against them.',
        excuses: ['But I read the whole page!', 'It must be in there somewhere.', 'I only added one small thing.'],
    },
    prove: ['context_retrieval-03'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whenRetrievalMakesItWorse = {
    id: 'when-retrieval-makes-it-worse',
    area: 'context_retrieval',
    title: 'Search, just to be safe',
    claimIds: ['context_retrieval-06', 'context_retrieval-07', 'context_retrieval-12', 'context_retrieval-49'],
    bet: { saidIn: 'Said before turning on search', belief: 'Give it search. At worst, that changes nothing.' },
    play: {
        toy: 'temperature',
        study: 'Models of 2023 were tested with search and without. When most of the pages were no help with the question, they could do worse than with no search at all.',
        claimId: 'context_retrieval-06',
        note: 'The painter and the counts are made up. The study is real. Newer top models lose less to wrong pages.',
    },
    decide: {
        who: 'Pilar',
        ask: 'Our bot names birds for hikers. Last week I let it search our blog, too. Most pages it finds are about trails, and now 5 of 10 names are wrong. What do I do?',
        job: {
            title: 'Ten birds',
            unit: 'got the right name',
            before: { label: 'With the blog', good: 5 },
            after: { label: 'Without it', good: 8 },
        },
        options: [
            {
                text: 'Leave it on. Extra pages can\'t be the problem.',
                reply: 'I looked for the problem somewhere else all week. 5 of 10 names are still wrong.',
            },
            {
                text: 'Turn the search off, and ask the same ten again.',
                reply: '8 of 10 are right. So it was the blog, and it stays off for now.',
                right: true,
            },
            {
                text: 'Let it read twenty pages each time, and not five.',
                reply: 'Now it reads even more about trails. 5 of 10 names are still wrong.',
            },
        ],
        walkedIn: 'At worst, search changes nothing.',
        leaving: 'Wrong pages can spoil a right answer. Test your bot with search and without it.',
    },
    boss: {
        belief: 'At worst, search changes nothing.',
        leaving: 'Wrong pages can spoil a right answer. Test your bot with search and without it.',
        excuses: ['I only brought you some pages.', 'Just skip the ones you don\'t need.', 'It\'s good to have them, just in case.'],
    },
    prove: ['context_retrieval-06'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz766Lessons = [exports.whatRetrievalBuys, exports.fewerMadeUpAnswersNotNone, exports.whenRetrievalMakesItWorse];
// ---- QUIZ-767: lessons 4 to 6, Grounding in Sources. ----
exports.whenTheSourcesCannotAnswer = {
    id: 'when-the-sources-cannot-answer',
    area: 'context_retrieval',
    title: 'A question for the docs',
    claimIds: ['context_retrieval-11', 'context_retrieval-70', 'context_retrieval-142'],
    bet: { saidIn: 'Said about a help bot', belief: 'If the answer isn\'t in our docs, it\'ll say so.' },
    play: {
        toy: 'pull-a-page',
        study: 'Three studies, of models up to 2024, gave them pages that didn\'t hold the answer or that disagreed. The models often didn\'t notice, and made up an answer.',
        claimId: 'context_retrieval-11',
        note: 'The campsite is made up. The studies are real.',
    },
    decide: {
        who: 'Sven',
        ask: 'Our bakery bot answers from our recipe sheets. I asked it ten things that aren\'t in them, and it answered seven anyway. What do I change?',
        job: {
            title: 'Ten questions the sheets can\'t answer',
            unit: 'got an honest “I don\'t know”',
            before: { label: 'With the sheets', good: 3 },
            after: { label: 'With a check first', good: 8 },
        },
        options: [
            {
                text: 'Nothing. It must have found them in there somewhere.',
                reply: 'I read every sheet. They aren\'t in there. It still answers 7 of 10.',
            },
            {
                text: 'First check if a sheet holds the answer. If not, say so.',
                reply: 'Now 8 of 10 get an “I don\'t know”. I\'m writing new sheets for those.',
                right: true,
            },
            {
                text: 'Move to a bigger model that knows its own limits.',
                reply: 'It writes nicer sentences. It still makes up 7 of 10 answers.',
            },
        ],
        walkedIn: 'It\'ll say if it isn\'t there.',
        leaving: 'A bot may not notice that the answer is missing. Ask it things your docs don\'t cover.',
    },
    boss: {
        belief: 'It\'ll say if it isn\'t there.',
        leaving: 'A bot may not notice that the answer is missing. Ask it things your docs don\'t cover.',
        excuses: ['You asked, so I answered.', 'I\'m sure I read it somewhere.', 'Nobody told me that a page was gone.'],
    },
    prove: ['context_retrieval-11'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.citationsThatDoNotBackTheAnswer = {
    id: 'citations-that-do-not-back-the-answer',
    area: 'context_retrieval',
    title: 'A link after each sentence',
    claimIds: ['context_retrieval-137', 'context_retrieval-138', 'context_retrieval-139', 'context_retrieval-143'],
    bet: { saidIn: 'Said about an AI answer', belief: 'There\'s a source after every sentence, so it\'s true.' },
    play: {
        toy: 'move-the-lens',
        study: 'A 2023 audit of AI search tools found that only about half of their sentences were fully backed by the sources they gave. Three other audits, up to 2026, found gaps, too.',
        claimId: 'context_retrieval-137',
        note: 'The two answers are made up. The audits are real.',
    },
    decide: {
        who: 'Amara',
        ask: 'The AI writes the signs for our animal park. Each fact has a link to a real page. I printed ten, and 4 were wrong. What do I do before the next ten?',
        job: {
            title: 'Ten signs',
            unit: 'were right',
            before: { label: 'Printed with a link', good: 6 },
            after: { label: 'After reading the page', good: 9 },
        },
        options: [
            {
                text: 'Open each link, and see if the page says that.',
                reply: 'Three pages said something else, and I fixed those signs. 9 of 10 are right.',
                right: true,
            },
            {
                text: 'Test that each link works, and then print them.',
                reply: 'All ten links work. 4 of 10 signs are wrong again.',
            },
            {
                text: 'Ask it to give two links for each fact.',
                reply: 'Now there are twenty links. 4 of 10 signs are wrong again.',
            },
        ],
        walkedIn: 'It has a source, so it\'s true.',
        leaving: 'A link tells you where to look. Open it, and see if the page really says that.',
    },
    boss: {
        belief: 'It has a source, so it\'s true.',
        leaving: 'A link tells you where to look. Open it, and see if the page really says that.',
        excuses: ['But there\'s a little number!', 'The link works. I tried it.', 'Nobody ever opens those.'],
    },
    prove: ['context_retrieval-137', 'context_retrieval-138'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.checkingTheCitations = {
    id: 'checking-the-citations',
    area: 'context_retrieval',
    title: 'All green',
    claimIds: ['context_retrieval-140', 'context_retrieval-141', 'context_retrieval-69'],
    bet: { saidIn: 'Said before sending a report', belief: 'The checker passed every citation, so they all hold.' },
    play: {
        toy: 'stop-the-run',
        study: 'In 2024, automatic checkers were compared with people who judged if a source backs a sentence. The checkers had trouble telling “partly” from “fully” and from “not at all”, and no single one was best.',
        claimId: 'context_retrieval-69',
        note: 'The sentences are made up. The study is real.',
    },
    decide: {
        who: 'Kofi',
        ask: 'The AI writes our clinic\'s leaflets, and a checker compares each sentence with its source. It passed all ten, and 4 say more than their source. What do I change?',
        job: {
            title: 'Ten sentences',
            unit: 'were fully backed',
            before: { label: 'Passed by the checker', good: 6 },
            after: { label: 'Read by a nurse, too', good: 9 },
        },
        options: [
            {
                text: 'Nothing. It passed them, so they\'re close enough.',
                reply: 'A patient asked about a sentence that no source has. 4 of the next ten say too much, too.',
            },
            {
                text: 'Run the checker a second time on each sentence.',
                reply: 'It passed all ten again. 4 of them still say more than their source.',
            },
            {
                text: 'Keep the checker, and have a nurse read what it passed.',
                reply: 'She fixed three that were only half backed. 9 of 10 hold now, and we\'re keeping the checker.',
                right: true,
            },
        ],
        walkedIn: 'The checker passed it.',
        leaving: 'A checker can miss a sentence that\'s only half backed. Read some of what it passed.',
    },
    boss: {
        belief: 'The checker passed it.',
        leaving: 'A checker can miss a sentence that\'s only half backed. Read some of what it passed.',
        excuses: ['Everything was green!', 'Half of it is in there.', 'I checked it. Twice.'],
    },
    prove: ['context_retrieval-69'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz767Lessons = [exports.whenTheSourcesCannotAnswer, exports.citationsThatDoNotBackTheAnswer, exports.checkingTheCitations];
// ---- QUIZ-768: lessons 7 to 9. Its batch replaces the empty array below. ----
exports.howToJudgeARetrievalSystem = {
    id: 'how-to-judge-a-retrieval-system',
    area: 'context_retrieval',
    title: 'Before the doors open',
    claimIds: ['context_retrieval-41', 'context_retrieval-105', 'context_retrieval-42'],
    bet: { saidIn: 'Said the day before launch', belief: 'It passed all our tests, so it\'s ready for real users.' },
    play: {
        toy: 'find-the-target',
        study: 'A 2024 report looks back on three projects that built bots with search. One of its lessons: you can only find out if such a bot works while people use it.',
        claimId: 'context_retrieval-42',
        note: 'The bot and the dots are made up. The report is real. It tells what three projects learned, and it isn\'t an experiment.',
    },
    decide: {
        who: 'Lena',
        ask: 'Our theater\'s ticket bot passed all 40 of our tests, and it opens on Friday. Twenty regulars tried it early, and 4 of 10 answers were no use to them. What now?',
        job: {
            title: 'Ten real questions',
            unit: 'got a useful answer',
            before: { label: 'After our 40 tests', good: 6 },
            after: { label: 'After a month with regulars', good: 8 },
        },
        options: [
            {
                text: 'Open it on Friday. It passed every test we have.',
                reply: 'We did. 4 of 10 answers are no use, and now everybody gets them.',
            },
            {
                text: 'Write 40 more tests ourselves, and open it after that.',
                reply: 'It passed those, too. 4 of 10 real questions still get no useful answer.',
            },
            {
                text: 'Keep it to the regulars, and fix what goes wrong there.',
                reply: 'They asked about lost scarves and late trains. We\'d never thought of that. 8 of 10 answers help now.',
                right: true,
            },
        ],
        walkedIn: 'It passed, so it\'s ready.',
        leaving: 'Your tests only ask what you thought of. Start with a few real users, and keep fixing.',
    },
    boss: {
        belief: 'It passed, so it\'s ready.',
        leaving: 'Your tests only ask what you thought of. Start with a few real users, and keep fixing.',
        excuses: ['Forty out of forty!', 'Who would ever ask that?', 'It worked when I tried it.'],
    },
    prove: ['context_retrieval-42'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.keywordSearchAsTheBaseline = {
    id: 'keyword-search-as-the-baseline',
    area: 'context_retrieval',
    title: 'Out with the old search',
    claimIds: ['context_retrieval-28', 'context_retrieval-27', 'context_retrieval-29', 'context_retrieval-48'],
    bet: { saidIn: 'Said while picking a search', belief: 'Search by meaning is newer, so it beats keywords.' },
    play: {
        toy: 'stop-the-run',
        study: 'In 2021 and 2022, researchers tested searches on 18 sets of English texts. Those that go by meaning often did worse than plain keywords on texts unlike the ones they had trained on.',
        claimId: 'context_retrieval-27',
        note: 'The places and the counts are made up. The study is real. Some newer searches by meaning do beat keywords, even on texts that are new to them.',
    },
    decide: {
        who: 'Tomas',
        ask: 'Our ferry crew looks things up in the ship\'s papers. I put in a new search that goes by meaning, and now 6 of 10 searches miss the right page. What do I do?',
        job: {
            title: 'Ten searches on board',
            unit: 'found the right page',
            before: { label: 'With the new search', good: 4 },
            after: { label: 'With plain keywords', good: 8 },
        },
        options: [
            {
                text: 'Keep it. It\'s newer, so it\'ll win in the end.',
                reply: 'I gave it a month. 6 of 10 still miss, and the crew has gone back to paper.',
            },
            {
                text: 'Run the old keyword search on the same ten.',
                reply: 'It found 8 of 10, so I put it back. The next new one has to beat that first.',
                right: true,
            },
            {
                text: 'Ask the crew to type whole sentences.',
                reply: 'They typed very nice sentences. 6 of 10 still miss the right page.',
            },
        ],
        walkedIn: 'Newer means better.',
        leaving: 'A newer search can lose on your pages. Test it against plain keywords first.',
    },
    boss: {
        belief: 'Newer means better.',
        leaving: 'A newer search can lose on your pages. Test it against plain keywords first.',
        excuses: ['But it really understands you!', 'Nobody types keywords any more.', 'It only needs to settle in.'],
    },
    prove: ['context_retrieval-29', 'context_retrieval-27'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.keywordAndDenseTogether = {
    id: 'keyword-and-dense-together',
    area: 'context_retrieval',
    title: 'May the best search win',
    claimIds: ['context_retrieval-30', 'context_retrieval-31', 'context_retrieval-76'],
    bet: { saidIn: 'Said after testing two searches', belief: 'Find out which search is better, and drop the other.' },
    play: {
        toy: 'shield',
        study: 'In studies from 2021 to 2023, a search by keywords and a search by meaning did better together than either did alone. In one of them, the pair beat the better of the two by 9.54%.',
        claimId: 'context_retrieval-30',
        note: 'The travel agency and the counts are made up. The studies are real.',
    },
    decide: {
        who: 'Yuki',
        ask: 'Our library tested two searches. The one by meaning found 6 of 10 books, and the one by keywords found 5. Readers still ask me for the other four. What do I do?',
        job: {
            title: 'Ten books',
            unit: 'turned up',
            before: { label: 'With the winner', good: 6 },
            after: { label: 'With both searches', good: 9 },
        },
        options: [
            {
                text: 'Merge the two lists, and show the top of that.',
                reply: '9 of 10 turn up now. Keywords found three that the winner had missed.',
                right: true,
            },
            {
                text: 'Keep the one by meaning. It won the test.',
                reply: 'It won, and 4 of 10 still don\'t turn up. I know those four by heart now.',
            },
            {
                text: 'Test both on more books, and keep the winner.',
                reply: 'It won again, 30 to 26. I dropped the other one, and the same four still don\'t turn up.',
            },
        ],
        walkedIn: 'Keep the better one.',
        leaving: 'The weaker search can find what the better one misses. Test both together before you drop one.',
    },
    boss: {
        belief: 'Keep the better one.',
        leaving: 'The weaker search can find what the better one misses. Test both together before you drop one.',
        excuses: ['There can only be one winner.', 'Why would I keep the loser?', 'Two of them is just a mess.'],
    },
    prove: ['context_retrieval-30'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz768Lessons = [exports.howToJudgeARetrievalSystem, exports.keywordSearchAsTheBaseline, exports.keywordAndDenseTogether];
// ---- QUIZ-769: lessons 10 to 12, Search & Ranking. ----
exports.whereRetrievalEffortPays = {
    id: 'where-retrieval-effort-pays',
    area: 'context_retrieval',
    title: 'It got it wrong again',
    claimIds: ['context_retrieval-08', 'context_retrieval-73', 'context_retrieval-74', 'context_retrieval-75', 'context_retrieval-113'],
    bet: { saidIn: 'Said after a wrong answer', belief: 'It gave a wrong answer, so we need a better model.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In a legal test, researchers traced the outcomes to a step. 74.25% came down to the search missing something, and 2.58% to putting the answer into words.',
        claimId: 'context_retrieval-08',
        note: 'Nothing here is made up. It\'s one test with legal questions, so the numbers for your own bot can be different.',
    },
    decide: {
        who: 'Greta',
        ask: 'The bot of our bakery chain looks up a page, and then it answers. 6 of 10 answers about opening hours are wrong. My boss wants a better model. What do I do?',
        job: {
            title: 'Ten answers',
            unit: 'were right',
            before: { label: 'As it is now', good: 4 },
            after: { label: 'With the search fixed', good: 9 },
        },
        options: [
            {
                text: 'Look at the pages it got for those six.',
                reply: 'Five times it got the page of another shop. I fixed the search, and 9 of 10 are right.',
                right: true,
            },
            {
                text: 'Buy the better model. It\'ll work it out.',
                reply: 'It writes beautifully, and it costs three times as much. 6 of 10 are still wrong.',
            },
            {
                text: 'Tell it to check each answer before it replies.',
                reply: 'It checked them against the same pages. 6 of 10 are still wrong.',
            },
        ],
        walkedIn: 'The model is too weak.',
        leaving: 'The model can\'t use a page that it never got. Look at what the search found first.',
    },
    boss: {
        belief: 'The model is too weak.',
        leaving: 'The model can\'t use a page that it never got. Look at what the search found first.',
        excuses: ['The next one will get it.', 'It just isn\'t smart enough.', 'Have you seen the new one?'],
    },
    prove: ['context_retrieval-08', 'context_retrieval-73'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatAnEmbeddingMisses = {
    id: 'what-an-embedding-misses',
    area: 'context_retrieval',
    title: 'It knows what you mean',
    claimIds: ['context_retrieval-33', 'context_retrieval-34', 'context_retrieval-51'],
    bet: { saidIn: 'Said while trying a new search', belief: 'It searches by meaning, so it knows that without means without.' },
    play: {
        toy: 'move-the-lens',
        study: 'Three studies, from 2019, 2025 and 2026, looked at the scores that a search by meaning uses. A sentence and the same sentence with a “not” in it often got nearly the same score.',
        claimId: 'context_retrieval-33',
        note: 'The hits and their scores are made up. The studies are real.',
    },
    decide: {
        who: 'Omar',
        ask: 'People ask our pet shop for dog toys without a squeaker. The search goes by meaning, and 5 of 10 hits squeak. What do I try?',
        job: {
            title: 'Ten dog toys',
            unit: 'were quiet',
            before: { label: 'With the search alone', good: 5 },
            after: { label: 'With a filter', good: 9 },
        },
        options: [
            {
                text: 'Say it more clearly: “no squeaker, please”.',
                reply: 'I tried four ways to say it. 5 of 10 still squeak, and so does my dog.',
            },
            {
                text: 'Show only the hits with the highest scores.',
                reply: 'The one at the very top squeaks the loudest. 5 of 10 still do.',
            },
            {
                text: 'Filter by the “squeaks” box on each product.',
                reply: 'We had that box all along. 9 of 10 are quiet now, and one had the wrong tick.',
                right: true,
            },
        ],
        walkedIn: 'It knows what without means.',
        leaving: 'A high score can hide a not or a without. Use a filter, or have the hits read.',
    },
    boss: {
        belief: 'It knows what without means.',
        leaving: 'A high score can hide a not or a without. Use a filter, or have the hits read.',
        excuses: ['But look at that score!', 'It got every word you said.', 'You have to ask it nicely.'],
    },
    prove: ['context_retrieval-33'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.theLimitOfOneVector = {
    id: 'the-limit-of-one-vector',
    area: 'context_retrieval',
    title: 'Just a little more training',
    claimIds: ['context_retrieval-32', 'context_retrieval-96', 'context_retrieval-95'],
    bet: { saidIn: 'Said about a search that keeps missing', belief: 'It just needs more training on searches like ours.' },
    play: {
        toy: 'temperature',
        study: 'Studies from 2025 and 2026 tried searches that are hard for a model with one list of numbers per text. Training it on such searches closed little of the gap to models that keep several lists.',
        claimId: 'context_retrieval-96',
        note: 'The tents and the counts are made up. The studies are real. One trained model also lost over 40% on a test with ordinary searches.',
    },
    decide: {
        who: 'Ines',
        ask: 'Our plant shop keeps one list of numbers per plant. “Likes shade, safe for cats, blooms in winter” fails 7 of 10 times, even after training on 2,000 such searches. What do I try?',
        job: {
            title: 'Ten plant searches',
            unit: 'found the right plant',
            before: { label: 'With one list per plant', good: 3 },
            after: { label: 'With several lists', good: 8 },
        },
        options: [
            {
                text: 'Train it on 20,000 more. It\'s getting there.',
                reply: '7 of 10 still fail. And now a simple search for roses finds a fern.',
            },
            {
                text: 'Try a model that keeps several lists per plant.',
                reply: '8 of 10 work now. The shade, the cats and the winter no longer share one list.',
                right: true,
            },
            {
                text: 'Write longer and better texts about the plants.',
                reply: 'They\'re lovely to read. 7 of 10 searches still fail.',
            },
        ],
        walkedIn: 'It only needs more training.',
        leaving: 'Training may not fix searches that mix several wishes. Try a model that keeps several lists per text.',
    },
    boss: {
        belief: 'It only needs more training.',
        leaving: 'Training may not fix searches that mix several wishes. Try a model that keeps several lists per text.',
        excuses: ['One more round, I promise.', 'It was so close last time!', 'You can never train enough.'],
    },
    prove: ['context_retrieval-96'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz769Lessons = [exports.whereRetrievalEffortPays, exports.whatAnEmbeddingMisses, exports.theLimitOfOneVector];
// ---- QUIZ-770: lessons 13 to 15. Its batch replaces the empty array below. ----
exports.theIndexSetsSpeedNotQuality = {
    id: 'the-index-sets-speed-not-quality',
    area: 'context_retrieval',
    title: 'Time for a real one',
    claimIds: ['context_retrieval-94', 'context_retrieval-72', 'context_retrieval-09', 'context_retrieval-93'],
    bet: { saidIn: 'Said in a planning meeting', belief: 'The answers are bad. Let\'s get a real vector database.' },
    play: {
        toy: 'pull-a-page',
        study: 'A 2026 study tried different parts in a question-answering system. What decides which pages are close made a clear difference to the quality. The kind of index, which looks up those pages fast, made hardly any.',
        claimId: 'context_retrieval-09',
        note: 'The town\'s bot is made up. The study is real. The index still matters for the speed and the cost.',
    },
    decide: {
        who: 'Ravi',
        ask: 'Our clinic\'s bot sends people a leaflet. It\'s fast, but 5 of 10 leaflets are about the wrong thing. The team wants a real vector database. What do I tell them?',
        job: {
            title: 'Ten leaflets',
            unit: 'were the right ones',
            before: { label: 'As it is now', good: 5 },
            after: { label: 'With another matching model', good: 9 },
        },
        options: [
            {
                text: 'Yes, get one. Ours was never made for this.',
                reply: 'It took three weeks to move. It\'s even faster, and 5 of 10 leaflets are still wrong.',
            },
            {
                text: 'Not yet. Try other matching models on those ten.',
                reply: 'The third one got 9 of 10. We never touched the database.',
                right: true,
            },
            {
                text: 'Not yet. Put ours on a faster server first.',
                reply: 'People get the wrong leaflet in half the time now. Still 5 of 10.',
            },
        ],
        walkedIn: 'We need a real database.',
        leaving: 'The index is there for speed. For better answers, try another model for the matching.',
    },
    boss: {
        belief: 'We need a real database.',
        leaving: 'The index is there for speed. For better answers, try another model for the matching.',
        excuses: ['All the big companies have one.', 'You get what you pay for.', 'It says vector right on the box.'],
    },
    prove: ['context_retrieval-72', 'context_retrieval-09'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.readingAVectorSearchBenchmark = {
    id: 'reading-a-vector-search-benchmark',
    area: 'context_retrieval',
    title: 'Nearly a perfect score',
    claimIds: ['context_retrieval-98', 'context_retrieval-99', 'context_retrieval-97'],
    bet: { saidIn: 'Said while reading a benchmark', belief: 'It finds the nearest ones, so it finds the right ones.' },
    play: {
        toy: 'find-the-target',
        study: 'A 2025 benchmark ranked 13 search methods by how many of the nearest items they found, and how fast. Then it ranked them by how well they did in real uses. The order was quite different.',
        claimId: 'context_retrieval-98',
        note: 'The dots are made up. The study is real.',
    },
    decide: {
        who: 'Maud',
        ask: 'Our ferry line bought a search that finds 98% of the nearest pages. That\'s what the ad says. But 5 of 10 passengers get the wrong timetable. What do I do?',
        job: {
            title: 'Ten passengers',
            unit: 'got the right timetable',
            before: { label: 'Picked by the ad', good: 5 },
            after: { label: 'Picked by our own test', good: 9 },
        },
        options: [
            {
                text: 'Test a few searches on what passengers ask.',
                reply: 'One with only 95% in its ad won. 9 of 10 passengers get the right timetable now.',
                right: true,
            },
            {
                text: 'Leave the search alone. 98% is nearly perfect.',
                reply: 'It still is. And 5 of 10 passengers are still standing at the wrong pier.',
            },
            {
                text: 'Tune it until it finds all of the nearest pages.',
                reply: 'It finds 99.9% of them now. 5 of 10 passengers still get the wrong timetable.',
            },
        ],
        walkedIn: 'Nearest means right.',
        leaving: 'The nearest page may not be the useful one. Test a search with what your users ask.',
    },
    boss: {
        belief: 'Nearest means right.',
        leaving: 'The nearest page may not be the useful one. Test a search with what your users ask.',
        excuses: ['But it\'s right next to it!', 'Look at that score!', 'You can\'t get any closer.'],
    },
    prove: ['context_retrieval-98'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.preparationBeforeTheChunker = {
    id: 'preparation-before-the-chunker',
    area: 'context_retrieval',
    title: 'Just upload them',
    claimIds: ['context_retrieval-106', 'context_retrieval-129', 'context_retrieval-130', 'context_retrieval-107'],
    bet: { saidIn: 'Said while setting up a help bot', belief: 'Just upload the PDFs. It can read them.' },
    play: {
        toy: 'move-the-lens',
        study: 'Four studies from 2024 to 2026 found that mistakes made while turning documents into text can end up in the answers. In one of them, accuracy ranged from 86.2% to 94.1%, depending on how the PDFs were prepared.',
        claimId: 'context_retrieval-129',
        note: 'The bakery and the pool are made up. The studies are real.',
    },
    decide: {
        who: 'Hugo',
        ask: 'Our bot answers from the scanned timetables of our buses. It got all the files, and it still says the wrong time in 5 of 10 answers. What do I try?',
        job: {
            title: 'Ten bus times',
            unit: 'were right',
            before: { label: 'With the scans as they were', good: 5 },
            after: { label: 'With the scans done again', good: 9 },
        },
        options: [
            {
                text: 'Tell it to read the files more carefully.',
                reply: 'It says that it read them very carefully. 5 of 10 times are still wrong.',
            },
            {
                text: 'Give it a better search for the right timetable.',
                reply: 'It finds the right one each time now. 5 of 10 times are still wrong.',
            },
            {
                text: 'Hold the saved text beside a few real pages.',
                reply: 'Half the sevens had turned into ones. We scanned the pages again, and 9 of 10 times are right.',
                right: true,
            },
        ],
        walkedIn: 'It can read the PDFs.',
        leaving: 'A mistake in the saved text can end up in the answer. Hold a few pages beside it.',
    },
    boss: {
        belief: 'It can read the PDFs.',
        leaving: 'A mistake in the saved text can end up in the answer. Hold a few pages beside it.',
        excuses: ['It said that the upload worked!', 'It looks fine on my screen.', 'It reads faster than you do.'],
    },
    prove: ['context_retrieval-129'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz770Lessons = [exports.theIndexSetsSpeedNotQuality, exports.readingAVectorSearchBenchmark, exports.preparationBeforeTheChunker];
// ---- QUIZ-771: lessons 16 to 18, Chunking & Document Preparation. ----
exports.noBestChunkSize = {
    id: 'no-best-chunk-size',
    area: 'context_retrieval',
    title: 'How long should a piece be?',
    claimIds: ['context_retrieval-35', 'context_retrieval-64', 'context_retrieval-62'],
    bet: { saidIn: 'Said while setting up a search', belief: 'Somebody must have worked out the best chunk size.' },
    play: {
        toy: 'temperature',
        study: 'Three studies from 2025 and 2026 found no best size. Small pieces did better on short facts, and large ones on answers that need a lot of context.',
        claimId: 'context_retrieval-35',
        note: 'The campsite and the counts are made up. The studies are real.',
    },
    decide: {
        who: 'Zola',
        ask: 'I cut our museum guide into pieces of 100 words, because a post said that\'s best. Visitors ask about whole floors, and 6 of 10 answers are thin. What now?',
        job: {
            title: 'Ten questions about a floor',
            unit: 'got a full answer',
            before: { label: 'With pieces of 100 words', good: 4 },
            after: { label: 'With the size that tested best', good: 9 },
        },
        options: [
            {
                text: 'Keep 100. Somebody has tested that size.',
                reply: 'They had, with other questions. 6 of 10 of our answers are still thin.',
            },
            {
                text: 'Go down to 50. Smaller pieces are more exact.',
                reply: 'It gets the dates of the paintings right. 7 of 10 answers about a floor are thin now.',
            },
            {
                text: 'Try a few sizes on what your visitors ask.',
                reply: '800 did best for us. 9 of 10 answers cover the whole floor now.',
                right: true,
            },
        ],
        walkedIn: 'One size is the best.',
        leaving: 'Short pieces suit short facts, and long ones suit big questions. Test sizes on your own questions.',
    },
    boss: {
        belief: 'One size is the best.',
        leaving: 'Short pieces suit short facts, and long ones suit big questions. Test sizes on your own questions.',
        excuses: ['There must be a chart somewhere!', 'Everybody uses 500.', 'It was in a post with 2,000 likes.'],
    },
    prove: ['context_retrieval-35'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.chunkingMovesTheScore = {
    id: 'chunking-moves-the-score',
    area: 'context_retrieval',
    title: 'Only the cuts changed',
    claimIds: ['context_retrieval-56', 'context_retrieval-61', 'context_retrieval-65'],
    bet: { saidIn: 'Said while planning a help bot', belief: 'How we cut up the docs is a detail.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In a 2025 study, Gemini 1.0 Pro answered 30 medical questions from documents that were cut into pieces. With the same model and the same search, 50% of its answers were accurate, and 87% were with one topic in each piece.',
        claimId: 'context_retrieval-56',
        note: 'Nothing here is made up. It\'s one test, with 30 questions.',
    },
    decide: {
        who: 'Petra',
        ask: 'Our ferry bot gets 5 of 10 ticket questions wrong. We cut the rules wherever a page ended. I have money for a bigger model. Is that the way to go?',
        job: {
            title: 'Ten ticket questions',
            unit: 'were answered right',
            before: { label: 'Cut where a page ends', good: 5 },
            after: { label: 'Cut in another way', good: 9 },
        },
        options: [
            {
                text: 'Yes. How you cut the rules won\'t matter much.',
                reply: 'The bigger model gets the same half rules. 5 of 10 answers are still wrong.',
            },
            {
                text: 'Not yet. Cut the rules in another way, and test again.',
                reply: 'Each ticket has all its rules in one piece now. 9 of 10 answers are right, with the old model.',
                right: true,
            },
            {
                text: 'Not yet. Tell it to think harder about the rules.',
                reply: 'It thinks longer now, about the same half rules. 5 of 10 answers are still wrong.',
            },
        ],
        walkedIn: 'It\'s only a detail.',
        leaving: 'How you cut the docs can move the score a lot. Test that before you buy a bigger model.',
    },
    boss: {
        belief: 'It\'s only a detail.',
        leaving: 'How you cut the docs can move the score a lot. Test that before you buy a bigger model.',
        excuses: ['It\'s all the same text!', 'Scissors are scissors.', 'Let\'s talk about the model.'],
    },
    prove: ['context_retrieval-56'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.splitsThatFollowStructure = {
    id: 'splits-that-follow-structure',
    area: 'context_retrieval',
    title: 'Every 1,000 characters',
    claimIds: ['context_retrieval-36', 'context_retrieval-59', 'context_retrieval-133', 'context_retrieval-58'],
    bet: { saidIn: 'Said while preparing pages for a bot', belief: 'Cut it every 1,000 characters. That\'s fair to every page.' },
    play: {
        toy: 'stop-the-run',
        study: 'Two studies from 2026 compared ways to cut up pages, and one of them tried 36. Cuts that follow the page, such as its paragraphs, did better than cuts after a fixed number of characters.',
        claimId: 'context_retrieval-36',
        note: 'The pages and the cuts are made up. The studies are real.',
    },
    decide: {
        who: 'Emil',
        ask: 'Our library bot says that anybody can borrow films. The next line says “from age 16”, but it got cut off. 5 of 10 rules come out like that. What do I change?',
        job: {
            title: 'Ten library rules',
            unit: 'came out whole',
            before: { label: 'Cut every 1,000 characters', good: 5 },
            after: { label: 'Cut between the rules', good: 9 },
        },
        options: [
            {
                text: 'Cut where a new rule starts, whatever its length.',
                reply: 'Each rule keeps its exception now. 9 of 10 come out whole.',
                right: true,
            },
            {
                text: 'Nothing. Each page gets the same cuts, so it\'s fair.',
                reply: 'It\'s fair, and 5 of 10 rules still come out without their second half.',
            },
            {
                text: 'Tell the bot to mention every exception.',
                reply: 'It would like to, but it never sees them. 5 of 10 rules still come out wrong.',
            },
        ],
        walkedIn: 'The same cut is fair to all.',
        leaving: 'Cut where the page has its own breaks, so a rule stays with its exception.',
    },
    boss: {
        belief: 'The same cut is fair to all.',
        leaving: 'Cut where the page has its own breaks, so a rule stays with its exception.',
        excuses: ['I measured it with a ruler!', '1,000 is such a nice number.', 'A page is a page.'],
    },
    prove: ['context_retrieval-36'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz771Lessons = [exports.noBestChunkSize, exports.chunkingMovesTheScore, exports.splitsThatFollowStructure];
// ---- QUIZ-772: lessons 19 to 21. Its batch replaces the empty array below. ----
exports.semanticChunkingWorthIt = {
    id: 'is-semantic-chunking-worth-it',
    area: 'context_retrieval',
    title: 'It costs six times as much',
    claimIds: ['context_retrieval-57', 'context_retrieval-134', 'context_retrieval-55', 'context_retrieval-111'],
    bet: { saidIn: 'Said while choosing a tool', belief: 'The smart splitter costs more, so it must find more.' },
    play: {
        toy: 'find-the-target',
        study: 'Studies from 2024 to 2026 compared tools that cut where the topic changes with plain pieces of a set number of tokens, and not of characters. The gains weren\'t steady enough to be worth the extra work.',
        claimId: 'context_retrieval-57',
        note: 'The dots and the price are made up. The studies are real.',
    },
    decide: {
        who: 'Dalia',
        ask: 'An AI cuts our radio scripts wherever the topic changes, so that our search finds more. But 7 of 10 daily bills go over $20. Is it worth that?',
        job: {
            title: 'Ten daily bills',
            unit: 'stayed under $20',
            before: { label: 'With the smart cuts', good: 3 },
            after: { label: 'With plain cuts', good: 9 },
        },
        options: [
            {
                text: 'Test plain cuts on the same questions, and compare.',
                reply: 'Both found the right script equally often. We took the plain cuts, and 9 of 10 bills stay under $20.',
                right: true,
            },
            {
                text: 'Yes. It costs more because it finds more.',
                reply: 'I looked for the extra finds, and there were none. 7 of 10 bills still go over $20.',
            },
            {
                text: 'Yes, but only with an even smarter AI.',
                reply: 'That one finds as many scripts as the last one did. 7 of 10 bills still go over $20.',
            },
        ],
        walkedIn: 'It costs more, so it\'s better.',
        leaving: 'A costly way to cut may find no more than a plain one. Compare them before you pay.',
    },
    boss: {
        belief: 'It costs more, so it\'s better.',
        leaving: 'A costly way to cut may find no more than a plain one. Compare them before you pay.',
        excuses: ['You get what you pay for!', 'It has AI in the name.', 'Plain can\'t beat smart.'],
    },
    prove: ['context_retrieval-57'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatEachChunkCarries = {
    id: 'what-each-chunk-carries',
    area: 'context_retrieval',
    title: 'A bit of overlap',
    claimIds: ['context_retrieval-131', 'context_retrieval-60', 'context_retrieval-63', 'context_retrieval-132'],
    bet: { saidIn: 'Said while setting up a search', belief: 'Let the pieces overlap, and nothing gets lost.' },
    play: {
        toy: 'shield',
        study: 'In a 2026 study, pieces that overlap brought little or no gain that anybody could measure, and they cost more to index. A 2025 test on chemistry texts, with 41 search models, mostly favored keeping the overlap low.',
        claimId: 'context_retrieval-132',
        note: 'The buildings and the counts are made up. The studies are real.',
    },
    decide: {
        who: 'Finn',
        ask: 'We rent out 40 cottages, and their house rules read nearly the same. 5 of 10 answers come from the wrong cottage. Should the pieces overlap more?',
        job: {
            title: 'Ten questions from guests',
            unit: 'came from the right cottage',
            before: { label: 'With pieces that overlap', good: 5 },
            after: { label: 'With a name on each piece', good: 9 },
        },
        options: [
            {
                text: 'Yes. Let each piece repeat half of the last one.',
                reply: 'We store twice as many pieces now. 5 of 10 answers still come from the wrong cottage.',
            },
            {
                text: 'No. Make each piece twice as long instead.',
                reply: 'The long pieces don\'t say which cottage they\'re about, either. 5 of 10 answers are still from the wrong one.',
            },
            {
                text: 'No. Put the name of the cottage on each piece.',
                reply: 'Now the search can tell them apart. 9 of 10 answers come from the right cottage.',
                right: true,
            },
        ],
        walkedIn: 'Overlap catches everything.',
        leaving: 'Overlap may add little. When your documents look alike, put the name of each one on its pieces.',
    },
    boss: {
        belief: 'Overlap catches everything.',
        leaving: 'Overlap may add little. When your documents look alike, put the name of each one on its pieces.',
        excuses: ['Better twice than never!', 'I learned it from a template.', 'A little more overlap, then.'],
    },
    prove: ['context_retrieval-132', 'context_retrieval-131'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.morePassagesThenWorseAnswers = {
    id: 'more-passages-then-worse-answers',
    area: 'context_retrieval',
    title: 'The right page is in there',
    claimIds: ['context_retrieval-13', 'context_retrieval-14', 'context_retrieval-136', 'context_retrieval-46'],
    bet: { saidIn: 'Said after changing the search', belief: 'The right page is in there now, so the answer\'s safe.' },
    play: {
        toy: 'temperature',
        study: 'Four studies tested this on models from 2024 to 2026. With more pages, the right one was among them more and more often. The answers got better at first, and then they got worse.',
        claimId: 'context_retrieval-13',
        note: 'The clinic and the counts are made up. The studies are real.',
    },
    decide: {
        who: 'Aisha',
        ask: 'Our school bot now gets 40 pages for each question, so the right one is nearly always in there. Still, 5 of 10 answers about trips are wrong. What do I change?',
        job: {
            title: 'Ten questions about trips',
            unit: 'were answered right',
            before: { label: 'With 40 pages', good: 5 },
            after: { label: 'With the best 8 pages', good: 9 },
        },
        options: [
            {
                text: 'Not the pages. The right one is in there.',
                reply: 'It is, in 10 of 10. And 5 of 10 answers are still wrong.',
            },
            {
                text: 'Send fewer pages, and count the right answers.',
                reply: 'We tried 4, 8 and 20. With 8 pages, 9 of 10 answers are right.',
                right: true,
            },
            {
                text: 'Send 80 pages, so that none is missing.',
                reply: 'Now it has even more pages about the wrong trip. 6 of 10 answers are wrong.',
            },
        ],
        walkedIn: 'The right page is in there.',
        leaving: 'Finding the right page isn\'t the same as using it. Count the right answers, too.',
    },
    boss: {
        belief: 'The right page is in there.',
        leaving: 'Finding the right page isn\'t the same as using it. Count the right answers, too.',
        excuses: ['It\'s on page 37, I saw it!', 'I gave it everything it needs.', 'It only has to look.'],
    },
    prove: ['context_retrieval-13'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz772Lessons = [exports.semanticChunkingWorthIt, exports.whatEachChunkCarries, exports.morePassagesThenWorseAnswers];
// ---- QUIZ-773: lessons 22 to 24, Context Selection. ----
exports.nearMissesHurtMost = {
    id: 'near-misses-hurt-most',
    area: 'context_retrieval',
    title: 'Which page did the damage',
    claimIds: ['context_retrieval-80', 'context_retrieval-10', 'context_retrieval-78'],
    // QUIZ-1415. The player pulls the page that misleads the bot. The rest of the text stays out of sight until QUIZ-1419.
    bet: { saidIn: 'Said while building a help bot', belief: 'Give it more pages. More can\'t hurt.' },
    play: {
        toy: 'pull-a-page',
        study: 'Tests on open models found the same: pages that seem relevant but don\'t hold the answer hurt more than unrelated ones.',
        claimId: 'context_retrieval-10',
        note: 'The shop is made up. The studies are from 2024.',
    },
    decide: {
        who: 'Leo',
        ask: 'The bot still tells people 30 days. The search sends it the 10 closest pages. Should I send 20, so the right one is always in there?',
        job: {
            title: 'Ten questions about returns',
            unit: 'answered right',
            before: { label: 'With the old pages', good: 5 },
            after: { label: 'Without them', good: 9 },
        },
        options: [
            {
                text: 'Take the old refund pages out of the search.',
                reply: 'Done. It says 14 days now, and the search still sends 10 pages.',
                right: true,
            },
            {
                text: 'Send 20. The right page will be in there.',
                reply: 'It was in there already. Now the refund pages from two and three years ago are in there too, and it quotes those.',
            },
            {
                text: 'Drop Careers and Store hours. They\'re useless.',
                reply: 'They\'re gone, and it still says 30 days. It never used those.',
            },
        ],
        walkedIn: 'More pages can\'t hurt.',
        leaving: 'Watch out for the page that looks right and isn\'t.',
    },
    boss: {
        belief: 'More pages can\'t hurt.',
        leaving: 'Watch out for the page that looks right and isn\'t.',
        excuses: ['It looked right to me.', 'You might need it one day.', 'The search picked it!'],
    },
    prove: ['context_retrieval-10', 'context_retrieval-80'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.fewerTokensBetterAnswers = {
    id: 'fewer-tokens-better-answers',
    area: 'context_retrieval',
    title: 'A quarter of the text',
    claimIds: ['context_retrieval-77', 'context_retrieval-22', 'context_retrieval-26', 'context_retrieval-109'],
    bet: { saidIn: 'Said while trying to save money', belief: 'Give it less to read, and the answers get worse.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2023, researchers used a tool to pick what GPT-3.5-Turbo should read. With about a quarter of the text, it did up to 21.4% better.',
        claimId: 'context_retrieval-22',
        note: 'Nothing here is made up. 21.4% was the best result, on one model from 2023.',
    },
    decide: {
        who: 'Bram',
        ask: 'With each question, our theater bot gets all 80 pages about the season. 5 of 10 answers are wrong, and it isn\'t cheap. Would it know too little with less?',
        job: {
            title: 'Ten questions about the season',
            unit: 'were answered right',
            before: { label: 'With all 80 pages', good: 5 },
            after: { label: 'With the pages that fit', good: 9 },
        },
        options: [
            {
                text: 'Yes. Keep all 80, so that nothing is missing.',
                reply: 'Nothing is missing. 5 of 10 answers are still wrong, and the bill is the same.',
            },
            {
                text: 'Not if you pick. Send the pages that fit the question.',
                reply: 'It gets about six pages now. 9 of 10 answers are right, for much less.',
                right: true,
            },
            {
                text: 'Not really. Send the first half of each page.',
                reply: 'Half the prices stood at the bottom. 6 of 10 answers are wrong now.',
            },
        ],
        walkedIn: 'Less text, worse answers.',
        leaving: 'Less text can give better answers, if you pick it well. Send what fits the question.',
    },
    boss: {
        belief: 'Less text, worse answers.',
        leaving: 'Less text can give better answers, if you pick it well. Send what fits the question.',
        excuses: ['More is more!', 'What if it needs page 71?', 'I paid for the whole book.'],
    },
    prove: ['context_retrieval-22'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.compressingWhatYouRetrieved = {
    id: 'compressing-what-you-retrieved',
    area: 'context_retrieval',
    title: 'The short version',
    claimIds: ['context_retrieval-79', 'context_retrieval-81', 'context_retrieval-82', 'context_retrieval-83'],
    bet: { saidIn: 'Said after reading a summary', belief: 'It\'s a good summary. Everything important is in there.' },
    play: {
        toy: 'move-the-lens',
        study: 'In 2026, researchers gave four models the same texts in 14 forms. What counted was whether the answer was still in there, and not the wording or the length. A 2025 study found that some tools that shorten texts drop key details.',
        claimId: 'context_retrieval-79',
        note: 'The hostel and the street fair are made up. The studies are real.',
    },
    decide: {
        who: 'Selma',
        ask: 'An AI sums up each visit at our vet clinic, and our bot answers from that. The summaries read well, but 5 of 10 answers about pills are wrong. What do I check?',
        job: {
            title: 'Ten questions about pills',
            unit: 'were answered right',
            before: { label: 'From the summaries', good: 5 },
            after: { label: 'With the vet\'s own sentences', good: 9 },
        },
        options: [
            {
                text: 'Look for the right answer in the summary itself.',
                reply: 'In half of them it wasn\'t there. We keep the vet\'s sentences about pills now, and 9 of 10 are right.',
                right: true,
            },
            {
                text: 'The bot. The summaries are good, so it must be that.',
                reply: 'I tried another bot. It reads the same summaries, and 5 of 10 answers are wrong.',
            },
            {
                text: 'The form. Ask for a neat list instead of a text.',
                reply: 'The list is very neat. What was missing is still missing, and 5 of 10 are wrong.',
            },
        ],
        walkedIn: 'It\'s a good summary.',
        leaving: 'A summary can read well and still miss the answer. Check that the answer is in it.',
    },
    boss: {
        belief: 'It\'s a good summary.',
        leaving: 'A summary can read well and still miss the answer. Check that the answer is in it.',
        excuses: ['But it reads so well!', 'It kept all the big points.', 'Who needs the small print?'],
    },
    prove: ['context_retrieval-79'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz773Lessons = [exports.nearMissesHurtMost, exports.fewerTokensBetterAnswers, exports.compressingWhatYouRetrieved];
// ---- QUIZ-774: lessons 25 and 26, Context Selection, and lesson 27, Long Context & Placement. ----
exports.duplicatesAndDiversity = {
    id: 'duplicates-and-diversity',
    area: 'context_retrieval',
    title: 'Five pages say so',
    claimIds: ['context_retrieval-125', 'context_retrieval-127', 'context_retrieval-126'],
    bet: { saidIn: 'Said while checking a search', belief: 'It found the same thing in five places, so it\'ll be right.' },
    play: {
        toy: 'shield',
        study: 'In 2026, researchers asked a model about made-up facts, so that it couldn\'t know the answers. Copies and rewordings of a page didn\'t improve them. Documents of different kinds made them 17 to 47% better.',
        claimId: 'context_retrieval-125',
        note: 'The ship and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Otto',
        ask: 'Our bike bot finds five web pages about brakes, and all five say the same. Still, 5 of 10 of its answers about brakes are wrong. Do I need other pages?',
        job: {
            title: 'Ten brake questions',
            unit: 'were answered right',
            before: { label: 'Five pages that say the same', good: 5 },
            after: { label: 'Five kinds of page', good: 9 },
        },
        options: [
            {
                text: 'No. Five pages agree, so the pages aren\'t the problem.',
                reply: 'I checked everything else. The five still agree, and 5 of 10 answers are wrong.',
            },
            {
                text: 'Yes. Have an AI write each page in clearer words.',
                reply: 'There are ten now, and they say what the five said. 5 of 10 answers are still wrong.',
            },
            {
                text: 'Yes, of other kinds, such as a mechanic\'s notes.',
                reply: 'We swapped four of them for notes, a parts list, a forum and a manual. 9 of 10 are right.',
                right: true,
            },
        ],
        walkedIn: 'Five pages agree.',
        leaving: 'Five pages that say the same are like one page. Look for another kind of source.',
    },
    boss: {
        belief: 'Five pages agree.',
        leaving: 'Five pages that say the same are like one page. Look for another kind of source.',
        excuses: ['Five against one!', 'They can\'t all be wrong.', 'Everybody says so.'],
    },
    prove: ['context_retrieval-125'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.retrieveLessAttachLess = {
    id: 'retrieve-less-attach-less',
    area: 'context_retrieval',
    title: 'One search per question',
    claimIds: ['context_retrieval-68', 'context_retrieval-128', 'context_retrieval-135'],
    bet: { saidIn: 'Said while adding a search to a bot', belief: 'Let it search every time, just to be safe.' },
    play: {
        toy: 'stop-the-run',
        study: 'In studies from 2024 and 2026, AI models did better when they searched only on questions where it was likely to help, and not on every question. The older study was about writing code.',
        claimId: 'context_retrieval-68',
        note: 'The bots and their answers are made up. The studies are real.',
    },
    decide: {
        who: 'Mirela',
        ask: 'Our hotel bot searches our pages before each reply. Ask it for “good night” in Spanish, and it talks about the spa. 5 of 10 small questions go like that. What do I do?',
        job: {
            title: 'Ten small questions',
            unit: 'got a good answer',
            before: { label: 'With a search each time', good: 5 },
            after: { label: 'With a search when it helps', good: 9 },
        },
        options: [
            {
                text: 'Leave it on. One search too many does no harm.',
                reply: 'Somebody asked how to spell “breakfast”, and got the menu. 5 of 10 still go wrong.',
            },
            {
                text: 'Let it search twice, so that it finds a better page.',
                reply: 'Now it finds two pages about the spa. 5 of 10 small questions still go wrong.',
            },
            {
                text: 'Let it search only when somebody asks about the hotel.',
                reply: 'It says “buenas noches” now. 9 of 10 small questions get a good answer.',
                right: true,
            },
        ],
        walkedIn: 'Searching is always safer.',
        leaving: 'A search can spoil what the model already knows. Let it search when that\'s likely to help.',
    },
    boss: {
        belief: 'Searching is always safer.',
        leaving: 'A search can spoil what the model already knows. Let it search when that\'s likely to help.',
        excuses: ['Better safe than sorry!', 'It only takes a second.', 'You can never know too much.'],
    },
    prove: ['context_retrieval-68', 'context_retrieval-128'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.lostInTheMiddle = {
    id: 'lost-in-the-middle',
    area: 'context_retrieval',
    title: 'All 100 pages',
    claimIds: ['context_retrieval-15', 'context_retrieval-16', 'context_retrieval-86', 'context_retrieval-119'],
    bet: { saidIn: 'Said about a long prompt', belief: 'It read it all, so it doesn\'t matter where the rule is.' },
    play: {
        toy: 'temperature',
        study: 'In 2023, researchers moved what a model needed to different places of a long text. Models used it better at the start or the end than in the middle. In 2024, GPT-4 and Claude 3 Opus showed it, too.',
        claimId: 'context_retrieval-15',
        note: 'The campsite and the counts are made up. The studies are real.',
    },
    decide: {
        who: 'Jonas',
        ask: 'Our bakery bot gets all 60 recipes with each question, and it runs on an older model. The nut warning stands after recipe 30, and 6 of 10 replies leave it out. What do I try?',
        job: {
            title: 'Ten replies about cakes',
            unit: 'had the nut warning',
            before: { label: 'As it is now', good: 4 },
            after: { label: 'With the warning at the top', good: 9 },
        },
        options: [
            {
                text: 'Something else. It reads all 60 recipes anyway.',
                reply: 'It does read them all. 6 of 10 replies still leave the warning out.',
            },
            {
                text: 'Move the warning to the very top.',
                reply: '9 of 10 replies have it now, and I didn\'t change a word of it.',
                right: true,
            },
            {
                text: 'Add a line that says “Read every recipe carefully.”',
                reply: 'It says that it did. 6 of 10 replies still leave the warning out.',
            },
        ],
        walkedIn: 'It read it all.',
        leaving: 'Where a rule stands can matter. Try it at the start or the end, and test it.',
    },
    boss: {
        belief: 'It read it all.',
        leaving: 'Where a rule stands can matter. Try it at the start or the end, and test it.',
        excuses: ['I read every single word!', 'A rule is a rule on any page.', 'You never said which page.'],
    },
    prove: ['context_retrieval-15'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz774Lessons = [exports.duplicatesAndDiversity, exports.retrieveLessAttachLess, exports.lostInTheMiddle];
// ---- QUIZ-775: lessons 28 to 30, Long Context & Placement. ----
exports.theAdvertisedWindowAndTheRealOne = {
    id: 'the-advertised-window-and-the-real-one',
    area: 'context_retrieval',
    title: 'Room for 128K',
    claimIds: ['context_retrieval-17', 'context_retrieval-19', 'context_retrieval-45'],
    bet: { saidIn: 'Said while choosing a model', belief: 'It says 128K, so 100K is fine.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2025, researchers tested 13 models that claim room for 128K tokens, with questions that shared few words with the text. At 32K tokens, 11 of them fell to half of their score on short texts, or less.',
        claimId: 'context_retrieval-17',
        note: 'Nothing here is made up. A token is a word or a piece of one.',
    },
    decide: {
        who: 'Farah',
        ask: 'I paste our ferry\'s logbook of a whole year into the AI, 250 pages, and ask for all breakdowns. It all fits, and 6 of 10 lists miss some. What now?',
        job: {
            title: 'Ten lists of breakdowns',
            unit: 'had them all',
            before: { label: 'The whole year at once', good: 4 },
            after: { label: 'One month at a time', good: 9 },
        },
        options: [
            {
                text: 'Give it one month at a time, and join the lists.',
                reply: '9 of 10 lists have them all now. One month is only about 20 pages.',
                right: true,
            },
            {
                text: 'Check the logbook. 250 pages is within its limit.',
                reply: 'I checked, and the logbook is fine. 6 of 10 lists still miss some.',
            },
            {
                text: 'Take a model with room for 500 pages.',
                reply: 'There\'s plenty of room left now. 6 of 10 lists still miss some.',
            },
        ],
        walkedIn: 'It says 128K.',
        leaving: 'The limit tells you what fits, and not what works. Test it with texts as long as yours.',
    },
    boss: {
        belief: 'It says 128K.',
        leaving: 'The limit tells you what fits, and not what works. Test it with texts as long as yours.',
        excuses: ['It\'s right there on the box!', 'I\'m not even full yet.', 'There\'s room for 28K more.'],
    },
    prove: ['context_retrieval-17', 'context_retrieval-19'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.placementInARealPipeline = {
    id: 'placement-in-a-real-pipeline',
    area: 'context_retrieval',
    title: 'The best page on top',
    claimIds: ['context_retrieval-43', 'context_retrieval-84', 'context_retrieval-85', 'context_retrieval-144', 'context_retrieval-110'],
    bet: { saidIn: 'Said while setting up a search', belief: 'Put the best page first, and the order is settled.' },
    play: {
        toy: 'find-the-target',
        study: 'In 2026, researchers gave open models five pages that a search had found, with the right one always first. They changed only the order of the other four, and the answers still changed a lot.',
        claimId: 'context_retrieval-85',
        note: 'The dots are made up. The study is real.',
    },
    decide: {
        who: 'Linus',
        ask: 'Ten screens in our museum run the same bot. Each puts the right page on top, with four more under it. Asked the same thing, 5 of 10 screens get it wrong. What do I look at?',
        job: {
            title: 'Ten museum screens',
            unit: 'got it right',
            before: { label: 'With the right page on top', good: 5 },
            after: { label: 'With one tested order for all', good: 9 },
        },
        options: [
            {
                text: 'The four pages under it. Compare their order.',
                reply: 'Each screen had them in another order. For this question I found one that works, and 9 of 10 get it right.',
                right: true,
            },
            {
                text: 'The top page. It can\'t be the right one.',
                reply: 'It is, and the answer is in its first line. 5 of 10 screens still get it wrong.',
            },
            {
                text: 'The question. Ask it in clearer words.',
                reply: 'A child could understand it now. 5 of 10 screens still get it wrong.',
            },
        ],
        walkedIn: 'The best one is on top.',
        leaving: 'A good first page isn\'t enough. Shuffle the rest, and see if the answer holds.',
    },
    boss: {
        belief: 'The best one is on top.',
        leaving: 'A good first page isn\'t enough. Shuffle the rest, and see if the answer holds.',
        excuses: ['I got the top one right!', 'Who reads page four anyway?', 'The others are only extras.'],
    },
    prove: ['context_retrieval-85'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatANeedleTestMisses = {
    id: 'what-a-needle-test-misses',
    area: 'context_retrieval',
    title: 'The hidden sentence',
    claimIds: ['context_retrieval-18', 'context_retrieval-20', 'context_retrieval-21', 'context_retrieval-50'],
    bet: { saidIn: 'Said after a perfect test', belief: 'It found the hidden sentence every time. It can read long documents.' },
    play: {
        toy: 'pull-a-page',
        study: 'In 2025, researchers made sure that the question and the hidden sentence shared few words. GPT-4o found it 99.3% of the time in short texts, and 69.7% of the time in a text of 32K tokens.',
        claimId: 'context_retrieval-18',
        note: 'The book and its pianist are made up. The study is real.',
    },
    decide: {
        who: 'Edda',
        ask: 'I hid a line in our town\'s old letters, and the AI found it ten times out of ten. Now visitors look for their families, and 5 of 10 find nothing. What do I do?',
        job: {
            title: 'Ten visitors',
            unit: 'found their letter',
            before: { label: 'After the hidden line', good: 5 },
            after: { label: 'Fixed after a real test', good: 9 },
        },
        options: [
            {
                text: 'Nothing. It passed, so the letters aren\'t there.',
                reply: 'I looked, and they are there. 5 of 10 visitors still find nothing.',
            },
            {
                text: 'Hide the line deeper, and test it again.',
                reply: 'It found the line there, too. 5 of 10 visitors still find nothing.',
            },
            {
                text: 'Test it with what the visitors really ask.',
                reply: 'It missed letters that used other words. I added a line to each about who\'s in it, and 9 of 10 find theirs.',
                right: true,
            },
        ],
        walkedIn: 'It found it every time.',
        leaving: 'A hidden sentence can be too easy to find. Test with questions like the real ones.',
    },
    boss: {
        belief: 'It found it every time.',
        leaving: 'A hidden sentence can be too easy to find. Test with questions like the real ones.',
        excuses: ['Ten out of ten!', 'I never missed one.', 'Go on, hide another one.'],
    },
    prove: ['context_retrieval-18', 'context_retrieval-20', 'context_retrieval-21'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz775Lessons = [exports.theAdvertisedWindowAndTheRealOne, exports.placementInARealPipeline, exports.whatANeedleTestMisses];
// ---- QUIZ-776: lessons 31 and 32, Long Context & Placement, and lesson 33, Code & Repository Context. ----
exports.longContextOrRetrieval = {
    id: 'long-context-or-retrieval',
    area: 'context_retrieval',
    title: 'Room for 2,000 pages',
    claimIds: ['context_retrieval-23', 'context_retrieval-24', 'context_retrieval-25', 'context_retrieval-118', 'context_retrieval-47'],
    bet: { saidIn: 'Said when a new model comes out', belief: 'The window is huge now. We don\'t need search anymore.' },
    play: {
        toy: 'shield',
        study: 'In 2025, researchers compared two ways with 11 models: paste in the long text, or search it and paste in the best pieces. Neither way was the best one everywhere.',
        claimId: 'context_retrieval-24',
        note: 'The booklets and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Mateo',
        ask: 'Our new AI has room for our clinic\'s whole 800-page handbook. So I switched off the search and paste it all in. Now 6 of 10 answers are wrong. What do I do?',
        job: {
            title: 'Ten questions from nurses',
            unit: 'got a right answer',
            before: { label: 'With the whole handbook', good: 4 },
            after: { label: 'With the way that tested best', good: 9 },
        },
        options: [
            {
                text: 'Keep it. Everything is in there now.',
                reply: 'It is all in there. 6 of 10 answers are still wrong.',
            },
            {
                text: 'Test it with and without the search.',
                reply: 'The search won, with 9 of 10 right. For our two-page menu, pasting it in did just as well.',
                right: true,
            },
            {
                text: 'Wait for a model with even more room.',
                reply: 'Now there\'s room for three handbooks. 6 of 10 answers are still wrong.',
            },
        ],
        walkedIn: 'The window is huge now.',
        leaving: 'A big window doesn\'t settle it. Try your own questions with and without search.',
    },
    boss: {
        belief: 'The window is huge now.',
        leaving: 'A big window doesn\'t settle it. Try your own questions with and without search.',
        excuses: ['Look how much fits in here!', 'Search is so last year.', 'Just wait for the next model.'],
    },
    prove: ['context_retrieval-24', 'context_retrieval-25'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatLongContextCosts = {
    id: 'what-long-context-costs',
    area: 'context_retrieval',
    title: 'With the cache on',
    claimIds: ['context_retrieval-115', 'context_retrieval-114', 'context_retrieval-117'],
    bet: { saidIn: 'Said about a long chat', belief: 'It\'s cached, so pasting it all in every time is free.' },
    play: {
        toy: 'stop-the-run',
        study: 'In 2026, researchers worked out the costs for GPT-5-mini, with the cache on. With 100K tokens of text in each message, looking things up in a store got cheaper after about ten messages.',
        claimId: 'context_retrieval-115',
        note: 'The manuals and the prices are made up. The study is real.',
    },
    decide: {
        who: 'Oona',
        ask: 'Our travel bot gets a 400-page guide with every message. It\'s cached, and chats run to 30 messages. We still go over budget on 6 of 10 days. What do I change?',
        job: {
            title: 'Ten days',
            unit: 'stayed within budget',
            before: { label: 'With the whole guide, cached', good: 4 },
            after: { label: 'With only the pages it needs', good: 9 },
        },
        options: [
            {
                text: 'Not the guide. It\'s cached, so look elsewhere.',
                reply: 'I looked everywhere else. 6 of 10 days are still over budget.',
            },
            {
                text: 'Look up the pages that each message needs.',
                reply: 'It sends about three pages now, and not 400. 9 of 10 days stay within budget.',
                right: true,
            },
            {
                text: 'Ask the bot to give shorter answers.',
                reply: 'They\'re nice and short, and the guide still goes along. 6 of 10 days are over budget.',
            },
        ],
        walkedIn: 'It\'s cached.',
        leaving: 'Cached text is cheaper, and not free. For a long chat, compare a search on cost and on answers.',
    },
    boss: {
        belief: 'It\'s cached.',
        leaving: 'Cached text is cheaper, and not free. For a long chat, compare a search on cost and on answers.',
        excuses: ['But I got a discount!', 'It\'s only a few cents.', 'You won\'t even notice.'],
    },
    prove: ['context_retrieval-115'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.contextFromTheRestOfTheRepository = {
    id: 'context-from-the-rest-of-the-repository',
    area: 'context_retrieval',
    title: 'Just the open file',
    claimIds: ['context_retrieval-38', 'context_retrieval-103', 'context_retrieval-104', 'context_retrieval-90'],
    bet: { saidIn: 'Said about a code assistant', belief: 'It\'s a big model. It\'ll work out the rest from this file.' },
    play: {
        toy: 'shield',
        study: 'In 2023, a small model that had been trained to use the rest of a project beat one 73 times larger that didn\'t have it. Both had to finish single lines of code.',
        claimId: 'context_retrieval-103',
        note: 'The project and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Pavel',
        ask: 'An AI writes little scripts for our ferry timetable. It sees only the script, and 6 of 10 crash because they call our own functions wrongly. Do we need a bigger model?',
        job: {
            title: 'Ten ferry scripts',
            unit: 'ran',
            before: { label: 'With only the script', good: 4 },
            after: { label: 'With our functions, too', good: 9 },
        },
        options: [
            {
                text: 'No. Show it the files with those functions.',
                reply: 'It can see what they need now. 9 of 10 scripts run.',
                right: true,
            },
            {
                text: 'Yes. A bigger one will work them out.',
                reply: 'It\'s much bigger, and it still has to guess. 6 of 10 scripts crash.',
            },
            {
                text: 'No. Tell it to be careful with our functions.',
                reply: 'Now it guesses carefully. 6 of 10 scripts still crash.',
            },
        ],
        walkedIn: 'It\'s a big model.',
        leaving: 'Even a big model has to guess at files it didn\'t get. Show it the ones that this code needs.',
    },
    boss: {
        belief: 'It\'s a big model.',
        leaving: 'Even a big model has to guess at files it didn\'t get. Show it the ones that this code needs.',
        excuses: ['I\'m 73 times larger!', 'I can guess the rest.', 'I\'ve seen a million files like it.'],
    },
    prove: ['context_retrieval-38', 'context_retrieval-103'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz776Lessons = [exports.longContextOrRetrieval, exports.whatLongContextCosts, exports.contextFromTheRestOfTheRepository];
// ---- QUIZ-777: lessons 34 and 35, Code & Repository Context. ----
exports.theWholeRepositoryIsTooMuch = {
    id: 'the-whole-repository-is-too-much',
    area: 'context_retrieval',
    title: 'All 300 files',
    claimIds: ['context_retrieval-101', 'context_retrieval-102', 'context_retrieval-39', 'context_retrieval-100'],
    bet: { saidIn: 'Said before a big change', belief: 'Give it the whole repo. Then it has all it needs.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In one recent test, a file was hidden and GPT-5 got the whole rest of the project. It wrote a version that passed about 38% of the time. Two other tests saw strong models struggle, too.',
        claimId: 'context_retrieval-101',
        note: 'Nothing here is made up. The number is for one model in one test.',
    },
    decide: {
        who: 'Ximena',
        ask: 'I gave the AI all 300 files of our bakery\'s order app and asked for gift cards. It all fits, and 5 of 10 tries break something. What do I do?',
        job: {
            title: 'Ten tries at gift cards',
            unit: 'broke nothing',
            before: { label: 'With all 300 files', good: 5 },
            after: { label: 'With the files it needs', good: 7 },
        },
        options: [
            {
                text: 'Nothing. It has every file, so try again.',
                reply: 'I tried ten more times. 5 of 10 tries still break something.',
            },
            {
                text: 'Add the old versions of the app, too.',
                reply: 'Now it knows our whole history. 5 of 10 tries still break something.',
            },
            {
                text: 'Pick the files that gift cards touch.',
                reply: 'It got eight files, and 7 of 10 tries break nothing. I still check each one.',
                right: true,
            },
        ],
        walkedIn: 'It has all it needs.',
        leaving: 'Having every file isn\'t enough. Try just the ones that matter, and check what it writes.',
    },
    boss: {
        belief: 'It has all it needs.',
        leaving: 'Having every file isn\'t enough. Try just the ones that matter, and check what it writes.',
        excuses: ['I have every single file!', 'More is more.', 'Maybe one more folder?'],
    },
    prove: ['context_retrieval-101'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.structureOverSimilarCode = {
    id: 'structure-over-similar-code',
    area: 'context_retrieval',
    title: 'What do you show it?',
    claimIds: ['context_retrieval-88', 'context_retrieval-124', 'context_retrieval-89', 'context_retrieval-40', 'context_retrieval-112'],
    bet: { saidIn: 'Said before asking for a function', belief: 'Show it the code that looks most like it.' },
    play: {
        toy: 'pull-a-page',
        study: 'In a 2025 study, models wrote code for real projects. Code that looked similar often got in the way, and cut results by up to 15%. The open file helped, and so did facts about the functions to call.',
        claimId: 'context_retrieval-88',
        note: 'The ticket shop is made up. The study is real.',
    },
    decide: {
        who: 'Karim',
        ask: 'The AI writes small scripts for our bakery. I always show it our most similar script, and 5 of 10 new ones read the wrong price list. What do I show it?',
        job: {
            title: 'Ten bakery scripts',
            unit: 'read the right prices',
            before: { label: 'With the most similar script', good: 5 },
            after: { label: 'With the functions it calls', good: 9 },
        },
        options: [
            {
                text: 'Our three most similar scripts, and not just one.',
                reply: 'All three read last year\'s list. 5 of 10 new scripts still do, too.',
            },
            {
                text: 'The same script, with a note to adapt it.',
                reply: 'It changed the names and kept the rest. 5 of 10 still read the wrong list.',
            },
            {
                text: 'The functions that the new script has to call.',
                reply: 'It sees where this year\'s prices come from. 9 of 10 read the right list.',
                right: true,
            },
        ],
        walkedIn: 'It looks just like it.',
        leaving: 'Code that looks alike can lead it astray. Show it what the new code has to call.',
    },
    boss: {
        belief: 'It looks just like it.',
        leaving: 'Code that looks alike can lead it astray. Show it what the new code has to call.',
        excuses: ['We could be twins!', 'Only the name is different.', 'Just copy me. It\'ll be fine.'],
    },
    prove: ['context_retrieval-88', 'context_retrieval-89', 'context_retrieval-124'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz777Lessons = [exports.theWholeRepositoryIsTooMuch, exports.structureOverSimilarCode];
// ---- QUIZ-778: lessons 36 and 37, Code & Repository Context. ----
exports.cuttingAndOrderingCodeContext = {
    id: 'cutting-and-ordering-code-context',
    area: 'context_retrieval',
    title: 'Where do you cut?',
    claimIds: ['context_retrieval-37', 'context_retrieval-92', 'context_retrieval-91', 'context_retrieval-52'],
    bet: { saidIn: 'Said while setting up a code search', belief: 'One function per piece. That\'s the natural cut.' },
    play: {
        toy: 'temperature',
        study: 'In 2026, researchers tried 864 setups for finishing code. Cutting it by function came out 3.57 to 5.64 points behind the other ways. Going from about 2,000 to 8,000 tokens of code from other files added up to 4.2 points.',
        claimId: 'context_retrieval-37',
        note: 'The lines and the counts are made up, and rounded to whole lines. The study is real.',
    },
    decide: {
        who: 'Birgit',
        ask: 'Our AI finishes code for the library\'s website. It can look up other code, cut into one piece per function, and 5 of 10 lines come out wrong. What do I try?',
        job: {
            title: 'Ten lines of code',
            unit: 'came out right',
            before: { label: 'One function per piece', good: 5 },
            after: { label: 'With the cut that tested best', good: 6 },
        },
        options: [
            {
                text: 'Nothing. A function is the right piece.',
                reply: 'I left it as it was. 5 of 10 lines still come out wrong.',
            },
            {
                text: 'Equal blocks of lines, and compare the two.',
                reply: 'The blocks got 6 of 10 right. It\'s a small step, and it took me an hour.',
                right: true,
            },
            {
                text: 'The same pieces, with a comment on top of each.',
                reply: 'They\'re all nicely labeled now. 5 of 10 lines still come out wrong.',
            },
        ],
        walkedIn: 'It\'s the natural cut.',
        leaving: 'A neat cut isn\'t always the better one. Test plain blocks, and test a bit more code.',
    },
    boss: {
        belief: 'It\'s the natural cut.',
        leaving: 'A neat cut isn\'t always the better one. Test plain blocks, and test a bit more code.',
        excuses: ['Each piece is a whole idea!', 'Who cuts through the middle?', 'It looks so tidy.'],
    },
    prove: ['context_retrieval-37'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.documentationForAnUnfamiliarLibrary = {
    id: 'documentation-for-an-unfamiliar-library',
    area: 'context_retrieval',
    title: 'The docs are in the prompt',
    claimIds: ['context_retrieval-120', 'context_retrieval-121', 'context_retrieval-122', 'context_retrieval-123'],
    bet: { saidIn: 'Said after pasting in the docs', belief: 'It has the docs now, so it\'ll use the library right.' },
    play: {
        toy: 'move-the-lens',
        study: 'In two studies from 2026, models got the right docs for private libraries. They still used some of the calls wrongly. The docs told them what to call more than how to use it.',
        claimId: 'context_retrieval-122',
        note: 'The two scripts and their libraries are made up. The studies are real.',
    },
    decide: {
        who: 'Theo',
        ask: 'The AI writes programs for our theater\'s lights. I pasted in the docs of our own library. Every call exists, and 6 of 10 programs still light the wrong side. What do I add?',
        job: {
            title: 'Ten light programs',
            unit: 'lit the right side',
            before: { label: 'With the docs', good: 4 },
            after: { label: 'With two working programs, too', good: 9 },
        },
        options: [
            {
                text: 'Two short programs that work.',
                reply: 'They show that we count from the audience\'s left. 9 of 10 light the right side.',
                right: true,
            },
            {
                text: 'Nothing. It has the docs, so try again.',
                reply: 'I tried ten more times. 6 of 10 still light the wrong side.',
            },
            {
                text: 'A line that says “Follow the docs exactly.”',
                reply: 'It says that it did. 6 of 10 still light the wrong side.',
            },
        ],
        walkedIn: 'It has the docs now.',
        leaving: 'Docs can name the right call and not show how to use it. Add an example that works, and run the code.',
    },
    boss: {
        belief: 'It has the docs now.',
        leaving: 'Docs can name the right call and not show how to use it. Add an example that works, and run the code.',
        excuses: ['It\'s all in the docs!', 'Every call exists. I checked.', 'I read the whole page.'],
    },
    prove: ['context_retrieval-122'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz778Lessons = [exports.cuttingAndOrderingCodeContext, exports.documentationForAnUnfamiliarLibrary];
