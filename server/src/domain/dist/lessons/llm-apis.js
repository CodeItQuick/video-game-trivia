"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.whenTheModelIsRetired = exports.failuresYouDoNotSee = exports.quiz822Lessons = exports.retryingWithoutDoingItTwice = exports.rateLimitsAndRetries = exports.notWaitingOnEachToolCall = exports.quiz821Lessons = exports.whatStreamingFixes = exports.theLongTailOfOutput = exports.whereTheServerWaitComesFrom = exports.quiz820Lessons = exports.outputTokensSetTheTime = exports.howTheWaitFeels = exports.batchingTheWork = exports.quiz819Lessons = exports.howMuchReasoningToPayFor = exports.theBiggerModelBetter = exports.aSmallModelWithMoreTries = exports.quiz818Lessons = exports.routersThatFallShort = exports.whatARouterDecidesOn = exports.routingBetweenCheapAndExpensiveModels = exports.quiz817Lessons = exports.cachesThatMatchMore = exports.choosingTheSimilarityModel = exports.whenASemanticCacheIsWrong = exports.quiz816Lessons = exports.howMuchTrafficRepeats = exports.cacheMemoryAndEviction = exports.whatBreaksAPrefixCacheHit = exports.quiz815Lessons = exports.promptCachingAtTheProvider = exports.theSpeedAndRepairOfStructuredOutput = exports.pickingAnOutputFormat = exports.quiz814Lessons = exports.theSchemaIsAPromptToo = exports.whatConstrainedDecodingFixes = exports.aValidOutputCanBeWrong = exports.quiz813Lessons = exports.theSameFormatOnAnotherModel = exports.reasonFirstFormatSecond = exports.theFormatTax = exports.quiz812Lessons = exports.howTheCallIsMade = exports.whenAToolCallGoesWrong = exports.gettingTheArgumentsRight = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
exports.quiz824Lessons = exports.whatAnIntegrationCostsToKeep = exports.anUpgradeThatRegresses = exports.quiz823Lessons = void 0;
// The lessons of Building on LLM APIs, in fourteen batches (E57). The plan is
// docs/notes/2026-11-22-llm-apis-lesson-plan.md. Each batch writes its
// lessons in its own marked section and exports its own array.
// ---- QUIZ-811: lessons 1 to 3, Tool Calling & Selection. ----
exports.fewerToolsInFrontOfTheModel = {
    id: 'fewer-tools-in-front-of-the-model',
    area: 'llm_apis',
    title: 'A hundred tools to choose from',
    claimIds: ['llm_apis-02', 'llm_apis-93', 'llm_apis-13', 'llm_apis-01'],
    bet: { saidIn: 'Said when the tools were hooked up', belief: 'Give it every tool. It\'ll pick the right one.' },
    play: {
        toy: 'temperature',
        study: 'In four studies from 2025 and 2026, AI models worked with catalogs of 100 tools or more. They picked the right tool more often when a search first cut the catalog down to a short list.',
        claimId: 'llm_apis-02',
        note: 'The bot and its picks are made up. The studies are real.',
    },
    decide: {
        who: 'Mila',
        ask: 'Our library bot has 140 tools now. Last night it did the right thing for 5 of 10 readers. The right tool was on its list each time. What do I do?',
        job: {
            title: 'Ten readers',
            unit: 'got the right tool',
            before: { label: 'All 140 tools', good: 5 },
            after: { label: 'A short list', good: 9 },
        },
        options: [
            {
                text: 'Nothing. The right tool is on the list, so it\'ll find it.',
                reply: 'Another five went wrong last night. One reader wanted to renew a book, and the bot ordered a second one.',
            },
            {
                text: 'Search for the ten tools that fit, and send only those.',
                reply: '9 of 10 got the right tool. For the last one, the search had left the right tool out.',
                right: true,
            },
            {
                text: 'Keep all 140, and tell it to choose with care.',
                reply: 'It says that it does. 5 of 10 readers still got the wrong tool.',
            },
        ],
        walkedIn: 'It\'ll pick the right one.',
        leaving: 'Send the few tools that fit. Then check that the right one is among them.',
    },
    boss: {
        belief: 'It\'ll pick the right one.',
        leaving: 'Send the few tools that fit. Then check that the right one is among them.',
        excuses: ['The right one was in there!', 'More choice is good.', 'You might need them all one day.'],
    },
    prove: ['llm_apis-01'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatMakesOneCallHarder = {
    id: 'what-makes-one-call-harder',
    area: 'llm_apis',
    title: 'The whole record',
    claimIds: ['llm_apis-08', 'llm_apis-03', 'llm_apis-128'],
    bet: { saidIn: 'Said about a lookup tool', belief: 'Hand it the whole record. It\'ll find what it needs.' },
    play: {
        toy: 'find-the-target',
        study: 'In one study from 2025, AI models got longer and longer replies from their tools. The longer the replies, the less accurate their tool calls became.',
        claimId: 'llm_apis-03',
        note: 'The festival and the ten answers are made up. The study is real.',
    },
    decide: {
        who: 'Tomas',
        ask: 'Our gym bot tells people when their membership ends. Its tool sends the member\'s whole file, about 300 lines. 5 of 10 dates are wrong. What do I do?',
        job: {
            title: 'Ten members',
            unit: 'got the right date',
            before: { label: 'The whole file', good: 5 },
            after: { label: 'Two fields', good: 9 },
        },
        options: [
            {
                text: 'Send the payments file too, so that it has everything.',
                reply: 'It has more to read now, and 6 of 10 dates are wrong.',
            },
            {
                text: 'Tell it to read the whole file more carefully.',
                reply: 'It says that it did. 5 of 10 dates are still wrong.',
            },
            {
                text: 'Send only the two fields about the end date.',
                reply: '9 of 10 are right. The last one had an old date in our own system.',
                right: true,
            },
        ],
        walkedIn: 'It\'ll find what it needs.',
        leaving: 'Send back the fields that the question needs, and leave the rest out.',
    },
    boss: {
        belief: 'It\'ll find what it needs.',
        leaving: 'Send back the fields that the question needs, and leave the rest out.',
        excuses: ['It was right there on line 140!', 'You never know what it needs.', 'It can read fast.'],
    },
    prove: ['llm_apis-03'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.callsThatDependOnCalls = {
    id: 'calls-that-depend-on-calls',
    area: 'llm_apis',
    title: 'Twenty steps in a row',
    claimIds: ['llm_apis-05', 'llm_apis-04', 'llm_apis-124'],
    bet: { saidIn: 'Said before a demo', belief: 'Every step works, so the whole job will.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2026, researchers tested 19 AI models. Single steps worked 93% of the time. Chains of 20 calls that depend on each other worked 74% of the time, with nothing broken on the way.',
        claimId: 'llm_apis-05',
        note: 'Both numbers come from the study.',
    },
    decide: {
        who: 'Aisha',
        ask: 'Our travel bot finds a hotel, then a train to it, and then books both. Each step passes its own test. 4 of 10 trips still go wrong. What do I do?',
        job: {
            title: 'Ten trips',
            unit: 'went right',
            before: { label: 'Steps tested alone', good: 6 },
            after: { label: 'Whole trips tested', good: 9 },
        },
        options: [
            {
                text: 'Run whole trips, and look at what each step hands to the next.',
                reply: 'The hotel step had handed over the name of the hotel, not of its town. I fixed that, and 9 of 10 trips go right.',
                right: true,
            },
            {
                text: 'Nothing. Each step passes, so those were flukes.',
                reply: 'Four more went wrong today. One guest has a train to the wrong end of the country.',
            },
            {
                text: 'Test each step with twice as many cases.',
                reply: 'They all pass. 4 of 10 trips still go wrong.',
            },
        ],
        walkedIn: 'Each step works, so it all works.',
        leaving: 'Test the whole job, and not only its steps. Look at what each step hands to the next.',
    },
    boss: {
        belief: 'Each step works, so it all works.',
        leaving: 'Test the whole job, and not only its steps. Look at what each step hands to the next.',
        excuses: ['But every test was green!', 'It was only one small step.', 'It worked in the demo.'],
    },
    prove: ['llm_apis-04'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz811Lessons = [exports.fewerToolsInFrontOfTheModel, exports.whatMakesOneCallHarder, exports.callsThatDependOnCalls];
// ---- QUIZ-812: lessons 4 to 6, Tool Calling & Selection. ----
exports.gettingTheArgumentsRight = {
    id: 'getting-the-arguments-right',
    area: 'llm_apis',
    title: 'A room from Monday',
    claimIds: ['llm_apis-06', 'llm_apis-97', 'llm_apis-09', 'llm_apis-95'],
    bet: { saidIn: 'Said about a booking bot', belief: 'If something\'s missing, it\'ll ask.' },
    play: {
        toy: 'stop-the-run',
        study: 'In 2024, researchers gave AI models requests that left out something a tool needed. The models tended to make up a value and call the tool, and not to ask the person.',
        claimId: 'llm_apis-06',
        note: 'The bookings are made up. The study is real.',
    },
    decide: {
        who: 'Jonas',
        ask: 'Our bakery bot takes cake orders. When people forget to say which name goes on the cake, it still sends the order. 4 of 10 cakes had the wrong name. What do I do?',
        job: {
            title: 'Ten cakes',
            unit: 'had the right name',
            before: { label: 'Without a word about it', good: 6 },
            after: { label: 'Told to ask', good: 9 },
        },
        options: [
            {
                text: 'Nothing. It asks when it really doesn\'t know.',
                reply: 'It didn\'t ask once. Somebody\'s grandmother got a cake for Kevin.',
            },
            {
                text: 'Tell it to ask when the name is missing.',
                reply: 'It asked four people today. 9 of 10 cakes are right, and one customer had made a typo.',
                right: true,
            },
            {
                text: 'Make the name a required field, so that it can\'t be left out.',
                reply: 'Every order has a name now. In 4 of 10 it still made the name up.',
            },
        ],
        walkedIn: 'It\'ll ask.',
        leaving: 'Tell it to ask when something is missing. Then look for values that nobody gave it.',
    },
    boss: {
        belief: 'It\'ll ask.',
        leaving: 'Tell it to ask when something is missing. Then look for values that nobody gave it.',
        excuses: ['It was only a small guess.', 'I didn\'t want to bother you.', 'Most people want that anyway!'],
    },
    prove: ['llm_apis-06'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whenAToolCallGoesWrong = {
    id: 'when-a-tool-call-goes-wrong',
    area: 'llm_apis',
    title: 'The day the tools broke',
    claimIds: ['llm_apis-07', 'llm_apis-94', 'llm_apis-10', 'llm_apis-96'],
    bet: { saidIn: 'Said before the launch', belief: 'If a tool breaks, it\'ll work around it.' },
    play: {
        toy: 'shield',
        study: 'In two tests from 2026, AI agents got tools that broke or sent back bad results. How well an agent did with working tools didn\'t show how well it would recover, even when it could have.',
        claimId: 'llm_apis-10',
        note: 'The bot and the counts are made up. The tests are real.',
    },
    decide: {
        who: 'Priya',
        ask: 'Our surf bot did fine in every test. Some nights the tide service is down for hours, and sends only empty pages. Then 5 of 10 answers have the wrong tide. What do I do?',
        job: {
            title: 'Ten night answers',
            unit: 'were true',
            before: { label: 'Tested with good pages', good: 5 },
            after: { label: 'Ready for empty ones', good: 9 },
        },
        options: [
            {
                text: 'Test it with empty pages, and tell it what to do then.',
                reply: 'It now says that it has no tide times right now. 9 of 10 answers are true.',
                right: true,
            },
            {
                text: 'Nothing. It did fine in the tests, so it\'ll manage.',
                reply: 'It managed to invent five more tides last night.',
            },
            {
                text: 'Let it call the tide service up to ten times.',
                reply: 'It got ten empty pages, and then it guessed. 5 of 10 are still wrong.',
            },
        ],
        walkedIn: 'It\'ll work around it.',
        leaving: 'Test it with tools that break. Let each error say what to do next.',
    },
    boss: {
        belief: 'It\'ll work around it.',
        leaving: 'Test it with tools that break. Let each error say what to do next.',
        excuses: ['It worked yesterday!', 'It was only one bad page.', 'I had it nearly fixed.'],
    },
    prove: ['llm_apis-10'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howTheCallIsMade = {
    id: 'how-the-call-is-made',
    area: 'llm_apis',
    title: 'Two features at once',
    claimIds: ['llm_apis-11', 'llm_apis-131', 'llm_apis-92', 'llm_apis-12'],
    bet: { saidIn: 'Said before a release', belief: 'Both features work, so switch them both on.' },
    play: {
        toy: 'pull-a-page',
        study: 'In 2026, researchers switched on tool calls and a fixed JSON format together. Several open models stopped calling their tools, and their replies still fit the format.',
        claimId: 'llm_apis-92',
        note: 'The pool and its settings are made up. The study is real.',
    },
    decide: {
        who: 'Pavel',
        ask: 'Our ski bot checks the lifts with a tool. Yesterday we also forced its replies into JSON. Each reply is valid, and 6 of 10 say that a closed lift is open. What do I do?',
        job: {
            title: 'Ten replies',
            unit: 'were right about the lift',
            before: { label: 'JSON forced', good: 4 },
            after: { label: 'JSON asked for', good: 9 },
        },
        options: [
            {
                text: 'Nothing. We tested both features, and both passed.',
                reply: 'Both still pass alone. Another six replies were wrong today.',
            },
            {
                text: 'Tell it in the prompt to check the lifts every time.',
                reply: 'The format left it no room to. 6 of 10 are still wrong.',
            },
            {
                text: 'Stop forcing the format, and ask for JSON in the prompt.',
                reply: 'It checks the lifts again, and 9 of 10 are right. The tenth wasn\'t quite JSON, so our code threw it out.',
                right: true,
            },
        ],
        walkedIn: 'They work alone, so they work together.',
        leaving: 'Two features that work alone can get in each other\'s way. Test them together.',
    },
    boss: {
        belief: 'They work alone, so they work together.',
        leaving: 'Two features that work alone can get in each other\'s way. Test them together.',
        excuses: ['Both tests passed!', 'The JSON looks perfect.', 'It must be the lift.'],
    },
    prove: ['llm_apis-92'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz812Lessons = [exports.gettingTheArgumentsRight, exports.whenAToolCallGoesWrong, exports.howTheCallIsMade];
// ---- QUIZ-813: lessons 7 to 9, Structured Output & Schemas. ----
exports.theFormatTax = {
    id: 'the-format-tax',
    area: 'llm_apis',
    title: 'The same answer in JSON',
    claimIds: ['llm_apis-14', 'llm_apis-16'],
    bet: { saidIn: 'Said about a prompt', belief: 'JSON is only packaging. The answer stays the same.' },
    play: {
        toy: 'temperature',
        study: 'In studies of 2024 models, and of open ones in 2026, AI got fewer reasoning tasks right when it had to reply in JSON or XML. The stricter the format, the more it cost.',
        claimId: 'llm_apis-14',
        note: 'The model and its answers here are made up. The studies are real.',
    },
    decide: {
        who: 'Ines',
        ask: 'Our open model works out the rent for our boats, in strict JSON. 4 of 10 are wrong. When I ask in plain words, nearly all are right. What do I do?',
        job: {
            title: 'Ten boat rents',
            unit: 'were right',
            before: { label: 'JSON at once', good: 6 },
            after: { label: 'Text, then JSON', good: 9 },
        },
        options: [
            {
                text: 'Nothing. JSON is only packaging, so that\'s chance.',
                reply: 'Chance did it again. Another four people paid the wrong rent.',
            },
            {
                text: 'Check that the JSON is valid, and ask again if it isn\'t.',
                reply: 'It was valid every time. 4 of 10 rents are still wrong.',
            },
            {
                text: 'Let it work out the rent as text, and then turn that into JSON.',
                reply: '9 of 10 are right. For the last one, somebody had typed in the wrong boat.',
                right: true,
            },
        ],
        walkedIn: 'It\'s only packaging.',
        leaving: 'Test your model in the format that you\'ll really use. If that costs right answers, let it solve first and format second.',
    },
    boss: {
        belief: 'It\'s only packaging.',
        leaving: 'Test your model in the format that you\'ll really use. If that costs right answers, let it solve first and format second.',
        excuses: ['The brackets were perfect!', 'It\'s the same question.', 'It had a bad day.'],
    },
    prove: ['llm_apis-14'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.reasonFirstFormatSecond = {
    id: 'reason-first-format-second',
    area: 'llm_apis',
    title: 'Two fields',
    claimIds: ['llm_apis-15', 'llm_apis-58'],
    bet: { saidIn: 'Said about a schema', belief: 'Answer first, reason after. The order doesn\'t matter.' },
    play: {
        toy: 'find-the-target',
        study: 'A fixed format can cost an AI right answers. In five studies from 2026, it got most of them back when it could reason first and fill in the format afterwards.',
        claimId: 'llm_apis-15',
        note: 'The question and the dots are made up. The studies are real.',
    },
    decide: {
        who: 'Henrik',
        ask: 'The AI works out how much feed each of our horses needs. Its form has one field, the amount. 4 of 10 are wrong. What do I do?',
        job: {
            title: 'Ten horses',
            unit: 'got the right amount',
            before: { label: 'Only the amount', good: 6 },
            after: { label: 'Steps first', good: 9 },
        },
        options: [
            {
                text: 'Add a field for the steps, above the amount.',
                reply: '9 of 10 are right. For the last one, we had the wrong weight in our list.',
                right: true,
            },
            {
                text: 'Add a field for the steps, below the amount.',
                reply: 'Now it explains the wrong amounts. 4 of 10 are still wrong.',
            },
            {
                text: 'Add a field for how sure it is.',
                reply: 'It\'s very sure about all ten. 4 of them are still wrong.',
            },
        ],
        walkedIn: 'The order doesn\'t matter.',
        leaving: 'Let it work things out before it fills in the answer.',
    },
    boss: {
        belief: 'The order doesn\'t matter.',
        leaving: 'Let it work things out before it fills in the answer.',
        excuses: ['Both fields were there!', 'You can read it from the bottom.', 'The steps looked so good.'],
    },
    prove: ['llm_apis-15'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.theSameFormatOnAnotherModel = {
    id: 'the-same-format-on-another-model',
    area: 'llm_apis',
    title: 'JSON for everybody',
    claimIds: ['llm_apis-17', 'llm_apis-18', 'llm_apis-23'],
    bet: { saidIn: 'Said after a good test', belief: 'JSON made our model better, so use it on all of them.' },
    play: {
        toy: 'draw-your-guess',
        study: 'Researchers gave AI models 100 radiology cases, once as text and once in a fixed format. Gemini 2.5 Pro went from 53% to 66% of the cases fully right, and GPT-5-Thinking from 76% to 53%.',
        claimId: 'llm_apis-17',
        note: 'All the numbers come from the study.',
    },
    decide: {
        who: 'Noor',
        ask: 'JSON helped our old model read the sailing club\'s log books, so I kept it for the new one. Now 5 of 10 pages are wrong. What do I do?',
        job: {
            title: 'Ten pages by the new model',
            unit: 'were right',
            before: { label: 'Still in JSON', good: 5 },
            after: { label: 'As text', good: 9 },
        },
        options: [
            {
                text: 'Leave it on. It helped the old one, so it just needs time.',
                reply: 'I gave it a week. It still gets 5 of 10 pages wrong.',
            },
            {
                text: 'Try the new one without JSON, on pages that you know.',
                reply: '9 of 10 are right as text. Our code picks out the fields.',
                right: true,
            },
            {
                text: 'Ask for the JSON more strictly.',
                reply: 'The JSON is perfect now. 5 of 10 pages are still wrong.',
            },
        ],
        walkedIn: 'It helped one, so it helps them all.',
        leaving: 'Test the format on each model that you use, and keep it where it helps.',
    },
    boss: {
        belief: 'It helped one, so it helps them all.',
        leaving: 'Test the format on each model that you use, and keep it where it helps.',
        excuses: ['It was so good on the old one!', 'A model is a model.', 'Give it a week.'],
    },
    prove: ['llm_apis-17'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz813Lessons = [exports.theFormatTax, exports.reasonFirstFormatSecond, exports.theSameFormatOnAnotherModel];
// ---- QUIZ-814: lessons 10 to 12, Structured Output & Schemas. ----
exports.aValidOutputCanBeWrong = {
    id: 'a-valid-output-can-be-wrong',
    area: 'llm_apis',
    title: 'Every check is green',
    claimIds: ['llm_apis-19', 'llm_apis-22', 'llm_apis-20'],
    bet: { saidIn: 'Said about a log', belief: 'It fits the schema, so it\'s right.' },
    play: {
        toy: 'move-the-lens',
        study: 'In 2026, small AI models were forced to fit a schema. Replies that fit it went from 61.5% to 100%. Right answers fell from 19.7% to 11%.',
        claimId: 'llm_apis-19',
        note: 'The two lists are made up. The study is real.',
    },
    decide: {
        who: 'Bilal',
        ask: 'A small model reads the tags on lost bags and writes down the flight. Every reply passes our schema check, and 5 of 10 bags still went to the wrong plane. What do I do?',
        job: {
            title: 'Ten lost bags',
            unit: 'went to the right plane',
            before: { label: 'Schema check only', good: 5 },
            after: { label: 'Checked with the booking', good: 9 },
        },
        options: [
            {
                text: 'Nothing. They all pass the check, so it\'s the belt.',
                reply: 'We checked the belt. Another five bags went to the wrong plane.',
            },
            {
                text: 'Make the schema stricter: two letters, then four digits.',
                reply: 'They all pass that, too. 5 of 10 bags are still on the wrong plane.',
            },
            {
                text: 'Compare each flight with the owner\'s booking.',
                reply: 'It caught the wrong ones, and we read those tags ourselves. 9 of 10 bags went the right way. The last owner had changed flights.',
                right: true,
            },
        ],
        walkedIn: 'It fits, so it\'s right.',
        leaving: 'A schema checks the form. Compare the content with something that you trust.',
    },
    boss: {
        belief: 'It fits, so it\'s right.',
        leaving: 'A schema checks the form. Compare the content with something that you trust.',
        excuses: ['All green, look!', 'It\'s a real number.', 'The check has never complained.'],
    },
    prove: ['llm_apis-19'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatConstrainedDecodingFixes = {
    id: 'what-constrained-decoding-fixes',
    area: 'llm_apis',
    title: 'Made to fit',
    claimIds: ['llm_apis-51', 'llm_apis-52', 'llm_apis-50', 'llm_apis-59'],
    bet: { saidIn: 'Said after a few bad calls', belief: 'Force it into the schema, and the bad calls stop.' },
    play: {
        toy: 'shield',
        study: 'In 2026, five small AI models were forced to fit a schema. That fixed values of the wrong type, such as a word in place of a number. It didn\'t fix calls that did the wrong thing.',
        claimId: 'llm_apis-52',
        note: 'The bot and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Silvia',
        ask: 'A small model swaps shifts at our pool. I forced its calls to fit the schema. 4 of 10 swaps still go to somebody on holiday. What do I do?',
        job: {
            title: 'Ten swaps',
            unit: 'went to somebody at work',
            before: { label: 'Forced to fit', good: 6 },
            after: { label: 'Checked in code', good: 9 },
        },
        options: [
            {
                text: 'Let our code refuse a swap with anyone who\'s away.',
                reply: 'It refused a few today, and the model picked somebody else. 9 of 10 are fine. In the last one, the holiday wasn\'t in our calendar.',
                right: true,
            },
            {
                text: 'Nothing. The calls fit the schema, so they work.',
                reply: 'They fit. Another 4 of 10 went to people on the beach.',
            },
            {
                text: 'Add more fields to the schema.',
                reply: 'It fills them all in, and they all fit. 4 of 10 people are still on holiday.',
            },
        ],
        walkedIn: 'If it fits, it works.',
        leaving: 'A schema stops wrong types. Let your code check what the call does.',
    },
    boss: {
        belief: 'If it fits, it works.',
        leaving: 'A schema stops wrong types. Let your code check what the call does.',
        excuses: ['But it fit perfectly!', 'Nobody told me about holidays.', 'It was a very tidy call.'],
    },
    prove: ['llm_apis-52'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.theSchemaIsAPromptToo = {
    id: 'the-schema-is-a-prompt-too',
    area: 'llm_apis',
    title: 'The notes in the schema',
    claimIds: ['llm_apis-21', 'llm_apis-56', 'llm_apis-130'],
    bet: { saidIn: 'Said in a code review', belief: 'Those descriptions are only notes for us.' },
    play: {
        toy: 'pull-a-page',
        study: 'In one 2026 study, the field descriptions in a schema contradicted the prompt. Accuracy fell by 5 to 45 percentage points.',
        claimId: 'llm_apis-21',
        note: 'The bridge and the request are made up. The study is real.',
    },
    decide: {
        who: 'Kasia',
        ask: 'I told the AI to write our zoo\'s signs for children. 5 of 10 still read like a textbook. In the schema, the field for the text says “for experts”. What do I do?',
        job: {
            title: 'Ten signs',
            unit: 'were made for children',
            before: { label: 'Prompt changed', good: 5 },
            after: { label: 'Schema changed, too', good: 9 },
        },
        options: [
            {
                text: 'Leave the schema alone. That\'s only a note for us.',
                reply: 'I looked everywhere else. 5 of 10 signs still read like a textbook.',
            },
            {
                text: 'Change the description in the schema, too.',
                reply: '9 of 10 are for children now. The sign about the newt needed another look.',
                right: true,
            },
            {
                text: 'Write “for children” in the prompt three times.',
                reply: 'It reads that three times, and “for experts” once. 5 of 10 are still wrong.',
            },
        ],
        walkedIn: 'They\'re only notes for us.',
        leaving: 'The model reads the descriptions, too. Let them say the same as the prompt.',
    },
    boss: {
        belief: 'They\'re only notes for us.',
        leaving: 'The model reads the descriptions, too. Let them say the same as the prompt.',
        excuses: ['But it\'s not in the prompt!', 'Nobody reads those.', 'That note has been there for years.'],
    },
    prove: ['llm_apis-21'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz814Lessons = [exports.aValidOutputCanBeWrong, exports.whatConstrainedDecodingFixes, exports.theSchemaIsAPromptToo];
// ---- QUIZ-815: lessons 13 to 15, Structured Output & Schemas and Caching & Reuse. ----
exports.pickingAnOutputFormat = {
    id: 'picking-an-output-format',
    area: 'llm_apis',
    title: 'From labels to lists',
    claimIds: ['llm_apis-53', 'llm_apis-57', 'llm_apis-55'],
    bet: { saidIn: 'Said about a new feature', belief: 'It gets our labels right, so it\'ll get our lists right.' },
    play: {
        toy: 'temperature',
        study: 'In 2024, researchers asked two AI models for replies in many shapes. For some tasks no reply followed the format, and for others all of them did. Lists and objects with several parts failed most.',
        claimId: 'llm_apis-57',
        note: 'The bot and its replies are made up. The study is real.',
    },
    decide: {
        who: 'Dario',
        ask: 'Our bot labels songs by mood, and every label loads. So now it writes whole playlists, with a title and a length for each song. 5 of 10 don\'t load. What do I do?',
        job: {
            title: 'Ten playlists',
            unit: 'loaded',
            before: { label: 'Sent as they are', good: 5 },
            after: { label: 'Checked first', good: 9 },
        },
        options: [
            {
                text: 'Nothing. It got every label right, so these were flukes.',
                reply: 'The flukes came back. Another 5 of 10 playlists failed.',
            },
            {
                text: 'Test it with a hundred more labels.',
                reply: 'All hundred were right. 5 of 10 playlists still fail.',
            },
            {
                text: 'Check each playlist in code, and ask again if it doesn\'t fit.',
                reply: '9 of 10 load now. One still had a song without a length after three tries.',
                right: true,
            },
        ],
        walkedIn: 'If it can do labels, it can do lists.',
        leaving: 'Test each shape by itself, and let code check each reply.',
    },
    boss: {
        belief: 'If it can do labels, it can do lists.',
        leaving: 'Test each shape by itself, and let code check each reply.',
        excuses: ['All my labels were right!', 'A list is only many labels.', 'Only one comma was missing.'],
    },
    prove: ['llm_apis-57'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.theSpeedAndRepairOfStructuredOutput = {
    id: 'the-speed-and-repair-of-structured-output',
    area: 'llm_apis',
    title: 'One bracket short',
    claimIds: ['llm_apis-54', 'llm_apis-129', 'llm_apis-127'],
    bet: { saidIn: 'Said after a parser error', belief: 'It won\'t parse, so ask for it all again.' },
    play: {
        toy: 'stop-the-run',
        study: 'In one 2026 study, a tool that gives learners feedback stopped its AI early, which often left the JSON incomplete. A few simple rules in code repaired it. After that, every reply could be parsed. The repair took under a millisecond.',
        claimId: 'llm_apis-127',
        note: 'The two replies are made up. The study is real.',
    },
    decide: {
        who: 'Femi',
        ask: 'Our pool clock shows swim plans, which the AI sends as JSON. The connection drops near the end, and 5 of 10 plans don\'t work. Most only lack the last bracket. What do I do?',
        job: {
            title: 'Ten swim plans',
            unit: 'worked',
            before: { label: 'Cut off', good: 5 },
            after: { label: 'Closed in code', good: 9 },
        },
        options: [
            {
                text: 'Add the missing brackets in code, and check that it\'s all there.',
                reply: '9 of 10 work at once. The last one lacked an exercise, so we asked for that one again.',
                right: true,
            },
            {
                text: 'Ask for the whole plan again when one fails.',
                reply: 'Now we pay twice, and people wait twice as long. Some get cut off again.',
            },
            {
                text: 'Tell it to always close its brackets.',
                reply: 'It does. The line drops before they arrive, and 5 of 10 still fail.',
            },
        ],
        walkedIn: 'Ask for it all again.',
        leaving: 'Let code close the brackets. Then check that nothing you need is missing.',
    },
    boss: {
        belief: 'Ask for it all again.',
        leaving: 'Let code close the brackets. Then check that nothing you need is missing.',
        excuses: ['It\'s broken, throw it out!', 'Another try costs nothing.', 'It was only one bracket.'],
    },
    prove: ['llm_apis-127'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.promptCachingAtTheProvider = {
    id: 'prompt-caching-at-the-provider',
    area: 'llm_apis',
    title: 'A tool that shortens prompts',
    claimIds: ['llm_apis-35', 'llm_apis-36', 'llm_apis-37'],
    bet: { saidIn: 'Said about the monthly bill', belief: 'Fewer tokens, smaller bill.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In one 2026 study, a tool shortened each prompt to fit its question before it went to Claude Sonnet 4.6. On a public test for agents, that cost 40.1% more than doing nothing.',
        claimId: 'llm_apis-37',
        note: 'The $100 is made up. The 40% comes from the study.',
    },
    decide: {
        who: 'Lars',
        ask: 'Each request of our yoga bot starts with the same 300 exercises. A new tool picks the 150 that fit the question. Since then, 6 of 10 days are over budget. What do I do?',
        job: {
            title: 'Ten days',
            unit: 'were under budget',
            before: { label: 'Picked for each question', good: 4 },
            after: { label: 'The same start', good: 9 },
        },
        options: [
            {
                text: 'Wait. Fewer tokens have to pay off in the end.',
                reply: 'The month is over, and it was our highest bill yet.',
            },
            {
                text: 'Go back to the same start, so that the provider can reuse it.',
                reply: '9 of 10 days are under budget. On the last one, half the town had a stiff neck.',
                right: true,
            },
            {
                text: 'Let the tool pick only 140.',
                reply: 'It sends even less now, and each start is still different. 6 of 10 days are over budget.',
            },
        ],
        walkedIn: 'Fewer tokens, smaller bill.',
        leaving: 'Keep the start of each prompt the same. Before you cut it, check what that does to the cache.',
    },
    boss: {
        belief: 'Fewer tokens, smaller bill.',
        leaving: 'Keep the start of each prompt the same. Before you cut it, check what that does to the cache.',
        excuses: ['But we send so much less!', 'Just wait for the end of the month.', 'The tool was free.'],
    },
    prove: ['llm_apis-37'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz815Lessons = [exports.pickingAnOutputFormat, exports.theSpeedAndRepairOfStructuredOutput, exports.promptCachingAtTheProvider];
// ---- QUIZ-816: lessons 16 to 18, Caching & Reuse. ----
exports.whatBreaksAPrefixCacheHit = {
    id: 'what-breaks-a-prefix-cache-hit',
    area: 'llm_apis',
    title: 'Dropping old messages',
    claimIds: ['llm_apis-116', 'llm_apis-117', 'llm_apis-119'],
    bet: { saidIn: 'Said about a long chat', belief: 'Drop the oldest message. The rest is still cached.' },
    play: {
        toy: 'stop-the-run',
        study: 'In 2025, a team reported on an open cache that large companies use. Cutting text to fit the context is common, and it could cut the share of reused text in half.',
        claimId: 'llm_apis-116',
        note: 'The two chats are made up. The report is real.',
    },
    decide: {
        who: 'Yara',
        ask: 'Our train bot writes the current time on the first line of each prompt. Only that line changes, but 6 of 10 replies start late. What do I do?',
        job: {
            title: 'Ten replies',
            unit: 'started on time',
            before: { label: 'Time at the top', good: 4 },
            after: { label: 'Time at the end', good: 9 },
        },
        options: [
            {
                text: 'Nothing. Only one line changed, so the rest is cached.',
                reply: 'The rest comes after that line, so it was read again. Another 6 of 10 were late.',
            },
            {
                text: 'Write the time without the seconds.',
                reply: 'It still changes every minute. 6 of 10 replies are still late.',
            },
            {
                text: 'Move the time to the end of the prompt.',
                reply: '9 of 10 start on time. The last one was the first message of a new chat.',
                right: true,
            },
        ],
        walkedIn: 'The rest is still cached.',
        leaving: 'Put what changes at the end. After a change near the start, all the text that follows is read again.',
    },
    boss: {
        belief: 'The rest is still cached.',
        leaving: 'Put what changes at the end. After a change near the start, all the text that follows is read again.',
        excuses: ['It was only one line!', 'The rest is the same, word for word.', 'Nobody needs “Hello” anyway.'],
    },
    prove: ['llm_apis-116'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.cacheMemoryAndEviction = {
    id: 'cache-memory-and-eviction',
    area: 'llm_apis',
    title: 'The oldest one goes',
    claimIds: ['llm_apis-118', 'llm_apis-120'],
    bet: { saidIn: 'Said about a full server', belief: 'Nobody\'s used it for a while, so throw it out.' },
    play: {
        toy: 'shield',
        study: 'In one 2025 study, AI agents worked in teams on one server. It dropped the prompt that had gone unused the longest, and that was often one whose agent was about to run again. A server that looked at who runs next was up to 2.19 times as fast.',
        claimId: 'llm_apis-120',
        note: 'The server and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Goran',
        ask: 'Each ride of our park has its own agent, and a daily plan says when it runs. Our server is full and drops the prompt that went unused the longest. 6 of 10 checks start late. What do I do?',
        job: {
            title: 'Ten checks',
            unit: 'started on time',
            before: { label: 'Oldest one dropped', good: 4 },
            after: { label: 'Next one kept', good: 9 },
        },
        options: [
            {
                text: 'Give it the plan, so that it keeps the prompts that come next.',
                reply: '9 of 10 start on time. For the last one, somebody had changed the plan.',
                right: true,
            },
            {
                text: 'Nothing. Nobody\'s used that prompt for a while.',
                reply: 'That one was up next, again. 6 of 10 checks are still late.',
            },
            {
                text: 'Drop the longest prompt first.',
                reply: 'That was often the one that came next. 6 of 10 checks are still late.',
            },
        ],
        walkedIn: 'It\'s old, so drop it.',
        leaving: 'Look at what\'s needed next, and not only at what was used last.',
    },
    boss: {
        belief: 'It\'s old, so drop it.',
        leaving: 'Look at what\'s needed next, and not only at what was used last.',
        excuses: ['It was just lying there!', 'That works for my fridge.', 'Somebody had to go.'],
    },
    prove: ['llm_apis-120'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howMuchTrafficRepeats = {
    id: 'how-much-traffic-repeats',
    area: 'llm_apis',
    title: 'Somebody else\'s savings',
    claimIds: ['llm_apis-86', 'llm_apis-83', 'llm_apis-39', 'llm_apis-85'],
    bet: { saidIn: 'Said after a talk', belief: 'It halved their calls, so it\'ll halve ours.' },
    play: {
        toy: 'temperature',
        study: 'In 2025, researchers looked at how often a cache of saved answers could stand in for an AI model. For questions that often repeat, such as ones about code, it was 40 to 60 of 100. For questions that rarely repeat or change fast, it was 5 to 15.',
        claimId: 'llm_apis-83',
        note: 'The five kinds of question here are made up. The study is real.',
    },
    decide: {
        who: 'Maren',
        ask: 'A cache of saved answers halved the calls of our sister company\'s chat. I planned the same for our hiking bot, and 6 of 10 weeks are over budget. What do I do?',
        job: {
            title: 'Ten weeks',
            unit: 'were in the budget',
            before: { label: 'Their savings', good: 4 },
            after: { label: 'Our own count', good: 9 },
        },
        options: [
            {
                text: 'Give it time. It halved theirs, so it\'ll halve ours.',
                reply: 'I gave it ten more weeks. 6 of them were over budget again.',
            },
            {
                text: 'Count in our logs how often a question comes back, and plan with that.',
                reply: 'Only 1 in 10 does. With that number, 9 of 10 weeks are in the budget.',
                right: true,
            },
            {
                text: 'Keep the saved answers for a whole month.',
                reply: 'Now people read about last week\'s snow, and 6 of 10 weeks are still over budget.',
            },
        ],
        walkedIn: 'It\'ll halve ours, too.',
        leaving: 'Count how often your own questions come back, and how long their answers stay right.',
    },
    boss: {
        belief: 'It\'ll halve ours, too.',
        leaving: 'Count how often your own questions come back, and how long their answers stay right.',
        excuses: ['They showed us a chart!', 'It\'s the same cache.', 'Our users are just like theirs.'],
    },
    prove: ['llm_apis-83', 'llm_apis-39', 'llm_apis-86'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz816Lessons = [exports.whatBreaksAPrefixCacheHit, exports.cacheMemoryAndEviction, exports.howMuchTrafficRepeats];
// ---- QUIZ-817: lessons 19 to 21, Caching & Reuse. ----
exports.whenASemanticCacheIsWrong = {
    id: 'when-a-semantic-cache-is-wrong',
    area: 'llm_apis',
    title: 'A very good match',
    claimIds: ['llm_apis-38', 'llm_apis-84', 'llm_apis-40'],
    bet: { saidIn: 'Said about a cache', belief: 'Nearly the same question, so the same answer.' },
    play: {
        toy: 'move-the-lens',
        study: 'In three studies from 2025, a cache reused an answer when two questions scored above a fixed limit. It gave wrong answers when the questions differed in one important detail, or in what had been said before.',
        claimId: 'llm_apis-38',
        note: 'The two lists are made up. The studies are real.',
    },
    decide: {
        who: 'Owen',
        ask: 'Our garden bot reuses a saved answer when two questions are nearly the same. “Prune roses in fall?” gets the one for spring. 5 of 10 reused answers are wrong. What do I do?',
        job: {
            title: 'Ten reused answers',
            unit: 'were right',
            before: { label: 'Nearly the same', good: 5 },
            after: { label: 'Same season, too', good: 9 },
        },
        options: [
            {
                text: 'Nothing. It\'s nearly the same question.',
                reply: 'Nearly the same, and half a year apart. 5 of 10 are still wrong.',
            },
            {
                text: 'Keep each saved answer for one day only.',
                reply: 'Both questions came in on the same day. 5 of 10 are still wrong, and we pay for more calls.',
            },
            {
                text: 'Reuse an answer only if the season is the same, too.',
                reply: '9 of 10 are right. The last one mixed up two kinds of roses.',
                right: true,
            },
        ],
        walkedIn: 'Nearly the same question.',
        leaving: 'Find the detail that changes the answer. Reuse an answer only if that detail is the same.',
    },
    boss: {
        belief: 'Nearly the same question.',
        leaving: 'Find the detail that changes the answer. Reuse an answer only if that detail is the same.',
        excuses: ['It scored 0.97!', 'Only one word was different.', 'Close enough, no?'],
    },
    prove: ['llm_apis-38'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.choosingTheSimilarityModel = {
    id: 'choosing-the-similarity-model',
    area: 'llm_apis',
    title: 'First in the ranking',
    claimIds: ['llm_apis-89', 'llm_apis-88', 'llm_apis-90'],
    bet: { saidIn: 'Said about a new cache', belief: 'It tops the ranking, so it\'ll make the best cache.' },
    play: {
        toy: 'find-the-target',
        study: 'In one 2026 study, researchers put models that compare texts into a cache with one fixed limit. The models with the best ranking scores often made the worst caches.',
        claimId: 'llm_apis-89',
        note: 'The model and the dots are made up. The study is real.',
    },
    decide: {
        who: 'Anouk',
        ask: 'The cache of our bus bot uses the top model of a ranking. It reuses an answer above 0.90, but it misses 6 of 10 questions that we\'ve answered before. What do I do?',
        job: {
            title: 'Ten repeated questions',
            unit: 'found the saved answer',
            before: { label: 'Top of the ranking', good: 4 },
            after: { label: 'Best on our questions', good: 9 },
        },
        options: [
            {
                text: 'Try three models on our own questions, each with its own limit.',
                reply: 'The one that was fifth in the ranking won. It finds 9 of 10, and the wrong matches stay out.',
                right: true,
            },
            {
                text: 'Nothing. It\'s first in the ranking, so it\'s the best there is.',
                reply: 'It\'s still first, and it still misses 6 of 10.',
            },
            {
                text: 'Take the second one in the ranking.',
                reply: 'It ranks nearly as well, and it misses 6 of 10, too.',
            },
        ],
        walkedIn: 'It tops the ranking.',
        leaving: 'Test the model with your own questions, at the limit that your cache will use.',
    },
    boss: {
        belief: 'It tops the ranking.',
        leaving: 'Test the model with your own questions, at the limit that your cache will use.',
        excuses: ['It\'s number one!', 'There was a medal and all.', 'Our questions are just odd.'],
    },
    prove: ['llm_apis-89'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.cachesThatMatchMore = {
    id: 'caches-that-match-more',
    area: 'llm_apis',
    title: 'One part is wrong',
    claimIds: ['llm_apis-87', 'llm_apis-91', 'llm_apis-121'],
    bet: { saidIn: 'Said about a saved answer', belief: 'One part is wrong, so write it all again.' },
    play: {
        toy: 'pull-a-page',
        study: 'In one small 2026 test on math and JSON tasks, a system checked each step of a saved answer, and wrote only the wrong ones again. The average time went from 2.13 to 0.67 seconds. All the answers passed the check, up from 72.5%.',
        claimId: 'llm_apis-121',
        note: 'The menu is made up. The test is real.',
    },
    decide: {
        who: 'Amara',
        ask: 'Our bot saves quizzes of ten questions. When one question doesn\'t fit a new class, it writes all ten again. 5 of 10 teachers wait too long. What do I do?',
        job: {
            title: 'Ten teachers',
            unit: 'got a quiz in time',
            before: { label: 'All written again', good: 5 },
            after: { label: 'Only the wrong one', good: 9 },
        },
        options: [
            {
                text: 'Keep writing it all again. Then it all fits.',
                reply: 'It fits, and 5 of 10 teachers still wait too long. We pay for ten questions each time.',
            },
            {
                text: 'Check each question, and write only the wrong ones again.',
                reply: '9 of 10 got theirs in time. The last class was two years younger, so all ten had to change.',
                right: true,
            },
            {
                text: 'Send the saved quiz as it is.',
                reply: 'It\'s quick. One class got a question about a book that it hasn\'t read.',
            },
        ],
        walkedIn: 'Write it all again.',
        leaving: 'Check each part of a saved answer. Write only the wrong parts again, and whatever depends on them.',
    },
    boss: {
        belief: 'Write it all again.',
        leaving: 'Check each part of a saved answer. Write only the wrong parts again, and whatever depends on them.',
        excuses: ['A fresh start is always better!', 'Who has time to check?', 'It was nearly all wrong. Well, one day.'],
    },
    prove: ['llm_apis-121'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz817Lessons = [exports.whenASemanticCacheIsWrong, exports.choosingTheSimilarityModel, exports.cachesThatMatchMore];
// ---- QUIZ-818: lessons 22 to 24, Cost & Model Selection. ----
exports.routingBetweenCheapAndExpensiveModels = {
    id: 'routing-between-cheap-and-expensive-models',
    area: 'llm_apis',
    title: 'Large or small',
    claimIds: ['llm_apis-66', 'llm_apis-30', 'llm_apis-115', 'llm_apis-67'],
    bet: { saidIn: 'Said about the budget', belief: 'Cut the bill, and the answers get worse.' },
    play: {
        toy: 'shield',
        study: 'In several studies since 2023, a cheap and an expensive AI model shared the questions. They could match the answers of the expensive one for a fraction of its cost.',
        claimId: 'llm_apis-30',
        note: 'The bot, its bills and the counts are made up. The studies are real.',
    },
    decide: {
        who: 'Tamar',
        ask: 'The large model sorts our theater\'s mail. It does it well, and 6 of 10 months are over budget. Most of it is ticket orders, and a few are long complaints. What do I do?',
        job: {
            title: 'Ten months',
            unit: 'were in the budget',
            before: { label: 'Large model only', good: 4 },
            after: { label: 'Small one first', good: 9 },
        },
        options: [
            {
                text: 'Pay for it. Anything cheaper sorts worse.',
                reply: 'The mail is in order, and the budget is not. Another 6 of 10 months were over.',
            },
            {
                text: 'Move everything to the small model.',
                reply: 'The bill is tiny. But it filed a long complaint about a broken seat under “praise”.',
            },
            {
                text: 'Ask the small one first. If a check rejects its answer, ask the large one.',
                reply: '9 of 10 months are in the budget, and the mail is sorted as well as before. In the last one, a play was canceled.',
                right: true,
            },
        ],
        walkedIn: 'Cheaper means worse.',
        leaving: 'Let the cheap model take what it does well, and pass the rest on. Then compare the answers.',
    },
    boss: {
        belief: 'Cheaper means worse.',
        leaving: 'Let the cheap model take what it does well, and pass the rest on. Then compare the answers.',
        excuses: ['You get what you pay for!', 'My grandmother always said so.', 'The big one never complains.'],
    },
    prove: ['llm_apis-30'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatARouterDecidesOn = {
    id: 'what-a-router-decides-on',
    area: 'llm_apis',
    title: 'Small question, small model',
    claimIds: ['llm_apis-31', 'llm_apis-64', 'llm_apis-63', 'llm_apis-65'],
    bet: { saidIn: 'Said about a router', belief: 'It\'s a short question, so the small model can take it.' },
    play: {
        toy: 'move-the-lens',
        study: 'In two 2026 studies, what an AI found hard wasn\'t always what people find hard. Routers that looked inside a model beat routers that went by things like the length of a question.',
        claimId: 'llm_apis-64',
        note: 'The two lists are made up. The studies are real.',
    },
    decide: {
        who: 'Joost',
        ask: 'Our music school sends each question of under ten words to the small model. “Can a viola play this?” was one of them. 5 of 10 of those answers are wrong. What do I do?',
        job: {
            title: 'Ten short questions',
            unit: 'got a right answer',
            before: { label: 'Sorted by length', good: 5 },
            after: { label: 'Sorted by past results', good: 9 },
        },
        options: [
            {
                text: 'Look at which kinds the small model got right before, and send it those.',
                reply: '9 of 10 are right now. Nobody had ever asked the last one.',
                right: true,
            },
            {
                text: 'Nothing. They\'re short, so they\'re easy.',
                reply: 'They were short again. 5 of 10 answers were wrong again.',
            },
            {
                text: 'Lower the limit to six words.',
                reply: '“Can a viola play this?” has five words, so it still goes to the small model. Too many answers are still wrong.',
            },
        ],
        walkedIn: 'It\'s short, so it\'s easy.',
        leaving: 'Send the small model what it got right before, and not what looks easy.',
    },
    boss: {
        belief: 'It\'s short, so it\'s easy.',
        leaving: 'Send the small model what it got right before, and not what looks easy.',
        excuses: ['It was only five words!', 'Short ones take no time.', 'Just look at it!'],
    },
    prove: ['llm_apis-64'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.routersThatFallShort = {
    id: 'routers-that-fall-short',
    area: 'llm_apis',
    title: 'The one that picks',
    claimIds: ['llm_apis-60', 'llm_apis-61', 'llm_apis-80'],
    bet: { saidIn: 'Said about a new service', belief: 'It picks a model for each question, so it beats guessing.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In one 2026 study, six commercial routers picked a model for each question, in 14 settings. They did no better than random picks between two well-chosen models at the same cost.',
        claimId: 'llm_apis-60',
        note: 'The result comes from the study.',
    },
    decide: {
        who: 'Chiara',
        ask: 'We pay for a router that picks a model for each question about our ski passes. With its fee, 6 of 10 weeks are over budget. What do I do?',
        job: {
            title: 'Ten weeks',
            unit: 'were in the budget',
            before: { label: 'With the router', good: 4 },
            after: { label: 'Random picks', good: 9 },
        },
        options: [
            {
                text: 'Keep it. It looks at each question, so it\'s worth the fee.',
                reply: 'It looked at each question again. Another 6 of 10 weeks were over budget.',
            },
            {
                text: 'Test it against random picks from two good models. Keep it only if it\'s better.',
                reply: 'The random picks did as well for the same model bill, and there\'s no fee. 9 of 10 weeks are in the budget.',
                right: true,
            },
            {
                text: 'Let it pick from ten models and not only from four.',
                reply: 'It has more to pick from, and the answers are no better. 6 of 10 weeks are still over budget.',
            },
        ],
        walkedIn: 'It beats guessing.',
        leaving: 'Before you pay for a router, compare it with random picks at the same cost.',
    },
    boss: {
        belief: 'It beats guessing.',
        leaving: 'Before you pay for a router, compare it with random picks at the same cost.',
        excuses: ['But it looks at every question!', 'It has a dashboard.', 'I had a good feeling about that one.'],
    },
    prove: ['llm_apis-60'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz818Lessons = [exports.routingBetweenCheapAndExpensiveModels, exports.whatARouterDecidesOn, exports.routersThatFallShort];
// ---- QUIZ-819: lessons 25 to 27, Cost & Model Selection. ----
exports.aSmallModelWithMoreTries = {
    id: 'a-small-model-with-more-tries',
    area: 'llm_apis',
    title: 'One big try or many small ones',
    claimIds: ['llm_apis-74', 'llm_apis-62', 'llm_apis-75'],
    bet: { saidIn: 'Said about a code tool', belief: 'One answer from the big one beats five from the small one.' },
    play: {
        toy: 'stop-the-run',
        study: 'In one 2024 study, a small model for code got five tries, and kept one that passed the unit tests. That beat one try from a far larger model by up to 15 percent, for the same computing budget.',
        claimId: 'llm_apis-74',
        note: 'The tries here are made up. The study is real.',
    },
    decide: {
        who: 'Radu',
        ask: 'The large model writes the patterns that read our plant labels. It gets one try for each, and 4 of 10 fail our tests. We can\'t pay more. What do I do?',
        job: {
            title: 'Ten patterns',
            unit: 'passed the tests',
            before: { label: 'One large try', good: 6 },
            after: { label: 'Five small tries', good: 9 },
        },
        options: [
            {
                text: 'Stay with the large one. Five weak tries don\'t make a strong one.',
                reply: 'It got its one try for each. Another 4 of 10 failed.',
            },
            {
                text: 'For the same money, take five from the small one, and keep the shortest.',
                reply: 'They were short, all right. Half of them failed the tests.',
            },
            {
                text: 'For the same money, take five from the small one, and keep one that passes.',
                reply: '9 of 10 patterns pass, for the same money. For the last one, all five tries failed.',
                right: true,
            },
        ],
        walkedIn: 'One big try beats five small ones.',
        leaving: 'If good tests can pick the winner, compare several cheap tries with one expensive one.',
    },
    boss: {
        belief: 'One big try beats five small ones.',
        leaving: 'If good tests can pick the winner, compare several cheap tries with one expensive one.',
        excuses: ['Size is size!', 'Five times wrong is still wrong.', 'It only needed one try. Nearly.'],
    },
    prove: ['llm_apis-74'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.theBiggerModelBetter = {
    id: 'is-the-bigger-model-better',
    area: 'llm_apis',
    title: 'Quality first',
    claimIds: ['llm_apis-76', 'llm_apis-79', 'llm_apis-77'],
    bet: { saidIn: 'Said about picking a model', belief: 'We want quality, so only the biggest one will do.' },
    play: {
        toy: 'find-the-target',
        study: 'In one 2025 study, smaller open models gave strong results on most everyday tasks at work. GPT-4o came first, at a much higher cost.',
        claimId: 'llm_apis-76',
        note: 'The reminders and the dots are made up. The study is real.',
    },
    decide: {
        who: 'Elif',
        ask: 'The biggest model writes the daily notice for our pool: what\'s open, and when. The notices are fine, and 5 of 10 weeks are over budget. What do I do?',
        job: {
            title: 'Ten weeks',
            unit: 'were in the budget',
            before: { label: 'The biggest model', good: 5 },
            after: { label: 'A smaller one', good: 9 },
        },
        options: [
            {
                text: 'Try a smaller one on fifty of our notices, and compare them.',
                reply: 'Our guests liked them just as much. 9 of 10 weeks are in the budget, and the last one had two holidays.',
                right: true,
            },
            {
                text: 'Keep the biggest. Good notices cost money.',
                reply: 'They do, if you ask the biggest. Another 5 of 10 weeks were over budget.',
            },
            {
                text: 'Take the smallest one right away.',
                reply: 'It was cheap. It also told everybody that the pool opens at 7 in the evening.',
            },
        ],
        walkedIn: 'Only the biggest will do.',
        leaving: 'Test a smaller model on your own job. Take the cheapest one that does it well.',
    },
    boss: {
        belief: 'Only the biggest will do.',
        leaving: 'Test a smaller model on your own job. Take the cheapest one that does it well.',
        excuses: ['We only want the best!', 'It knows so much about whales.', 'Nobody was ever blamed for the biggest.'],
    },
    prove: ['llm_apis-76'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howMuchReasoningToPayFor = {
    id: 'how-much-reasoning-to-pay-for',
    area: 'llm_apis',
    title: 'Set to high',
    claimIds: ['llm_apis-32', 'llm_apis-34', 'llm_apis-33'],
    bet: { saidIn: 'Said about a setting', belief: 'Set it to high. More thinking can\'t hurt.' },
    play: {
        toy: 'temperature',
        study: 'In three studies from 2025, reasoning models spent far more tokens on easy problems and got no more of them right. On basic math, it was about 18 times as many. On hard problems, the thinking still helped.',
        claimId: 'llm_apis-32',
        note: 'The model and its answers here are made up. The studies are real.',
    },
    decide: {
        who: 'Piotr',
        ask: 'Our bot looks up the bin day of a street, and it plans the routes of the trucks. Its thinking is on high for both. 5 of 10 answers about bin days come too late. What do I do?',
        job: {
            title: 'Ten answers about bin days',
            unit: 'came in time',
            before: { label: 'High for both', good: 5 },
            after: { label: 'Low for bin days', good: 9 },
        },
        options: [
            {
                text: 'Leave it on high. More thinking can\'t hurt.',
                reply: 'It thought long and hard about Tuesday. 5 of 10 are still too late.',
            },
            {
                text: 'Turn it down for the bin days only, and check a few.',
                reply: 'They were all right, and 9 of 10 came in time. For the last one, the network was down.',
                right: true,
            },
            {
                text: 'Turn it down for both.',
                reply: 'The bin days are quick now. But one truck drove past the same school three times.',
            },
        ],
        walkedIn: 'More thinking can\'t hurt.',
        leaving: 'Keep the thinking low for easy jobs. On hard ones, test if more of it helps.',
    },
    boss: {
        belief: 'More thinking can\'t hurt.',
        leaving: 'Keep the thinking low for easy jobs. On hard ones, test if more of it helps.',
        excuses: ['Thinking is always good!', 'It wrote four pages about Tuesday.', 'Better safe than sorry.'],
    },
    prove: ['llm_apis-32'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz819Lessons = [exports.aSmallModelWithMoreTries, exports.theBiggerModelBetter, exports.howMuchReasoningToPayFor];
// ---- QUIZ-820: lessons 28 to 30, Cost & Model Selection and Latency & Streaming. ----
exports.batchingTheWork = {
    id: 'batching-the-work',
    area: 'llm_apis',
    title: 'Seven in one call',
    claimIds: ['llm_apis-122', 'llm_apis-123'],
    bet: { saidIn: 'Said about a long list', belief: 'One at a time, or it\'ll mix them up.' },
    play: {
        toy: 'pull-a-page',
        study: 'In one 2023 study, an AI answered several questions in one call. That cut tokens and time by up to five times, and it got about as many right, or more. The result changed with the number of questions and how hard they were.',
        claimId: 'llm_apis-122',
        note: 'The animals are made up. The study is real.',
    },
    decide: {
        who: 'Selma',
        ask: 'Our bot sorts lost things at the airport onto shelves: one call for each, with the same page of rules. 5 of 10 mornings, it isn\'t done by nine. What do I do?',
        job: {
            title: 'Ten mornings',
            unit: 'were done by nine',
            before: { label: 'One per call', good: 5 },
            after: { label: 'Ten per call', good: 9 },
        },
        options: [
            {
                text: 'Keep it at one per call, or it\'ll mix them up.',
                reply: 'It mixed up nothing, and it wasn\'t done by nine on 5 of 10 mornings.',
            },
            {
                text: 'Put all 800 things in one call.',
                reply: 'It was done by eight. It had left out 90 umbrellas.',
            },
            {
                text: 'Put ten in each call, and compare the shelves with those from single calls.',
                reply: 'They were the same, and the page of rules went along once for every ten. 9 of 10 mornings are done by nine.',
                right: true,
            },
        ],
        walkedIn: 'It\'ll mix them up.',
        leaving: 'Try a few in one call, and check if the answers stay as good.',
    },
    boss: {
        belief: 'It\'ll mix them up.',
        leaving: 'Try a few in one call, and check if the answers stay as good.',
        excuses: ['One thing at a time!', 'Too many cooks!', 'It looked confused to me.'],
    },
    prove: ['llm_apis-122'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howTheWaitFeels = {
    id: 'how-the-wait-feels',
    area: 'llm_apis',
    title: 'Two seconds or nine',
    claimIds: ['llm_apis-25', 'llm_apis-27', 'llm_apis-28', 'llm_apis-26'],
    bet: { saidIn: 'Said about response times', belief: 'The faster it answers, the more people like the answer.' },
    play: {
        toy: 'temperature',
        study: 'In one 2026 study, people waited 2, 9 or 20 seconds for the first word of an AI answer on a knowledge task. Those who waited 2 seconds found the answers less thoughtful and less useful. They used it in the same way. Long waits sometimes annoyed people.',
        claimId: 'llm_apis-25',
        note: 'The ratings here are made up. The study is real.',
    },
    decide: {
        who: 'Vera',
        ask: 'Our wine bot got faster last month, and now it answers in 2 seconds. The tips haven\'t changed. But people find only 5 of 10 useful, and it used to be 8. What do I do?',
        job: {
            title: 'Ten wine tips',
            unit: 'were rated useful',
            before: { label: 'After 2 seconds', good: 5 },
            after: { label: 'After 4 seconds', good: 8 },
        },
        options: [
            {
                text: 'Leave the tips alone, and try a few different waits with our users.',
                reply: 'At 4 seconds, 8 of 10 are rated useful again. Nobody complained about the wait.',
                right: true,
            },
            {
                text: 'Make it even faster.',
                reply: 'It takes 1 second now. People call the tips “quick”, and they don\'t mean it kindly.',
            },
            {
                text: 'Get a better model for the tips.',
                reply: 'It costs twice as much, and it gives the same tips in 2 seconds. Still 5 of 10.',
            },
        ],
        walkedIn: 'Faster answers are liked more.',
        leaving: 'Test the wait by itself. A very quick answer can seem less thoughtful, and a long wait can annoy people.',
    },
    boss: {
        belief: 'Faster answers are liked more.',
        leaving: 'Test the wait by itself. A very quick answer can seem less thoughtful, and a long wait can annoy people.',
        excuses: ['Nobody likes to wait!', 'I was here in a second.', 'They just had a bad day.'],
    },
    prove: ['llm_apis-25'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.outputTokensSetTheTime = {
    id: 'output-tokens-set-the-time',
    area: 'llm_apis',
    title: 'Done sooner',
    claimIds: ['llm_apis-108', 'llm_apis-109', 'llm_apis-112'],
    bet: { saidIn: 'Said about a slow call', belief: 'Shorten the prompt, and it\'ll be done sooner.' },
    play: {
        toy: 'pull-a-page',
        study: 'In three studies between 2022 and 2026, the time of a call depended on how much an AI model wrote, rather than on how much it read. The longer it reasoned, the longer the call took.',
        claimId: 'llm_apis-108',
        note: 'The request and its times are made up. The studies are real.',
    },
    decide: {
        who: 'Kwame',
        ask: 'Our bot turns two pages of notes into a match report of 1,200 words. 6 of 10 reports miss the evening news. Readers only look at the first few lines. What do I do?',
        job: {
            title: 'Ten match reports',
            unit: 'made the evening news',
            before: { label: '1,200 words', good: 4 },
            after: { label: '200 words', good: 9 },
        },
        options: [
            {
                text: 'Cut the notes down to one page.',
                reply: 'It reads less, and it still writes 1,200 words. 6 of 10 were late again.',
            },
            {
                text: 'Ask for a report of 200 words.',
                reply: '9 of 10 made the news. The last match had extra time.',
                right: true,
            },
            {
                text: 'Tell it to hurry.',
                reply: 'It now opens with “In short”, and then it writes 1,200 words. 6 of 10 were late.',
            },
        ],
        walkedIn: 'A shorter prompt is done sooner.',
        leaving: 'If a call takes too long, first look at how much the model writes.',
    },
    boss: {
        belief: 'A shorter prompt is done sooner.',
        leaving: 'If a call takes too long, first look at how much the model writes.',
        excuses: ['There was so much to read!', 'I cut out every “please”.', 'It must be a slow reader.'],
    },
    prove: ['llm_apis-108'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz820Lessons = [exports.batchingTheWork, exports.howTheWaitFeels, exports.outputTokensSetTheTime];
// ---- QUIZ-821: lessons 31 to 33, Latency & Streaming. ----
exports.whereTheServerWaitComesFrom = {
    id: 'where-the-server-wait-comes-from',
    area: 'llm_apis',
    title: 'A smaller model for the rush',
    claimIds: ['llm_apis-68', 'llm_apis-69', 'llm_apis-70', 'llm_apis-81'],
    bet: { saidIn: 'Said about a slow server', belief: 'Take the smaller model, and nobody has to wait.' },
    play: {
        toy: 'shield',
        study: 'Researchers followed 337,000 requests to one public AI service from 2025 to 2026. The wait for the first word often came from standing in line. A small and a large model felt nearly the same to users.',
        claimId: 'llm_apis-68',
        note: 'The app and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Lucia',
        ask: 'I swapped the model of our weather bot for one a tenth of its size. 6 of 10 people still wait over 8 seconds for the first word. What do I do?',
        job: {
            title: 'Ten people',
            unit: 'got a word in time',
            before: { label: 'A smaller model', good: 4 },
            after: { label: 'A shorter line', good: 9 },
        },
        options: [
            {
                text: 'Take an even smaller one.',
                reply: 'It writes in no time, once it\'s your turn. 6 of 10 still wait too long.',
            },
            {
                text: 'Cut the replies in half.',
                reply: 'They end sooner, and they start as late as before. 6 of 10 still wait too long.',
            },
            {
                text: 'Time the line, and add a server if it\'s long.',
                reply: 'People stood in it for 7 of the 8 seconds. With a second server, 9 of 10 get a word in time.',
                right: true,
            },
        ],
        walkedIn: 'A smaller model means no wait.',
        leaving: 'Find out first how much of the wait is the line, and how much is the model.',
    },
    boss: {
        belief: 'A smaller model means no wait.',
        leaving: 'Find out first how much of the wait is the line, and how much is the model.',
        excuses: ['Small means quick!', 'It wasn\'t even breathing hard.', 'They came all at once.'],
    },
    prove: ['llm_apis-68'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.theLongTailOfOutput = {
    id: 'the-long-tail-of-output',
    area: 'llm_apis',
    title: 'A line of short replies',
    claimIds: ['llm_apis-113', 'llm_apis-111', 'llm_apis-110', 'llm_apis-114'],
    bet: { saidIn: 'Said about a busy server', belief: 'Most replies are short, so the line keeps moving.' },
    play: {
        toy: 'move-the-lens',
        study: 'Two studies from 2024 and 2026 looked at how long AI replies are. Most are short, and a few are very long. Those few make up most of the wait for everybody else.',
        claimId: 'llm_apis-113',
        note: 'The two lines are made up. The studies are real.',
    },
    decide: {
        who: 'Anton',
        ask: 'Our radio bot answers one listener after another. The average reply takes 3 seconds, and there are never more than five in line. Still, 5 of 10 listeners wait over a minute. What do I do?',
        job: {
            title: 'Ten listeners',
            unit: 'got a reply in time',
            before: { label: '3 seconds on average', good: 5 },
            after: { label: 'A limit for long ones', good: 9 },
        },
        options: [
            {
                text: 'Look for the longest replies, and set a limit for them.',
                reply: 'One listener had asked for all the songs of the eighties. With a limit, 9 of 10 get a reply in time.',
                right: true,
            },
            {
                text: 'Make the normal replies a little shorter.',
                reply: 'They take 2 seconds now and not 3. 5 of 10 listeners still wait over a minute.',
            },
            {
                text: 'Nothing. With 3 seconds each, the line moves quickly.',
                reply: 'It moves quickly, and then it stands still. 5 of 10 waited over a minute again.',
            },
        ],
        walkedIn: 'Most are short, so it keeps moving.',
        leaving: 'Look at the longest replies, and not only at the average.',
    },
    boss: {
        belief: 'Most are short, so it keeps moving.',
        leaving: 'Look at the longest replies, and not only at the average.',
        excuses: ['The average was great!', 'It was only the one.', 'Everybody else was so quick.'],
    },
    prove: ['llm_apis-113'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatStreamingFixes = {
    id: 'what-streaming-fixes',
    area: 'llm_apis',
    title: 'Word by word',
    claimIds: ['llm_apis-72', 'llm_apis-29', 'llm_apis-71', 'llm_apis-73'],
    bet: { saidIn: 'Said about a slow chat', belief: 'Stream it, and they\'ll see the answer at once.' },
    play: {
        toy: 'stop-the-run',
        study: 'In one 2026 study, an AI model reasoned before it answered, and its words were shown as they came. Most of the wait for something useful was the reasoning before the answer.',
        claimId: 'llm_apis-72',
        note: 'The two replies are made up. The study is real.',
    },
    decide: {
        who: 'Ayumi',
        ask: 'Our bike repair bot thinks for 20 seconds, out of sight, and answers in 3. I switched on streaming. 6 of 10 people still leave before the first word. What do I do?',
        job: {
            title: 'Ten people',
            unit: 'stayed for the answer',
            before: { label: 'Streaming only', good: 4 },
            after: { label: 'Less thinking, too', good: 9 },
        },
        options: [
            {
                text: 'Stream it in smaller pieces.',
                reply: 'The pieces are tiny, and the first one still comes after 20 seconds. 6 of 10 people left.',
            },
            {
                text: 'Let it think less, and check that the answers stay as good.',
                reply: 'They did, for flat tires and loose chains. The answer starts after 2 seconds, and 9 of 10 people stay.',
                right: true,
            },
            {
                text: 'Ask for shorter answers.',
                reply: 'The answer takes 1 second now. It still starts after 20, and 6 of 10 people left.',
            },
        ],
        walkedIn: 'Stream it, and it\'s there at once.',
        leaving: 'Measure the time until the first useful word. If the model thinks first, streaming alone won\'t shorten that.',
    },
    boss: {
        belief: 'Stream it, and it\'s there at once.',
        leaving: 'Measure the time until the first useful word. If the model thinks first, streaming alone won\'t shorten that.',
        excuses: ['The words were flying!', 'Something moved on the screen.', 'It was thinking so hard.'],
    },
    prove: ['llm_apis-72'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz821Lessons = [exports.whereTheServerWaitComesFrom, exports.theLongTailOfOutput, exports.whatStreamingFixes];
// ---- QUIZ-822: lessons 34 to 36, the end of Latency & Streaming and the start of Failures & Maintenance. ----
exports.notWaitingOnEachToolCall = {
    id: 'not-waiting-on-each-tool-call',
    area: 'llm_apis',
    title: 'While the tool runs',
    claimIds: ['llm_apis-125', 'llm_apis-126'],
    bet: { saidIn: 'Said about a slow agent', belief: 'It can\'t go on until the tool comes back.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In one 2024 study, an AI model kept writing while its tools ran, and didn\'t stop for each one. It finished its tasks 1.6 to 5.4 times as fast.',
        claimId: 'llm_apis-125',
        note: 'The 54 seconds are made up. The study is real.',
    },
    decide: {
        who: 'Hamid',
        ask: 'Our wedding bot waits 20 seconds for the band\'s free dates. Then it writes the seating plan, and an invitation with the date. 5 of 10 couples get them too late. What do I do?',
        job: {
            title: 'Ten couples',
            unit: 'got them in time',
            before: { label: 'One after the other', good: 5 },
            after: { label: 'Plan during the wait', good: 9 },
        },
        options: [
            {
                text: 'Nothing. It can\'t go on until the calendar answers.',
                reply: 'It stood still for 20 seconds, ten times. 5 of 10 couples waited too long.',
            },
            {
                text: 'Let it write both while it waits.',
                reply: 'They were quick, all right. But 4 of 10 invitations had the wrong date.',
            },
            {
                text: 'Let it write the plan while it waits, and the invitation after that.',
                reply: '9 of 10 couples got them in time. For the last one, the band took a whole minute.',
                right: true,
            },
        ],
        walkedIn: 'First the tool, then the rest.',
        leaving: 'Let the model go on with whatever doesn\'t need the tool\'s answer.',
    },
    boss: {
        belief: 'First the tool, then the rest.',
        leaving: 'Let the model go on with whatever doesn\'t need the tool\'s answer.',
        excuses: ['One thing after the other!', 'It was being polite.', 'What if the answer is a surprise?'],
    },
    prove: ['llm_apis-125'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.rateLimitsAndRetries = {
    id: 'rate-limits-and-retries',
    area: 'llm_apis',
    title: 'Refused',
    claimIds: ['llm_apis-41', 'llm_apis-98', 'llm_apis-99', 'llm_apis-100'],
    bet: { saidIn: 'Said about a limit on calls', belief: 'It got refused, so each of them just tries again.' },
    play: {
        toy: 'shield',
        study: 'In one 2026 study, 5 to 50 AI coding agents shared one limit on calls. When each was on its own, 72 to 100% of them failed. With one service that sent and repeated the calls for all of them, it was 0 to 18%.',
        claimId: 'llm_apis-98',
        note: 'The agents and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Birgit',
        ask: 'Twenty bots translate our menus every night, on one account with one limit. Each one tries again when it gets refused. 6 of 10 nights, they don\'t finish. What do I do?',
        job: {
            title: 'Ten nights',
            unit: 'were finished',
            before: { label: 'Each on its own', good: 4 },
            after: { label: 'One queue for all', good: 9 },
        },
        options: [
            {
                text: 'Let each of them try again sooner.',
                reply: 'They got refused sooner, too. 6 of 10 nights were unfinished again.',
            },
            {
                text: 'Send all their calls through one queue that keeps to the limit.',
                reply: 'It waits, and it tries again for all of them. 9 of 10 nights are finished.',
                right: true,
            },
            {
                text: 'Give each of them a queue of its own.',
                reply: 'Each one keeps to the limit. Together, they are still far over it on 6 of 10 nights.',
            },
        ],
        walkedIn: 'Each one just tries again.',
        leaving: 'If several programs share a limit, let one queue send their calls and repeat the refused ones.',
    },
    boss: {
        belief: 'Each one just tries again.',
        leaving: 'If several programs share a limit, let one queue send their calls and repeat the refused ones.',
        excuses: ['I only asked forty times!', 'The others started it.', 'One of us has to get through.'],
    },
    prove: ['llm_apis-99', 'llm_apis-98'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.retryingWithoutDoingItTwice = {
    id: 'retrying-without-doing-it-twice',
    area: 'llm_apis',
    title: 'No reply',
    claimIds: ['llm_apis-43', 'llm_apis-42', 'llm_apis-44'],
    bet: { saidIn: 'Said about a timeout', belief: 'No reply, so it didn\'t go through. Send it again.' },
    play: {
        toy: 'stop-the-run',
        study: 'In a 2026 simulation with planned failures, some actions of an AI agent got no reply in time. Trying again led to things being done twice. Checking first, and a key for each action, made that rarer.',
        claimId: 'llm_apis-43',
        note: 'The two agents are made up. The study is real.',
    },
    decide: {
        who: 'Zora',
        ask: 'Our bot sends letters to a print shop, which mails them. Sometimes no reply comes in time, and the bot sends the letter again. 5 of 10 of those people get it twice. What do I do?',
        job: {
            title: 'Ten letters without a reply',
            unit: 'arrived just once',
            before: { label: 'Sent again', good: 5 },
            after: { label: 'Checked first', good: 9 },
        },
        options: [
            {
                text: 'Give each letter a number, and ask the shop for it before you send it again.',
                reply: 'Half of them had gone through the first time. 9 of 10 people got one letter, and the last one moved house.',
                right: true,
            },
            {
                text: 'Wait a minute longer, and then send it again.',
                reply: 'The reply was lost, and not late. 5 of 10 people still got two letters.',
            },
            {
                text: 'Never send the same letter a second time.',
                reply: 'Nobody gets two now. Some people get none, and they call us about it.',
            },
        ],
        walkedIn: 'No reply means it didn\'t happen.',
        leaving: 'No reply means that you don\'t know. Check first, and send the same key with each new try.',
    },
    boss: {
        belief: 'No reply means it didn\'t happen.',
        leaving: 'No reply means that you don\'t know. Check first, and send the same key with each new try.',
        excuses: ['Nobody said anything!', 'Twice is better than never.', 'Silence means no, right?'],
    },
    prove: ['llm_apis-43'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz822Lessons = [exports.notWaitingOnEachToolCall, exports.rateLimitsAndRetries, exports.retryingWithoutDoingItTwice];
// ---- QUIZ-823: lessons 37 to 38, Failures & Maintenance. ----
exports.failuresYouDoNotSee = {
    id: 'failures-you-do-not-see',
    area: 'llm_apis',
    title: 'All green',
    claimIds: ['llm_apis-46', 'llm_apis-45', 'llm_apis-107', 'llm_apis-106'],
    bet: { saidIn: 'Said about a dashboard', belief: 'It came back with a 200, so it went fine.' },
    play: {
        toy: 'move-the-lens',
        study: 'In 2026, researchers tested ten paid services that pass calls on to AI models. Some cut answers short or used another model, without a word. In a separate list of five failures, the worst ones came back with a 200, the code for success.',
        claimId: 'llm_apis-45',
        note: 'The two lists are made up. The studies are real.',
    },
    decide: {
        who: 'Matteo',
        ask: 'A model writes the labels for our museum every night. The log shows no errors. But 5 of 10 labels say “Busy, try later”, and visitors take photos of them. What do I do?',
        job: {
            title: 'Ten museum labels',
            unit: 'were real labels',
            before: { label: 'No errors in the log', good: 5 },
            after: { label: 'Checked each text', good: 9 },
        },
        options: [
            {
                text: 'Nothing. The log shows no errors.',
                reply: 'It was clean again the next night, and five more labels said “Busy, try later”.',
            },
            {
                text: 'Ask again whenever a call comes back with an error.',
                reply: 'None of them did, so it never asked again. 5 of 10 labels still say “Busy”.',
            },
            {
                text: 'Check the text of each label, and ask again if it isn\'t one.',
                reply: '9 of 10 are real labels now. The last one said “Busy” three times, so we wrote it ourselves.',
                right: true,
            },
        ],
        walkedIn: 'A 200 means it went fine.',
        leaving: 'A 200 says that a reply came. Check what\'s in it: is it complete, and who wrote it?',
    },
    boss: {
        belief: 'A 200 means it went fine.',
        leaving: 'A 200 says that a reply came. Check what\'s in it: is it complete, and who wrote it?',
        excuses: ['The light was green!', 'Two hundred is a lot.', 'Nobody complained. Well, nobody awake.'],
    },
    prove: ['llm_apis-45'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whenTheModelIsRetired = {
    id: 'when-the-model-is-retired',
    area: 'llm_apis',
    title: 'The day it shuts down',
    claimIds: ['llm_apis-101', 'llm_apis-102'],
    bet: { saidIn: 'Said about a shutdown notice', belief: 'The model\'s name is in one place, so we\'re ready.' },
    play: {
        toy: 'draw-your-guess',
        study: 'Researchers looked at how projects left AI models that were shut down between 2024 and 2026. An estimated 82% changed their code only after the shutdown date, when the app had already begun to fail.',
        claimId: 'llm_apis-101',
        note: 'The number comes from the study.',
    },
    decide: {
        who: 'Paulo',
        ask: 'When our last model was shut down, we changed its name in one file that day. 4 of 10 prompts stopped working with the new one. The next shutdown is in the fall. What do I do?',
        job: {
            title: 'Ten prompts',
            unit: 'worked after the move',
            before: { label: 'Changed on the day', good: 6 },
            after: { label: 'Tested before', good: 9 },
        },
        options: [
            {
                text: 'Nothing. It\'s one line, and we can change it in a minute.',
                reply: 'It took a minute. Then 4 of 10 prompts stopped working, as before.',
            },
            {
                text: 'Pick the next model now, and test all our prompts with it.',
                reply: 'We had two months to fix them. 9 of 10 worked on the day, and we knew about the last one.',
                right: true,
            },
            {
                text: 'Put all our models behind one interface.',
                reply: 'It\'s a beautiful interface. Behind it, 4 of 10 prompts stopped working.',
            },
        ],
        walkedIn: 'One name to change, so we\'re ready.',
        leaving: 'Put the shutdown date in the calendar, and test your prompts on the next model long before it.',
    },
    boss: {
        belief: 'One name to change, so we\'re ready.',
        leaving: 'Put the shutdown date in the calendar, and test your prompts on the next model long before it.',
        excuses: ['It\'s only one line!', 'The email went to somebody else.', 'Fall is ages away.'],
    },
    prove: ['llm_apis-101'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz823Lessons = [exports.failuresYouDoNotSee, exports.whenTheModelIsRetired];
// ---- QUIZ-824: lessons 39 to 40, Failures & Maintenance. ----
exports.anUpgradeThatRegresses = {
    id: 'an-upgrade-that-regresses',
    area: 'llm_apis',
    title: 'A higher score',
    claimIds: ['llm_apis-103', 'llm_apis-104'],
    bet: { saidIn: 'Said about a new model', belief: 'It scores higher, so nothing got worse.' },
    play: {
        toy: 'find-the-target',
        study: 'In one 2026 study, newer versions of an AI model scored up to 7.3 points higher. Even so, up to 8.3% of the questions reliably got worse.',
        claimId: 'llm_apis-103',
        note: 'The dots are made up. The study is real.',
    },
    decide: {
        who: 'Siri',
        ask: 'The new model scores higher, so I switched our bird bot to it. Most answers got better. But of ten questions that users sent us, 4 go wrong now, and they used to be right. What do I do?',
        job: {
            title: 'Ten questions from users',
            unit: 'were right',
            before: { label: 'New model, as it is', good: 6 },
            after: { label: 'Compared one by one', good: 9 },
        },
        options: [
            {
                text: 'Go back for now, and compare the two question by question.',
                reply: 'It took an hour, and all four were about owls. With two more lines in the prompt, the new model gets 9 of 10 right.',
                right: true,
            },
            {
                text: 'Nothing. It scores higher, so that\'s chance.',
                reply: 'The same four went wrong the next day, and the day after.',
            },
            {
                text: 'Run the whole test again, and look at the score.',
                reply: 'It was even higher this time. The same four still go wrong.',
            },
        ],
        walkedIn: 'A higher score means nothing got worse.',
        leaving: 'Compare the two models question by question, and look at what used to be right.',
    },
    boss: {
        belief: 'A higher score means nothing got worse.',
        leaving: 'Compare the two models question by question, and look at what used to be right.',
        excuses: ['Look at that number!', 'Who asks that, anyway?', 'On average, it was wonderful.'],
    },
    prove: ['llm_apis-103'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatAnIntegrationCostsToKeep = {
    id: 'what-an-integration-costs-to-keep',
    area: 'llm_apis',
    title: 'One small change',
    claimIds: ['llm_apis-105', 'llm_apis-48', 'llm_apis-49', 'llm_apis-47'],
    bet: { saidIn: 'Said in a code review', belief: 'It\'s one line in a prompt. No need to say why.' },
    play: {
        toy: 'pull-a-page',
        study: 'Researchers looked at 1,262 changes to prompts in 243 projects on GitHub in 2024. Only 21.9% were mentioned in the message that went with the change. Some changes made a prompt contradict itself.',
        claimId: 'llm_apis-105',
        note: 'The changes are made up. The study is real.',
    },
    decide: {
        who: 'Tuva',
        ask: 'Our campsite bot has sixty lines in its prompt, and nobody knows what half of them are for. 6 of 10 changes take us over a day, because we have to find out first. What do I do?',
        job: {
            title: 'Ten prompt changes',
            unit: 'took less than a day',
            before: { label: 'No reasons', good: 4 },
            after: { label: 'A reason for each', good: 9 },
        },
        options: [
            {
                text: 'Nothing. It\'s only a prompt, and each change is one line.',
                reply: 'Each one was one line. 6 of 10 took over a day again.',
            },
            {
                text: 'Delete each line that nobody can explain.',
                reply: 'It was a short prompt for a day. One of those lines had kept our guests\' phone numbers private.',
            },
            {
                text: 'Write down the reason for each line that we add or find out about.',
                reply: '9 of 10 changes take less than a day now. The last line was older than all of us.',
                right: true,
            },
        ],
        walkedIn: 'It\'s one line. No need to say why.',
        leaving: 'Say in the message that the prompt changed, and why.',
    },
    boss: {
        belief: 'It\'s one line. No need to say why.',
        leaving: 'Say in the message that the prompt changed, and why.',
        excuses: ['It was just one line!', 'I\'ll remember why.', 'Everybody knows what “update” means.'],
    },
    prove: ['llm_apis-105'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz824Lessons = [exports.anUpgradeThatRegresses, exports.whatAnIntegrationCostsToKeep];
