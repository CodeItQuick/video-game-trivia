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
    title: 'Lost in the middle',
    claimIds: ['context_retrieval-15', 'context_retrieval-16', 'context_retrieval-86', 'context_retrieval-119'],
    headings: {
        idea: 'The Passage in the Middle',
        show: 'Where the Middle Lost Out',
        apply: 'Placing Passages',
        close: 'Boss fight',
    },
    idea: 'Suppose that you paste twenty retrieved passages into one long prompt, and the passage with the answer lands somewhere in the middle. You would expect a model to read every line with the same care, like a proofreader who never gets tired. Does the place of a fact in a long input change whether the model uses it, and what can you do about it? This lesson looks at lost in the middle, where it stops holding, how a test can hide it, and one fix, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort four cases by what happened to lost in the middle. Models used information at the start or end of a long input better than in the middle, first on 2023 models including GPT-3.5-Turbo, and again on GPT-4 and Claude 3 Opus in 2024. The effect was strongest when the input filled up to half the window, and past that only a bias toward the end remained, in studies of 2024 and 2025 models that the row does not name. Small topic sets can mask or exaggerate the effect, in one 2026 reproducibility study. Splitting a long retrieved context into parts, answering over each and combining the answers reduced lost-in-the-middle errors, in one 2025 study on medical question answering.',
        // QUIZ-774. The lineup is the recap: one card for each finding, in the finding order.
        graphic: {
            kind: 'lineup',
            prompt: 'What happened to lost in the middle in each case, in its study?',
            bins: ['The middle lost out', 'Less of the effect remained', 'The effect can be masked or exaggerated'],
            cards: [
                { label: 'A fact in the middle of a long input, 2023 and 2024 models', bin: 0, result: 'Models used the start or end better than the middle, on 2023 models including GPT-3.5-Turbo, and on GPT-4 and Claude 3 Opus in 2024.' },
                { label: 'An input past half the window, 2024 and 2025 models', bin: 1, result: 'The effect was strongest up to half the window, and past that only a bias toward the end remained.' },
                { label: 'A test with a small topic set, 2026', bin: 2, result: 'Small topic sets can mask or exaggerate lost in the middle, in one 2026 reproducibility study.' },
                { label: 'Answering over parts and combining, medical QA, 2025', bin: 1, result: 'It reduced lost-in-the-middle errors, with several LLM backbones and no weight changes.' },
            ],
        },
    },
    // QUIZ-774. From the reader's own case (a fact in the middle), to where the effect stops, to how a test can hide it, to a fix.
    findings: [
        {
            heading: 'Information in the middle against the start or end',
            text: 'Does it matter where in a long input the key fact sits? Models use information at the start or end of a long input better than information in the middle. This was first measured on 2023 models including GPT-3.5-Turbo. It was replicated on GPT-4 and Claude 3 Opus in 2024, and in medical retrieval.',
            claimId: 'context_retrieval-15',
            check: { statement: 'Models used information in the middle of a long input better than at the start or end.', verdict: 'False' },
            badge: 'Start or end, 2023 and 2024 models',
        },
        {
            heading: 'Inputs up to half the window against longer inputs',
            text: 'Does the effect hold at every input length? The lost-in-the-middle effect is strongest when the input fills up to half the window, and past that only a bias toward the end remains. Most 2024 models handle a single middle fact well but are biased by the spacing between several facts. Studies of 2024 and 2025 models found this, one of them with five commercial and six open models, and the row does not name them.',
            claimId: 'context_retrieval-16',
            check: { statement: 'Past half the window, only a bias toward the end remained.', verdict: 'True' },
            badge: 'Input length, 2024 and 2025 models',
        },
        {
            heading: 'Tests with few topics against tests with many',
            text: 'Can your own test tell you whether the effect is there? The number of topics a test samples decides whether an ordering effect shows: small topic sets can mask or exaggerate lost in the middle. One 2026 reproducibility study found this on contemporary LLMs, and the row does not name them. So a test on a small topic set can hide the effect or make it look larger than it is.',
            claimId: 'context_retrieval-86',
            check: { statement: 'The number of topics in a test did not change whether an ordering effect showed.', verdict: 'False' },
            badge: 'Topic count, one 2026 study',
        },
        {
            heading: 'Answering over parts against one long context',
            text: 'So what can you do about it without retraining the model? Splitting a long retrieved context into parts, answering over each and then combining the answers reduced lost-in-the-middle errors. One 2025 study found this on medical question answering with several LLM backbones and no weight changes. The row does not name the backbones.',
            claimId: 'context_retrieval-119',
            check: { statement: 'Splitting the context and combining the answers needed changes to the model weights.', verdict: 'False' },
            badge: 'Medical QA, one 2025 study',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant pastes about forty retrieved passages into one long prompt, and the passage with the answer often lands in the middle. A teammate says that position does not matter for a modern model, and checked it with a test on three topics. Retraining the model is off the table. What do you do?',
        hook: true,
        options: [
            {
                text: 'Leave the order as it is, because a model uses every position of a long input equally well.',
                claimId: 'context_retrieval-15',
                feedback: 'The finding "Information in the middle against the start or end" rules this out.',
            },
            {
                text: 'Expect the same middle loss at every input length, whatever share of the window the prompt fills.',
                claimId: 'context_retrieval-16',
                feedback: 'The finding "Inputs up to half the window against longer inputs" rules this out.',
            },
            {
                text: 'Trust the test on three topics, because the number of topics does not change whether an ordering effect shows.',
                claimId: 'context_retrieval-86',
                feedback: 'The finding "Tests with few topics against tests with many" rules this out.',
            },
            {
                text: 'Accept the middle errors, because nothing short of retraining reduces them.',
                claimId: 'context_retrieval-119',
                feedback: 'The finding "Answering over parts against one long context" rules this out.',
            },
            {
                text: 'Test the placement on many topics at your own input lengths, move the key passages away from the middle, and try answering over parts and combining the answers.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how much of an advertised context window a model really uses.',
        seeLessonId: 'the-advertised-window-and-the-real-one',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz774Lessons = [exports.duplicatesAndDiversity, exports.retrieveLessAttachLess, exports.lostInTheMiddle];
// ---- QUIZ-775: lessons 28 to 30, Long Context & Placement. ----
exports.theAdvertisedWindowAndTheRealOne = {
    id: 'the-advertised-window-and-the-real-one',
    area: 'context_retrieval',
    title: 'The advertised window and the real one',
    claimIds: ['context_retrieval-17', 'context_retrieval-19', 'context_retrieval-45'],
    headings: {
        idea: 'The Number on the Box',
        show: 'What the Window Really Held',
        apply: 'Sizing a Long Input',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model card promises a long context window, and your documents fit inside it with room to spare. So you paste the whole input in and expect the model to read all of it with the same care. The window on the box is a bit like the top speed on a car dashboard: a number that you rarely see on the road. This lesson looks at how much of an advertised window a model really uses, and what input length alone does to accuracy, in studies from 2024 and 2025.',
    show: {
        illustrative: false,
        alt: 'A model\'s effective context is far shorter than its advertised window: of 17 models that claimed 32K tokens or more, only half performed satisfactorily at 32K, in the 2024 RULER results, replicated in 2025, and the row does not name the models. Input length alone degraded performance by 13.9 to 85 percent even when the model retrieved every relevant fact, and even when the extra tokens were whitespace, in one 2025 study of five open and closed models, including GPT-4o, on math, QA and code, all within the claimed window.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-775. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The advertised window against the effective one', 'Of 17 models that claimed 32K tokens or more, only half performed satisfactorily at 32K', 'Models not named, RULER 2024, replicated in 2025'],
                ['Input length alone, with every relevant fact retrieved', 'Performance down by 13.9 to 85 percent, even with whitespace as the extra tokens', 'Five open and closed models, including GPT-4o, on math, QA and code, one 2025 study'],
            ],
            claimIds: ['context_retrieval-17', 'context_retrieval-19'],
        },
    },
    // QUIZ-775. From the reader's own case (the advertised window), to what length alone does inside the window.
    findings: [
        {
            heading: 'The advertised window against the effective one',
            text: 'Does a model use the whole window that it claims? A model\'s effective context is far shorter than its advertised window: of 17 models that claimed 32K tokens or more, only half performed satisfactorily at 32K. These are the 2024 RULER results, and the row does not name the models. A 2025 replication found that 11 of 13 models that claimed 128K fell below half their short-context score at 32K. A 20-model study found that only a few of the newest models held accuracy above 64K.',
            claimId: 'context_retrieval-17',
            check: { statement: 'Of 17 models that claimed 32K tokens or more, only half performed satisfactorily at 32K.', verdict: 'True' },
            badge: 'Advertised windows, 2024 and 2025 studies',
            withMyth: true,
        },
        {
            heading: 'Input length alone, with every relevant fact retrieved',
            text: 'But what if the model finds every fact that it needs? Input length alone degrades performance by 13.9 to 85 percent, even when the model retrieves every relevant fact, and even when the extra tokens are whitespace. One 2025 study found this across five open and closed models, including GPT-4o, on math, QA and code, and the row does not name the other four. Every input stayed within the claimed window of its model.',
            claimId: 'context_retrieval-19',
            check: { statement: 'When the extra tokens were whitespace, input length did not change performance.', verdict: 'False' },
            badge: 'Input length, GPT-4o and four others, 2025',
            aside: {
                heading: 'Reciting the evidence first',
                text: 'In the same study, reciting the evidence before answering recovered up to 4 percent.',
            },
        },
    ],
    myth: {
        claimId: 'context_retrieval-45',
        heading: 'The myth of the full window',
        text: 'The belief goes like this: a model uses its whole advertised context window equally well. We searched the research for this belief. We found it contradicted across three benchmarks of 2024 and 2025 models.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'With every relevant fact retrieved, by how much did input length alone degrade performance?',
                min: 0, max: 100, low: 13.9, high: 85, unit: '%', claimId: 'context_retrieval-19',
                reveal: '13.9 to 85 percent, in one 2025 study of five open and closed models, including GPT-4o.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team plans to send whole 100K-token contracts to a model that claims a 128K window. One teammate says that inside the window the model reads every token equally well. Another says that length does not matter as long as the model finds the facts that it needs. What do you do?',
        hook: true,
        options: [
            {
                text: 'Send the whole contract, because a model uses its advertised window in full.',
                claimId: 'context_retrieval-17',
                feedback: 'The finding "The advertised window against the effective one" rules this out.',
            },
            {
                text: 'Add context freely, because length alone does not hurt once the model retrieves every relevant fact.',
                claimId: 'context_retrieval-19',
                feedback: 'The finding "Input length alone, with every relevant fact retrieved" rules this out.',
            },
            {
                text: 'Test the model on your own task at the input length that you plan to send, and cut what the task does not need.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover where to place passages in a real retrieval pipeline.',
        seeLessonId: 'placement-in-a-real-pipeline',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.placementInARealPipeline = {
    id: 'placement-in-a-real-pipeline',
    area: 'context_retrieval',
    title: 'Placement in a real pipeline',
    claimIds: ['context_retrieval-43', 'context_retrieval-84', 'context_retrieval-85', 'context_retrieval-144', 'context_retrieval-110'],
    headings: {
        idea: 'Where the Passages Sit',
        show: 'What Placement Changed',
        apply: 'Ordering Retrieved Passages',
        close: 'Boss fight',
    },
    idea: 'Suppose that you read about lost in the middle, and you want to fix it in your own retrieval pipeline. The plan sounds tidy: put the best passages where the model looks hardest, and the answers improve. Every team has a favorite trick for this, and some tricks even come with numbers. This lesson looks at the fixes for position that work at inference time, what happens to reordering in a real retriever-fed pipeline, and what decides which source a model cites, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Calibrating attention or permuting the documents across several runs and voting improved long-context accuracy by up to 15 and 24 points, in 2024 studies on open models and on GPT-4 and Claude 3 Opus era models. In real retrieval pipelines, reordering passages to suit the model\'s position bias did no better than random shuffling, in a 2025 study on three benchmarks, and a 2026 reproduction found that idealized position results do not always transfer to retriever-fed pipelines on current LLMs, and the row does not name the models. With the right document fixed in first place, answers still changed substantially across orderings of the other documents, in one 2026 study, top-5 retrieval on three QA datasets with open models. When two retrieved sources compete, topical relevance and list position decide which one a model cites first, in one 2026 study over six LLMs.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-775. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Inference-time fixes for positional bias', 'Long-context accuracy up by up to 15 and 24 points, at extra computation', 'Open models, and GPT-4 and Claude 3 Opus era models, 2024'],
                ['Reordering passages in a real pipeline', 'No better than random shuffling', 'Models not named, 2025 study'],
                ['The right document first, and the order of the rest', 'Answers still changed substantially', 'Open models, not named, one 2026 study, top-5 retrieval on three QA datasets'],
                ['Two competing sources', 'Topical relevance and list position decide which one is cited first, formatting edits little', 'Six LLMs, not named, one 2026 study'],
            ],
            claimIds: ['context_retrieval-43', 'context_retrieval-84', 'context_retrieval-85', 'context_retrieval-144'],
        },
    },
    // QUIZ-775. From the reader's own case (a fix for position), to the limit of that fix in a real pipeline, to the order of the rest, to which source gets cited.
    findings: [
        {
            heading: 'Inference-time fixes for positional bias',
            text: 'Can you cut positional bias without retraining the model? Positional bias can be reduced at inference time: calibrating attention or permuting the documents across several runs and voting improved long-context accuracy by up to 15 and 24 points. The 2024 studies behind this tested open models and GPT-4 and Claude 3 Opus era models. Both methods cost extra computation.',
            claimId: 'context_retrieval-43',
            check: { statement: 'In 2024 studies, calibrating attention or permuting documents and voting improved long-context accuracy.', verdict: 'True' },
            badge: 'Inference-time fixes, 2024 studies',
        },
        {
            heading: 'Reordering passages against random shuffling in a real pipeline',
            text: 'So does reordering the passages for position hold up once a real retriever feeds the model? In real retrieval pipelines, reordering passages to suit the model\'s position bias did no better than random shuffling, because distracting passages also sit at the favored ranks. A 2025 study found this on three benchmarks, and a 2026 reproduction found that idealized position results do not always transfer to retriever-fed pipelines on current LLMs. The row does not name the models.',
            claimId: 'context_retrieval-84',
            check: { statement: 'In real retrieval pipelines, reordering passages for position bias beat random shuffling.', verdict: 'False' },
            badge: 'Real pipelines, a 2025 study',
            withMyth: true,
        },
        {
            heading: 'The right document first, and the order of the rest',
            text: 'What if you just put the right document in first place? With the right document fixed in first place, answers still changed substantially across orderings of the other retrieved documents. One 2026 study found this with top-5 retrieval on three QA datasets, with open models that the row does not name. So the order of the other passages still moved the answer.',
            claimId: 'context_retrieval-85',
            check: { statement: 'With the right document fixed first, the order of the other documents did not change the answers.', verdict: 'False' },
            badge: 'Right document first, open models, 2026',
        },
        {
            heading: 'Topical relevance and list position against formatting edits',
            text: 'And when two retrieved sources compete, which one does the model cite? When two retrieved sources compete, topical relevance and list position decide which one a model cites first, and formatting edits have little effect. One 2026 study ran 252,000 trials over six LLMs, with the source order counterbalanced. The row does not name the six models.',
            claimId: 'context_retrieval-144',
            check: { statement: 'When two retrieved sources competed, formatting edits decided which one a model cited first.', verdict: 'False' },
            badge: 'Competing sources, six LLMs, 2026',
        },
    ],
    myth: {
        claimId: 'context_retrieval-110',
        heading: 'The myth of the middle as the main problem',
        text: 'The belief goes like this: lost in the middle is the main problem to fix in a production retrieval pipeline. We searched the research for this belief and found it contradicted. A 2025 study names the effect as prominent in controlled settings and finds it marginal in real pipelines.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Two inference-time fixes for positional bias improved long-context accuracy. Up to how many points was the larger gain?',
                min: 0, max: 50, low: 24, high: 24, unit: 'points', claimId: 'context_retrieval-43',
                reveal: 'Up to 24 points, in 2024 studies on open models and on GPT-4 and Claude 3 Opus era models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your pipeline retrieves the top five passages for each question, and the answers are uneven. One teammate says that nothing at inference time reduces positional bias, and another wants to reorder the passages so that the best ones sit where the model looks hardest. A third says that once the right document is first, the rest does not matter, and a fourth wants to bold the source that the model must cite. What do you do?',
        hook: true,
        options: [
            {
                text: 'Accept the uneven answers, because no inference-time method reduces positional bias.',
                claimId: 'context_retrieval-43',
                feedback: 'The finding "Inference-time fixes for positional bias" rules this out.',
            },
            {
                text: 'Reorder the passages to suit the model\'s position bias, and call the problem solved.',
                claimId: 'context_retrieval-84',
                feedback: 'The finding "Reordering passages against random shuffling in a real pipeline" rules this out.',
            },
            {
                text: 'Put the right document first, and stop testing the order of the rest.',
                claimId: 'context_retrieval-85',
                feedback: 'The finding "The right document first, and the order of the rest" rules this out.',
            },
            {
                text: 'Bold the source that the model must cite, so that it cites that one first.',
                claimId: 'context_retrieval-144',
                feedback: 'The finding "Topical relevance and list position against formatting edits" rules this out.',
            },
            {
                text: 'Measure the answers across several orderings of your own retrieved passages, and find the passages that distract the model before you tune positions.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover why a near-perfect needle test score can overstate long-context ability.',
        seeLessonId: 'what-a-needle-test-misses',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatANeedleTestMisses = {
    id: 'what-a-needle-test-misses',
    area: 'context_retrieval',
    title: 'What a needle test misses',
    claimIds: ['context_retrieval-18', 'context_retrieval-20', 'context_retrieval-21', 'context_retrieval-50'],
    headings: {
        idea: 'A Sea of Green',
        show: 'What the Needle Test Missed',
        apply: 'Testing Long-Context Ability',
        close: 'Boss fight',
    },
    idea: 'Suppose that a vendor shows you a needle-in-a-haystack chart for its model: a sea of green, near perfect at every length. You plan to give that model long contracts and ask it questions about them. If the model can find one odd sentence in a huge input, surely it can read your contract? This lesson looks at what a needle score overstates, and whether reasoning or sampling more answers rescues a long input, in studies from 2024 and 2025.',
    show: {
        illustrative: false,
        alt: 'A near-perfect needle-in-a-haystack score overstates long-context ability, because the test lets the model match the needle literally, in two independent 2024 and 2025 benchmarks, and GPT-4o fell from 99.3 to 69.7 percent at 32K once the lexical overlap was removed. Reasoning models and chain-of-thought prompting did not rescue long-context retrieval, and reasoning models were more easily distracted, in two 2025 benchmarks of 2024 and 2025 reasoning models. Self-consistency degraded performance on long-context tasks instead of improving it, in one 2024 study across several models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-775. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A near-perfect needle score', 'Overstates long-context ability, because the test lets the model match the needle literally', 'Two 2024 and 2025 benchmarks, GPT-4o for the figure'],
                ['Reasoning models and chain-of-thought', 'Do not rescue long-context retrieval, and reasoning models were more easily distracted', '2024 and 2025 reasoning models, not named, two 2025 benchmarks'],
                ['Self-consistency on long-context tasks', 'Degrades performance instead of improving it', 'Several models, not named, one 2024 study'],
            ],
            claimIds: ['context_retrieval-18', 'context_retrieval-20', 'context_retrieval-21'],
        },
    },
    // QUIZ-775. From the reader's own case (the needle score), to the usual fix (reasoning), to the next fix (sampling more answers).
    findings: [
        {
            heading: 'A near-perfect needle score against literal matching',
            text: 'What does a near-perfect needle score tell you? A near-perfect needle-in-a-haystack score overstates long-context ability, because the test lets the model match the needle literally. Two independent benchmarks from 2024 and 2025 found this. GPT-4o fell from 99.3 to 69.7 percent at 32K once the lexical overlap was removed.',
            claimId: 'context_retrieval-18',
            check: { statement: 'GPT-4o kept its needle score at 32K once the lexical overlap was removed.', verdict: 'False' },
            badge: 'Needle tests, 2024 and 2025 benchmarks',
            withMyth: true,
        },
        {
            heading: 'Reasoning models and chain-of-thought on long-context retrieval',
            text: 'Can a model that thinks before it answers fix the problem? Reasoning models and chain-of-thought prompting do not rescue long-context retrieval, and reasoning models were more easily distracted. Two 2025 benchmarks found this, across 2024 and 2025 reasoning models. The row does not name the models.',
            claimId: 'context_retrieval-20',
            check: { statement: 'Chain-of-thought prompting rescued long-context retrieval.', verdict: 'False' },
            badge: 'Reasoning models, two 2025 benchmarks',
        },
        {
            heading: 'Self-consistency on long-context tasks',
            text: 'What about sampling several answers and taking the most common one? Self-consistency, sampling several answers and taking the most common, degrades performance on long-context tasks instead of improving it. One 2024 study found this across several models, and the row does not name them. The degradation grew with context length and with smaller models, and it did not depend on prompt format.',
            claimId: 'context_retrieval-21',
            check: { statement: 'On long-context tasks, self-consistency degraded performance instead of improving it.', verdict: 'True' },
            badge: 'Self-consistency, several models, 2024',
        },
    ],
    myth: {
        claimId: 'context_retrieval-50',
        heading: 'The myth of the passed needle test',
        text: 'The belief goes like this: a near-perfect needle-in-a-haystack score shows that a model handles long context. We searched the research for this belief. We found it contradicted by two benchmarks built to test exactly this.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your team picked a model for long contract review because its needle-in-a-haystack scores were near perfect. On real contracts, its answers miss facts that sit deep in the text. The team then switched on chain-of-thought, and tried sampling five answers and taking the most common one, and neither helped. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The prompt log', text: 'The team tried three prompt formats, and the answers missed the same facts in each one.' },
            { label: 'The vendor test', text: 'In the vendor needle test, the needle uses the same words as the question.' },
            {
                label: 'The needle benchmarks', claimId: 'context_retrieval-18',
                text: 'A near-perfect needle-in-a-haystack score overstates long-context ability, because the test lets the model match the needle literally, in two 2024 and 2025 benchmarks.',
            },
            {
                label: 'The reasoning benchmarks', claimId: 'context_retrieval-20',
                text: 'Reasoning models and chain-of-thought prompting do not rescue long-context retrieval, in two 2025 benchmarks of 2024 and 2025 reasoning models.',
            },
            {
                label: 'The self-consistency study', claimId: 'context_retrieval-21',
                text: 'Self-consistency degrades performance on long-context tasks instead of improving it, in one 2024 study.',
            },
        ],
        suspects: ['The prompt format', 'Too few sampled answers', 'No reasoning step', 'A needle score that the model earned by literal matching'],
        culprit: 3,
        solution: 'A needle score that the model earned by literal matching. The prompt log rules out the prompt format. The self-consistency study rules out sampling as the fix, because self-consistency degraded long-context performance instead of improving it, and the reasoning benchmarks rule out a missing reasoning step. The vendor needle repeats the words of the question, and the needle benchmarks show that such a test overstates long-context ability.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You choose a model for questions about long contracts, and the vendor shows a near-perfect needle-in-a-haystack score. One teammate says that if retrieval from the long input is weak, a reasoning model with chain-of-thought will fix it. Another wants to sample several answers and keep the most common one. What do you do?',
        hook: true,
        options: [
            {
                text: 'Choose the model on its needle score, because a near-perfect score shows real long-context ability.',
                claimId: 'context_retrieval-18',
                feedback: 'The finding "A near-perfect needle score against literal matching" rules this out.',
            },
            {
                text: 'Move to a reasoning model with chain-of-thought, so that it rescues retrieval from the long contracts.',
                claimId: 'context_retrieval-20',
                feedback: 'The finding "Reasoning models and chain-of-thought on long-context retrieval" rules this out.',
            },
            {
                text: 'Sample several answers and keep the most common one, so that the long-context answers improve.',
                claimId: 'context_retrieval-21',
                feedback: 'The finding "Self-consistency on long-context tasks" rules this out.',
            },
            {
                text: 'Test the model on your own long contracts, with questions whose words do not repeat the text of the answer.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-775. The plan Overlap link to sampling-many-chains wins over the chain to long-context-or-retrieval.
    bossFight: {
        notCovered: 'This lesson does not cover self-consistency on reasoning tasks.',
        seeLessonId: 'sampling-many-chains',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz775Lessons = [exports.theAdvertisedWindowAndTheRealOne, exports.placementInARealPipeline, exports.whatANeedleTestMisses];
// ---- QUIZ-776: lessons 31 and 32, Long Context & Placement, and lesson 33, Code & Repository Context. ----
exports.longContextOrRetrieval = {
    id: 'long-context-or-retrieval',
    area: 'context_retrieval',
    title: 'Long context or retrieval',
    claimIds: ['context_retrieval-23', 'context_retrieval-24', 'context_retrieval-25', 'context_retrieval-118', 'context_retrieval-47'],
    headings: {
        idea: 'A Window Big Enough for Everything',
        show: 'Which Side Came Out Ahead',
        apply: 'Choosing Long Context or Retrieval',
        close: 'Boss fight',
    },
    idea: 'Suppose that your new model takes a context window of 128K tokens, and a teammate asks why you still run a search step at all. Just paste everything in, the argument goes, and let the model sort it out. It sounds like the end of retrieval, the way every new phone sounds like the end of the camera. This lesson looks at long context against retrieval, at different window sizes, and on a task where all the extra context is relevant, in studies from 2023 to 2025.',
    show: {
        illustrative: false,
        alt: 'Sort four comparisons by which side did better. With enough resources, a long-context model beat retrieval on average for question answering, while retrieval cost far less, in 2024 comparisons on Gemini-1.5 and GPT-4. Neither long context nor retrieval won in general across 2023 to 2025 models: the choice depended on model size, long-context ability, context length, task type and the retrieved chunks. Retrieval improved the results at each window size tested, for Llama2-70B at 4K and 32K in 2023 and Llama3-70B-based models at 32K and 128K in 2024. For text-to-SQL, extra schema, examples and hints raised the accuracy of Gemini 1.5 Pro, with a latency cost, in one 2025 study.',
        // QUIZ-776. The lineup is the recap: one card for each finding, in the finding order.
        graphic: {
            kind: 'lineup',
            prompt: 'Which side did better in its studies?',
            bins: ['The first one did better', 'The second one did better', 'Neither won in general'],
            cards: [
                { label: 'Retrieval, against long context with enough resources, on average for question answering, Gemini-1.5 and GPT-4, 2024', bin: 1, result: 'Long context did better on average, and retrieval cost far less.' },
                { label: 'Long context, against retrieval, across 2023 to 2025 models', bin: 2, result: 'Neither won in general: the choice depended on model size, long-context ability, context length, task type and the retrieved chunks.' },
                { label: 'Retrieval, against no retrieval, at 4K, 32K and 128K windows, Llama2-70B and Llama3-70B-based models', bin: 0, result: 'Retrieval improved the results at each window size tested, in 2023 and 2024.' },
                { label: 'Extra schema, examples and hints, against the prompt without them, for text-to-SQL on Gemini 1.5 Pro, 2025', bin: 0, result: 'The added context raised accuracy, with a latency cost, in one 2025 study.' },
            ],
        },
    },
    // QUIZ-776. From the reader's own case (long context or retrieval), to the general answer, to the window size, to a task where all the extra context is relevant.
    findings: [
        {
            heading: 'Long context against retrieval, on average, with enough resources',
            text: 'Which one answers better when the budget is no object? Given enough resources, a long-context model outperforms retrieval augmentation on average for question answering, while retrieval costs far less. Comparisons in 2024 on Gemini-1.5 and GPT-4 found this. The advantage was largest on Wikipedia-based questions, and retrieval did better on dialogue queries.',
            claimId: 'context_retrieval-23',
            check: { statement: 'With enough resources, a long-context model beat retrieval on average for question answering, in 2024 comparisons on Gemini-1.5 and GPT-4.', verdict: 'True' },
            badge: 'On average, Gemini-1.5 and GPT-4, 2024',
        },
        {
            heading: 'Long context against retrieval across models and tasks',
            text: 'So does long context win in general? Neither long context nor retrieval wins in general: the better choice depends on model size, long-context ability, context length, task type and the retrieved chunks. In 2023, a 4K model with retrieval matched a 16K model. In 2024, retrieval with many chunks beat direct long context on the same 70B models at 32K and 128K, and in 2025, 11 LLMs showed no single winner. The row does not name the models.',
            claimId: 'context_retrieval-24',
            check: { statement: 'Across 2023 to 2025 models, one of long context and retrieval won in general.', verdict: 'False' },
            badge: 'No general winner, 2023 to 2025 models',
            withMyth: true,
        },
        {
            heading: 'Retrieval against no retrieval at each window size',
            text: 'Does a bigger window make retrieval pointless? Retrieval improves a model\'s results regardless of its context window size. This held for Llama2-70B at 4K and 32K in 2023, and for Llama3-70B-based models at 32K and 128K in 2024. The windows tested were 4K, 32K and 128K tokens, on these 70B models.',
            claimId: 'context_retrieval-25',
            check: { statement: 'In 2024, at a 128K window, retrieval added nothing for the Llama3-70B-based models.', verdict: 'False' },
            badge: 'Window size, Llama2-70B and Llama3-70B-based, 2023-24',
        },
        {
            heading: 'Extra relevant context against less, for text-to-SQL',
            text: 'And what if all the extra context is relevant? For text-to-SQL, a long-context model did not get lost in extra schema, examples and hints, and the added context raised accuracy. One 2025 study found this on Gemini 1.5 Pro across several benchmarks, with a latency cost. It is a task where the extra context is all relevant, so read it as a result for that kind of task.',
            claimId: 'context_retrieval-118',
            check: { statement: 'In one 2025 study on text-to-SQL, Gemini 1.5 Pro got lost in the extra schema, examples and hints.', verdict: 'False' },
            badge: 'Text-to-SQL, Gemini 1.5 Pro, 2025',
        },
    ],
    myth: {
        claimId: 'context_retrieval-47',
        heading: 'The myth of the window that replaces search',
        text: 'The belief goes like this: long-context models make retrieval augmentation unnecessary. We searched the research for this belief and found it contradicted. The belief is the stated motivation of several 2024 and 2025 comparisons, and none found long context winning in general.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team moved its documentation assistant to a model with a 128K window, and the same model also writes SQL from questions. One teammate wants to drop retrieval and paste the whole documentation into every call. Another wants to cut the schema, examples and hints from the SQL prompt, though all of them are relevant to the queries. What do you do?',
        hook: true,
        options: [
            {
                text: 'Rule out long context, because it never beats retrieval on question answering, whatever the resources.',
                claimId: 'context_retrieval-23',
                feedback: 'The finding "Long context against retrieval, on average, with enough resources" rules this out.',
            },
            {
                text: 'Paste the whole documentation into every call, because long context wins over retrieval in general.',
                claimId: 'context_retrieval-24',
                feedback: 'The finding "Long context against retrieval across models and tasks" rules this out.',
            },
            {
                text: 'Drop retrieval, because it stops improving the results once the window is large.',
                claimId: 'context_retrieval-25',
                feedback: 'The finding "Retrieval against no retrieval at each window size" rules this out.',
            },
            {
                text: 'Cut the schema, examples and hints, because the model gets lost in extra context even when all of it is relevant.',
                claimId: 'context_retrieval-118',
                feedback: 'The finding "Extra relevant context against less, for text-to-SQL" rules this out.',
            },
            {
                text: 'Compare retrieval and long context on your own questions and model, with their cost, and keep the relevant schema, examples and hints in the SQL prompt.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what a long context costs on each call.',
        seeLessonId: 'what-long-context-costs',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatLongContextCosts = {
    id: 'what-long-context-costs',
    area: 'context_retrieval',
    title: 'What long context costs',
    claimIds: ['context_retrieval-115', 'context_retrieval-114', 'context_retrieval-117'],
    headings: {
        idea: 'A Bill That Grows With the Context',
        show: 'What the Context Cost',
        apply: 'Paying for Context',
        close: 'Boss fight',
    },
    idea: 'Suppose that your assistant now sends the whole history with every call, because the window is large enough to hold it. The first bill looks fine. Then the conversations get longer, and the bill climbs like a taxi meter in traffic. This lesson looks at what a long context costs on each call, how routing cuts that cost, and what extra compute for retrieval buys, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Long-context inference cost more on every call as the context grew, even with prompt caching, while a retrieval store\'s read cost stayed roughly fixed, in a 2026 cost model with GPT-5-mini and a 2026 testbed. Routing each query to retrieval or to the full long context kept long-context quality at a much lower cost, in a 2024 study on Gemini-1.5 and GPT-4 and a 2026 cost model. More inference compute for retrieval, through more retrieved documents and more generation steps, gave near-linear gains when the budget was allocated well, in one 2024 study on long-context models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-776. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The full long context on every call', 'Costs more on every call as the context grows, even with prompt caching', 'A cost model with GPT-5-mini and a testbed, 2026'],
                ['Routing each query to retrieval or the full context', 'Keeps long-context quality at a much lower cost', 'Gemini-1.5 and GPT-4, 2024, and a 2026 cost model'],
                ['More inference compute for retrieval', 'Near-linear gains when the budget is allocated well', 'Long-context models, one 2024 study'],
            ],
            claimIds: ['context_retrieval-115', 'context_retrieval-114', 'context_retrieval-117'],
        },
    },
    // QUIZ-776. From the reader's own case (the full context on each call), to a cheaper route, to where extra compute pays.
    findings: [
        {
            heading: 'A long context on each call against a retrieval store',
            text: 'Does prompt caching keep a long context cheap? Long-context inference costs more on every call as the context grows, even with prompt caching, while a retrieval store\'s read cost stays roughly fixed. A 2026 cost model with GPT-5-mini found that retrieval-based memory became cheaper after about ten turns at 100K tokens. In a 2026 testbed, a retrieval baseline matched the top accuracy cluster at 8.4 times lower total cost, and the row does not name the models of the testbed.',
            claimId: 'context_retrieval-115',
            check: { statement: 'In two 2026 studies, with prompt caching, the cost of each long-context call stopped growing with the context.', verdict: 'False' },
            badge: 'Cost per call, two 2026 studies',
        },
        {
            heading: 'Routing each query against the full context every time',
            text: 'Do you have to pick one side for every query? Routing each query either to retrieval or to the full long context keeps long-context quality at a much lower cost. In a 2024 study on Gemini-1.5 and GPT-4, the model\'s own judgment did the routing. A 2026 cost model on HotpotQA found distinct regimes and about 25 percent fewer tokens at comparable quality, and the row does not name its model.',
            claimId: 'context_retrieval-114',
            check: { statement: 'In 2024 and 2026 studies, routing queries to retrieval or the full context kept long-context quality at much lower cost.', verdict: 'True' },
            badge: 'Routing queries, 2024 and 2026 studies',
        },
        {
            heading: 'More compute for retrieval against standard retrieval',
            text: 'And what if you spend more compute on retrieval instead? Scaling inference compute for retrieval, through more retrieved documents and more generation steps, gives near-linear gains when the budget is allocated well. One 2024 study on long-context models found gains of up to 58.9 percent over standard retrieval at the optimal allocation, and the row does not name the models. The row states the gain for a budget that is allocated well, not for any extra compute.',
            claimId: 'context_retrieval-117',
            check: { statement: 'In one 2024 study, more retrieved documents and generation steps gave no gain, however the budget was allocated.', verdict: 'False' },
            badge: 'Retrieval compute, long-context models, 2024',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your assistant answers questions over a long product history. Last quarter the team dropped retrieval, and now it sends the full history on every call, with prompt caching on. The bill has gone up every month since. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The price sheet', text: 'The price per token has not changed since last quarter.' },
            { label: 'The cache report', text: 'Prompt caching is on, and most calls hit the cache.' },
            { label: 'The question log', text: 'The number of questions each month stayed flat.' },
            { label: 'The context log', text: 'The history sent on each call grew every month.' },
            {
                label: 'The cost studies', claimId: 'context_retrieval-115',
                text: 'Long-context inference costs more on every call as the context grows, even with prompt caching, while a retrieval store\'s read cost stays roughly fixed.',
            },
            {
                label: 'The routing studies', claimId: 'context_retrieval-114',
                text: 'Routing each query either to retrieval or to the full long context keeps long-context quality at a much lower cost.',
            },
        ],
        suspects: ['A rise in the price per token', 'Prompt caching that is switched off', 'More questions each month', 'The full context that grows on every call'],
        culprit: 3,
        solution: 'The full context that grows on every call. The price sheet rules out a price rise, the cache report rules out caching that is off, and the question log rules out more traffic. The context log and the cost studies show that each call costs more as the context grows, even with prompt caching, and the routing studies show that routing keeps long-context quality at a much lower cost.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant sends the full history on every call, and the bill grows each month as the history grows. One teammate wants to keep it that way and turn on prompt caching. Another says that any extra compute spent on retrieval is wasted. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the full context and turn on prompt caching, so that the cost of each call stops growing.',
                claimId: 'context_retrieval-115',
                feedback: 'The finding "A long context on each call against a retrieval store" rules this out.',
            },
            {
                text: 'Send the full context with every query, because routing some queries to retrieval loses long-context quality.',
                claimId: 'context_retrieval-114',
                feedback: 'The finding "Routing each query against the full context every time" rules this out.',
            },
            {
                text: 'Spend no more compute on retrieval, because more retrieved documents and generation steps give no gain, however the budget is split.',
                claimId: 'context_retrieval-117',
                feedback: 'The finding "More compute for retrieval against standard retrieval" rules this out.',
            },
            {
                text: 'Route each query to retrieval or the full context, track the cost per call as the history grows, and test how to split any extra retrieval compute.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what an agent keeps in its memory.',
        seeLessonId: 'what-agent-memory-keeps',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.contextFromTheRestOfTheRepository = {
    id: 'context-from-the-rest-of-the-repository',
    area: 'context_retrieval',
    title: 'Context from the rest of the repository',
    claimIds: ['context_retrieval-38', 'context_retrieval-103', 'context_retrieval-104', 'context_retrieval-90'],
    headings: {
        idea: 'One Open File',
        show: 'What Repository Context Added',
        apply: 'Giving a Code Model Its Context',
        close: 'Boss fight',
    },
    idea: 'Suppose that your code assistant sees only the file that you have open. It writes a call to a helper with the wrong name, because the real helper lives two folders away, like a new hire who has read one page of the wiki. How much does context from the rest of the repository help, and what checks catch the rest? This lesson looks at cross-file context for completion and bug repair, and at checks against the repository, in studies from 2022 to 2024.',
    show: {
        illustrative: false,
        alt: 'Retrieved cross-file context from the repository substantially improved code completion over the current file alone, for 2022 and 2023 code models including CodeGen and StarCoder. A small code model trained to use repository context can outperform a far larger model that lacks it, in two 2023 studies, against CodeGen-16B and text-davinci-003. Repository-level bugs were much harder to fix from the buggy function alone, and precise repository context raised repair by up to 160 percent, in one 2024 study on 124 bugs. Checking generated code against the repository with static analysis or compiler feedback fixed many project-context errors, in a 2023 study with a 1.1B model and a 2024 study with GPT-3.5-Turbo and Code Llama.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-776. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Cross-file context against the current file alone', 'Substantially better code completion', '2022 and 2023 code models, including CodeGen and StarCoder'],
                ['A small model trained with repository context', 'Can outperform a far larger model that lacks it', 'Two 2023 studies, against CodeGen-16B and text-davinci-003'],
                ['Precise repository context for repository-level bugs', 'Raised repair by up to 160 percent', 'One 2024 study, 124 bugs'],
                ['Static analysis or compiler feedback against the repository', 'Fixes many project-context errors', 'A 1.1B model, 2023, and GPT-3.5-Turbo and Code Llama, 2024'],
            ],
            claimIds: ['context_retrieval-38', 'context_retrieval-103', 'context_retrieval-104', 'context_retrieval-90'],
        },
    },
    // QUIZ-776. From the reader's own case (one open file), to model size, to bug repair, to a check after the code is written.
    findings: [
        {
            heading: 'Cross-file context against the current file alone',
            text: 'Does a model need more than the file that you are editing? Adding retrieved cross-file context from the repository substantially improves code completion over the current file alone. This held for 2022 and 2023 code models, including CodeGen and StarCoder. The gains were over 10 percent on one benchmark and 33.94 percent relative exact match on another.',
            claimId: 'context_retrieval-38',
            check: { statement: 'For 2022 and 2023 code models, retrieved cross-file context substantially improved code completion over the current file alone.', verdict: 'True' },
            badge: 'Cross-file context, 2022 and 2023 code models',
        },
        {
            heading: 'A small model with repository context against a far larger one',
            text: 'Can a small model with repository context beat a large one without it? A small code model trained to use repository context can outperform a far larger model that lacks it. In a 2023 study, a model trained with repository context beat the 73 times larger CodeGen-16B on single-line completion, and the row does not name the smaller model. In another 2023 study, a 1.1B model with static-analysis guidance beat text-davinci-003 on compilation.',
            claimId: 'context_retrieval-103',
            check: { statement: 'In a 2023 study, a model trained with repository context beat the 73 times larger CodeGen-16B on single-line completion.', verdict: 'True' },
            badge: 'Small model with repository context, 2023',
        },
        {
            heading: 'Repository-level bugs from the function alone against precise context',
            text: 'What about a bug whose cause sits elsewhere in the repository? Repository-level bugs are much harder to fix from the buggy function alone, and precise repository context raised repair by up to 160 percent. One 2024 study found this on 124 repository-level bugs. GPT-3.5 repaired 22.58 percent from function context, and three mainstream LLMs, which the row does not name, gained with precise context extraction.',
            claimId: 'context_retrieval-104',
            check: { statement: 'In one 2024 study, repository-level bugs were as easy to fix from the function alone as with precise context.', verdict: 'False' },
            badge: 'Repository-level bugs, one 2024 study',
        },
        {
            heading: 'Generated code checked against the repository',
            text: 'And what can you do after the model writes the code? Checking generated code against the repository with static analysis or compiler feedback fixes many project-context errors. In a 2023 study, a 1.1B model guided this way beat text-davinci-003 on compilation in Java. In a 2024 study, compiler feedback improved GPT-3.5-Turbo and Code Llama by over 80 percent on context-dependent Python.',
            claimId: 'context_retrieval-90',
            check: { statement: 'In a 2024 study, compiler feedback improved GPT-3.5-Turbo and Code Llama on context-dependent Python.', verdict: 'True' },
            badge: 'Static analysis and compiler feedback, 2023 and 2024',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'For repository-level bugs, precise repository context raised repair by up to how many percent?',
                min: 0, max: 300, low: 160, high: 160, unit: '%', claimId: 'context_retrieval-104',
                reveal: 'Up to 160 percent, in one 2024 study on 124 repository-level bugs.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your code assistant sends only the open file to the model, and it keeps calling project helpers by the wrong names. One teammate wants to pay for a far larger model. Another says that a bug can be fixed from its function alone, and a third wants to ship the generated code with no compile check. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep sending only the open file, because context from other files does not change completion.',
                claimId: 'context_retrieval-38',
                feedback: 'The finding "Cross-file context against the current file alone" rules this out.',
            },
            {
                text: 'Pay for the far larger model, because a small model with repository context cannot beat it.',
                claimId: 'context_retrieval-103',
                feedback: 'The finding "A small model with repository context against a far larger one" rules this out.',
            },
            {
                text: 'Fix repository-level bugs from the buggy function alone, because more context adds little to repair.',
                claimId: 'context_retrieval-104',
                feedback: 'The finding "Repository-level bugs from the function alone against precise context" rules this out.',
            },
            {
                text: 'Ship the generated code with no compiler or static-analysis check, because such checks fix few project-context errors.',
                claimId: 'context_retrieval-90',
                feedback: 'The finding "Generated code checked against the repository" rules this out.',
            },
            {
                text: 'Retrieve context from the rest of the repository for completion and repair, and check the generated code with the compiler or static analysis.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what happens when the whole repository goes into the context.',
        seeLessonId: 'the-whole-repository-is-too-much',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz776Lessons = [exports.longContextOrRetrieval, exports.whatLongContextCosts, exports.contextFromTheRestOfTheRepository];
// ---- QUIZ-777: lessons 34 and 35, Code & Repository Context. ----
exports.theWholeRepositoryIsTooMuch = {
    id: 'the-whole-repository-is-too-much',
    area: 'context_retrieval',
    title: 'The whole repository is too much',
    claimIds: ['context_retrieval-101', 'context_retrieval-102', 'context_retrieval-39', 'context_retrieval-100'],
    headings: {
        idea: 'Pour In the Whole Repository',
        show: 'What More Code Context Did',
        apply: 'Choosing Code Context',
        close: 'Boss fight',
    },
    idea: 'Suppose that your code assistant gets things wrong because it cannot see the rest of the project. The obvious fix is to give it everything: the window is huge, so pour the whole repository in, like packing the entire house for a weekend trip. Does more repository context make a code model better, and how much of what it retrieves does it actually use? This lesson looks at whole-repository context, what coding agents retrieve, and selective retrieval for code completion, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Even with the whole repository in context, frontier models struggled on repository-level tasks, and longer contexts did not consistently help, in three 2025 and 2026 benchmarks. Coding agents retrieved context favoring recall over precision and used much less of what they explored, in one 2026 benchmark with four frontier LLMs and five coding agents, which the row does not name. Much of the cross-file context retrieved for code completion was unhelpful or harmful, and retrieving only when needed kept quality while cutting inference time by up to 70 percent, in two studies on 2024 and 2025 code models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-777. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The whole repository in context', 'Frontier models struggled on repository-level tasks, and longer contexts did not consistently help', 'Frontier models, three 2025 and 2026 benchmarks'],
                ['The context that coding agents retrieve', 'Recall over precision, much less of it used, and only marginal retrieval gains from elaborate scaffolding', 'Four frontier LLMs and five coding agents, 2026'],
                ['Cross-file context for code completion', 'Much of it unhelpful or harmful, and retrieving only when needed kept quality while cutting inference time by up to 70 percent', '2024 and 2025 code models, two studies'],
            ],
            claimIds: ['context_retrieval-101', 'context_retrieval-102', 'context_retrieval-39'],
        },
    },
    // QUIZ-777. From the reader's own case (everything in context), to what an agent retrieves, to retrieving only when needed.
    findings: [
        {
            heading: 'The whole repository in front of a frontier model',
            text: 'Does a frontier model do well once it can see the whole repository? Even with the whole repository in context, frontier models struggle on repository-level tasks, and longer contexts did not consistently help. Three independent 2025 and 2026 benchmarks found this. GPT-5 passed 37.57 percent of masked-file reconstructions in the full-context setting, and the best of seven models reached 69.1 percent even with oracle context. The row names GPT-5 for its figure, and it does not name the seven models.',
            claimId: 'context_retrieval-101',
            check: { statement: 'With the whole repository in context, frontier models did well on repository-level tasks.', verdict: 'False' },
            badge: 'Whole repository, three 2025 and 2026 benchmarks',
            withMyth: true,
        },
        {
            heading: 'What coding agents retrieve against what they use',
            text: 'And if an agent goes out and finds the context for itself? Coding agents retrieve context favoring recall over precision, and they use much less of what they explore. Elaborate scaffolding gives only marginal retrieval gains. One 2026 benchmark found this on 1,136 issue tasks in eight languages, with human-annotated gold context, four frontier LLMs and five coding agents, and the row does not name them.',
            claimId: 'context_retrieval-102',
            check: { statement: 'Coding agents used nearly all of the context that they explored.', verdict: 'False' },
            badge: 'Coding agents, one 2026 benchmark',
        },
        {
            heading: 'Retrieving every time against retrieving when needed',
            text: 'So should a completion tool fetch cross-file context on every request? Much of the cross-file context retrieved for code completion is unhelpful or harmful. Retrieving only when needed keeps quality while cutting inference time by up to 70 percent. Two studies found this on 2024 and 2025 code models over RepoEval and CrossCodeEval, and the row does not name the models.',
            claimId: 'context_retrieval-39',
            check: { statement: 'For code completion, retrieving only when needed kept quality and cut inference time.', verdict: 'True' },
            badge: 'Code completion, 2024 and 2025 code models',
        },
    ],
    myth: {
        claimId: 'context_retrieval-100',
        heading: 'The myth of the bigger context',
        text: 'The belief goes like this: more repository context, up to the whole repository, makes a code model better at repository tasks. Give it the whole repository. We searched the research for this belief and found it contradicted. Longer contexts did not consistently help, and long-context models given the entire repository struggled.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Retrieving cross-file context only when needed kept the quality of code completion. Up to how much did it cut inference time?',
                min: 0, max: 100, low: 70, high: 70, unit: '%', claimId: 'context_retrieval-39',
                reveal: 'Up to 70 percent, in two studies on 2024 and 2025 code models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team builds a code completion tool for a large repository, on a frontier model with a long window. One teammate wants to put the whole repository in every prompt. Another wants a coding agent with elaborate scaffolding to explore the repository, and to trust that it uses what it finds. What do you do?',
        hook: true,
        options: [
            {
                text: 'Put the whole repository in every prompt, because a frontier model does well when it sees every file.',
                claimId: 'context_retrieval-101',
                feedback: 'The finding "The whole repository in front of a frontier model" rules this out.',
            },
            {
                text: 'Let the agent explore, because it uses what it retrieves, and more scaffolding gives much better retrieval.',
                claimId: 'context_retrieval-102',
                feedback: 'The finding "What coding agents retrieve against what they use" rules this out.',
            },
            {
                text: 'Retrieve cross-file context for every completion, because all retrieved context helps.',
                claimId: 'context_retrieval-39',
                feedback: 'The finding "Retrieving every time against retrieving when needed" rules this out.',
            },
            {
                text: 'Retrieve cross-file context only when a completion needs it, and measure quality and inference time on your own repository.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover which kinds of code context help a model most.',
        seeLessonId: 'structure-over-similar-code',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.structureOverSimilarCode = {
    id: 'structure-over-similar-code',
    area: 'context_retrieval',
    title: 'Structure over similar code',
    claimIds: ['context_retrieval-88', 'context_retrieval-124', 'context_retrieval-89', 'context_retrieval-40', 'context_retrieval-112'],
    headings: {
        idea: 'The Code That Looks Most Like the Task',
        show: 'Which Code Context Did Better',
        apply: 'Choosing Code Context',
        close: 'Boss fight',
    },
    idea: 'Suppose that your tool generates code inside a large repository, and you have to choose what goes into the prompt. The easy answer is a similarity search: find the code that looks most like the task and paste it in, the way you copy the nearest function and rename a few things. But is the most similar code the best context, or does the model need something else? This lesson looks at similar code against in-file context, API information, code structure and static analysis, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort four pairs of code context by which side did better. For repository-level code generation, in-file context and API information helped, while retrieved similar code often added noise and cut results by up to 15 percent, in one 2025 study on 2024 code LLMs. For project-specific completion, the project\'s internal API information beat similar code in one 2025 study, and a second 2025 study found that similar code added noise. Context that follows code structure beat similarity-only retrieval for repository-level code generation, in four 2024 to 2026 studies with models up to DeepSeek-V3. File-level dependencies from static analysis were more cost-effective than retrieval augmentation for repository-level completion, in one 2024 study, and the two methods were complementary.',
        // QUIZ-777. The lineup is the recap: one card for each finding, in the finding order.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card names two kinds of code context. Which side did better, in its study?',
            bins: ['The first one did better', 'The second one did better'],
            cards: [
                { label: 'Retrieved similar code, against in-file context and API information', bin: 1, result: 'In-file context and API information helped, and similar code often added noise, in one 2025 study on 2024 code LLMs.' },
                { label: 'Internal API information, against similar code', bin: 0, result: 'The API information won for project-specific completion in one 2025 study, and a second found that similar code added noise.' },
                { label: 'Context that follows code structure, against similarity-only retrieval', bin: 0, result: 'Structure won for repository-level code generation, in four 2024 to 2026 studies with models up to DeepSeek-V3.' },
                { label: 'Cost-effectiveness: file-level dependencies, against retrieval augmentation', bin: 0, result: 'The dependencies were more cost-effective in one 2024 study, and the two methods were complementary.' },
            ],
        },
    },
    // QUIZ-777. From the reader's own case (similar code), to API information, to code structure, to static analysis beside retrieval.
    findings: [
        {
            heading: 'Retrieved similar code against in-file context and API information',
            text: 'Does the most similar code make a good prompt? For repository-level code generation, in-file context and API information help. Retrieved similar code, in contrast, often adds noise and cut results by up to 15 percent. One 2025 study found this on two benchmarks with 2024 code LLMs, and the row does not name the models.',
            claimId: 'context_retrieval-88',
            check: { statement: 'Retrieved similar code never cut the results of repository-level code generation.', verdict: 'False' },
            badge: 'Similar code, 2024 code LLMs, 2025',
            withMyth: true,
        },
        {
            heading: 'Internal API information against similar code',
            text: 'So what should a project-specific completion retrieve instead? For project-specific completion, retrieving the project\'s internal API information beats retrieving similar code. A 2025 study found a 22.72 percent relative gain in exact match, on CrossCodeEval and a new benchmark free of leaked imports. A second 2025 study found that similar code added noise, and the row does not name the models of either study.',
            claimId: 'context_retrieval-124',
            check: { statement: 'For project-specific completion, similar code beat the project\'s internal API information.', verdict: 'False' },
            badge: 'Project APIs, two 2025 studies',
        },
        {
            heading: 'Context that follows code structure against similarity-only retrieval',
            text: 'What about the shape of the code itself? Context that follows code structure, such as types, call chains and dependencies, beats similarity-only retrieval for repository-level code generation. Four independent 2024 to 2026 studies found this on Java, Rust and Python benchmarks, with code and general models up to DeepSeek-V3. Each study proposes its own method, so the gain varies from 14 to 60 percent relative. The row names DeepSeek-V3, and it does not name the other models.',
            claimId: 'context_retrieval-89',
            check: { statement: 'Similarity-only retrieval beat context that follows types, call chains and dependencies.', verdict: 'False' },
            badge: 'Code structure, four 2024 to 2026 studies',
        },
        {
            heading: 'File-level dependencies against retrieval augmentation',
            text: 'And do you have to choose between static analysis and retrieval? Putting file-level dependencies from static analysis into the prompt improved repository-level completion and was more cost-effective than retrieval augmentation. One 2024 study found this on several code LLMs over CrossCodeEval, and the row does not name them. The two methods were complementary, not alternatives.',
            claimId: 'context_retrieval-40',
            check: { statement: 'File-level dependencies from static analysis and retrieval augmentation were complementary.', verdict: 'True' },
            badge: 'Static analysis, CrossCodeEval, 2024',
        },
    ],
    myth: {
        claimId: 'context_retrieval-112',
        heading: 'The myth of the nearest neighbor',
        text: 'The belief goes like this: the most similar code in the repository is the best context for generating new code. Find the code that looks most like the task, and put it in the prompt. We searched the research for this belief and found it contradicted. Retrieved similar code degraded results by up to 15 percent, and structure-following context beat similarity-only retrieval.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'For repository-level code generation, retrieved similar code often added noise. Up to how much did it cut results?',
                min: 0, max: 100, low: 15, high: 15, unit: '%', claimId: 'context_retrieval-88',
                reveal: 'Up to 15 percent, in one 2025 study on 2024 code LLMs.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team builds a tool that generates project-specific code inside a large repository. One teammate wants to fill the prompt with the most similar code that a similarity search finds, and nothing else. Another wants static analysis, but only as a full replacement for retrieval. What do you do?',
        hook: true,
        options: [
            {
                text: 'Fill the prompt with the most similar code, because retrieved similar code does not hurt the result.',
                claimId: 'context_retrieval-88',
                feedback: 'The finding "Retrieved similar code against in-file context and API information" rules this out.',
            },
            {
                text: 'Retrieve similar code rather than the project\'s internal API information, because similar code tells the model more.',
                claimId: 'context_retrieval-124',
                feedback: 'The finding "Internal API information against similar code" rules this out.',
            },
            {
                text: 'Keep similarity-only retrieval, because types, call chains and dependencies add nothing over it.',
                claimId: 'context_retrieval-89',
                feedback: 'The finding "Context that follows code structure against similarity-only retrieval" rules this out.',
            },
            {
                text: 'Use static analysis only in place of retrieval augmentation, because the two methods do not work together.',
                claimId: 'context_retrieval-40',
                feedback: 'The finding "File-level dependencies against retrieval augmentation" rules this out.',
            },
            {
                text: 'Give the model in-file context, the project\'s API information and the dependencies that static analysis finds, and test similar code before you keep it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the project APIs that a model makes up.',
        seeLessonId: 'apis-your-project-does-not-have',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz777Lessons = [exports.theWholeRepositoryIsTooMuch, exports.structureOverSimilarCode];
// ---- QUIZ-778: lessons 36 and 37, Code & Repository Context. ----
exports.cuttingAndOrderingCodeContext = {
    id: 'cutting-and-ordering-code-context',
    area: 'context_retrieval',
    title: 'Cutting and ordering code context',
    claimIds: ['context_retrieval-37', 'context_retrieval-92', 'context_retrieval-91', 'context_retrieval-52'],
    headings: {
        idea: 'How to Cut the Code You Send',
        show: 'What the Cut, the Order and the Mix Changed',
        apply: 'Sending Code Context',
        close: 'Boss fight',
    },
    idea: 'Suppose that your completion tool retrieves code from the rest of the repository, and you must decide how to cut it up and what to send. Most of us would cut along functions, because a function is the unit that we think in. The order of the files feels like a detail that nobody will ever notice. This lesson looks at how the cut, the order and the mix of code context changed completion quality, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'For retrieval-augmented code completion, splitting code by function underperformed other chunking by 3.57 to 5.64 points, and the amount of cross-file context mattered more than chunk size, in one controlled 2026 study with four retrievers and five generators that the row does not name. The order of files and the granularity of what is retrieved changed completion quality, not only the amount, in one 2025 study on Python that names no model. In production for over 10,000 developers, combining dependency context with similar-code context raised completion acceptance by 18 percent within a 200 ms budget and with a quarter of the baseline tokens, in one 2026 industrial report at Ant Group that names no model.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-778. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Function chunks against other chunking, for code completion', 'Function chunks underperformed by 3.57 to 5.64 points, and the amount of cross-file context mattered more than chunk size', 'One 2026 study, four retrievers and five generators, not named'],
                ['File order and granularity, for code completion', 'Changed quality, not only the amount', 'One 2025 study on Python, models not named'],
                ['Dependency plus similar-code context, in production', 'Completion acceptance up 18 percent, within a 200 ms budget and with a quarter of the baseline tokens', 'One 2026 report at Ant Group, model not named'],
            ],
            claimIds: ['context_retrieval-37', 'context_retrieval-92', 'context_retrieval-91'],
        },
    },
    // QUIZ-778. From the reader's own case (how to cut the code), to the order and granularity, to a production test of the mix.
    findings: [
        {
            heading: 'Function chunks against other chunking for code completion',
            text: 'How should you cut the code that retrieval hands to a completion model? For retrieval-augmented code completion, splitting code by function underperforms other chunking by 3.57 to 5.64 points, and the amount of cross-file context matters more than chunk size. One controlled 2026 study found this over 864 settings with four retrievers and five generators, and the row does not name the models. The study measured code completion, not other code tasks.',
            claimId: 'context_retrieval-37',
            check: { statement: 'For retrieval-augmented code completion, splitting code by function beat the other chunking.', verdict: 'False' },
            badge: 'Code completion, one 2026 study',
            withMyth: true,
        },
        {
            heading: 'File order and granularity against the amount of context',
            text: 'Is the amount of context the only thing to tune? For code completion, the order of files in the context and the granularity of what is retrieved change quality, not only the amount. One 2025 study in the ASE Context Collection Challenge on Python found this, and the row does not name the models. In that study, static-analysis chunks beat whole files by 6 percent and no context by 16 percent.',
            claimId: 'context_retrieval-92',
            check: { statement: 'In one 2025 study, the granularity of the retrieved code changed completion quality.', verdict: 'True' },
            badge: 'Order and granularity, Python, 2025',
        },
        {
            heading: 'Dependency plus similar-code context in production',
            text: 'Does any of this hold up outside a benchmark? In production for over 10,000 developers, combining dependency context with similar-code context raised completion acceptance by 18 percent within a 200 ms budget and with a quarter of the baseline tokens. This comes from one 2026 industrial report at Ant Group, with a one-week A/B test of 80,000 requests, and the row does not name the model. It is one company and one week of requests, so it shows what worked there, not a rule for every codebase.',
            claimId: 'context_retrieval-91',
            check: { statement: 'At Ant Group, combining dependency and similar-code context raised completion acceptance with a quarter of the baseline tokens.', verdict: 'True' },
            badge: 'Production A/B test, Ant Group, 2026',
        },
    ],
    myth: {
        claimId: 'context_retrieval-52',
        heading: 'The myth of the function chunk',
        text: 'The belief goes like this: functions are the best unit to chunk code into for retrieval. A function has a name, a start and an end, so it looks like the natural chunk. We searched the research for this belief and found it contradicted. One controlled study calls its result contrary to intuition, and notes that practitioner recommendations are inconsistent.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'For retrieval-augmented code completion, by how many points did splitting code by function underperform other chunking?',
                min: 0, max: 20, low: 3.57, high: 5.64, unit: 'points', claimId: 'context_retrieval-37',
                reveal: '3.57 to 5.64 points, in one controlled 2026 study.',
            },
            {
                question: 'In production for over 10,000 developers, by how much did combining dependency context with similar-code context raise completion acceptance?',
                min: 0, max: 100, low: 18, high: 18, unit: '%', claimId: 'context_retrieval-91',
                reveal: '18 percent, within a 200 ms budget, in one 2026 industrial report at Ant Group.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team adds repository context to its code completion tool. The plan is to chunk the code by function, paste the retrieved files in any order, and send similar code alone. A teammate says that the cut and the order hardly matter, so the plan can ship as it is. What do you do?',
        hook: true,
        options: [
            {
                text: 'Chunk the code by function, because function chunks beat other chunking for completion.',
                claimId: 'context_retrieval-37',
                feedback: 'The finding "Function chunks against other chunking for code completion" rules this out.',
            },
            {
                text: 'Paste the files in any order, because only the amount of context changes the quality.',
                claimId: 'context_retrieval-92',
                feedback: 'The finding "File order and granularity against the amount of context" rules this out.',
            },
            {
                text: 'Send similar code alone, because adding dependency context did not raise acceptance in production.',
                claimId: 'context_retrieval-91',
                feedback: 'The finding "Dependency plus similar-code context in production" rules this out.',
            },
            {
                text: 'Compare function chunks with other chunking, test the file order, send dependency and similar-code context together, and measure acceptance in your own repository.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover documentation for a library that the model did not learn.',
        seeLessonId: 'documentation-for-an-unfamiliar-library',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.documentationForAnUnfamiliarLibrary = {
    id: 'documentation-for-an-unfamiliar-library',
    area: 'context_retrieval',
    title: 'Documentation for an unfamiliar library',
    claimIds: ['context_retrieval-120', 'context_retrieval-121', 'context_retrieval-122', 'context_retrieval-123'],
    headings: {
        idea: 'A Library the Model Never Read',
        show: 'What Retrieved Documentation Did',
        apply: 'Retrieving Documentation',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team writes code against an internal library, or against a public one that is too new for any model to know. The model still writes the calls with full confidence, like a tourist who reads a map of the wrong city. The usual fix is to retrieve the documentation and put it in the context. This lesson looks at what retrieved documentation buys, which part of a page helps most, and where it still falls short, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'Retrieving API documentation let a code model use libraries it was not trained on, with large gains, in three studies from 2022 to 2026 on CodeT5 and GPT-Neo through 2025 LLMs, and the row does not name the 2025 LLMs. In retrieved API documentation, example code helped a model most, more than descriptions or parameter lists, in two 2026 studies that name no model. Even with accurate API documentation in context, models still misused private-library APIs, because documentation tells them what to call more than how, in two 2026 studies on three or more mainstream LLMs that the row does not name. When retrieved documentation described an API change, models often kept the outdated usage they learned in training, in one 2026 study of 11 models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-778. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Retrieved API documentation, for a library the model was not trained on', 'Lets a code model use the library, with large gains', 'CodeT5 and GPT-Neo through 2025 LLMs, three studies, 2022 to 2026'],
                ['Example code against descriptions and parameter lists', 'Example code helps a model most', 'Two 2026 studies, models not named'],
                ['Accurate documentation of a private library', 'Models still misuse the APIs: documentation tells them what to call more than how', 'Two 2026 studies, three or more mainstream LLMs, not named'],
                ['Documentation of an API change', 'Models often keep the outdated usage they learned in training', 'One 2026 study, 11 models, not named'],
            ],
            claimIds: ['context_retrieval-120', 'context_retrieval-121', 'context_retrieval-122', 'context_retrieval-123'],
        },
    },
    // QUIZ-778. From the reader's own case (docs or no docs), to the part of the page, to the limits: accurate docs, then a changed API.
    findings: [
        {
            heading: 'Retrieved API documentation for a library the model did not learn',
            text: 'Can a model write code for a library that it never saw in training? Retrieving API documentation lets a code model use libraries it was not trained on, with large gains. Three independent studies from 2022 to 2026 found this, on CodeT5 and GPT-Neo through 2025 LLMs, and the row does not name the 2025 LLMs. Across the three studies, the gains ranged from 52 percent relative pass@1 to 83 to 220 percent on less-common Python libraries.',
            claimId: 'context_retrieval-120',
            check: { statement: 'Retrieved API documentation let code models use libraries that they were not trained on.', verdict: 'True' },
            badge: 'Libraries not in training, 2022 to 2026',
        },
        {
            heading: 'Example code against descriptions and parameter lists',
            text: 'Which part of a documentation page does the work? In retrieved API documentation, example code helps a model most, more than descriptions or parameter lists. The row rests on two 2026 studies: one on four less-common Python libraries and 1,017 APIs, and one where the complexity, readability and correctness of the examples decided the gain across five private-library benchmarks. The row names no model for either study.',
            claimId: 'context_retrieval-121',
            check: { statement: 'In retrieved API documentation, parameter lists helped a model more than example code.', verdict: 'False' },
            badge: 'Example code, two 2026 studies',
        },
        {
            heading: 'Accurate documentation of a private library',
            text: 'So does accurate documentation solve the problem? Even with accurate API documentation in context, models still misuse private-library APIs, because documentation tells them what to call more than how. Two 2026 studies found this on three or more mainstream LLMs with oracle documentation retrieval, and the row does not name the models. Oracle retrieval means that the right documentation was in the context, so the misuse is not a search failure.',
            claimId: 'context_retrieval-122',
            check: { statement: 'With accurate documentation in context, models still misused private-library APIs.', verdict: 'True' },
            badge: 'Private libraries, oracle documentation, 2026',
        },
        {
            heading: 'Documentation of an API change against what the model learned',
            text: 'And what if the library changed after the model was trained? When retrieved documentation describes an API change, models often keep the outdated usage they learned in training. One 2026 study tested 11 models on 270 real API updates across eight Python libraries, and the row does not name the models. Without full documentation, 42.55 percent of the code ran, and with structured documentation, 66.36 percent ran.',
            claimId: 'context_retrieval-123',
            check: { statement: 'When the retrieved documentation described an API change, models always dropped the outdated usage.', verdict: 'False' },
            badge: 'API updates, 11 models, 2026',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your team added retrieval of API documentation for its private library. The generated code now calls the right functions, but it often calls them the wrong way. A teammate says that no documentation can help a model with a library that it never learned. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The retrieval log', text: 'For each failed task, the documentation page of the right API was in the context.' },
            { label: 'The documentation review', text: 'The team checked the retrieved pages against the library. They are accurate, and the API did not change since the last release.' },
            { label: 'The pages', text: 'The retrieved pages hold descriptions and parameter lists, and no example code.' },
            {
                label: 'The documentation studies', claimId: 'context_retrieval-120',
                text: 'Retrieving API documentation lets a code model use libraries it was not trained on, with large gains.',
            },
            {
                label: 'The example studies', claimId: 'context_retrieval-121',
                text: 'In retrieved API documentation, example code helps a model most, more than descriptions or parameter lists.',
            },
            {
                label: 'The private-library studies', claimId: 'context_retrieval-122',
                text: 'Even with accurate API documentation in context, models still misuse private-library APIs, because documentation tells them what to call more than how.',
            },
            {
                label: 'The API update study', claimId: 'context_retrieval-123',
                text: 'When retrieved documentation describes an API change, models often keep the outdated usage they learned in training.',
            },
        ],
        suspects: ['A retriever that missed the right page', 'Documentation of a changed API', 'A model that cannot use a library it did not learn', 'Pages that say what to call but show no example of how'],
        culprit: 3,
        solution: 'Pages that say what to call but show no example of how. The retrieval log rules out the retriever, and the documentation review rules out a changed API. The documentation studies show that retrieved documentation lets a model use a library that it did not learn. The private-library studies find misuse even with accurate documentation, because documentation tells a model what to call more than how. The example studies find that example code helps a model most. That leaves the pages with no example code as the likely suspect.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team wants a code assistant to write calls against its private library, which no model learned, and the library changed its API last month. The plan is to retrieve only the parameter lists, and to trust the output once the documentation is accurate and current. A teammate says that documentation cannot help a model with a library that it never saw, so you can skip retrieval. What do you do?',
        hook: true,
        options: [
            {
                text: 'Skip retrieval, because documentation cannot help a model with a library that it did not learn.',
                claimId: 'context_retrieval-120',
                feedback: 'The finding "Retrieved API documentation for a library the model did not learn" rules this out.',
            },
            {
                text: 'Retrieve only the parameter lists, because example code adds nothing over them.',
                claimId: 'context_retrieval-121',
                feedback: 'The finding "Example code against descriptions and parameter lists" rules this out.',
            },
            {
                text: 'Trust the output once the documentation is accurate, because accurate documentation stops the misuse.',
                claimId: 'context_retrieval-122',
                feedback: 'The finding "Accurate documentation of a private library" rules this out.',
            },
            {
                text: 'Expect the model to follow the documentation of the changed API, because it drops the usage that it learned in training.',
                claimId: 'context_retrieval-123',
                feedback: 'The finding "Documentation of an API change against what the model learned" rules this out.',
            },
            {
                text: 'Retrieve the documentation with its example code, run the generated code against the library, and check each call to the changed API.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover why a model writes old API usage, and what a prompt can fix.',
        seeLessonId: 'code-for-an-old-api',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz778Lessons = [exports.cuttingAndOrderingCodeContext, exports.documentationForAnUnfamiliarLibrary];
