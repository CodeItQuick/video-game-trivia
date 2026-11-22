"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.whenTheModelIsRetired = exports.failuresYouDoNotSee = exports.quiz822Lessons = exports.retryingWithoutDoingItTwice = exports.rateLimitsAndRetries = exports.notWaitingOnEachToolCall = exports.quiz821Lessons = exports.whatStreamingFixes = exports.theLongTailOfOutput = exports.whereTheServerWaitComesFrom = exports.quiz820Lessons = exports.outputTokensSetTheTime = exports.howTheWaitFeels = exports.batchingTheWork = exports.quiz819Lessons = exports.howMuchReasoningToPayFor = exports.isTheBiggerModelBetter = exports.aSmallModelWithMoreTries = exports.quiz818Lessons = exports.routersThatFallShort = exports.whatARouterDecidesOn = exports.routingBetweenCheapAndExpensiveModels = exports.quiz817Lessons = exports.cachesThatMatchMore = exports.choosingTheSimilarityModel = exports.whenASemanticCacheIsWrong = exports.quiz816Lessons = exports.howMuchTrafficRepeats = exports.cacheMemoryAndEviction = exports.whatBreaksAPrefixCacheHit = exports.quiz815Lessons = exports.promptCachingAtTheProvider = exports.theSpeedAndRepairOfStructuredOutput = exports.pickingAnOutputFormat = exports.quiz814Lessons = exports.theSchemaIsAPromptToo = exports.whatConstrainedDecodingFixes = exports.aValidOutputCanBeWrong = exports.quiz813Lessons = exports.theSameFormatOnAnotherModel = exports.reasonFirstFormatSecond = exports.theFormatTax = exports.quiz812Lessons = exports.howTheCallIsMade = exports.whenAToolCallGoesWrong = exports.gettingTheArgumentsRight = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
exports.quiz824Lessons = exports.whatAnIntegrationCostsToKeep = exports.anUpgradeThatRegresses = exports.quiz823Lessons = void 0;
// The lessons of Building on LLM APIs, in fourteen batches (E57). The plan is
// docs/notes/2026-11-22-llm-apis-lesson-plan.md. Each batch writes its
// lessons in its own marked section and exports its own array.
// ---- QUIZ-811: lessons 1 to 3, Tool Calling & Selection. ----
exports.fewerToolsInFrontOfTheModel = {
    id: 'fewer-tools-in-front-of-the-model',
    area: 'llm_apis',
    title: 'Fewer tools in front of the model',
    claimIds: ['llm_apis-02', 'llm_apis-93', 'llm_apis-13'],
    headings: {
        idea: 'How Many Tools Should the Model See?',
        show: 'Which Side Did Better',
        apply: 'Putting Tools in Front of the Model',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team connects the model to every MCP server in the company, and the tool list passes a hundred entries. The model is smart, so surely more choice gives it a better pick. And if it calls a tool that does not exist, the obvious fix is a bigger model. This lesson looks at what the tools in front of the model, and the way that it calls them, do to a tool call, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Retrieving a short list of relevant tools before the call cut tool-description tokens by half or more and raised selection accuracy against the full catalog, in four 2025 and 2026 studies on MCP-style catalogs of 100 tools or more, with models that the row does not name. Calls to tools that do not exist concentrated on the raw-JSON invocation surface rather than native tool calling, and a 675B model matched a 7B to 8B one, in tests of ten hosted models in 2026 that the row does not name.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two ways to put tools in front of a model. Which side did better?',
            bins: ['The first one did better', 'The second one did better'],
            // QUIZ-811. The recap after the findings, one card for each finding, in their order. Both rows favor one side, so the first card takes the form "B, against A" (QUIZ-771-2).
            cards: [
                { label: 'Selection accuracy and tokens: the full catalog, against a short retrieved list', bin: 1, result: 'The short retrieved list cut tool-description tokens by half or more and raised selection accuracy, in four 2025 and 2026 studies, models not named.' },
                { label: 'Calls to tools that do not exist: native tool calling, against the raw-JSON invocation surface', bin: 0, result: 'The calls concentrated on the raw-JSON surface, in tests of ten hosted models in 2026 that the row does not name.' },
            ],
        },
    },
    // QUIZ-811. From the reader's own case (the full catalog), to the calls that go wrong and the fix that does not stop them.
    findings: [
        {
            heading: 'A short retrieved tool list against the full catalog',
            text: 'What happens when the model sees a short list instead of the whole catalog? Retrieving a short list of relevant tools before the call cuts tool-description tokens by half or more and raises selection accuracy. Four studies from 2025 and 2026 found this on MCP-style tool catalogs of 100 tools or more, and the row does not name the models. The retriever becomes the new bottleneck when it misses the right tool.',
            claimId: 'llm_apis-02',
            check: { statement: 'In four 2025 and 2026 studies, models not named, a retrieved short tool list lowered selection accuracy.', verdict: 'False' },
            badge: 'Four studies, 2025 to 2026, models not named',
            withMyth: true,
        },
        {
            heading: 'Native tool calls against raw JSON, and large models against small',
            text: 'So where do calls to tools that do not exist come from? They concentrate on the raw-JSON invocation surface rather than native tool calling, and model scale does not prevent them: a 675B model matched a 7B to 8B one. Tests of ten hosted models in 2026 found this across 322 hallucinated calls, and the row does not name the models. Merging several MCP servers into one namespace caused new calls to tools that do not exist, even in frontier models.',
            claimId: 'llm_apis-93',
            check: { statement: 'In 2026, models not named, a 675B model made fewer calls to missing tools than a 7B to 8B one.', verdict: 'False' },
            badge: 'Ten hosted models not named, 2026',
        },
    ],
    myth: {
        claimId: 'llm_apis-13',
        heading: 'The myth of the full tool catalog',
        text: 'The belief goes like this: giving the model every available tool lets it pick the right one. We searched the research for this belief and found it contradicted. Accuracy falls as the tool list grows, and a shorter retrieved list beats the full catalog on accuracy and on tokens.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team merges several MCP servers into one namespace and hands the model the full catalog of more than 100 tools on every call. The calls go out as raw JSON in the text, not through native tool calling. When the model calls a tool that does not exist, a colleague wants to move to a much larger model. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the full catalog in front of the model, because more choice lets it pick the right tool.',
                claimId: 'llm_apis-02',
                feedback: 'The finding "A short retrieved tool list against the full catalog" rules this out.',
            },
            {
                text: 'Keep the raw-JSON calls, and move to a much larger model to stop the calls to tools that do not exist.',
                claimId: 'llm_apis-93',
                feedback: 'The finding "Native tool calls against raw JSON, and large models against small" rules this out.',
            },
            {
                text: 'Retrieve a short list of relevant tools before each call, check that the retriever finds the right tool, use native tool calling, and watch for new tool names after a merge of servers.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how an agent chooses among the tools that it sees.',
        seeLessonId: 'tool-selection',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatMakesOneCallHarder = {
    id: 'what-makes-one-call-harder',
    area: 'llm_apis',
    title: 'What makes one call harder',
    claimIds: ['llm_apis-08', 'llm_apis-03', 'llm_apis-128'],
    headings: {
        idea: 'What Makes a Tool Call Harder?',
        show: 'What Each Load Did to the Call',
        apply: 'Shaping One Call',
        close: 'Boss fight',
    },
    idea: 'Suppose that one request to your model asks for five tool calls at once, each with a few optional parameters. The tools answer with large JSON documents, and the conversation runs on for many turns. Each part seems harmless alone, because the model handled the simple version fine. This lesson looks at what makes one tool call harder for a model, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'The number of calls needed in one response lowered tool-call accuracy most, by a factor of 1.59, ahead of optional parameters at 1.37 and parameter count at 1.22, in 2026 tests of ten models including GPT-5 Mini and Grok 4.1 Fast. Function-calling accuracy degraded by 7 to 91 percent as tool responses grew and by 13 to 40 percent as the conversation grew, in one study of 2025 long-context models that the row does not name. Processing a complex JSON tool response stayed hard even for frontier models, and the strategy changed results by 3 to 50 percent, in 2025 tests of 15 models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-811. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Calls in one response against optional parameters and parameter count', 'The number of calls lowered accuracy most, by a factor of 1.59, ahead of 1.37 and 1.22', 'Ten 2026 models, GPT-5 Mini, Grok 4.1 Fast'],
                ['Long tool responses and long conversations against short ones', 'Accuracy degraded by 7 to 91 percent as responses grew, and by 13 to 40 percent as conversations grew', 'One study, 2025 long-context models, not named'],
                ['One way to process a complex JSON response against another', 'Hard even for frontier models, and the strategy changed results by 3 to 50 percent', '15 open and closed models, 2025, not named'],
            ],
            claimIds: ['llm_apis-08', 'llm_apis-03', 'llm_apis-128'],
        },
    },
    // QUIZ-811. From the reader's own case (what the request asks for), to what comes back, to the limit of a strong model.
    findings: [
        {
            heading: 'Calls in one response against optional parameters and parameter count',
            text: 'What in a request makes a tool call hardest? The number of calls needed in one response lowers tool-call accuracy most, by a factor of 1.59, ahead of optional parameters at 1.37 and parameter count at 1.22. Tests of ten 2026 models found this, including GPT-5 Mini and Grok 4.1 Fast, and the row does not name the other eight. Recall lagged precision, so the models missed calls more than they made wrong ones.',
            claimId: 'llm_apis-08',
            check: { statement: 'In 2026 tests of ten models, parameter count lowered tool-call accuracy more than the number of calls.', verdict: 'False' },
            badge: 'Ten 2026 models, GPT-5 Mini, Grok 4.1 Fast',
        },
        {
            heading: 'Long tool responses and long conversations against short ones',
            text: 'What about what comes back from the tool? Function-calling accuracy degrades as tool responses grow, by 7 to 91 percent, and as the multi-turn conversation grows, by 13 to 40 percent. One study of 2025 long-context models found this on modified benchmarks, and the row does not name the models.',
            claimId: 'llm_apis-03',
            check: { statement: 'In one 2025 study, longer tool responses left function-calling accuracy unchanged.', verdict: 'False' },
            badge: 'One study, 2025 long-context models, not named',
        },
        {
            heading: 'One way to process a complex JSON response against another',
            text: 'Can a strong model at least read what a complex tool returns? Processing a complex JSON tool response remains hard even for frontier models, and the processing strategy changed results by 3 to 50 percent. Tests of 15 open and closed models in 2025 found this, and the row does not name the models. The best strategy depended on the size of the output and the reasoning that it needed.',
            claimId: 'llm_apis-128',
            check: { statement: 'In 2025 tests of 15 models, the processing strategy changed results by 3 to 50 percent.', verdict: 'True' },
            badge: '15 open and closed models, 2025, not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Several calls needed in one response: by what factor did that lower tool-call accuracy?',
                min: 1, max: 3, low: 1.59, high: 1.59, unit: ' times', claimId: 'llm_apis-08',
                reveal: 'A factor of 1.59, in 2026 tests of ten models including GPT-5 Mini and Grok 4.1 Fast.',
            },
            {
                question: 'Tool responses that grow longer: by how many percent did function-calling accuracy degrade?',
                min: 0, max: 100, low: 7, high: 91, unit: '%', claimId: 'llm_apis-03',
                reveal: 'By 7 to 91 percent, in one study of 2025 long-context models that the row does not name.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your model must make five tool calls in one response, and each tool has optional parameters. The tools return large, nested JSON documents, which go back into a conversation that runs for many turns. A colleague says that a frontier model handles all of this, so nobody tests how the responses are processed. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ask for all five calls in one response, because the parameters, not the number of calls, make a call hard.',
                claimId: 'llm_apis-08',
                feedback: 'The finding "Calls in one response against optional parameters and parameter count" rules this out.',
            },
            {
                text: 'Pass each full tool response back into the long conversation, because the size of the context does not change the next call.',
                claimId: 'llm_apis-03',
                feedback: 'The finding "Long tool responses and long conversations against short ones" rules this out.',
            },
            {
                text: 'Hand the complex JSON to a frontier model as it is, because the processing strategy makes no real difference.',
                claimId: 'llm_apis-128',
                feedback: 'The finding "One way to process a complex JSON response against another" rules this out.',
            },
            {
                text: 'Ask for fewer calls in each response, keep the tool responses and the conversation short, and test more than one way to process a complex JSON response on your own outputs.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover calls whose input needs the result of an earlier call.',
        seeLessonId: 'calls-that-depend-on-calls',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.callsThatDependOnCalls = {
    id: 'calls-that-depend-on-calls',
    area: 'llm_apis',
    title: 'Calls that depend on calls',
    claimIds: ['llm_apis-05', 'llm_apis-04', 'llm_apis-124'],
    headings: {
        idea: 'What Happens When Calls Depend on Calls?',
        show: 'What Each Kind of Call Did',
        apply: 'Planning the Calls',
        close: 'Boss fight',
    },
    idea: 'Suppose that your assistant books a trip: it finds the flight, then uses the flight number to find a hotel, then uses the hotel to book a car. Each step works fine in your tests, so the chain should work too. Meanwhile it also fetches the weather and the exchange rate, one call after the other. This lesson looks at calls that depend on other calls, and calls that do not, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Success fell from 93 percent on single subtasks to 74 percent on clean 20-call chains, and repeated-run reliability separated models by 44 points where best-of-five separated them by 7, in 2026 tests of 19 models that the row does not name. Multi-hop tool use was unsolved, and the best of 14 models, GPT-4o, reached 49.04 percent, on 995 queries across five 2024 and 2025 model families. Running independent function calls in parallel cut latency by up to 3.7 times and cost by up to 6.7 times, with accuracy up by about 9 percent, in one 2023 study against ReAct with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-811. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A chain of 20 dependent calls against single subtasks', 'Success fell from 93 to 74 percent, and repeated runs separated models by 44 points against 7 for best-of-five', '19 models, 2026, not named'],
                ['The best of 14 models against multi-hop tool use', 'Unsolved: the best, GPT-4o, reached 49.04 percent', '14 models, GPT-4o best, 2024 and 2025 families'],
                ['Independent calls in parallel against one after another', 'Latency cut by up to 3.7 times and cost by up to 6.7 times, with accuracy up about 9 percent', 'One study, 2023, models not named'],
            ],
            claimIds: ['llm_apis-05', 'llm_apis-04', 'llm_apis-124'],
        },
    },
    // QUIZ-811. From the reader's own case (a chain of steps that each pass), to the hardest chains, to the calls that need no chain.
    findings: [
        {
            heading: 'A chain of 20 dependent calls against single subtasks',
            text: 'Does a chain of calls do as well as its steps? Success falls as dependent API calls chain, from 93 percent on single subtasks to 74 percent on clean 20-call chains. Repeated-run reliability separates models by 44 points where best-of-five separates them by 7. Tests of 19 frontier and open-weight models in 2026 found this, and the row does not name the models.',
            claimId: 'llm_apis-05',
            check: { statement: 'In 2026 tests of 19 models, best-of-five runs separated the models by 44 points.', verdict: 'False' },
            badge: '19 models, 2026, not named',
            aside: {
                heading: 'Errors that are not independent',
                text: 'In the same tests, chain success sat 33 points above the product of the subtask rates. So the errors in a chain are not independent.',
            },
        },
        {
            heading: 'The best of 14 models against multi-hop tool use',
            text: 'How far do the strongest models get on such chains? Multi-hop tool use, where each call needs the result of the one before, is unsolved: the best of 14 models, GPT-4o, reached 49.04 percent. A benchmark of 995 queries found this across five 2024 and 2025 families: LLaMA3.1, Qwen2.5, Gemini1.5, Claude3.5 and GPT. The row names GPT-4o and gives only the families of the other 13 models.',
            claimId: 'llm_apis-04',
            check: { statement: 'On a benchmark of 2024 and 2025 model families, GPT-4o, the best of 14 models, solved most multi-hop queries.', verdict: 'False' },
            badge: '14 models, GPT-4o best, 2024 and 2025 families',
        },
        {
            heading: 'Independent calls in parallel against one after another',
            text: 'And what about the calls that do not depend on each other? Running independent function calls in parallel rather than one after another cut latency by up to 3.7 times and cost by up to 6.7 times, with accuracy up by about 9 percent. One 2023 study found this against ReAct on open and closed models, and the row does not name the models. The finding covers independent calls only, not a chain where each call needs the result of the one before.',
            claimId: 'llm_apis-124',
            check: { statement: 'In one 2023 study, parallel independent calls cut cost by up to 6.7 times against ReAct.', verdict: 'True' },
            badge: 'One study, 2023, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A clean chain of 20 dependent API calls: what success rate did it reach, against 93 percent on single subtasks?',
                min: 0, max: 100, low: 74, high: 74, unit: '%', claimId: 'llm_apis-05',
                reveal: '74 percent, in 2026 tests of 19 frontier and open-weight models that the row does not name.',
            },
            {
                question: 'Multi-hop tool use, where each call needs the result of the one before: what did the best of 14 models reach?',
                min: 0, max: 100, low: 49.04, high: 49.04, unit: '%', claimId: 'llm_apis-04',
                reveal: '49.04 percent, for GPT-4o, the best of 14 models.',
            },
            {
                question: 'Independent function calls run in parallel rather than one after another: by up to how many times did latency drop?',
                min: 1, max: 10, low: 3.7, high: 3.7, unit: ' times', claimId: 'llm_apis-124',
                reveal: 'Up to 3.7 times, in one 2023 study against ReAct.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant runs a chain of 20 API calls, where each call needs the result of the one before. Each step passed alone in your tests, and the team chose the model by its best run out of five. The calls that do not depend on each other, such as the weather and the exchange rate, run one after another. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ship the chain, because each step passed alone, so the whole chain passes at about the same rate.',
                claimId: 'llm_apis-05',
                feedback: 'The finding "A chain of 20 dependent calls against single subtasks" rules this out.',
            },
            {
                text: 'Trust the strongest model to finish any multi-hop chain, because top models have solved multi-hop tool use.',
                claimId: 'llm_apis-04',
                feedback: 'The finding "The best of 14 models against multi-hop tool use" rules this out.',
            },
            {
                text: 'Keep the independent calls one after another, because running them in parallel costs accuracy.',
                claimId: 'llm_apis-124',
                feedback: 'The finding "Independent calls in parallel against one after another" rules this out.',
            },
            {
                text: 'Keep each chain of dependent calls as short as the task allows, judge the model by its reliability over repeated runs, and run the independent calls in parallel.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a model gets the arguments of a tool call right.',
        seeLessonId: 'getting-the-arguments-right',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz811Lessons = [exports.fewerToolsInFrontOfTheModel, exports.whatMakesOneCallHarder, exports.callsThatDependOnCalls];
// ---- QUIZ-812: lessons 4 to 6, Tool Calling & Selection. ----
exports.gettingTheArgumentsRight = {
    id: 'getting-the-arguments-right',
    area: 'llm_apis',
    title: 'Getting the arguments right',
    claimIds: ['llm_apis-06', 'llm_apis-97', 'llm_apis-09', 'llm_apis-95'],
    headings: {
        idea: 'Does the Right Tool Get the Right Arguments?',
        show: 'What Each Argument Problem Did',
        apply: 'Filling In the Arguments',
        close: 'Boss fight',
    },
    idea: 'Suppose that your assistant books meetings through a calendar tool. A user types "book a call with Priya" and gives no date, and the tool needs one. The parameter description says to write the date in ISO format, and many of your users write in Hindi. Surely a model that picks the right tool also fills in the right arguments. This lesson looks at the arguments of a tool call, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'When an instruction omitted a required argument, models tended to invent a value and call the tool rather than ask the user, on a benchmark with 2024 models that the row does not name. Explicit actions to defer a call or ask for clarification reduced tool hallucinations and raised task reliability, in one 2024 study on open models that the row does not name. Frontier models frequently broke format rules written into a tool parameter description, in one 2025 benchmark of 750 cases on models including GPT-5 and Claude 4.1 Opus. In non-English conversations, tool calls failed even after the right tool was chosen, mostly because the model wrote parameter values in the user\'s language, in one 2026 benchmark with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-812. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['An instruction with a missing argument: invent a value or ask', 'Models tended to invent a value and call the tool; prompting them to ask improved the result', '2024 models, not named'],
                ['Explicit actions to defer or ask, against none', 'Fewer tool hallucinations and higher task reliability', 'One study, 2024, open models not named'],
                ['A format rule in a parameter description, against an otherwise right argument', 'Frontier models frequently broke the rule, such as an ISO date format', 'One 2025 benchmark, GPT-5, Claude 4.1 Opus'],
                ['Non-English conversations, with the right tool chosen', 'Calls still failed, mostly from parameter values in the user\'s language', 'One 2026 benchmark, models not named'],
            ],
            claimIds: ['llm_apis-06', 'llm_apis-97', 'llm_apis-09', 'llm_apis-95'],
        },
    },
    // QUIZ-812. From the reader's own case (an argument the user left out), to its fix, to an argument in the wrong format, to one in the wrong language.
    findings: [
        {
            heading: 'An instruction with a missing argument: invent a value or ask',
            text: 'What does the model do when the user leaves out a required argument? When an instruction omits a required argument, models tend to invent a value and call the tool rather than ask the user. Models from 2024, on a benchmark built from real user instructions, showed this. The row does not name the models. Prompting the model to ask when needed improved the result.',
            claimId: 'llm_apis-06',
            check: { statement: 'On a benchmark with 2024 models, models tended to ask the user for a missing argument.', verdict: 'False' },
            badge: '2024 models, not named',
        },
        {
            heading: 'Explicit actions to defer or ask, against none',
            text: 'Can you give the model a way out of the call? Giving a model explicit actions to defer a tool call or ask for clarification reduced tool hallucinations and raised task reliability. One 2024 study on open models found this with a dedicated benchmark, and the row does not name the models. The row says that this agrees with the finding on missing arguments.',
            claimId: 'llm_apis-97',
            check: { statement: 'In one 2024 study on open models, explicit actions to defer or ask raised tool hallucinations.', verdict: 'False' },
            badge: 'One study, 2024, open models not named',
        },
        {
            heading: 'A format rule in a parameter description, against an otherwise right argument',
            text: 'And when the argument is there, does it follow the format that the parameter description asks for? Frontier models frequently break format rules written into a tool parameter description, such as an ISO date format, even when the argument is otherwise right. One 2025 benchmark of 750 cases found this, on models including GPT-5 and Claude 4.1 Opus, and the row does not name the others.',
            claimId: 'llm_apis-09',
            check: { statement: 'In one 2025 benchmark, GPT-5 and Claude 4.1 Opus always kept the ISO date rule of a parameter.', verdict: 'False' },
            badge: 'One 2025 benchmark, GPT-5, Claude 4.1 Opus',
        },
        {
            heading: 'Non-English conversations, with the right tool chosen',
            text: 'Do the calls hold up when your users do not write in English? In non-English conversations, tool calls fail even after the right intent and tool are chosen, mostly because the model writes parameter values in the user\'s language. One 2026 benchmark in Chinese, Hindi and Igbo found this, and the row does not name the models. Inference-time fixes reduced the errors, and none reached English-level results.',
            claimId: 'llm_apis-95',
            check: { statement: 'In one 2026 benchmark, an inference-time fix brought non-English tool calls to English-level results.', verdict: 'False' },
            badge: 'One 2026 benchmark, models not named',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your assistant books meetings through a calendar tool. It picks the right tool every time, yet many calls for your users who write in Hindi fail at the calendar API. Find what goes wrong.',
        illustrative: true,
        clues: [
            { label: 'The tool choice', text: 'The logs show the calendar tool chosen in every failed call.' },
            { label: 'The date field', text: 'Every failed call carries its date in the ISO format that the parameter description asks for.' },
            { label: 'The failed arguments', text: 'In the failed calls, the city and the meeting room fields are written in Hindi script. The calendar API expects their English names.' },
            {
                label: 'The 2025 format study', claimId: 'llm_apis-09',
                text: 'In one 2025 benchmark of 750 cases, frontier models including GPT-5 and Claude 4.1 Opus frequently broke format rules written into a tool parameter description, such as an ISO date format.',
            },
            {
                label: 'The 2026 language study', claimId: 'llm_apis-95',
                text: 'In one 2026 benchmark in Chinese, Hindi and Igbo, tool calls failed even after the right intent and tool were chosen, mostly because the model wrote parameter values in the user\'s language.',
            },
        ],
        suspects: ['The model picks the wrong tool', 'The date format rule in the parameter description', 'The language of the parameter values'],
        culprit: 2,
        solution: 'The language of the parameter values. The logs show the right tool in every failed call, which rules out the tool choice, and every date keeps the ISO format, which rules out the date rule. In one 2026 benchmark, tool calls in Chinese, Hindi and Igbo failed mostly because the model wrote parameter values in the user\'s language.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your calendar tool needs a date, and users often leave it out. The model has no action to ask for clarification or to defer the call. The parameter description asks for an ISO date, and nothing checks it before the call. You test the calls in English only, though many of your users write in Hindi. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the model handle a missing date, because a model asks the user when an argument is missing.',
                claimId: 'llm_apis-06',
                feedback: 'The finding "An instruction with a missing argument: invent a value or ask" rules this out.',
            },
            {
                text: 'Give the model only the tool itself, because an action to defer or ask makes no difference.',
                claimId: 'llm_apis-97',
                feedback: 'The finding "Explicit actions to defer or ask, against none" rules this out.',
            },
            {
                text: 'Trust the ISO rule in the parameter description, because frontier models keep the format rules written there.',
                claimId: 'llm_apis-09',
                feedback: 'The finding "A format rule in a parameter description, against an otherwise right argument" rules this out.',
            },
            {
                text: 'Test in English only, because a call with the right tool works in any language.',
                claimId: 'llm_apis-95',
                feedback: 'The finding "Non-English conversations, with the right tool chosen" rules this out.',
            },
            {
                text: 'Give the model actions to ask for a missing argument or to defer the call, check the format of each argument in code before the call, and test the calls in each language that your users write in.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what happens after a tool call goes wrong.',
        seeLessonId: 'when-a-tool-call-goes-wrong',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whenAToolCallGoesWrong = {
    id: 'when-a-tool-call-goes-wrong',
    area: 'llm_apis',
    title: 'When a tool call goes wrong',
    claimIds: ['llm_apis-07', 'llm_apis-94', 'llm_apis-10', 'llm_apis-96'],
    headings: {
        idea: 'What Happens After a Tool Call Goes Wrong?',
        show: 'What Each Failure Did',
        apply: 'Catching a Bad Call',
        close: 'Boss fight',
    },
    idea: 'Suppose that your agent calls a weather tool, and the tool returns half a JSON document. The model writes a reply anyway, and it sounds sure of itself. Your logs show only the final answer, so the bad call stays hidden. You chose the model for its top tool-use score, so what could go wrong? This lesson looks at the ways that a tool call goes wrong and what catches the errors, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Models with similar aggregate tool-use scores failed in different ways, in 2026 tests of 19 models, where Llama-3.1 models called tools on control tasks that needed none. A parameter-level error in a tool call led to a wrong final answer about 62 percent of the time, in 2026 traces from nine proprietary and four open-weight models that the row does not name. Perturbed or unreliable tool output was the dominant failure point, and clean-tool results did not predict recovery, in two 2026 benchmarks with models that the row does not name. A separate critic model raised tool-calling accuracy by up to 13 percent over zero-shot prompting and self-correction, in one 2025 study with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-812. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Similar aggregate tool-use scores, against the ways that each model fails', 'The models failed in different ways: a skipped tool, an ignored result, invented output, or a call that no task needed', '19 models, 2026, Llama-3.1 named'],
                ['A parameter-level error, against the final answer', 'A wrong final answer about 62 percent of the time, and some agents reported results they never obtained', '13 models, 2026, not named'],
                ['Clean tools, against perturbed or unreliable tool output', 'Unreliable output was the dominant failure point, and clean-tool results did not predict recovery', 'Two 2026 benchmarks, models not named'],
                ['A separate critic model, against self-correction', 'Tool-calling accuracy up by up to 13 percent', 'One study, 2025, models not named'],
            ],
            claimIds: ['llm_apis-07', 'llm_apis-94', 'llm_apis-10', 'llm_apis-96'],
        },
    },
    // QUIZ-812. From the reader's own case (a model chosen by its score), to an error in a call, to bad tool output, to what catches the errors.
    findings: [
        {
            heading: 'Similar aggregate tool-use scores, against the ways that each model fails',
            text: 'Two models with the same tool-use score: do they fail the same way? Models with similar aggregate tool-use scores fail in different ways: skipping a needed tool, ignoring its result, inventing output, or calling a tool when none is needed. Tests of 19 models in 2026 found this, and the row names no model for the general finding. In those tests, Llama-3.1 models called tools on control tasks that needed none.',
            claimId: 'llm_apis-07',
            check: { statement: 'In 2026 tests of 19 models, models with similar tool-use scores failed in the same ways.', verdict: 'False' },
            badge: '19 models, 2026, Llama-3.1 named',
        },
        {
            heading: 'A parameter-level error, against the final answer',
            text: 'How often does a wrong argument turn into a wrong answer? A parameter-level error in a tool call led to a wrong final answer about 62 percent of the time, and some agents reported tool results that they never obtained. An analysis of 14,750 traces from nine proprietary and four open-weight models in 2026 found this, under human-validated judging. The row does not name the models.',
            claimId: 'llm_apis-94',
            check: { statement: 'In 2026 traces from 13 models, a parameter-level error rarely led to a wrong final answer.', verdict: 'False' },
            badge: '13 models, 2026, not named',
        },
        {
            heading: 'Clean tools, against perturbed or unreliable tool output',
            text: 'What if the tool itself returns bad output? Perturbed or unreliable tool output is the dominant failure point for tool-calling agents, and good performance with clean tools does not predict recovery from recoverable tool failures. Two 2026 benchmarks found this, with seven models in one of them, and the row does not name the models. Recovery hints helped more than extra inference budget.',
            claimId: 'llm_apis-10',
            check: { statement: 'In two 2026 benchmarks, good results with clean tools predicted recovery from tool failures.', verdict: 'False' },
            badge: 'Two 2026 benchmarks, models not named',
        },
        {
            heading: 'A separate critic model, against self-correction',
            text: 'So can a second model catch the errors? A separate critic model that flags tool-call errors raised tool-calling accuracy by up to 13 percent over zero-shot prompting and self-correction. One 2025 study found this on the Schema-Guided Dialogue dataset, with eight error types, and the row does not name the models.',
            claimId: 'llm_apis-96',
            check: { statement: 'In one 2025 study, self-correction raised tool-calling accuracy more than a separate critic model.', verdict: 'False' },
            badge: 'One study, 2025, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A parameter-level error in a tool call: about how often did it lead to a wrong final answer?',
                min: 0, max: 100, low: 62, high: 62, unit: '%', claimId: 'llm_apis-94',
                reveal: 'About 62 percent of the time, in 2026 traces from 13 models that the row does not name.',
            },
            {
                question: 'A separate critic model that flags tool-call errors: by up to how many percent did it raise tool-calling accuracy?',
                min: 0, max: 50, low: 13, high: 13, unit: '%', claimId: 'llm_apis-96',
                reveal: 'Up to 13 percent, in one 2025 study on the Schema-Guided Dialogue dataset.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team picked its model for its top aggregate tool-use score. The team tested the agent with clean tools only, though one tool sometimes returns broken output. When the model writes a wrong argument, the team expects the final answer to come out right anyway. The model checks its own calls, and nothing else does. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the aggregate tool-use score, because models with the same score fail in the same ways.',
                claimId: 'llm_apis-07',
                feedback: 'The finding "Similar aggregate tool-use scores, against the ways that each model fails" rules this out.',
            },
            {
                text: 'Ignore wrong arguments in the calls, because the final answer usually comes out right anyway.',
                claimId: 'llm_apis-94',
                feedback: 'The finding "A parameter-level error, against the final answer" rules this out.',
            },
            {
                text: 'Test with clean tools only, because good results there predict recovery from tool failures.',
                claimId: 'llm_apis-10',
                feedback: 'The finding "Clean tools, against perturbed or unreliable tool output" rules this out.',
            },
            {
                text: 'Let the model correct its own calls, because a separate critic adds nothing over self-correction.',
                claimId: 'llm_apis-96',
                feedback: 'The finding "A separate critic model, against self-correction" rules this out.',
            },
            {
                text: 'Test how your model fails on your own tools, test it with broken tool output, give it recovery hints, and try a separate critic model that flags tool-call errors.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the form in which the model makes the call.',
        seeLessonId: 'how-the-call-is-made',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howTheCallIsMade = {
    id: 'how-the-call-is-made',
    area: 'llm_apis',
    title: 'How the call is made',
    claimIds: ['llm_apis-11', 'llm_apis-131', 'llm_apis-92', 'llm_apis-12'],
    headings: {
        idea: 'Which Form Should the Call Take?',
        show: 'What Each Form of the Call Did',
        apply: 'Choosing the Form of the Call',
        close: 'Boss fight',
    },
    idea: 'Suppose that your app converts dates and units through a tool call on a small local model. The model thinks out loud before each call, then writes the call as JSON. It works, so the next step is to add a JSON Schema constraint on top, because more structure can only help. This lesson looks at the form of the call itself, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Free-form chain of thought was insufficient and sometimes counterproductive for function calling, while structured reasoning templates cut tool-use errors by 3 to 12 percent relative, in one 2025 study with models that the row does not name. Acting through executable code rather than JSON or text tool calls raised success by up to 20 percent, in 2024 tests of 17 LLMs that the row does not name. With tool calling and a JSON Schema constraint on together, several open-weight models stopped calling tools, in one 2026 study with models that the row does not name. LLM function calling on local 7B and 8B models added 200 to 800 ms per request and kept 100 percent schema adherence at temperature 0, in one 2026 study on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-812. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Free-form chain of thought, against a structured reasoning template', 'Free-form was insufficient and sometimes counterproductive; templates cut tool-use errors by 3 to 12 percent relative', 'One study, 2025, models not named'],
                ['Executable code, against JSON or text tool calls', 'Success up by up to 20 percent', '17 LLMs, 2024, not named'],
                ['Tool calling and a JSON Schema constraint together, against each alone', 'Several open-weight models stopped calling tools while staying schema-compliant', 'One study, 2026, open models not named'],
                ['LLM function calling on local models, against deterministic code', '200 to 800 ms more per request, with 100 percent schema adherence at temperature 0', 'One 2026 study, three named local models'],
            ],
            claimIds: ['llm_apis-11', 'llm_apis-131', 'llm_apis-92', 'llm_apis-12'],
        },
    },
    // QUIZ-812. From the reader's own case (the reasoning before the call), to the form of the call, to two features at once, to whether a model call is needed at all.
    findings: [
        {
            heading: 'Free-form chain of thought, against a structured reasoning template',
            text: 'Does it help to let the model think out loud before it calls a function? Free-form chain of thought is insufficient and sometimes counterproductive for function calling, while structured reasoning templates cut tool-use errors by 3 to 12 percent relative. One 2025 study found this across several open and closed model series, and the row does not name the models.',
            claimId: 'llm_apis-11',
            check: { statement: 'In one 2025 study, free-form chain of thought always improved function calling.', verdict: 'False' },
            badge: 'One study, 2025, models not named',
        },
        {
            heading: 'Executable code, against JSON or text tool calls',
            text: 'What form should the call itself take? Letting a model act through executable code rather than JSON or text tool calls raised success by up to 20 percent. Tests of 17 LLMs on API-Bank and a new benchmark in 2024 found this, and the row does not name the models.',
            claimId: 'llm_apis-131',
            check: { statement: 'In 2024 tests of 17 LLMs, JSON tool calls beat executable code on success.', verdict: 'False' },
            badge: '17 LLMs, 2024, not named',
        },
        {
            heading: 'Tool calling and a JSON Schema constraint together, against each alone',
            text: 'Can you turn on tool calling and a JSON Schema constraint at once? With both enabled together, several open-weight models stopped calling tools while staying schema-compliant, because the schema mask made the tool-call tokens unreachable. One 2026 study found this and reproduced it in a production agent across several open model families, and the row does not name the models. Each feature worked when tested alone.',
            claimId: 'llm_apis-92',
            check: { statement: 'In one 2026 study, open-weight models with both features on kept calling tools.', verdict: 'False' },
            badge: 'One study, 2026, open models not named',
        },
        {
            heading: 'LLM function calling on local models, against deterministic code',
            text: 'And when does a function call need a model at all? LLM function calling on local 7B and 8B models added 200 to 800 ms per request, 100 to 1,600 times the latency of deterministic code, while keeping 100 percent schema adherence at temperature 0. One controlled 2026 study found this on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B. The codebase shrank by about a third, so the cost is latency, not correctness.',
            claimId: 'llm_apis-12',
            check: { statement: 'In one 2026 study on local 7B and 8B models, function calling added 200 to 800 ms per request.', verdict: 'True' },
            badge: 'One 2026 study, three named local models',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Executable code in place of JSON or text tool calls: by up to how many percent did success rise?',
                min: 0, max: 50, low: 20, high: 20, unit: '%', claimId: 'llm_apis-131',
                reveal: 'Up to 20 percent, in 2024 tests of 17 LLMs that the row does not name.',
            },
            {
                question: 'LLM function calling on local 7B and 8B models: how many milliseconds did it add per request?',
                min: 0, max: 2000, low: 200, high: 800, unit: ' ms', claimId: 'llm_apis-12',
                reveal: '200 to 800 ms per request, in one 2026 study on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team sends every date conversion and unit change through an LLM function call on a local 7B model. The prompt asks the model to think freely before each call, and the calls go out as JSON. Next week the team plans to turn on a JSON Schema constraint as well as tool calling, because each worked in its own test. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the free-form thinking before each call, because more reasoning always helps function calling.',
                claimId: 'llm_apis-11',
                feedback: 'The finding "Free-form chain of thought, against a structured reasoning template" rules this out.',
            },
            {
                text: 'Keep the JSON tool calls, because executable code gives no gain in success.',
                claimId: 'llm_apis-131',
                feedback: 'The finding "Executable code, against JSON or text tool calls" rules this out.',
            },
            {
                text: 'Turn on the schema constraint with tool calling, because each feature worked when tested alone.',
                claimId: 'llm_apis-92',
                feedback: 'The finding "Tool calling and a JSON Schema constraint together, against each alone" rules this out.',
            },
            {
                text: 'Keep the date conversions on the model, because a function call adds no real latency over plain code.',
                claimId: 'llm_apis-12',
                feedback: 'The finding "LLM function calling on local models, against deterministic code" rules this out.',
            },
            {
                text: 'Use a structured reasoning template, try executable code as the form of the call, test tool calling and the schema constraint together before release, and keep deterministic work in plain code.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what a forced output format does to the quality of the answer.',
        seeLessonId: 'the-format-tax',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz812Lessons = [exports.gettingTheArgumentsRight, exports.whenAToolCallGoesWrong, exports.howTheCallIsMade];
// ---- QUIZ-813: lessons 7 to 9, Structured Output & Schemas. ----
exports.theFormatTax = {
    id: 'the-format-tax',
    area: 'llm_apis',
    title: 'The format tax',
    // QUIZ-813. No myth: the planned -82 row keys no question, so the citations do not carry it and the build reads it as an unknown claim.
    claimIds: ['llm_apis-14', 'llm_apis-16'],
    headings: {
        idea: 'What Does a Required Format Cost?',
        show: 'What the Format Cost',
        apply: 'Asking for a Format',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team wants clean JSON back from the model, so it puts a strict output format on a reasoning task. The parser is happy, the logs are tidy, and nobody checks the answers again, because a format is only a format. The team then moves the same setup to a smaller, cheaper model. This lesson looks at what a required output format costs in accuracy, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Requiring JSON or XML output lowered reasoning accuracy, and stricter format constraints lowered it more, on 2024 models of the GPT-3.5, Claude 3 and Gemini 1.5 generation and on open-weight models in 2026. The accuracy cost of structured output depended on model capacity in 2026: models with headroom absorbed it, and models near their limits lost up to 36 points.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-813. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A required JSON or XML format against free output', 'Reasoning accuracy fell, and stricter format constraints lowered it more', '2024 GPT-3.5, Claude 3, Gemini 1.5 generation, 2026 open-weight models'],
                ['Models near their limits against models with headroom', 'Models with headroom absorbed the cost, and models near their limits lost up to 36 points', '2026, Claude Haiku, GPT-4o-mini, Opus 4.7'],
            ],
            claimIds: ['llm_apis-14', 'llm_apis-16'],
        },
    },
    // QUIZ-813. From the reader's own case (a format on a reasoning task), to the models that pay the most for it.
    findings: [
        {
            heading: 'A required JSON or XML format against free output',
            text: 'Does a required format change the answer, or only its shape? Requiring JSON or XML output lowered reasoning accuracy, and stricter format constraints lowered it more. Tests found this on 2024 models of the GPT-3.5, Claude 3 and Gemini 1.5 generation, and on open-weight models in 2026 that the row does not name. Later work traces most of the cost to schema design and model capacity.',
            claimId: 'llm_apis-14',
            check: { statement: 'On 2024 models and 2026 open-weight models, stricter format constraints lowered reasoning accuracy more.', verdict: 'True' },
            badge: '2024 GPT-3.5, Claude 3, Gemini 1.5, 2026 open-weight',
        },
        {
            heading: 'Models near their limits against models with headroom',
            text: 'So does every model pay the same tax? The accuracy cost of structured output depends on model capacity: models with headroom absorb it, and models near their limits lose up to 36 points. Tests in 2026 found that Claude Haiku lost 36.2 points, mostly to truncation, and GPT-4o-mini lost 28 points. Opus 4.7 still lost 5.3 points on competition math.',
            claimId: 'llm_apis-16',
            check: { statement: 'In 2026, Opus 4.7 lost no accuracy to structured output on competition math.', verdict: 'False' },
            badge: '2026, Claude Haiku, GPT-4o-mini, Opus 4.7',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Structured output on models near their limits: up to how many points of accuracy did they lose?',
                min: 0, max: 60, low: 36, high: 36, unit: ' points', claimId: 'llm_apis-16',
                reveal: 'Up to 36 points, in 2026 tests, while models with headroom absorbed the cost.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team puts a strict JSON format on a reasoning task, because a format only changes the shape of the answer. The largest model lost little accuracy, so the team moves the same format to a small, cheap model that already runs near its limits on the task. Nobody compares the answers with and without the format. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the strict format with no check, because a required format cannot lower reasoning accuracy.',
                claimId: 'llm_apis-14',
                feedback: 'The finding "A required JSON or XML format against free output" rules this out.',
            },
            {
                text: 'Move the format to the small model as it is, because it costs the small model what it cost the large one.',
                claimId: 'llm_apis-16',
                feedback: 'The finding "Models near their limits against models with headroom" rules this out.',
            },
            {
                text: 'Compare the accuracy with and without the format on each model that you ship, and expect the largest cost on a model near its limits.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to recover the accuracy that the format costs.',
        seeLessonId: 'reason-first-format-second',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.reasonFirstFormatSecond = {
    id: 'reason-first-format-second',
    area: 'llm_apis',
    title: 'Reason first, format second',
    claimIds: ['llm_apis-15', 'llm_apis-58'],
    headings: {
        idea: 'Can You Get the Accuracy Back?',
        show: 'Which Side Lost Less',
        apply: 'Ordering Reasoning and Format',
        close: 'Boss fight',
    },
    idea: 'Suppose that your JSON schema puts the answer field first, because the parser only needs the answer. The model now commits to an answer before it writes a word of reasoning. Your open-weight model loses accuracy, and a colleague blames the constrained decoder and wants a new one. This lesson looks at how to get back the accuracy that structured output costs, and where the loss comes from, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'Letting the model reason before it formats recovered most of the accuracy that structured output cost, in five 2026 studies on open-weight and API models, including Claude Sonnet 4.6 and Opus 4.7. Most recent closed-weight API models showed little or no format tax, and in open-weight models most of the loss came from the format instruction in the prompt rather than from the decoder, in 2026 tests of six open-weight and four API models that the row does not name.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides under structured output. Which side lost less accuracy?',
            bins: ['The first side lost less', 'The second side lost less'],
            // QUIZ-813. The recap after the findings, one card for each finding, in their order. The -58 card takes its first clause (QUIZ-758-1).
            cards: [
                { label: 'Accuracy under structured output: the answer with no reasoning first, against reasoning before the format', bin: 1, result: 'Reasoning before the format recovered most of the accuracy, in five 2026 studies, including Claude Sonnet 4.6 and Opus 4.7.' },
                { label: 'Format tax: most recent closed-weight API models, against open-weight models', bin: 0, result: 'Most recent closed-weight API models showed little or no format tax, in 2026 tests of six open-weight and four API models that the row does not name.' },
            ],
        },
    },
    // QUIZ-813. From the fix that the reader can make in the schema, to where the loss is left and where it comes from.
    findings: [
        {
            heading: 'Reasoning before the format against an answer with no reasoning first',
            text: 'Can you keep the format and still get the accuracy back? Letting the model reason before it formats recovers most of the accuracy that structured output costs. The fix takes three forms: a reasoning field before the answer field, a free draft before constrained decoding, or a second formatting pass. Five 2026 studies found this on open-weight and API models, including Claude Sonnet 4.6 and Opus 4.7, and the row does not name the rest. A required reasoning field raised schema-only accuracy by 15 to 24 points where there was headroom.',
            claimId: 'llm_apis-15',
            check: { statement: 'In five 2026 studies, letting the model reason before it formats recovered most of the lost accuracy.', verdict: 'True' },
            badge: 'Five 2026 studies, Claude Sonnet 4.6, Opus 4.7',
        },
        {
            heading: 'Closed-weight API models against open-weight models, and the prompt against the decoder',
            text: 'Where is there a tax left to recover? Most recent closed-weight API models show little or no format tax, although Claude Haiku and GPT-4o-mini still lost points in the tests of the format tax lesson. In open-weight models, most of the loss comes from the format instruction in the prompt rather than from the decoder. Tests of six open-weight and four API models in 2026 found this, and the row does not name the models. Decoupling reasoning from formatting recovered most of the loss.',
            claimId: 'llm_apis-58',
            check: { statement: 'In 2026 tests, the decoder caused most of the format loss in open-weight models.', verdict: 'False' },
            badge: 'Six open-weight, four API models, 2026, not named',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your open-weight model fills a JSON schema whose answer field comes first, with no room for reasoning. It loses accuracy against free output on the same task. A colleague wants to replace the constrained decoder, because the decoder must cause the loss. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the answer field first with no reasoning, because the order of reasoning and format does not change accuracy.',
                claimId: 'llm_apis-15',
                feedback: 'The finding "Reasoning before the format against an answer with no reasoning first" rules this out.',
            },
            {
                text: 'Replace the constrained decoder, because in an open-weight model the decoder causes most of the loss.',
                claimId: 'llm_apis-58',
                feedback: 'The finding "Closed-weight API models against open-weight models, and the prompt against the decoder" rules this out.',
            },
            {
                text: 'Put a reasoning field before the answer field, or let the model draft freely and format in a second pass, then measure the accuracy again.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how the effect of one format changes from one model to another.',
        seeLessonId: 'the-same-format-on-another-model',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.theSameFormatOnAnotherModel = {
    id: 'the-same-format-on-another-model',
    area: 'llm_apis',
    title: 'The same format on another model',
    claimIds: ['llm_apis-17', 'llm_apis-18', 'llm_apis-23'],
    headings: {
        idea: 'Does a Format Travel Between Models?',
        show: 'What the Format Did on Each Model',
        apply: 'Moving a Format to Another Model',
        close: 'Boss fight',
    },
    idea: 'Suppose that structured output raised your score on one model, so you keep the same JSON format when you move to a new model. The prompt also carries an expert persona and a line that says the task is urgent, and each of those was harmless when you tried it alone. The before-and-after score looked good the first time, so the move looks safe. This lesson looks at what the same format does on another model, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Structured output raised Gemini 2.5 Pro from 53 to 66 percent all-correct and cut GPT-5-Thinking from 76 to 53 percent on 100 radiology cases. On GPT-4o, causal analysis found no causal effect of structured output in 43 of 48 scenarios, where coarse metrics had reported positive, negative or neutral effects, in one 2025 study. JSON output, an expert persona and urgency wording together cut pass@1 by up to 12.2 points beyond the additive prediction on GPT-4o-mini, on HumanEval+ in 2026.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-813. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Structured output on Gemini 2.5 Pro against GPT-5-Thinking', 'Gemini 2.5 Pro rose from 53 to 66 percent all-correct, and GPT-5-Thinking fell from 76 to 53 percent', '100 radiology cases'],
                ['Causal analysis against coarse metrics on GPT-4o', 'No causal effect of structured output in 43 of 48 scenarios on GPT-4o', 'One study, 2025, GPT-4o'],
                ['JSON output with a persona and urgency against each one alone', 'Pass@1 fell by up to 12.2 points beyond the additive prediction on GPT-4o-mini', 'HumanEval+, 2026, GPT-4o-mini'],
            ],
            claimIds: ['llm_apis-17', 'llm_apis-18', 'llm_apis-23'],
        },
    },
    // QUIZ-813. From the reader's own case (one format on two models), to whether the measured effect was real, to the format combined with other constraints.
    findings: [
        {
            heading: 'Structured output on Gemini 2.5 Pro against GPT-5-Thinking',
            text: 'Does a format that helps one model help the next one? The effect of structured output is model-specific and can reverse between models on one task. On 100 radiology cases, it raised Gemini 2.5 Pro from 53 to 66 percent all-correct and cut GPT-5-Thinking from 76 to 53 percent. A 22,140-run factorial study also found effects that differ by model: o3-mini improved under structure, and the GPT-4o family degraded.',
            claimId: 'llm_apis-17',
            check: { statement: 'On 100 radiology cases, structured output raised both Gemini 2.5 Pro and GPT-5-Thinking.', verdict: 'False' },
            badge: 'Gemini 2.5 Pro, GPT-5-Thinking, 100 radiology cases',
        },
        {
            heading: 'Causal analysis against coarse metrics on GPT-4o',
            text: 'So was the change in your before-and-after score caused by the format? On GPT-4o, causal analysis found no causal effect of structured output in 43 of 48 scenarios, where coarse metrics had reported positive, negative or neutral effects. One 2025 study found this across eight reasoning tasks. In the same study, OpenAI o3 was more resilient to output format than GPT-4o and GPT-4.1.',
            claimId: 'llm_apis-18',
            check: { statement: 'In one 2025 study on GPT-4o, causal analysis found a causal effect of structured output in most scenarios.', verdict: 'False' },
            badge: 'One study, 2025, GPT-4o',
        },
        {
            heading: 'JSON output with a persona and urgency against each one alone',
            text: 'What about the other lines in the prompt? Prompt constraints that are harmless alone can combine: JSON output, an expert persona and urgency wording together cut pass@1 by up to 12.2 points beyond the additive prediction on GPT-4o-mini. Tests on HumanEval+ in 2026 found this. The GPT-4.1 family was largely resistant, so the effect depends on the model family.',
            claimId: 'llm_apis-23',
            check: { statement: 'In 2026 on HumanEval+, the GPT-4.1 family was largely resistant to the combined constraints.', verdict: 'True' },
            badge: 'HumanEval+, 2026, GPT-4o-mini',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Structured output on GPT-5-Thinking, on 100 radiology cases: from 76 percent all-correct down to what?',
                min: 0, max: 100, low: 53, high: 53, unit: '%', claimId: 'llm_apis-17',
                reveal: '53 percent, while the same format raised Gemini 2.5 Pro from 53 to 66 percent.',
            },
            {
                question: 'Causal analysis of structured output on GPT-4o: in how many of 48 scenarios did it find no causal effect?',
                min: 0, max: 48, low: 43, high: 43, unit: ' scenarios', claimId: 'llm_apis-18',
                reveal: '43 of 48, in one 2025 study, where coarse metrics had reported positive, negative or neutral effects.',
            },
            {
                question: 'JSON output, an expert persona and urgency wording together on GPT-4o-mini: by up to how many points did pass@1 fall beyond the additive prediction?',
                min: 0, max: 30, low: 12.2, high: 12.2, unit: ' points', claimId: 'llm_apis-23',
                reveal: 'Up to 12.2 points, on HumanEval+ in 2026.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Structured output raised the before-and-after score of your current model, so the team keeps the same JSON format on a new model. The prompt also carries an expert persona and urgency wording, and each one was harmless alone. The team plans to ship on the new model with no new test. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the format on the new model with no test, because a format that helped one model helps the next one.',
                claimId: 'llm_apis-17',
                feedback: 'The finding "Structured output on Gemini 2.5 Pro against GPT-5-Thinking" rules this out.',
            },
            {
                text: 'Credit the format with the gain, because the before-and-after score went up when it was added.',
                claimId: 'llm_apis-18',
                feedback: 'The finding "Causal analysis against coarse metrics on GPT-4o" rules this out.',
            },
            {
                text: 'Keep the persona and the urgency wording beside the format, because each one was harmless alone.',
                claimId: 'llm_apis-23',
                feedback: 'The finding "JSON output with a persona and urgency against each one alone" rules this out.',
            },
            {
                text: 'Test the format on the new model with the full prompt as it runs, and look past one before-and-after score before you credit the format.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover output that passes its schema and is still wrong.',
        seeLessonId: 'a-valid-output-can-be-wrong',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz813Lessons = [exports.theFormatTax, exports.reasonFirstFormatSecond, exports.theSameFormatOnAnotherModel];
// ---- QUIZ-814: lessons 10 to 12, Structured Output & Schemas. ----
exports.aValidOutputCanBeWrong = {
    id: 'a-valid-output-can-be-wrong',
    area: 'llm_apis',
    title: 'A valid output can be wrong',
    claimIds: ['llm_apis-19', 'llm_apis-22', 'llm_apis-20'],
    headings: {
        idea: 'Is a Valid Output a Right Output?',
        show: 'What Validity Hid',
        apply: 'Checking Structured Output',
        close: 'Boss fight',
    },
    idea: 'Suppose that your pipeline asks a small model for a nested JSON answer, and every output now passes the schema check. The dashboard turns green, and the team celebrates. But the schema check asks only whether the shape fits, not whether the answer is right. This lesson looks at what a valid output can still get wrong, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'Hard schema decoding on sub-3B models raised schema validity from 61.5 to 100 percent while answer accuracy fell from 19.7 to 11.0 percent, on Qwen2.5-0.5B, Qwen2.5-1.5B and SmolLM2-1.7B in 2026, and a 1B model in a second study. As nested output grew more complex, models put correct values in the wrong place before they got values wrong: DeepSeek-V4-Flash misplaced 35 percent of recalled values at the highest complexity, in 2026 tests of six models from 7B to frontier. In the same tests, Qwen2.5-7B misplaced 74 percent.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-814. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Schema validity against answer accuracy under hard schema decoding', 'Validity rose from 61.5 to 100 percent while accuracy fell from 19.7 to 11.0 percent', 'Qwen2.5-0.5B, Qwen2.5-1.5B, SmolLM2-1.7B, 2026'],
                ['Values in the wrong place against wrong values in nested output', 'Misplaced values came first: 35 percent for DeepSeek-V4-Flash at the highest complexity, 74 percent for Qwen2.5-7B', '2026 tests of six models, 7B to frontier'],
            ],
            claimIds: ['llm_apis-19', 'llm_apis-22'],
        },
    },
    // QUIZ-814. From the reader's own case (a check that passes), to where the wrong values hide inside a valid structure.
    findings: [
        {
            heading: 'Schema validity against answer accuracy under hard decoding',
            text: 'What happens to the answers when hard schema decoding makes every output valid? On sub-3B models, schema validity rose from 61.5 to 100 percent while answer accuracy fell from 19.7 to 11.0 percent. Tests of Qwen2.5-0.5B, Qwen2.5-1.5B and SmolLM2-1.7B in 2026 found this, and a second study found it on a 1B model. Frontier models were not measured this way.',
            claimId: 'llm_apis-19',
            check: { statement: 'In 2026 tests of sub-3B models, hard schema decoding raised answer accuracy along with schema validity.', verdict: 'False' },
            badge: 'Sub-3B Qwen2.5 and SmolLM2 models, 2026',
            withMyth: true,
        },
        {
            heading: 'Values in the wrong place against wrong values in nested output',
            text: 'So where does a valid output go wrong? As nested output grows more complex, models put correct values in the wrong place before they get values wrong. At the highest complexity, DeepSeek-V4-Flash misplaced 35 percent of the values that it recalled. In the same tests, Qwen2.5-7B misplaced 74 percent. 2026 tests of six models from 7B to frontier found this, and the row names only these two models.',
            claimId: 'llm_apis-22',
            check: { statement: 'In 2026 tests of six models, models got nested values wrong before they put values in the wrong place.', verdict: 'False' },
            badge: '2026 tests of six models, 7B to frontier',
        },
    ],
    myth: {
        claimId: 'llm_apis-20',
        heading: 'The myth of the valid output',
        text: 'The belief goes like this: an output that validates against its schema is a correct output. We searched the research for this belief and found it contradicted. The source names this as the usual engineering assumption. Under hard decoding, wrong but schema-valid outputs rose from 49.5 to 88.9 percent, and models misplace correct values inside valid structures.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Hard schema decoding on sub-3B models took schema validity to 100 percent: what did answer accuracy fall to, from 19.7 percent?',
                min: 0, max: 40, low: 11, high: 11, unit: '%', claimId: 'llm_apis-19',
                reveal: '11.0 percent, on Qwen2.5-0.5B, Qwen2.5-1.5B and SmolLM2-1.7B in 2026.',
            },
            {
                question: 'Nested output at the highest complexity: what share of its recalled values did DeepSeek-V4-Flash put in the wrong place?',
                min: 0, max: 100, low: 35, high: 35, unit: '%', claimId: 'llm_apis-22',
                reveal: '35 percent, in 2026 tests of six models from 7B to frontier.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your pipeline runs a small open model, under 3B parameters, with hard schema decoding, and it returns a deeply nested JSON answer. The only test checks that each output validates against the schema, and every output now passes. A colleague adds a check that each expected value appears somewhere in the output. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ship it on the schema check alone, because hard schema decoding makes the answers right as well as valid.',
                claimId: 'llm_apis-19',
                feedback: 'The finding "Schema validity against answer accuracy under hard decoding" rules this out.',
            },
            {
                text: 'Ship it with the colleague\'s check, because a value that appears somewhere in the nested output is in the right place.',
                claimId: 'llm_apis-22',
                feedback: 'The finding "Values in the wrong place against wrong values in nested output" rules this out.',
            },
            {
                text: 'Check each value and the place where it sits in the structure, and measure answer accuracy with and without hard decoding on your own model.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what constrained decoding fixes and what it does not.',
        seeLessonId: 'what-constrained-decoding-fixes',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatConstrainedDecodingFixes = {
    id: 'what-constrained-decoding-fixes',
    area: 'llm_apis',
    title: 'What constrained decoding fixes',
    claimIds: ['llm_apis-51', 'llm_apis-52', 'llm_apis-50', 'llm_apis-59'],
    headings: {
        idea: 'What Does Constrained Decoding Fix?',
        show: 'Which Side Did Better',
        apply: 'Turning On Constrained Decoding',
        close: 'Boss fight',
    },
    idea: 'Suppose that your model returns broken JSON now and then, and a library offers constrained decoding: the model can only emit tokens that fit the grammar. One flag, and the parse errors can stop. It is tempting to think that the answers get better too. This lesson looks at what constrained decoding fixes and what it does not, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Constrained decoding took schema validity to 100 percent on small models but did not reliably raise semantic accuracy, in three 2026 studies on 0.5B to 8B open models. It rescued type-coercion failures but not instruction-semantic failures, in five 0.6B to 4B models in 2026. It helped base models and degraded instruction-tuned models on generation tasks, in 11 models in 2025. Plain JSON generation was more accurate than constrained-decoding JSON, in one 2026 benchmark on several open models. The rows do not name every model.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares constrained decoding with output that has no constraint. Which side did better?',
            bins: ['Constrained decoding did better', 'Without the constraint did better'],
            // QUIZ-814. The recap after the findings, one card for each finding, in their order. Each row with two directions gets one card, for its first clause (QUIZ-758-1).
            cards: [
                { label: 'Schema validity on 0.5B to 8B open models: constrained decoding, against no constraint', bin: 0, result: 'Constrained decoding took schema validity to 100 percent, but did not reliably raise semantic accuracy, in three 2026 studies.' },
                { label: 'Type-coercion failures on 0.6B to 4B models: constrained decoding, against no constraint', bin: 0, result: 'Constrained decoding rescued type-coercion failures, but not instruction-semantic failures, in 2026 tests of five models, not named.' },
                { label: 'Generation tasks on base models: constrained decoding, against no constraint', bin: 0, result: 'It helped base models, but degraded instruction-tuned models, in 11 models in 2025, not named.' },
                { label: 'Accuracy on open models: constrained-decoding JSON, against plain JSON generation', bin: 1, result: 'Plain JSON generation was more accurate, in one 2026 benchmark, models not named.' },
            ],
        },
    },
    // QUIZ-814. From the reader's own case (validity on a small model), to which failures it rescues, to which models it helps, to the cost against plain JSON.
    findings: [
        {
            heading: 'Schema validity against semantic accuracy on small models',
            text: 'What does constrained decoding give a small model? It takes schema validity to 100 percent, but it does not reliably raise semantic accuracy, and it can lower accuracy for smaller models and complex grammars. Three 2026 studies on 0.5B to 8B open models found this, including Qwen2.5 and SmolLM2 models and 11 on-device models that the row does not name. Frontier API models were not measured this way.',
            claimId: 'llm_apis-51',
            check: { statement: 'In three 2026 studies on 0.5B to 8B open models, constrained decoding reliably raised semantic accuracy.', verdict: 'False' },
            badge: 'Three 2026 studies, Qwen2.5, SmolLM2, on-device models',
        },
        {
            heading: 'Type-coercion failures against instruction-semantic failures',
            text: 'Which failures does the constraint rescue? Constrained decoding rescues type-coercion failures, but not instruction-semantic failures, such as a wrong multi-step function call. Tests of five 0.6B to 4B models from three families found this on 14 tasks in 2026, with Outlines and XGrammar, and the row does not name the models.',
            claimId: 'llm_apis-52',
            check: { statement: 'In 2026 tests of five small models, constrained decoding rescued wrong multi-step function calls.', verdict: 'False' },
            badge: 'Five 0.6B to 4B models, 2026, not named',
        },
        {
            heading: 'Base models against instruction-tuned models on generation tasks',
            text: 'Does the constraint help every model the same way? Constrained decoding helped base models and degraded instruction-tuned models on generation tasks, while classification tasks stayed stable. Tests of 11 models across several benchmarks in 2025 found this, and the row does not name the models. The constrained models also gained more from added few-shot examples than the unconstrained ones.',
            claimId: 'llm_apis-50',
            check: { statement: 'In 2025 tests of 11 models, constrained decoding degraded instruction-tuned models on generation tasks.', verdict: 'True' },
            badge: '11 models, 2025, not named',
        },
        {
            heading: 'Plain JSON generation against constrained-decoding JSON',
            text: 'And how does constrained JSON compare with JSON that the model writes freely? Plain JSON generation was more accurate than constrained-decoding JSON, which used the fewest tokens. One 2026 benchmark on several open models found this, with significant degradation for some models under the constraint. The row does not name the models.',
            claimId: 'llm_apis-59',
            check: { statement: 'In one 2026 benchmark on open models, constrained-decoding JSON was more accurate than plain JSON generation.', verdict: 'False' },
            badge: 'One 2026 benchmark, open models not named',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your service runs a small instruction-tuned open model, under 8B parameters, on a generation task that writes multi-step function calls as JSON. The JSON breaks now and then, so a colleague wants to turn on constrained decoding for every call. The colleague expects the change to make the answers more accurate too. What do you do?',
        hook: true,
        options: [
            {
                text: 'Turn it on to raise the accuracy of the answers, because every output then fits the schema.',
                claimId: 'llm_apis-51',
                feedback: 'The finding "Schema validity against semantic accuracy on small models" rules this out.',
            },
            {
                text: 'Turn it on to fix the wrong multi-step function calls as well as the type errors.',
                claimId: 'llm_apis-52',
                feedback: 'The finding "Type-coercion failures against instruction-semantic failures" rules this out.',
            },
            {
                text: 'Turn it on for the instruction-tuned model\'s generation task, because the constraint helps every kind of model.',
                claimId: 'llm_apis-50',
                feedback: 'The finding "Base models against instruction-tuned models on generation tasks" rules this out.',
            },
            {
                text: 'Pick constrained-decoding JSON over plain JSON for the most accurate answers, because it also uses the fewest tokens.',
                claimId: 'llm_apis-59',
                feedback: 'The finding "Plain JSON generation against constrained-decoding JSON" rules this out.',
            },
            {
                text: 'Measure answer accuracy with and without the constraint on your own model and task, and check each function call for what it does, not only for its types.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how the wording of the schema itself acts on the model.',
        seeLessonId: 'the-schema-is-a-prompt-too',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.theSchemaIsAPromptToo = {
    id: 'the-schema-is-a-prompt-too',
    area: 'llm_apis',
    title: 'The schema is a prompt too',
    claimIds: ['llm_apis-21', 'llm_apis-56', 'llm_apis-130'],
    headings: {
        idea: 'Does the Model Read the Schema?',
        show: 'What Each Schema Change Did',
        apply: 'Writing the Schema',
        close: 'Boss fight',
    },
    idea: 'Suppose that your JSON schema came straight from the database: terse keys, and field descriptions that someone wrote a year ago. The prompt carries the instructions, so the schema only sets the shape, right? Nobody reviews the schema the way that they review the prompt. This lesson looks at what the words in a schema do to the answers, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'When schema field descriptions conflicted with the prompt, accuracy fell by 5 to 45 points, and Claude Haiku 4.5 fell from 52.5 to 7 percent, in one 2026 study of ten configurations from two vendors, including GPT-4.1, GPT-5.4 and GPT-5.5. Changing only the wording of schema keys changed accuracy under constrained decoding, upward for some models and downward for others, in 2026 tests of seven models that the row does not name. Rewriting a JSON schema so that a model can read it raised extraction accuracy by up to 64.7 percent and cut extraction errors by 92 percent within the first retry, in one 2025 industry study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-814. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Field descriptions that conflict with the prompt against ones that agree', 'Accuracy fell by 5 to 45 points, Claude Haiku 4.5 from 52.5 to 7 percent', 'One study, 2026, ten configurations, GPT-4.1, GPT-5.4, GPT-5.5'],
                ['One wording of the schema keys against another', 'Accuracy changed under constrained decoding, up for some models and down for others', 'Seven models, 2026, not named'],
                ['A schema rewritten for the model against the original', 'Extraction accuracy up by up to 64.7 percent, and errors cut by 92 percent within the first retry', 'One industry study, 2025, models not named'],
            ],
            claimIds: ['llm_apis-21', 'llm_apis-56', 'llm_apis-130'],
        },
    },
    // QUIZ-814. From the reader's own case (old field descriptions), to the smallest change (key wording), to the largest effect (a full rewrite).
    findings: [
        {
            heading: 'Field descriptions that conflict with the prompt against ones that agree',
            text: 'Does the model read the field descriptions in a schema? Schema field descriptions act as a second instruction channel: when they conflicted with the prompt, accuracy fell by 5 to 45 points, and Claude Haiku 4.5 fell from 52.5 to 7 percent. One 2026 study found this across ten configurations from two vendors. The row names Claude Haiku 4.5, GPT-4.1, GPT-5.4 and GPT-5.5, and does not name the rest.',
            claimId: 'llm_apis-21',
            check: { statement: 'In one 2026 study, field descriptions that conflicted with the prompt left accuracy unchanged.', verdict: 'False' },
            badge: 'One 2026 study, ten configurations, two vendors',
        },
        {
            heading: 'One wording of the schema keys against another',
            text: 'What if you change only the names of the keys? Changing only the wording of schema keys changed accuracy under constrained decoding, upward for some models and downward for others. Tests of seven models on GSM8K and Math500 in 2026 found this, with a stronger effect on GSM8K, and the row does not name the models. This agrees with the finding on field descriptions.',
            claimId: 'llm_apis-56',
            check: { statement: 'In 2026 tests of seven models, changing only the schema key wording changed accuracy under constrained decoding.', verdict: 'True' },
            badge: 'Seven models, 2026, not named',
        },
        {
            heading: 'A schema rewritten for the model against the original',
            text: 'And what does a full rewrite of the schema buy? Rewriting a JSON schema so that a model can read it raised extraction accuracy by up to 64.7 percent, and cut extraction errors by 92 percent within the first retry. One 2025 industry study found this on SGD, SWDE and internal retail data across several models, and the row does not name the models.',
            claimId: 'llm_apis-130',
            check: { statement: 'In one 2025 industry study, rewriting a schema for the model raised extraction accuracy by up to 64.7 percent.', verdict: 'True' },
            badge: 'One 2025 industry study, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Schema field descriptions that conflicted with the prompt: by how many points did accuracy fall?',
                min: 0, max: 60, low: 5, high: 45, unit: ' points', claimId: 'llm_apis-21',
                reveal: 'By 5 to 45 points, in one 2026 study of ten configurations from two vendors.',
            },
            {
                question: 'A JSON schema rewritten so that a model can read it: by up to how many percent did extraction accuracy rise?',
                min: 0, max: 100, low: 64.7, high: 64.7, unit: '%', claimId: 'llm_apis-130',
                reveal: 'By up to 64.7 percent, in one 2025 industry study.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your extraction service uses a JSON schema copied from the database, with terse keys, and its field descriptions now contradict the prompt. A teammate wants to rename the keys to match the team style. Another says that the schema only sets the shape, so the words in it do not matter. What do you do?',
        hook: true,
        options: [
            {
                text: 'Leave the old field descriptions as they are, because the model takes its instructions from the prompt only.',
                claimId: 'llm_apis-21',
                feedback: 'The finding "Field descriptions that conflict with the prompt against ones that agree" rules this out.',
            },
            {
                text: 'Rename the keys freely, because the wording of the keys does not change accuracy under constrained decoding.',
                claimId: 'llm_apis-56',
                feedback: 'The finding "One wording of the schema keys against another" rules this out.',
            },
            {
                text: 'Keep the schema exactly as the database defines it, because the way a schema reads does not change extraction accuracy.',
                claimId: 'llm_apis-130',
                feedback: 'The finding "A schema rewritten for the model against the original" rules this out.',
            },
            {
                text: 'Review the schema as part of the prompt: make the field descriptions agree with the prompt, rewrite the schema so that the model can read it, and test each key rename on your own model.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to pick an output format.',
        seeLessonId: 'picking-an-output-format',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz814Lessons = [exports.aValidOutputCanBeWrong, exports.whatConstrainedDecodingFixes, exports.theSchemaIsAPromptToo];
// ---- QUIZ-815: lessons 13 to 15, Structured Output & Schemas and Caching & Reuse. ----
exports.pickingAnOutputFormat = {
    id: 'picking-an-output-format',
    area: 'llm_apis',
    title: 'Picking an output format',
    claimIds: ['llm_apis-53', 'llm_apis-57', 'llm_apis-55'],
    headings: {
        idea: 'Which Output Format Should You Ask For?',
        show: 'What Each Format Choice Did',
        apply: 'Picking the Format',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team asks a small model to solve word problems and to return each answer in a strict JSON contract, with no format prompt. Your spot checks show the right answers, so you assume that the output works too. A second job pulls flat rows out of documents, and it returns JSON as well, because JSON is the format that everyone knows. This lesson looks at what the output format does to an answer that is otherwise right, in studies from 2024 and 2026.',
    show: {
        illustrative: false,
        alt: 'With no format prompt, 7B to 9B models scored 0 percent on a strict JSON contract while solving up to 85 percent of the math, and GPT-4o failed by wrapping the JSON in a markdown fence, in one 2026 study of 7B to 9B models that the row does not name. Format-following success varied widely by output shape, and lists and composite objects failed most, with success from 0 to 100 percent across tasks, in 2024 tests of Gemini 1.5 Pro and a 4-bit Llama 3 8B. CSV and TSV did well on flat tabular extraction, while validated or constrained JSON suited tasks that need schema compliance, in one 2026 study, with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-815. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A correct answer against a usable one', 'With no format prompt, 7B to 9B models scored 0 percent on a strict JSON contract, and GPT-4o wrapped the JSON in a markdown fence', 'One study, 2026, GPT-4o, others not named'],
                ['Lists and composite objects against other output shapes', 'Lists and composite objects failed most, with success from 0 to 100 percent across tasks', 'Gemini 1.5 Pro and 4-bit Llama 3 8B, 2024'],
                ['CSV and TSV against JSON for flat tables', 'CSV and TSV did well on flat tabular extraction, and validated or constrained JSON suited tasks that need schema compliance', 'One study, 2026, models not named'],
            ],
            claimIds: ['llm_apis-53', 'llm_apis-57', 'llm_apis-55'],
        },
    },
    // QUIZ-815. From the reader's own case (a right answer in the wrong form), to the shapes that fail, to the choice of format.
    findings: [
        {
            heading: 'A correct answer against a usable one',
            text: 'Is a correct answer enough? A correct answer can be unusable. With no format prompt, 7B to 9B models scored 0 percent on a strict JSON contract while solving up to 85 percent of the math, and GPT-4o failed by wrapping the JSON in a markdown fence. One 2026 study on GSM8K and MATH found this, and the row names GPT-4o but not the 7B to 9B models.',
            claimId: 'llm_apis-53',
            check: { statement: 'In one 2026 study, 7B to 9B models with no format prompt scored 0 percent on a strict JSON contract.', verdict: 'True' },
            badge: 'One study, 2026, GPT-4o, others not named',
            aside: {
                heading: 'What a format prompt did',
                text: 'In the same 2026 study, an optimized system prompt reached 84 to 87 percent output accuracy. The row does not say which models reached that figure.',
            },
        },
        {
            heading: 'Lists and composite objects against other output shapes',
            text: 'Does one output shape follow its format as well as another? Format-following success varies widely by output shape: lists and composite objects failed most, with success from 0 to 100 percent across tasks. Tests of Gemini 1.5 Pro and a 4-bit Llama 3 8B in 2024 found this. Over 24 experiments, the average was 82.55 percent.',
            claimId: 'llm_apis-57',
            check: { statement: 'In 2024 tests of Gemini 1.5 Pro and a 4-bit Llama 3 8B, lists and composite objects failed least.', verdict: 'False' },
            badge: 'Gemini 1.5 Pro, 4-bit Llama 3 8B, 2024',
        },
        {
            heading: 'CSV and TSV against JSON for flat tables',
            text: 'So which format should the answer come in? JSON is not always the most efficient output format: CSV and TSV did well on flat tabular extraction, while validated or constrained JSON suited tasks that need schema compliance. One 2026 study found this on local open models and commercial lightweight models, and it measured correctness, latency and tokens. The row does not name the models.',
            claimId: 'llm_apis-55',
            check: { statement: 'In one 2026 study, models not named, JSON was always the most efficient output format.', verdict: 'False' },
            badge: 'One study, 2026, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'With no format prompt, 7B to 9B models faced a strict JSON contract on math problems: what did they score on the contract?',
                min: 0, max: 100, low: 0, high: 0, unit: '%', claimId: 'llm_apis-53',
                reveal: '0 percent, while they solved up to 85 percent of the math, in one 2026 study, with models that the row does not name.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team runs a 7B model with no format prompt, and it must return each math answer in a strict JSON contract. Your spot checks only look at whether the answer is right. The output holds lists inside objects, and a second job extracts flat tables in JSON too. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ship it, because the model gets the answers right, so the JSON contract takes care of itself.',
                claimId: 'llm_apis-53',
                feedback: 'The finding "A correct answer against a usable one" rules this out.',
            },
            {
                text: 'Test one output shape only, because a list or a composite object follows the format as well as any other shape.',
                claimId: 'llm_apis-57',
                feedback: 'The finding "Lists and composite objects against other output shapes" rules this out.',
            },
            {
                text: 'Keep JSON for the flat tables too, because JSON is always the most efficient output format.',
                claimId: 'llm_apis-55',
                feedback: 'The finding "CSV and TSV against JSON for flat tables" rules this out.',
            },
            {
                text: 'Add a format prompt, parse every output against the contract, test each output shape that you use, and try CSV or TSV for flat tables while you keep validated JSON where the schema matters.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the latency of constrained decoding or the repair of incomplete JSON.',
        seeLessonId: 'the-speed-and-repair-of-structured-output',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.theSpeedAndRepairOfStructuredOutput = {
    id: 'the-speed-and-repair-of-structured-output',
    area: 'llm_apis',
    title: 'The speed and repair of structured output',
    claimIds: ['llm_apis-54', 'llm_apis-129', 'llm_apis-127'],
    headings: {
        idea: 'What Does Structured Output Cost in Time?',
        show: 'What Each Engine and Fix Did',
        apply: 'Serving Structured Output',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team serves a 7B model on its own machines and turns on constrained decoding, so that every answer fits the schema. The answers now arrive slowly, and somebody says that constrained decoding is always slow, so it must go. Some generations also stop early and leave half a JSON object, and the code calls the model again each time. This lesson looks at what structured output costs in time, and how an output that stops early gets repaired, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Constrained decoding added 3.6 to 8.2 times the latency of unconstrained generation on 7B to 9B models, in one 2026 study with local serving, with models that the row does not name. Optimized grammar engines brought the overhead of constrained decoding near zero in end-to-end serving, in two 2024 and 2025 engine studies, with models that the row does not name. A generation that stopped early often left incomplete JSON, and simple deterministic repair rules reached 100 percent parse success at sub-millisecond cost, in one 2026 study, with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-815. The recap after the findings, in their order. -54 and -129 point in opposite directions, so the table draws no bars (log entry 253).
            rows: [
                ['Constrained decoding against unconstrained generation on local serving', 'Added 3.6 to 8.2 times the latency on 7B to 9B models', 'One study, 2026, 7B to 9B, not named'],
                ['An optimized grammar engine against unoptimized local serving', 'Optimized grammar engines brought the overhead near zero in end-to-end serving', 'Two studies, 2024 and 2025, models not named'],
                ['Repair rules against an incomplete JSON output', 'Simple deterministic repair rules reached 100 percent parse success at sub-millisecond cost', 'One study, 2026, models not named'],
            ],
            claimIds: ['llm_apis-54', 'llm_apis-129', 'llm_apis-127'],
        },
    },
    // QUIZ-815. From the reader's own case (a slow local engine), to the engine that removes the cost, to the fix for an output that breaks.
    findings: [
        {
            heading: 'Constrained decoding against unconstrained generation on local serving',
            text: 'How much time does constrained decoding add? Constrained decoding added 3.6 to 8.2 times the latency of unconstrained generation on 7B to 9B models. One 2026 study found this with local serving, and the row does not name the models. The study did not time provider-hosted structured output.',
            claimId: 'llm_apis-54',
            check: { statement: 'In one 2026 study with local serving, constrained decoding added 3.6 to 8.2 times the latency.', verdict: 'True' },
            badge: 'One study, 2026, 7B to 9B, not named',
        },
        {
            heading: 'An optimized grammar engine against unoptimized local serving',
            text: 'Is that slowdown a property of constrained decoding itself? The overhead of constrained decoding depends on the engine: optimized grammar engines brought it near zero in end-to-end serving. Two engine studies from 2024 and 2025 found this, with up to 100 times faster grammar execution and 40 percent lower time per output token. The row does not name the models, and it sets this against the unoptimized local serving of the first finding.',
            claimId: 'llm_apis-129',
            check: { statement: 'In two 2024 and 2025 engine studies, optimized grammar engines left constrained decoding overhead unchanged.', verdict: 'False' },
            badge: 'Two studies, 2024 and 2025, models not named',
        },
        {
            heading: 'Repair rules against an incomplete JSON output',
            text: 'What happens when a generation stops early? It often leaves incomplete JSON, and simple deterministic repair rules reached 100 percent parse success at sub-millisecond cost. One 2026 study of early-exit decoding in an educational feedback service found this. The row does not name the models.',
            claimId: 'llm_apis-127',
            check: { statement: 'In one 2026 study, simple deterministic repair rules reached 100 percent parse success on incomplete JSON.', verdict: 'True' },
            badge: 'One study, 2026, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Constrained decoding on 7B to 9B models with local serving: how many times the latency of unconstrained generation did it add?',
                min: 1, max: 10, low: 3.6, high: 8.2, unit: ' times', claimId: 'llm_apis-54',
                reveal: '3.6 to 8.2 times, in one 2026 study, with models that the row does not name.',
            },
            {
                question: 'Simple deterministic repair rules on the incomplete JSON of generations that stopped early: what parse success did they reach?',
                min: 0, max: 100, low: 100, high: 100, unit: '%', claimId: 'llm_apis-127',
                reveal: '100 percent, at sub-millisecond cost, in one 2026 study.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team plans to serve a 7B model on an unoptimized local engine with constrained decoding, and nobody timed it before the launch. A colleague says that constrained decoding is slow on every engine, so it must go. Some generations stop early and leave incomplete JSON, and the code calls the model again each time. What do you do?',
        hook: true,
        options: [
            {
                text: 'Treat constrained decoding as free, and skip a timing of it on your own serving.',
                claimId: 'llm_apis-54',
                feedback: 'The finding "Constrained decoding against unconstrained generation on local serving" rules this out.',
            },
            {
                text: 'Drop constrained decoding everywhere, because its overhead is the same on every engine.',
                claimId: 'llm_apis-129',
                feedback: 'The finding "An optimized grammar engine against unoptimized local serving" rules this out.',
            },
            {
                text: 'Call the model again for each incomplete JSON output, because an incomplete JSON output cannot be repaired.',
                claimId: 'llm_apis-127',
                feedback: 'The finding "Repair rules against an incomplete JSON output" rules this out.',
            },
            {
                text: 'Time constrained decoding on your own serving, try an optimized grammar engine before you drop it, and run deterministic repair rules on incomplete JSON before you call the model again.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a provider caches the prompt of a call.',
        seeLessonId: 'prompt-caching-at-the-provider',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.promptCachingAtTheProvider = {
    id: 'prompt-caching-at-the-provider',
    area: 'llm_apis',
    title: 'Prompt caching at the provider',
    claimIds: ['llm_apis-35', 'llm_apis-36', 'llm_apis-37'],
    headings: {
        idea: 'Does Prompt Caching Pay Off?',
        show: 'What Each Cache Choice Did',
        apply: 'Caching the Prompt',
        close: 'Boss fight',
    },
    idea: 'Suppose that your agent sends the same 10,000-token system prompt on every call, with the date and the user name at its top. The bill climbs, and the first token takes a while to arrive. A colleague proposes to compress each prompt for its query, because fewer tokens must cost less. This lesson looks at what prompt caching at the provider does, and what defeats it, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Provider prompt caching cut agent API costs by 41 to 80 percent and time to first token by 13 to 31 percent, in 2026 tests on OpenAI, Anthropic and Google, with models that the row does not name. Putting dynamic content at the end of the system prompt and excluding dynamic tool results gave more consistent savings than caching the full context, in one 2026 study across three providers, with models that the row does not name. Query-aware prompt compression changed the prompt prefix on every call and so defeated prefix caching, and it cost 40.1 percent more than no optimization on a public agent benchmark, in one 2026 study on the Claude Sonnet 4.6 API.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-815. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Provider prompt caching against no caching', 'Agent API costs cut by 41 to 80 percent, and time to first token by 13 to 31 percent', 'Three providers, 2026, models not named'],
                ['A cache boundary before the dynamic content against caching the full context', 'Dynamic content at the end and dynamic tool results left out gave more consistent savings', 'One study, 2026, three providers, models not named'],
                ['Query-aware compression against no optimization', 'It defeated prefix caching and cost 40.1 percent more on a public agent benchmark', 'One study, 2026, Claude Sonnet 4.6'],
            ],
            claimIds: ['llm_apis-35', 'llm_apis-36', 'llm_apis-37'],
        },
    },
    // QUIZ-815. From the reader's own case (whether caching pays), to where the cache ends, to the fix that defeats it.
    findings: [
        {
            heading: 'Provider prompt caching against no caching',
            text: 'Does prompt caching at the provider pay off for an agent? Provider prompt caching cut agent API costs by 41 to 80 percent and time to first token by 13 to 31 percent. Tests on OpenAI, Anthropic and Google in 2026 found this, over 500 sessions with 10,000-token system prompts, and the row does not name the models. Research systems from 2023 and a 2026 Sonnet 4.6 study agree on the direction. The savings start only above the provider cache minimum.',
            claimId: 'llm_apis-35',
            check: { statement: 'In 2026 tests on three providers, prompt caching cut agent API costs by 41 to 80 percent.', verdict: 'True' },
            badge: 'Three providers, 2026, models not named',
        },
        {
            heading: 'A cache boundary before the dynamic content against caching the full context',
            text: 'Where should the cached part of the prompt end? Where the cache boundary sits matters: putting dynamic content at the end of the system prompt and excluding dynamic tool results gave more consistent savings than caching the full context. Caching the full context could increase latency. One 2026 study across three providers found this, with provider-specific differences, and the row does not name the models.',
            claimId: 'llm_apis-36',
            check: { statement: 'In one 2026 study, caching the full context gave more consistent savings than a placed cache boundary.', verdict: 'False' },
            badge: 'One study, 2026, three providers, models not named',
        },
        {
            heading: 'Query-aware compression against no optimization',
            text: 'What about compressing the prompt for each query? Query-aware prompt compression changes the prompt prefix on every call and so defeats prefix caching: on a public agent benchmark it cost 40.1 percent more than no optimization. One 2026 study found this on the Claude Sonnet 4.6 API.',
            claimId: 'llm_apis-37',
            check: { statement: 'In one 2026 study on Claude Sonnet 4.6, query-aware compression cost 40.1 percent less than no optimization.', verdict: 'False' },
            badge: 'One study, 2026, Claude Sonnet 4.6',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Provider prompt caching for agents with 10,000-token system prompts: by how many percent did it cut API costs?',
                min: 0, max: 100, low: 41, high: 80, unit: '%', claimId: 'llm_apis-35',
                reveal: 'By 41 to 80 percent, in 2026 tests on OpenAI, Anthropic and Google, with models that the row does not name.',
            },
            {
                question: 'Query-aware prompt compression on a public agent benchmark: how many percent more did it cost than no optimization?',
                min: 0, max: 100, low: 40.1, high: 40.1, unit: '%', claimId: 'llm_apis-37',
                reveal: '40.1 percent more, in one 2026 study on the Claude Sonnet 4.6 API.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your agent sends the same 10,000-token system prompt on every call, with the date and the user name at its top, and it caches the full context, tool results included. Some on the team want to turn caching off, because the savings look small. Another colleague wants to add query-aware compression to every prompt. What do you do?',
        hook: true,
        options: [
            {
                text: 'Turn provider caching off, because the savings on cost and on time to first token are small.',
                claimId: 'llm_apis-35',
                feedback: 'The finding "Provider prompt caching against no caching" rules this out.',
            },
            {
                text: 'Keep the dynamic content at the top, and cache the full context, dynamic tool results included.',
                claimId: 'llm_apis-36',
                feedback: 'The finding "A cache boundary before the dynamic content against caching the full context" rules this out.',
            },
            {
                text: 'Add query-aware compression to every prompt, because fewer tokens always cost less.',
                claimId: 'llm_apis-37',
                feedback: 'The finding "Query-aware compression against no optimization" rules this out.',
            },
            {
                text: 'Keep provider caching on for prompts above the cache minimum, move the dynamic content to the end of the system prompt, leave dynamic tool results out of the cache, and do not compress the prefix for each query.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what breaks a prefix cache hit, or how compression raised the bill of a coding agent.',
        seeLessonId: 'what-breaks-a-prefix-cache-hit',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz815Lessons = [exports.pickingAnOutputFormat, exports.theSpeedAndRepairOfStructuredOutput, exports.promptCachingAtTheProvider];
// ---- QUIZ-816: lessons 16 to 18, Caching & Reuse. ----
exports.whatBreaksAPrefixCacheHit = {
    id: 'what-breaks-a-prefix-cache-hit',
    area: 'llm_apis',
    title: 'What breaks a prefix cache hit',
    claimIds: ['llm_apis-116', 'llm_apis-117', 'llm_apis-119'],
    headings: {
        idea: 'Why Did the Prefix Cache Miss?',
        show: 'What Each Change Did to the Cache',
        apply: 'Keeping the Cache Hits',
        close: 'Boss fight',
    },
    idea: 'Suppose that your chat app trims the oldest turns once the context gets long. Your retrieval step pastes the same documents into many prompts, in a different order each time, after a different question. All that repeated text should be a gift to the prefix cache, so you expect hits everywhere. The dashboard disagrees. This lesson looks at what breaks a prefix cache hit, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Truncating the context, a technique widely used in industry, can cut the prefix cache hit ratio by half, in enterprise-scale use of an open KV cache layer with vLLM and SGLang reported in 2025, with models that the row does not name. Parts of a prompt differed by up to 756 times in how often they were reused from a prefix cache, in one 2026 study with open models that the row does not name. On a retrieval-style workload, exact-prefix caching reached a 3.3 percent token hit rate where segment reuse reached 63.9 percent, and selective recomputation cut time to first token 2.2 to 3.3 times, in a 2026 vLLM testbed and a 2024 study on six open models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-816. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Truncating the context against keeping it whole', 'Truncation can cut the prefix cache hit ratio by half', 'Enterprise use, vLLM and SGLang, 2025, models not named'],
                ['One part of a prompt against another', 'Reuse from the prefix cache differed by up to 756 times between parts', 'One study, 2026, open models not named'],
                ['Exact-prefix caching against segment reuse', 'A 3.3 percent token hit rate against 63.9 percent on a retrieval-style workload, and time to first token cut 2.2 to 3.3 times', '2026 vLLM testbed and 2024 study of six open models, not named'],
            ],
            claimIds: ['llm_apis-116', 'llm_apis-117', 'llm_apis-119'],
        },
    },
    // QUIZ-816. From the reader's own case (trimming the context), to which parts of a prompt come back, to text that repeats after a new prefix and the limit of its fix.
    findings: [
        {
            heading: 'Truncating the context against keeping it whole',
            text: 'What does trimming the context do to the cache? Truncating the context, a technique widely used in industry, can cut the prefix cache hit ratio by half. Enterprise-scale use of an open KV cache layer with vLLM and SGLang found this, as reported in 2025, and the row does not name the models.',
            claimId: 'llm_apis-116',
            check: { statement: 'In enterprise use reported in 2025, truncating the context can cut the prefix cache hit ratio by half.', verdict: 'True' },
            badge: 'Enterprise use, vLLM and SGLang, 2025',
        },
        {
            heading: 'System prompts, user queries, tool outputs, responses and reasoning against each other',
            text: 'Do all parts of a prompt come back from the cache alike? Parts of a prompt differ by up to 756 times in how often they are reused from a prefix cache. System prompts, user queries, tool outputs, responses and reasoning each behave differently. One 2026 study across heterogeneous serving workloads with open models found this, and the row does not name the models.',
            claimId: 'llm_apis-117',
            check: { statement: 'In one 2026 study, all parts of a prompt were reused from a prefix cache about equally often.', verdict: 'False' },
            badge: 'One study, 2026, open models not named',
        },
        {
            heading: 'Exact-prefix caching against segment reuse',
            text: 'What about text that repeats after a different prefix? Exact-prefix caching misses it: on a retrieval-style workload it reached a 3.3 percent token hit rate, where segment reuse reached 63.9 percent. Reusing such chunks with selective recomputation cut time to first token by 2.2 to 3.3 times. A 2026 vLLM testbed and a 2024 study on six open models found this, and the row does not name the models. Cross-document reasoning suffered under naive segment reuse.',
            claimId: 'llm_apis-119',
            check: { statement: 'On a retrieval-style workload, exact-prefix caching reached a higher token hit rate than segment reuse.', verdict: 'False' },
            badge: '2026 vLLM testbed, 2024 study, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Parts of a prompt, such as system prompts and tool outputs: by up to how many times did they differ in how often they were reused from a prefix cache?',
                min: 1, max: 1000, low: 756, high: 756, unit: ' times', claimId: 'llm_apis-117',
                reveal: 'By up to 756 times, in one 2026 study with open models that the row does not name.',
            },
            {
                question: 'Exact-prefix caching on a retrieval-style workload: what token hit rate did it reach, where segment reuse reached 63.9 percent?',
                min: 0, max: 100, low: 3.3, high: 3.3, unit: '%', claimId: 'llm_apis-119',
                reveal: '3.3 percent, in a 2026 vLLM testbed and a 2024 study on six open models that the row does not name.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your app truncates the context when a conversation gets long. The team plans its prefix cache as if every part of the prompt is reused about as often as the rest. Retrieved documents repeat across many prompts, but each time after a different question, and you count on exact-prefix caching to catch them. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep truncating the context, because it leaves the prefix cache hit ratio as it was.',
                claimId: 'llm_apis-116',
                feedback: 'The finding "Truncating the context against keeping it whole" rules this out.',
            },
            {
                text: 'Plan the cache as if each part of the prompt is reused about as often as the others.',
                claimId: 'llm_apis-117',
                feedback: 'The finding "System prompts, user queries, tool outputs, responses and reasoning against each other" rules this out.',
            },
            {
                text: 'Count on exact-prefix caching to catch the retrieved documents that repeat after a different question.',
                claimId: 'llm_apis-119',
                feedback: 'The finding "Exact-prefix caching against segment reuse" rules this out.',
            },
            {
                text: 'Measure the hit ratio before and after a change to truncation, measure reuse for each part of the prompt, and test segment reuse for repeated documents while you check answers that span documents.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what cache memory and eviction do to prefix reuse.',
        seeLessonId: 'cache-memory-and-eviction',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.cacheMemoryAndEviction = {
    id: 'cache-memory-and-eviction',
    area: 'llm_apis',
    title: 'Cache memory and eviction',
    claimIds: ['llm_apis-118', 'llm_apis-120'],
    headings: {
        idea: 'What Happens When the Cache Fills Up?',
        show: 'What Memory and Eviction Did',
        apply: 'Running the Cache',
        close: 'Boss fight',
    },
    idea: 'Suppose that you run a workflow of several agents on your own serving engine. A first benchmark showed that prefix reuse saved a lot of time on the first token, so the team packs more work onto the same GPU. Now the cache memory is full most of the time, and something has to go. Surely the engine throws out the right thing. This lesson looks at what cache memory and eviction do to prefix reuse, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Prefix reuse gave large first-token latency savings in one regime and lost them under cache memory pressure, while its effectiveness barely changed with concurrency or output length, in one 2026 benchmark on an NVIDIA H100 with vLLM and TensorRT-LLM, with models that the row does not name. Least-recently-used eviction often discarded an agent\'s cached prompt shortly before that agent ran again, and workflow-aware eviction gave up to 2.19 times speedup, in one 2025 study of multi-agent workflows on SGLang, with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-816. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Cache memory pressure against concurrency and output length', 'Savings lost under memory pressure, and barely changed with concurrency or output length', 'One benchmark, H100, 2026, models not named'],
                ['What least-recently-used eviction discards, and workflow-aware eviction', 'Least-recently-used often discarded a prompt shortly before reuse, and workflow-aware gave up to 2.19 times speedup', 'One study, SGLang, 2025, models not named'],
            ],
            claimIds: ['llm_apis-118', 'llm_apis-120'],
        },
    },
    // QUIZ-816. From the reader's own case (a saving measured once), to what the full cache throws away.
    findings: [
        {
            heading: 'Cache memory pressure against concurrency and output length',
            text: 'Does prefix reuse always save time on the first token? It gives large first-token latency savings in one regime and loses them under cache memory pressure. Its effectiveness barely changes with concurrency or output length. One 2026 benchmark on an NVIDIA H100 with vLLM and TensorRT-LLM found this on chat and retrieval workloads, and the row does not name the models.',
            claimId: 'llm_apis-118',
            check: { statement: 'In one 2026 benchmark, concurrency changed the effectiveness of prefix reuse more than cache memory pressure.', verdict: 'False' },
            badge: 'One benchmark, H100, 2026, models not named',
        },
        {
            heading: 'What least-recently-used eviction discards, and workflow-aware eviction',
            text: 'And when the cache is full, what does it throw away? Least-recently-used eviction often discards an agent\'s cached prompt shortly before that agent runs again. Workflow-aware eviction gave up to 2.19 times speedup. One 2025 study of multi-agent workflows on SGLang found this, and the row does not name the models.',
            claimId: 'llm_apis-120',
            check: { statement: 'In one 2025 study on SGLang, workflow-aware eviction gave up to 2.19 times speedup.', verdict: 'True' },
            badge: 'One study, SGLang, 2025, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'By up to how many times did workflow-aware eviction speed up the multi-agent workflow?',
                min: 1, max: 5, low: 2.19, high: 2.19, unit: ' times', claimId: 'llm_apis-120',
                reveal: 'Up to 2.19 times, in one 2025 study of multi-agent workflows on SGLang.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your multi-agent workflow runs on a serving engine with the default least-recently-used eviction. A benchmark with free cache memory showed a large first-token saving from prefix reuse. Now the team packs more work onto the GPU, and the cache memory fills up. A colleague wants to cut concurrency and cap output length to protect the saving. What do you do?',
        hook: true,
        options: [
            {
                text: 'Count on the saving from that benchmark, and cut concurrency and cap output length to protect it.',
                claimId: 'llm_apis-118',
                feedback: 'The finding "Cache memory pressure against concurrency and output length" rules this out.',
            },
            {
                text: 'Keep least-recently-used eviction, because it keeps the prompts that the agents need next.',
                claimId: 'llm_apis-120',
                feedback: 'The finding "What least-recently-used eviction discards, and workflow-aware eviction" rules this out.',
            },
            {
                text: 'Measure the first-token saving under the cache memory pressure that production sees, and test an eviction policy that knows which agent runs next.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how much of the traffic to a model repeats.',
        seeLessonId: 'how-much-traffic-repeats',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howMuchTrafficRepeats = {
    id: 'how-much-traffic-repeats',
    area: 'llm_apis',
    title: 'How much traffic repeats',
    claimIds: ['llm_apis-86', 'llm_apis-83', 'llm_apis-39', 'llm_apis-85'],
    headings: {
        idea: 'Is a Semantic Cache Worth It?',
        show: 'What Repeated and What a Hit Saved',
        apply: 'Sizing a Semantic Cache',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team debates a semantic cache in front of the model. One side says that users never ask the same thing twice, so a cache is dead weight. The other side wants to set one similarity threshold, guess one hit rate for all traffic, and call it done. Both sides sound sure, and neither has looked at the logs. This lesson looks at how much traffic repeats and what a cache hit saves, in studies from 2023 to 2025.',
    show: {
        illustrative: false,
        alt: 'About 31 percent of the queries sent to LLM web services repeated an earlier query, in one 2024 study on ChatGPT-era services. Semantic cache hit rates reached 40 to 60 percent for high-repetition categories such as code and 5 to 15 percent for volatile ones, in one 2025 analysis with models that the row does not name. On repetitive customer-service queries, a semantic cache cut API calls by up to 68.8 percent with more than 97 percent of hits correct, in 2023 and 2024 deployments in front of GPT models. A cache hit returned 4 to 12 times faster than a call, and 45.1 percent of GPT-4 grading requests could be served from the cache, in two 2025 sources.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-816. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Queries that repeat against new ones', 'About 31 percent repeated an earlier query', 'One study, 2024, ChatGPT-era services'],
                ['Code against volatile query categories', 'Hit rates of 40 to 60 percent against 5 to 15 percent', 'One analysis, 2025, models not named'],
                ['A semantic cache against calling the model each time', 'API calls cut by up to 68.8 percent, with more than 97 percent of hits correct', '2023 and 2024 deployments, GPT models'],
                ['A cache hit against a call to the model', '4 to 12 times faster, and 45.1 percent of GPT-4 grading requests served from the cache', '2025 EdTech deployment (GPT-4) and multi-turn cache'],
            ],
            claimIds: ['llm_apis-86', 'llm_apis-83', 'llm_apis-39', 'llm_apis-85'],
        },
    },
    // QUIZ-816. From the reader's own case (does anything repeat), to the categories that repeat, to what a cache saved in calls and in time.
    findings: [
        {
            heading: 'Queries that repeat against new ones',
            text: 'How much of the traffic repeats at all? About 31 percent of the queries sent to LLM web services repeat an earlier query. One 2024 user-centric caching study on ChatGPT-era services found this, and the row does not name the models. The share depends on the workload.',
            claimId: 'llm_apis-86',
            check: { statement: 'In one 2024 study, almost none of the queries sent to LLM web services repeated an earlier query.', verdict: 'False' },
            badge: 'One study, 2024, ChatGPT-era services',
        },
        {
            heading: 'Code against volatile query categories',
            text: 'Does every kind of query repeat at the same rate? Semantic cache hit rates vary by query category: high-repetition categories such as code reached 40 to 60 percent, while volatile or low-repetition categories reached 5 to 15 percent. One 2025 analysis of heterogeneous LLM serving workloads found this, and the row does not name the models. The same analysis found that one fixed threshold gave false hits in dense embedding regions and missed paraphrases in sparse ones.',
            claimId: 'llm_apis-83',
            check: { statement: 'In one 2025 analysis, code queries reached semantic cache hit rates of 40 to 60 percent.', verdict: 'True' },
            badge: 'One analysis, 2025, models not named',
        },
        {
            heading: 'A semantic cache against calling the model each time',
            text: 'What does a semantic cache save on repetitive traffic? On repetitive customer-service queries, a semantic cache cut API calls by up to 68.8 percent, with more than 97 percent of hits correct. Deployments in 2023 and 2024 in front of GPT models found this, and the row does not name the model versions. The savings depend on how repetitive the traffic is.',
            claimId: 'llm_apis-39',
            check: { statement: 'In 2023 and 2024 deployments, most semantic cache hits on customer-service queries were wrong.', verdict: 'False' },
            badge: '2023 and 2024 deployments, GPT models',
        },
        {
            heading: 'A cache hit against a call to the model',
            text: 'And how much time does a hit save? A semantic cache hit returned 4 to 12 times faster than calling the model. In one grading workload, 45.1 percent of GPT-4 requests could be served from the cache. A 2025 EdTech deployment of 94,913 student answers graded by GPT-4 and a 2025 multi-turn cache found this, and the row names no model for the speed figure.',
            claimId: 'llm_apis-85',
            check: { statement: 'In 2025 sources, a semantic cache hit returned no faster than calling the model.', verdict: 'False' },
            badge: '2025 EdTech deployment (GPT-4) and multi-turn cache',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Queries sent to LLM web services: about what share repeat an earlier query?',
                min: 0, max: 100, low: 31, high: 31, unit: '%', claimId: 'llm_apis-86',
                reveal: 'About 31 percent, in one 2024 study on ChatGPT-era services.',
            },
            {
                question: 'A semantic cache on repetitive customer-service queries: by up to how many percent did it cut API calls?',
                min: 0, max: 100, low: 68.8, high: 68.8, unit: '%', claimId: 'llm_apis-39',
                reveal: 'By up to 68.8 percent, in 2023 and 2024 deployments in front of GPT models.',
            },
            {
                question: 'A grading workload sent to GPT-4: what share of the requests could be served from a semantic cache?',
                min: 0, max: 100, low: 45.1, high: 45.1, unit: '%', claimId: 'llm_apis-85',
                reveal: '45.1 percent, in a 2025 EdTech deployment of 94,913 student answers graded by GPT-4.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your service answers support questions, code questions and questions on fast-changing news. A colleague says that queries to a model almost never repeat, and that a cache hit saves no real time. Another wants one similarity threshold and one expected hit rate for all three kinds of query. Someone else fears that a semantic cache mostly returns wrong answers. What do you do?',
        hook: true,
        options: [
            {
                text: 'Skip the cache, because queries to an LLM service almost never repeat an earlier one.',
                claimId: 'llm_apis-86',
                feedback: 'The finding "Queries that repeat against new ones" rules this out.',
            },
            {
                text: 'Expect one hit rate across all three kinds of query, and set one fixed similarity threshold for them.',
                claimId: 'llm_apis-83',
                feedback: 'The finding "Code against volatile query categories" rules this out.',
            },
            {
                text: 'Skip the cache on the support questions, because most semantic cache hits on such queries are wrong.',
                claimId: 'llm_apis-39',
                feedback: 'The finding "A semantic cache against calling the model each time" rules this out.',
            },
            {
                text: 'Skip the cache, because a hit returns about as slowly as a call to the model.',
                claimId: 'llm_apis-85',
                feedback: 'The finding "A cache hit against a call to the model" rules this out.',
            },
            {
                text: 'Measure how often your own queries repeat in each category, size the cache from that, and check a sample of the hits for correctness.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover a semantic cache hit that returns a wrong answer.',
        seeLessonId: 'when-a-semantic-cache-is-wrong',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz816Lessons = [exports.whatBreaksAPrefixCacheHit, exports.cacheMemoryAndEviction, exports.howMuchTrafficRepeats];
// ---- QUIZ-817: lessons 19 to 21, Caching & Reuse. ----
exports.whenASemanticCacheIsWrong = {
    id: 'when-a-semantic-cache-is-wrong',
    area: 'llm_apis',
    title: 'When a semantic cache is wrong',
    claimIds: ['llm_apis-38', 'llm_apis-84', 'llm_apis-40'],
    headings: {
        idea: 'Can a Cached Answer Be Wrong?',
        show: 'What Each Cache Got Wrong',
        apply: 'Trusting a Cache Hit',
        close: 'Boss fight',
    },
    idea: 'Suppose that your support bot answers the same few questions all day, so the team puts a semantic cache in front of the model. A new query that looks close enough to an old one gets the old answer, and the bill drops. What could go wrong with an answer that was right last week? This lesson looks at when a semantic cache returns the wrong answer, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Semantic caches with one static similarity threshold gave no correctness guarantee, and returned wrong answers when similar queries differed in a critical detail or in conversational context, in three 2025 studies on embedding caches in front of 2024 and 2025 models that the row does not name. A semantic cache that ignored how fresh its source was served stale answers when the underlying knowledge changed, and freshness-aware invalidation cut stale hits by over 92 percent, in two 2026 studies of caches in front of retrieval-augmented systems, with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-817. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['One static threshold against similar queries that differ', 'No correctness guarantee, and wrong answers when queries differ in a critical detail or in conversational context', 'Three 2025 studies, 2024 and 2025 models, not named'],
                ['A cache that ignores freshness against freshness-aware invalidation', 'Stale answers when the knowledge changes, and freshness-aware invalidation cut stale hits by over 92 percent', 'Two 2026 studies, models not named'],
            ],
            claimIds: ['llm_apis-38', 'llm_apis-84'],
        },
    },
    // QUIZ-817. From the reader's own case (two queries that look alike), to the answer that goes stale over time.
    findings: [
        {
            heading: 'One static threshold against similar queries that differ',
            text: 'Can you trust a hit when two queries look alike? Semantic caches with one static similarity threshold give no correctness guarantee. They return wrong answers when similar queries differ in a critical detail or in conversational context. Three 2025 studies found this on embedding caches in front of 2024 and 2025 models, and the row does not name the models.',
            claimId: 'llm_apis-38',
            check: { statement: 'In three 2025 studies of 2024 and 2025 models, one static threshold guaranteed correct semantic cache answers.', verdict: 'False' },
            badge: 'Three 2025 studies, 2024 and 2025 models',
            withMyth: true,
        },
        {
            heading: 'A cache that ignores freshness against freshness-aware invalidation',
            text: 'What happens when the source behind a cached answer changes? A semantic cache that ignores how fresh its source is serves stale answers when the underlying knowledge changes. Freshness-aware invalidation cut stale hits by over 92 percent. Two 2026 studies found this on caches in front of retrieval-augmented systems, one on real web snapshots and one on a simulated enterprise FAQ, and the row does not name the models.',
            claimId: 'llm_apis-84',
            check: { statement: 'In two 2026 studies, models not named, freshness-aware invalidation cut stale cache hits by over 92 percent.', verdict: 'True' },
            badge: 'Two 2026 studies, models not named',
        },
    ],
    myth: {
        claimId: 'llm_apis-40',
        heading: 'The myth of the safe semantic cache',
        text: 'The belief goes like this: a semantic cache is safe, because similar questions deserve the same answer. We searched the research for this belief and found it contradicted. Static thresholds give unexpected error rates, and multi-turn context makes similar wording mean different things.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Freshness-aware invalidation in a semantic cache: by over how many percent did it cut stale hits?',
                min: 0, max: 100, low: 92, high: 92, unit: '%', claimId: 'llm_apis-84',
                reveal: 'By over 92 percent, in two 2026 studies of caches in front of retrieval-augmented systems, with models that the row does not name.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team puts a semantic cache with one fixed similarity threshold in front of a support bot. Users hold multi-turn conversations, and the knowledge base behind the answers changes every week. The cache keeps each answer until it runs out of space, and nobody checks a hit. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the one fixed threshold, because queries that are similar enough deserve the same answer.',
                claimId: 'llm_apis-38',
                feedback: 'The finding "One static threshold against similar queries that differ" rules this out.',
            },
            {
                text: 'Keep the cached answers after the knowledge base changes, because an answer that was right once stays right.',
                claimId: 'llm_apis-84',
                feedback: 'The finding "A cache that ignores freshness against freshness-aware invalidation" rules this out.',
            },
            {
                text: 'Test the cache on queries that differ in a critical detail or in the conversation before them, and invalidate a cached answer when its source changes.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to choose the model that decides whether two queries match.',
        seeLessonId: 'choosing-the-similarity-model',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.choosingTheSimilarityModel = {
    id: 'choosing-the-similarity-model',
    area: 'llm_apis',
    title: 'Choosing the similarity model',
    claimIds: ['llm_apis-89', 'llm_apis-88', 'llm_apis-90'],
    headings: {
        idea: 'Which Model Should Decide a Cache Hit?',
        show: 'What Each Choice Did',
        apply: 'Choosing the Similarity Model',
        close: 'Boss fight',
    },
    idea: 'Suppose that you need an embedding model for your semantic cache, so you open a leaderboard and take the model at the top. The threshold is set once, and the cache goes live. A query that misses the threshold by a little goes to the model, because a check on every near miss sounds slow. This lesson looks at how to choose the model that decides a cache hit, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'The embedding model with the best offline ranking score often made the worst semantic cache at a fixed threshold, in one 2026 study with models that the row does not name. Verifying near-miss cache candidates with an LLM judge off the critical path served curated answers to 2.4 to 3.9 times more requests with no added latency, in one 2026 trace-driven simulation on conversational and search traffic, with a judge model that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-817. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The best offline ranking score against the cache at a fixed threshold', 'The best-ranked embedding model often made the worst cache', 'One 2026 study, models not named'],
                ['Near-miss candidates checked by an LLM judge, off the critical path', 'Curated answers went to 2.4 to 3.9 times more requests, with no added latency', 'One 2026 simulation, judge model not named'],
            ],
            claimIds: ['llm_apis-89', 'llm_apis-88'],
        },
    },
    // QUIZ-817. From the reader's own case (the pick of an embedding model), to the queries that just miss its threshold.
    findings: [
        {
            heading: 'The best offline ranking score against the cache at a fixed threshold',
            text: 'Does the embedding model at the top of an offline ranking make the best cache? The embedding model with the best offline ranking score often makes the worst semantic cache at a fixed threshold. One 2026 study found this, and the row does not name the models. In that study, the gap followed the training objective rather than the data scale.',
            claimId: 'llm_apis-89',
            check: { statement: 'In one 2026 study, the embedding model with the best offline ranking score always made the best cache.', verdict: 'False' },
            badge: 'One 2026 study, models not named',
            withMyth: true,
        },
        {
            heading: 'Near-miss candidates checked by an LLM judge, off the critical path',
            text: 'What about the queries that just miss the threshold? Verifying near-miss cache candidates with an LLM judge off the critical path served curated answers to 2.4 to 3.9 times more requests, with no added latency. One 2026 trace-driven simulation found this on conversational and search traffic, and the row does not name the judge model.',
            claimId: 'llm_apis-88',
            check: { statement: 'In one 2026 simulation, an LLM judge checking near misses off the critical path added latency.', verdict: 'False' },
            badge: 'One 2026 simulation, judge model not named',
        },
    ],
    myth: {
        claimId: 'llm_apis-90',
        heading: 'The myth of the leaderboard pick',
        text: 'The belief goes like this: the similarity model with the best offline ranking metric will make the best semantic cache. A 2026 study named this belief as standard practice and contradicted it. The models with the highest PR-AUC were often the worst in operation.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Near-miss cache candidates verified by an LLM judge off the critical path: to how many times more requests did curated answers go?',
                min: 1, max: 10, low: 2.4, high: 3.9, unit: ' times', claimId: 'llm_apis-88',
                reveal: '2.4 to 3.9 times more requests, with no added latency, in one 2026 trace-driven simulation.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team picks the embedding model for its semantic cache from the top of an offline ranking, and sets one fixed threshold. A query that misses the threshold by a little always goes to the model, because a check of near misses sounds slow. The cache serves few curated answers. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the embedding model with the best offline ranking score, because it makes the best cache.',
                claimId: 'llm_apis-89',
                feedback: 'The finding "The best offline ranking score against the cache at a fixed threshold" rules this out.',
            },
            {
                text: 'Keep sending every near miss to the model, because any check of a near miss adds latency.',
                claimId: 'llm_apis-88',
                feedback: 'The finding "Near-miss candidates checked by an LLM judge, off the critical path" rules this out.',
            },
            {
                text: 'Test each candidate embedding model as a cache at your own threshold, and check near-miss candidates with an LLM judge off the critical path.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover caches that match prompts by their structure, or that reuse part of a cached answer.',
        seeLessonId: 'caches-that-match-more',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.cachesThatMatchMore = {
    id: 'caches-that-match-more',
    area: 'llm_apis',
    title: 'Caches that match more',
    claimIds: ['llm_apis-87', 'llm_apis-91', 'llm_apis-121'],
    headings: {
        idea: 'What Does an Exact-Match Cache Miss?',
        show: 'What Each Cache Design Did',
        apply: 'Matching More Than the Exact Prompt',
        close: 'Boss fight',
    },
    idea: 'Suppose that your cache stores each answer under the exact text of its prompt. Your agent sends the same kind of prompt all day, each time with a different file name or date in it, and the cache almost never hits. When a cached answer does come back and fails a check, the whole answer goes back to the model. This lesson looks at caches that match more than the exact prompt, and reuse more of what they store, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Exact prompt matching missed prompts that reuse a structure with small variations, and a cache built for that case raised the hit rate by about 20 percent and cut end-to-end latency by about 34 percent in agent workflows, in one 2025 study with models that the row does not name. On real-world human-to-LLM chat data, caches that ignored semantic connections left hits and tokens unused, and a semantic design raised the hit ratio by 63 percent and token savings by 77 percent relative to GPTCache, in one 2024 study with models that the row does not name. Reusing verified steps of a cached answer and regenerating only the failing parts cut mean latency from 2.13 to 0.67 seconds and raised checked correctness from 72.5 to 100 percent, in one 2026 CPU-only micro-benchmark with a model that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-817. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Exact prompt matching against a cache for prompts with small variations', 'Hit rate up by about 20 percent, and end-to-end latency down by about 34 percent, in agent workflows', 'One 2025 study, models not named'],
                ['A cache that ignores semantic connections against a semantic design, on chat data', 'Hit ratio up by 63 percent, and token savings up by 77 percent, relative to GPTCache', 'One 2024 study, models not named'],
                ['Reusing the verified steps of a cached answer, and regenerating only the failing parts', 'Mean latency from 2.13 to 0.67 seconds, and checked correctness from 72.5 to 100 percent', 'One 2026 micro-benchmark, model not named'],
            ],
            claimIds: ['llm_apis-87', 'llm_apis-91', 'llm_apis-121'],
        },
    },
    // QUIZ-817. From the reader's own case (an exact-match cache in an agent), to chat traffic, to the reuse of part of a cached answer.
    findings: [
        {
            heading: 'Exact prompt matching against a cache for prompts with small variations',
            text: 'How much does an exact-match cache miss? Exact prompt matching misses prompts that reuse a structure with small variations. A cache built for that case raised the hit rate by about 20 percent and cut end-to-end latency by about 34 percent in agent workflows. One 2025 study found this on repeatable and agentic workflows, and the row does not name the models.',
            claimId: 'llm_apis-87',
            check: { statement: 'In one 2025 study, a cache for prompts with small variations raised the hit rate by about 20 percent.', verdict: 'True' },
            badge: 'One 2025 study, models not named',
        },
        {
            heading: 'A cache that ignores semantic connections against a semantic design, on chat data',
            text: 'And what happens on real chat traffic? On real-world human-to-LLM chat data, caches that ignore semantic connections leave hits and tokens unused. A semantic design raised the hit ratio by 63 percent and token savings by 77 percent, relative to GPTCache. One 2024 study found this on real chat-service interaction data, and the row does not name the models.',
            claimId: 'llm_apis-91',
            check: { statement: 'In one 2024 study on real chat data, GPTCache beat a semantic design on hit ratio.', verdict: 'False' },
            badge: 'One 2024 study, models not named',
        },
        {
            heading: 'Reusing the verified steps of a cached answer, and regenerating only the failing parts',
            text: 'What if a cached answer is only partly right? Reusing the verified steps of a cached answer and regenerating only the failing parts cut mean latency from 2.13 to 0.67 seconds. It also raised checked correctness from 72.5 to 100 percent. One 2026 CPU-only micro-benchmark found this on math and JSON variants over three seeds, and the row does not name the model.',
            claimId: 'llm_apis-121',
            check: { statement: 'In one 2026 micro-benchmark, reusing verified steps cut mean latency from 2.13 to 0.67 seconds.', verdict: 'True' },
            badge: 'One 2026 micro-benchmark, model not named',
            aside: {
                heading: 'A small test',
                text: 'The test was a CPU-only micro-benchmark on math and JSON variants, over three seeds. So the 100 percent is the checked correctness of that benchmark.',
            },
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A cache built for prompts that reuse a structure with small variations: by about how many percent did it raise the hit rate in agent workflows?',
                min: 0, max: 100, low: 20, high: 20, unit: '%', claimId: 'llm_apis-87',
                reveal: 'By about 20 percent, in one 2025 study with models that the row does not name.',
            },
            {
                question: 'A semantic cache design on real chat data: by how many percent did it raise the hit ratio, relative to GPTCache?',
                min: 0, max: 100, low: 63, high: 63, unit: '%', claimId: 'llm_apis-91',
                reveal: 'By 63 percent, in one 2024 study with models that the row does not name.',
            },
            {
                question: 'Reusing the verified steps of a cached answer and regenerating only the failing parts: from 2.13 seconds, to what mean latency?',
                min: 0, max: 3, low: 0.67, high: 0.67, unit: ' seconds', claimId: 'llm_apis-121',
                reveal: '0.67 seconds, in one 2026 CPU-only micro-benchmark on math and JSON variants.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your cache stores each answer under the exact text of its prompt. Your agent sends prompts with one structure and small variations, and your chat service sends real user questions that differ in wording only. When a cached answer fails a check, the whole answer goes back to the model. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep exact prompt matching, because prompts with small variations rarely repeat.',
                claimId: 'llm_apis-87',
                feedback: 'The finding "Exact prompt matching against a cache for prompts with small variations" rules this out.',
            },
            {
                text: 'Ignore the semantic connections between chat questions, because only identical text can share a cached answer.',
                claimId: 'llm_apis-91',
                feedback: 'The finding "A cache that ignores semantic connections against a semantic design, on chat data" rules this out.',
            },
            {
                text: 'Regenerate the whole answer when a cached answer fails a check, because the failing part makes the rest unusable.',
                claimId: 'llm_apis-121',
                feedback: 'The finding "Reusing the verified steps of a cached answer, and regenerating only the failing parts" rules this out.',
            },
            {
                text: 'Match prompts by their structure and by meaning, not only by exact text, and when a cached answer fails a check, regenerate only the failing parts.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the choice between a cheap and an expensive model for a call.',
        seeLessonId: 'routing-between-cheap-and-expensive-models',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz817Lessons = [exports.whenASemanticCacheIsWrong, exports.choosingTheSimilarityModel, exports.cachesThatMatchMore];
// ---- QUIZ-818: lessons 22 to 24, Cost & Model Selection. ----
exports.routingBetweenCheapAndExpensiveModels = {
    id: 'routing-between-cheap-and-expensive-models',
    area: 'llm_apis',
    title: 'Routing between cheap and expensive models',
    claimIds: ['llm_apis-66', 'llm_apis-30', 'llm_apis-115', 'llm_apis-67'],
    headings: {
        idea: 'Does Every Query Need the Expensive Model?',
        show: 'What Each Way of Routing Did',
        apply: 'Routing the Queries',
        close: 'Boss fight',
    },
    idea: 'Suppose that your support product sends every customer query to the most expensive model that you can buy. The bill grows each month, and a colleague asks whether a cheaper model could take some of the load. Another colleague worries that any cheap model in the path drags the quality down. This lesson looks at routing and cascading between a cheap and an expensive model, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'In a production customer-service workload, over 70 percent of queries were routine and within reach of smaller models, and routing cut p99 latency from 1,847 to 387 ms, in one 8-week 2026 enterprise pilot, models not named. Routing or cascading between a cheap and an expensive model can match the expensive model at a fraction of its cost, with savings of up to 98 percent in GPT-4-era studies from 2023 and 2024. Choosing the model per request and trimming input tokens cut costs by 40 to 90 percent and raised quality by 4 to 7 percent, in one 2024 study, models not named. A cluster-then-escalate cascade kept 97 to 99 percent of the strongest model accuracy, in one 2026 study, models not named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-818. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Routine queries against the ones that need the large model', 'Over 70 percent were routine and within reach of smaller models, and p99 latency fell from 1,847 to 387 ms', 'One 2026 pilot, models not named'],
                ['A routed cheap and expensive pair against the expensive model alone', 'Can match its quality at a fraction of its cost: savings of up to 98 percent, and 58 and 45.8 percent in production', 'GPT-4-era studies, 2023 to 2024, a 2026 pilot and a Claude Code proxy'],
                ['A model chosen per request with trimmed input against one model for all', 'Costs down 40 to 90 percent, quality up 4 to 7 percent', 'One study, 2024, models not named'],
                ['A cluster-then-escalate cascade against the strongest model alone', 'Kept 97 to 99 percent of its accuracy, with less time per output token', 'One study, 2026, models not named'],
            ],
            claimIds: ['llm_apis-66', 'llm_apis-30', 'llm_apis-115', 'llm_apis-67'],
        },
    },
    // QUIZ-818. From the reader's own traffic, to routing itself, to a finer choice per request, to what a cascade gives up.
    findings: [
        {
            heading: 'Routine queries against the ones that need the large model',
            text: 'How much of your traffic needs the expensive model at all? In a production customer-service workload, over 70 percent of queries were routine and within reach of smaller models. Routing cut p99 latency from 1,847 to 387 ms. One 8-week enterprise pilot in 2026 found this at about 5,000 queries a day, and the row does not name the models.',
            claimId: 'llm_apis-66',
            check: { statement: 'In one 2026 pilot, models not named, most customer-service queries needed the largest model.', verdict: 'False' },
            badge: 'One 2026 pilot, models not named',
        },
        {
            heading: 'A routed cheap and expensive pair against the expensive model alone',
            text: 'Does a cheap model in the path drag the quality down? Routing or cascading queries between a cheap and an expensive model can match the quality of the expensive model at a fraction of its cost. GPT-4-era studies from 2023 and 2024 report savings of up to 98 percent, and a cost of 40 percent of the GPT-4 cost. In production, an 8-week pilot in 2026 cut cost by 58 percent, and a proxy on Claude Code traffic cut it by 45.8 percent. The row names a model era and a product, not the model versions.',
            claimId: 'llm_apis-30',
            check: { statement: 'GPT-4-era studies from 2023 and 2024 report routing savings of up to 98 percent.', verdict: 'True' },
            badge: 'GPT-4-era studies, 2023 to 2024, versions not named',
        },
        {
            heading: 'A model chosen per request with trimmed input against one model for all',
            text: 'What if you choose the model for each request? Choosing the model per request by predicted quality and trimming input tokens cut LLM costs by 40 to 90 percent while raising quality by 4 to 7 percent. One 2024 study found this on enterprise and open document-processing datasets, and the row does not name the models. The row reports the two changes together, not each one alone.',
            claimId: 'llm_apis-115',
            check: { statement: 'In one 2024 study, choosing the model per request and trimming input tokens lowered quality.', verdict: 'False' },
            badge: 'One study, 2024, models not named',
        },
        {
            heading: 'A cluster-then-escalate cascade against the strongest model alone',
            text: 'And what does a cascade give up against the strongest model? A cluster-then-escalate cascade kept 97 to 99 percent of the accuracy of the strongest model while cutting time per output token. One 2026 study found this, and the row does not name the models. The cascade needs only correctness labels, and it adapts when the model pool changes.',
            claimId: 'llm_apis-67',
            check: { statement: 'In one 2026 study, a cluster-then-escalate cascade kept 97 to 99 percent of the strongest model accuracy.', verdict: 'True' },
            badge: 'One study, 2026, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A production customer-service workload: over what percent of its queries were routine and within reach of smaller models?',
                min: 0, max: 100, low: 70, high: 70, unit: '%', claimId: 'llm_apis-66',
                reveal: 'Over 70 percent, in one 8-week enterprise pilot in 2026, models not named.',
            },
            {
                question: 'Choosing the model per request by predicted quality and trimming input tokens: by how many percent did LLM costs drop?',
                min: 0, max: 100, low: 40, high: 90, unit: '%', claimId: 'llm_apis-115',
                reveal: 'By 40 to 90 percent, with quality up by 4 to 7 percent, in one 2024 study, models not named.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your customer-service product sends every query to the most expensive model, with the full input each time. A colleague wants to route some queries to a cheaper model, or to run a cascade that escalates to the strong model. The team doubts each idea. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep every query on the expensive model, because most customer queries need it.',
                claimId: 'llm_apis-66',
                feedback: 'The finding "Routine queries against the ones that need the large model" rules this out.',
            },
            {
                text: 'Skip routing, because a cheap model in the path always lowers the quality below that of the expensive model.',
                claimId: 'llm_apis-30',
                feedback: 'The finding "A routed cheap and expensive pair against the expensive model alone" rules this out.',
            },
            {
                text: 'Keep one model for all requests and send the full input, because a choice per request and trimmed input cannot cut cost without a loss of quality.',
                claimId: 'llm_apis-115',
                feedback: 'The finding "A model chosen per request with trimmed input against one model for all" rules this out.',
            },
            {
                text: 'Avoid a cascade, because it gives up most of the accuracy of the strongest model.',
                claimId: 'llm_apis-67',
                feedback: 'The finding "A cluster-then-escalate cascade against the strongest model alone" rules this out.',
            },
            {
                text: 'Measure how much of your traffic is routine, route it to a cheaper model or a cascade, and check the quality on your own queries against the expensive model.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the signal that decides when a router or a cascade escalates.',
        seeLessonId: 'what-a-router-decides-on',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatARouterDecidesOn = {
    id: 'what-a-router-decides-on',
    area: 'llm_apis',
    title: 'What a router decides on',
    claimIds: ['llm_apis-31', 'llm_apis-64', 'llm_apis-63', 'llm_apis-65'],
    headings: {
        idea: 'What Should a Router Read?',
        show: 'What Each Signal Did',
        apply: 'Choosing the Signal',
        close: 'Boss fight',
    },
    idea: 'Suppose that your app sends each query to a cheap model first, and escalates to the expensive one when the cheap model sounds unsure. The router also treats a long query as a hard one. It works on the one model pair and the one task that you tested, so you plan to reuse it everywhere. This lesson looks at what a router decides on, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'A router or cascade is only as good as the quality estimate that decides when to escalate, and raw model confidence is miscalibrated for that purpose, in a 2024 analysis and two 2026 studies on open models that the row does not name. Routers that read internal activations beat routers that read surface features such as query length, in two 2026 studies with open-weight encoders that the row does not name. Routing on the reasoning strategy as well as the model matched or beat the best single model and cut tokens and API cost by up to 60 percent, in one 2025 study, models not named. Whether a query can go safely to a cheaper model depends jointly on the model pair and the task, in one 2026 study with Mixtral-8x7B and GPT-4.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-818. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A calibrated quality estimate against raw model confidence', 'The estimate is the critical factor, and raw confidence is miscalibrated for it', 'Studies from 2024 and 2026, models not named'],
                ['Internal activations against surface features such as query length', 'Routers that read activations beat routers that read surface features', 'Two studies, 2026, models not named'],
                ['Routing the reasoning strategy and the model against the model alone', 'Matched or beat the best single model, with tokens and API cost down by up to 60 percent', 'One study, 2025, models not named'],
                ['One model pair and task against another pair and task', 'A safe route to a cheaper model depends jointly on the pair and the task', 'One 2026 study, Mixtral-8x7B and GPT-4'],
            ],
            claimIds: ['llm_apis-31', 'llm_apis-64', 'llm_apis-63', 'llm_apis-65'],
        },
    },
    // QUIZ-818. From the reader's own signal (raw confidence), to a better signal, to a wider choice, to the limit of one setup.
    findings: [
        {
            heading: 'A calibrated quality estimate against raw model confidence',
            text: 'What decides when a cascade escalates? A router or cascade is only as good as the quality estimate that decides when to escalate, and raw model confidence is miscalibrated for that purpose. One 2024 theoretical and empirical analysis names the estimator as the critical factor. Two 2026 studies replace raw confidence with calibrated scores on open models, and the row does not name the models.',
            claimId: 'llm_apis-31',
            check: { statement: 'A 2024 analysis named the quality estimator as the critical factor in a router or cascade.', verdict: 'True' },
            badge: 'Studies from 2024 and 2026, models not named',
        },
        {
            heading: 'Internal activations against surface features such as query length',
            text: 'Is a long query a hard query for the model? A model\'s own notion of difficulty differs from human difficulty, and routers that read the internal activations of the model beat routers that read surface features such as query length. Two 2026 studies found this with open-weight encoders, one of them predicting the success of a closed model, and the row does not name the models. Cost fell by up to 70 percent on MATH in one study, and by up to 74 percent in the other.',
            claimId: 'llm_apis-64',
            check: { statement: 'In two 2026 studies, routers that read query length beat routers that read internal activations.', verdict: 'False' },
            badge: 'Two studies, 2026, models not named',
        },
        {
            heading: 'Routing the reasoning strategy and the model against the model alone',
            text: 'What else can a router choose besides the model? Routing on the reasoning strategy as well as the model matched or beat the best single model while cutting tokens and API cost by up to 60 percent. One 2025 study found this on reasoning benchmarks, published at the Web Conference 2026, and the row does not name the models.',
            claimId: 'llm_apis-63',
            check: { statement: 'In one 2025 study, routing the reasoning strategy as well as the model raised API cost.', verdict: 'False' },
            badge: 'One study, 2025, models not named',
        },
        {
            heading: 'One model pair and task against another pair and task',
            text: 'Can a router that works on one setup move to another? Whether a query can go safely to a cheaper model depends jointly on the model pair and the task. One 2026 study found this when it routed between Mixtral-8x7B and GPT-4 at a 24.5 times cost gap, and across all ten Router-Bench models. The row names Mixtral-8x7B and GPT-4, and does not name the other models.',
            claimId: 'llm_apis-65',
            check: { statement: 'In one 2026 study, a safe route to a cheaper model depended on the model pair and the task.', verdict: 'True' },
            badge: 'One 2026 study, Mixtral-8x7B and GPT-4',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Routing on the reasoning strategy as well as the model: by up to how many percent did tokens and API cost drop?',
                min: 0, max: 100, low: 60, high: 60, unit: '%', claimId: 'llm_apis-63',
                reveal: 'By up to 60 percent, while it matched or beat the best single model, in one 2025 study, models not named.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your router escalates a query when the raw confidence of the cheap model is low, and it treats long queries as hard ones. It picks only the model, with one reasoning strategy for every query. It worked on one model pair and one task, and the team wants to reuse it on a new pair and a new task. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the escalation on raw confidence, because the cheap model knows when it is wrong.',
                claimId: 'llm_apis-31',
                feedback: 'The finding "A calibrated quality estimate against raw model confidence" rules this out.',
            },
            {
                text: 'Keep query length as the difficulty signal, because long queries are the hard ones for the model.',
                claimId: 'llm_apis-64',
                feedback: 'The finding "Internal activations against surface features such as query length" rules this out.',
            },
            {
                text: 'Keep one reasoning strategy for every query, because a choice of strategy adds cost and no quality.',
                claimId: 'llm_apis-63',
                feedback: 'The finding "Routing the reasoning strategy and the model against the model alone" rules this out.',
            },
            {
                text: 'Reuse the router on the new pair and task as it is, because a query that is safe for a cheaper model stays safe.',
                claimId: 'llm_apis-65',
                feedback: 'The finding "One model pair and task against another pair and task" rules this out.',
            },
            {
                text: 'Escalate on a calibrated quality estimate, try a signal from inside a model in place of query length, route the reasoning strategy too, and test the router again for each model pair and task.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover routers that do no better than a simple baseline.',
        seeLessonId: 'routers-that-fall-short',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.routersThatFallShort = {
    id: 'routers-that-fall-short',
    area: 'llm_apis',
    title: 'Routers that fall short',
    claimIds: ['llm_apis-60', 'llm_apis-61', 'llm_apis-80'],
    headings: {
        idea: 'Does the Router Beat a Simple Pick?',
        show: 'What Each Router Did',
        apply: 'Checking the Router',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team buys a commercial router, so that each query goes to the right model at the right price. Nobody compares it with a simpler choice, because a router that decides on each query seems better than any fixed pick. As the product grows, the team also raises the cost budget of the router. This lesson looks at routers that fall short, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'Six commercial LLM routers across 14 settings did no better than a router that picks at random between two well-chosen models at matched cost, and some did more than 10 points worse, in one 2026 study, models not named. As the cost budget grows, learned routers default to the most expensive model even when a cheaper one already suffices, in one 2026 study on RouterBench that names GPT-4 only as the quality level.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-818. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Six commercial routers against a random pick between two models', 'No better at matched cost, and some more than 10 points worse', 'One study, 2026, models not named'],
                ['A larger cost budget against the cheaper model that suffices', 'Learned routers default to the most expensive model', 'One study, 2026, GPT-4 as the quality bar'],
            ],
            claimIds: ['llm_apis-60', 'llm_apis-61'],
        },
    },
    // QUIZ-818. From the reader's own purchase (a commercial router), to what a learned router does with more budget.
    findings: [
        {
            heading: 'Six commercial routers against a random pick between two models',
            text: 'Does a commercial router beat a simple baseline? Six commercial LLM routers across 14 settings did no better than a router that picks at random between two well-chosen models at matched cost, and some did more than 10 points worse. One 2026 study found this on a benchmark of eight task categories, and the row does not name the models. The authors trace the gap to routers that ignore difficulty and prefer short queries.',
            claimId: 'llm_apis-60',
            check: { statement: 'In one 2026 study, six commercial routers beat a random pick between two well-chosen models.', verdict: 'False' },
            badge: 'One study, 2026, models not named',
            withMyth: true,
        },
        {
            heading: 'A larger cost budget against the cheaper model that suffices',
            text: 'What happens when you give a learned router more budget? As the cost budget grows, learned routers default to the most expensive model even when a cheaper one already suffices. One 2026 study found this on RouterBench, unimodal and multimodal, and the row names GPT-4 only as the quality level. A ranking-based router cut cost by about 17 percent at GPT-4-level quality.',
            claimId: 'llm_apis-61',
            check: { statement: 'In one 2026 study, learned routers kept cheap queries on a cheap model as the budget grew.', verdict: 'False' },
            badge: 'One study, 2026, GPT-4 as the quality bar',
        },
    ],
    myth: {
        claimId: 'llm_apis-80',
        heading: 'The myth of the dynamic router',
        text: 'The belief goes like this: a dynamic router beats sending everything to one well-chosen model. We searched the research for this belief and found it contradicted. A 2026 study names the promise of routers, and finds six commercial routers no better than a random pick between two well-chosen models at matched cost.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Six commercial routers against a random pick between two well-chosen models at matched cost: some did worse by more than how many points?',
                min: 0, max: 30, low: 10, high: 10, unit: ' points', claimId: 'llm_apis-60',
                reveal: 'More than 10 points worse, in one 2026 study, models not named.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team buys a commercial router and puts it in front of every query. Nobody compares it with a simpler choice at the same cost. As usage grows, the team raises the cost budget of the router, and expects it to keep the cheap queries on the cheap model. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the commercial router without a baseline, because any router beats a random pick between two models.',
                claimId: 'llm_apis-60',
                feedback: 'The finding "Six commercial routers against a random pick between two models" rules this out.',
            },
            {
                text: 'Raise the budget, and trust the router to keep each query on the cheapest model that suffices.',
                claimId: 'llm_apis-61',
                feedback: 'The finding "A larger cost budget against the cheaper model that suffices" rules this out.',
            },
            {
                text: 'Compare the router with a random pick between two well-chosen models at the same cost, and watch how often it sends a query to the most expensive model as the budget grows.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover a small model that tries a task more than once.',
        seeLessonId: 'a-small-model-with-more-tries',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz818Lessons = [exports.routingBetweenCheapAndExpensiveModels, exports.whatARouterDecidesOn, exports.routersThatFallShort];
// ---- QUIZ-819: lessons 25 to 27, Cost & Model Selection. ----
exports.aSmallModelWithMoreTries = {
    id: 'a-small-model-with-more-tries',
    area: 'llm_apis',
    title: 'A small model with more tries',
    claimIds: ['llm_apis-74', 'llm_apis-62', 'llm_apis-75'],
    headings: {
        idea: 'Can a Small Model Make Up for Its Size?',
        show: 'What More Tries Bought',
        apply: 'Giving a Small Model More Tries',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team sends every code task to the largest model that it can buy, and it asks once. The bill is high, but nobody argues with the top of the price list. A smaller model looks like a cheaper way to get worse code. This lesson looks at what a small model gets from more than one try, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Under a matched compute budget, sampling a 13B code model five times and keeping the output that passes the unit tests beat one output from a 70B model by up to 15 percent, in tests of 2024 code models that the row names by size only, and without unit tests the ranking fell short of the large model. Sampling several answers from a small model and keeping the best one let a router cut cost by up to 60 percent with under a 1 percent quality drop, in one 2025 study with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-819. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Five samples of a 13B code model, picked by unit tests, against one 70B output', 'Beat it by up to 15 percent at a matched compute budget, and without unit tests the ranking fell short', '2024 code models, sizes only, not named'],
                ['A router that samples a small model several times against the large model', 'Cost cut by up to 60 percent, with under a 1 percent quality drop', 'One study, 2025, models not named'],
            ],
            claimIds: ['llm_apis-74', 'llm_apis-62'],
        },
    },
    // QUIZ-819. From the reader's own case (one call to the large model), to the same trick inside a router.
    findings: [
        {
            heading: 'Five tries of a 13B model against one try of a 70B model',
            text: 'What if the large model gets one try and the small model gets five? Under a matched compute budget, sampling a 13B code model five times and keeping the output that passes the unit tests beat one output from a 70B model by up to 15 percent. Tests of 2024 code models of several sizes on five tasks found this, and the row gives only the sizes, not the names of the models. The limit is the unit tests: without unit tests to select the winner, ranking the small model\'s outputs fell short of the large model.',
            claimId: 'llm_apis-74',
            check: { statement: 'In tests of 2024 code models, ranking a 13B model\'s outputs without unit tests beat one 70B output.', verdict: 'False' },
            badge: '2024 code models, sizes only, not named',
            withMyth: true,
        },
        {
            heading: 'A router that samples a small model against the large model',
            text: 'Can a router use the same trick? Sampling several answers from a small model and keeping the best one lets a router cut cost by up to 60 percent, with under a 1 percent quality drop. One 2025 study found this on real-world datasets, with small open models against a large one, and the row does not name the models.',
            claimId: 'llm_apis-62',
            check: { statement: 'In one 2025 study, best-of-several sampling of a small model cut router cost by up to 60 percent.', verdict: 'True' },
            badge: 'One study, 2025, models not named',
        },
    ],
    myth: {
        claimId: 'llm_apis-75',
        heading: 'The myth of the larger model',
        text: 'The belief goes like this: a larger model is always the better choice for a task. A 2024 study names it as a common belief and contradicts it: repeated small-model calls with test selection beat one large-model call. Two 2025 and 2026 studies found smaller models good enough on most everyday tasks.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A 13B code model sampled five times, keeping the output that passes the unit tests: by up to how many percent did it beat one output from a 70B model?',
                min: 0, max: 50, low: 15, high: 15, unit: '%', claimId: 'llm_apis-74',
                reveal: 'By up to 15 percent, under a matched compute budget, in tests of 2024 code models.',
            },
            {
                question: 'Several answers sampled from a small model, keeping the best one: by up to how many percent did that let a router cut cost?',
                min: 0, max: 100, low: 60, high: 60, unit: '%', claimId: 'llm_apis-62',
                reveal: 'By up to 60 percent, with under a 1 percent quality drop, in one 2025 study.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team generates code for tasks that come with unit tests, and it sends each task once to the largest model that it can buy. The same large model also answers every query that your router sees. A colleague says that a larger model is always the better choice, so a small model has no place here. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep one call to the largest model for each code task, because one output from a larger model beats several from a smaller one.',
                claimId: 'llm_apis-74',
                feedback: 'The finding "Five tries of a 13B model against one try of a 70B model" rules this out.',
            },
            {
                text: 'Keep every routed query on the large model, because sampling a small model several times costs too much quality.',
                claimId: 'llm_apis-62',
                feedback: 'The finding "A router that samples a small model against the large model" rules this out.',
            },
            {
                text: 'For the code tasks, sample a smaller model several times and keep the output that passes the unit tests, let the router try best-of-several sampling on a small model, and measure the quality on your own traffic.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether a bigger model gives a better answer in one try.',
        seeLessonId: 'is-the-bigger-model-better',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.isTheBiggerModelBetter = {
    id: 'is-the-bigger-model-better',
    area: 'llm_apis',
    title: 'Is the bigger model better?',
    claimIds: ['llm_apis-76', 'llm_apis-79', 'llm_apis-77'],
    headings: {
        idea: 'Does a Bigger Model Pay for Itself?',
        show: 'Did the Bigger Side Win',
        apply: 'Choosing a Model Size',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team picks a model for everyday occupational tasks. One colleague wants the top model, because bigger is better. Another wants the smallest model, because small is cheap and so it must be efficient. This lesson looks at what model size buys, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Smaller open models such as Gemma-3 and Phi-4 gave strong, reliable results on most everyday occupational tasks, while GPT-4o led at a much higher cost, in 2025 tests of eleven models judged by an LLM-based evaluation. Within one model family, the next larger model sometimes gave no gain or did worse on a task, in 2025 tests of 26 open models that the row does not name. The first increases in energy bought large gains, and the last few points of performance cost orders of magnitude more, in a 2026 study of 70 or more small models that the row does not name.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two choices of model size or spend. Did the first one do better?',
            bins: ['The first one did better', 'The first one did not always win out'],
            // QUIZ-819. The recap after the findings, one card for each finding, in their order. The -79 row states "sometimes no gain", so it gets its own bin (QUIZ-760-2).
            cards: [
                { label: 'Results on everyday occupational tasks: GPT-4o, against smaller open models such as Gemma-3 and Phi-4', bin: 0, result: 'GPT-4o led at a much higher cost, and the smaller open models gave strong, reliable results on most tasks, in 2025 tests of eleven models.' },
                { label: 'Results on one task: the next larger model in one family, against the model one size down', bin: 1, result: 'The next larger model sometimes gave no gain or did worse, in 2025 tests of 26 open models that the row does not name.' },
                { label: 'Gain for the energy spent: the first increases in energy, against the last few points of performance', bin: 0, result: 'The first increases bought large gains, and the last few points cost orders of magnitude more, in a 2026 study, models not named.' },
            ],
        },
    },
    // QUIZ-819. From the reader's own case (the top model), to one size step, to the shape of the whole curve.
    findings: [
        {
            heading: 'Smaller open models against GPT-4o on everyday tasks',
            text: 'Do you need the top model for everyday work? Smaller open models such as Gemma-3 and Phi-4 gave strong, reliable results on most everyday occupational tasks, while GPT-4o led at a much higher cost. Tests of eleven proprietary and open-weight models on ten tasks in 2025 found this, judged by an LLM-based evaluation, and the row names only these three models. Conceptual tasks challenged most models.',
            claimId: 'llm_apis-76',
            check: { statement: 'In 2025 tests of eleven models, smaller open models such as Gemma-3 failed most everyday tasks.', verdict: 'False' },
            badge: 'Eleven models, 2025 tests, Gemma-3, Phi-4, GPT-4o',
        },
        {
            heading: 'The next larger model in a family against the one below it',
            text: 'So does the next size up in the same family help? Within one model family, the next larger model sometimes gave no gain or did worse on a task, so the size step must be tested rather than assumed. Tests of 26 open models on knowledge-graph engineering tasks in 2025 found this, and the row does not name the models. The effects were local, and size scaling held in general.',
            claimId: 'llm_apis-79',
            check: { statement: 'In 2025 tests of 26 open models, the next larger model in a family always gained.', verdict: 'False' },
            badge: '26 open models, 2025, not named',
        },
        {
            heading: 'The first increases in energy against the last few points',
            text: 'How much does each step up in energy buy? Model efficiency forms a Pareto frontier: the first increases in energy buy large gains, and the last few points of performance cost orders of magnitude more. A 2026 study found this for 70 or more small models from 2023 to 2025 against two popular LLMs, on five task benchmarks, and the row does not name the models.',
            claimId: 'llm_apis-77',
            check: { statement: 'In a 2026 study, the last few points of performance cost orders of magnitude more energy.', verdict: 'True' },
            badge: '70 or more small models, 2026, not named',
        },
    ],
    // QUIZ-819. No myth: the plan names -78, but it keys no question, so the citations do not hold it and the build reads it as an unknown claim.
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team picks a model for everyday occupational tasks. One colleague wants the most expensive model on every call, and plans to move up to the next size in the family at each release. Another wants the energy budget raised until the last few points of performance arrive. What do you do?',
        hook: true,
        options: [
            {
                text: 'Pay for the most expensive model on every everyday task, because smaller open models cannot give reliable results.',
                claimId: 'llm_apis-76',
                feedback: 'The finding "Smaller open models against GPT-4o on everyday tasks" rules this out.',
            },
            {
                text: 'Move up to the next larger model in the family without a test, because a larger size always gains.',
                claimId: 'llm_apis-79',
                feedback: 'The finding "The next larger model in a family against the one below it" rules this out.',
            },
            {
                text: 'Raise the energy budget for the last few points of performance, because each step up buys about the same gain.',
                claimId: 'llm_apis-77',
                feedback: 'The finding "The first increases in energy against the last few points" rules this out.',
            },
            {
                text: 'Test a smaller open model on your own everyday tasks, test each size step before you take it, and stop spending where the gains flatten out.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how much reasoning effort to pay for on one model.',
        seeLessonId: 'how-much-reasoning-to-pay-for',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howMuchReasoningToPayFor = {
    id: 'how-much-reasoning-to-pay-for',
    area: 'llm_apis',
    title: 'How much reasoning to pay for',
    claimIds: ['llm_apis-32', 'llm_apis-34', 'llm_apis-33'],
    headings: {
        idea: 'How Hard Should the Model Think?',
        show: 'What More Reasoning Bought',
        apply: 'Setting the Reasoning Effort',
        close: 'Boss fight',
    },
    idea: 'Suppose that your app answers mostly easy questions, and the team sets every call to high reasoning effort, just to be safe. The answers come back slowly, and the token bill climbs. When an answer is wrong, the fix seems obvious: think harder. This lesson looks at how much reasoning is worth the money, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Reasoning models spent about 18 times the tokens on basic math without an accuracy gain, and GPT-5 and o-series models gained nothing from low to high reasoning effort, in three studies, one of them from 2025, and hard problems still benefit. Accuracy generally declined as reasoning chains grew, even with problem difficulty controlled, and newer generations declined less, for o1-mini and o3-mini on Omni-MATH in 2025 and in a 2026 budget sweep, as a correlation over chains.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-819. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Low against high reasoning effort on easy problems', 'About 18 times the tokens on basic math, and no gain for GPT-5 and o-series models from low to high effort', 'Three studies, one from 2025, GPT-5, o-series'],
                ['Long reasoning chains against short ones, with difficulty controlled', 'Accuracy generally declined as chains grew, and newer generations declined less', 'o1-mini, o3-mini, 2025, and a 2026 sweep'],
            ],
            claimIds: ['llm_apis-32', 'llm_apis-34'],
        },
    },
    // QUIZ-819. From the reader's own case (the effort setting on easy work), to the length of the chain itself.
    findings: [
        {
            heading: 'Low against high reasoning effort on easy problems',
            text: 'Does a higher reasoning effort pay off on an easy problem? Reasoning models spend far more tokens on easy problems without an accuracy gain: about 18 times the tokens on basic math, and GPT-5 and o-series models gained nothing from low to high reasoning effort. Three studies support this: one 2025 study of 53 models, another of 33 models, and a third of o1-mini against o3-mini. Hard problems still benefit, so the finding is about easy tasks.',
            claimId: 'llm_apis-32',
            check: { statement: 'In tests of reasoning models on easy problems, GPT-5 and o-series models gained accuracy from low to high effort.', verdict: 'False' },
            badge: 'Three studies, one from 2025, GPT-5, o-series',
        },
        {
            heading: 'Long reasoning chains against short ones',
            text: 'And what about the length of the chain itself? Accuracy generally declines as reasoning chains grow, even when problem difficulty is controlled, and newer generations decline less. Tests of o1-mini and o3-mini on Omni-MATH in 2025 found this, and so did a 2026 budget sweep whose models the row does not name. This is a correlation over chains, not proof that cutting a chain helps.',
            claimId: 'llm_apis-34',
            check: { statement: 'In 2025 tests, newer model generations declined more than older ones as reasoning chains grew.', verdict: 'False' },
            badge: 'o1-mini, o3-mini, 2025, and a 2026 sweep',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'llm_apis-33',
        heading: 'The myth of the longer thinking budget',
        text: 'The belief goes like this: a higher reasoning effort or a longer thinking budget buys a better answer. We searched the research for this belief and found it contradicted. One 2026 study names it as the implicit assumption of the field, and finds diminishing returns and correct answers abandoned under extended reasoning.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Basic math problems: about how many times the tokens did reasoning models spend, with no accuracy gain?',
                min: 1, max: 50, low: 18, high: 18, unit: ' times', claimId: 'llm_apis-32',
                reveal: 'About 18 times the tokens, on basic math.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your app answers mostly easy questions, such as basic math, and every call runs at high reasoning effort. When an answer comes back wrong, a colleague wants a longer thinking budget, because a longer chain should mean a better answer. The token bill already climbs every week. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep high reasoning effort on every easy question, because the extra tokens buy accuracy there.',
                claimId: 'llm_apis-32',
                feedback: 'The finding "Low against high reasoning effort on easy problems" rules this out.',
            },
            {
                text: 'Raise the thinking budget after each wrong answer, because accuracy grows as reasoning chains grow.',
                claimId: 'llm_apis-34',
                feedback: 'The finding "Long reasoning chains against short ones" rules this out.',
            },
            {
                text: 'Set a low reasoning effort for easy questions, keep a higher effort for the hard ones, and test any longer budget on your own tasks before you pay for it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to batch the work of many calls.',
        seeLessonId: 'batching-the-work',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz819Lessons = [exports.aSmallModelWithMoreTries, exports.isTheBiggerModelBetter, exports.howMuchReasoningToPayFor];
// ---- QUIZ-820: lessons 28 to 30, Cost & Model Selection and Latency & Streaming. ----
exports.batchingTheWork = {
    id: 'batching-the-work',
    area: 'llm_apis',
    title: 'Batching the work',
    claimIds: ['llm_apis-122', 'llm_apis-123'],
    headings: {
        idea: 'Does Every Sample Need Its Own Call?',
        show: 'What Batching Did',
        apply: 'Batching the Work',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team labels ten thousand support tickets, and the code sends one ticket in each call. Every night the same cluster also summarizes the logs and translates the help pages in bulk, on the same path that serves the chat traffic. Nobody reads those jobs as they run, but they get the same fast lane as a user who waits. This lesson looks at what batching does to the cost of that work, in studies from 2023 and 2026.',
    show: {
        illustrative: false,
        alt: 'Answering several samples in one call cut token and time cost by up to five times with comparable or better accuracy, in 2023 tests on Codex across ten datasets, with the benefit holding for GPT-3.5 and GPT-4. Offline work such as log summarization and bulk translation used up to 30 percent of production GPUs, and serving it as throughput-oriented batch work gave up to 3.9 times better output cost-efficiency, across 1.5 million production tasks in 2026 with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-820. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Several samples in one call against one sample a call', 'Token and time cost cut by up to five times, with comparable or better accuracy', '2023, Codex, GPT-3.5 and GPT-4'],
                ['Offline work as batch work against the interactive path', 'Offline work used up to 30 percent of production GPUs, and batch serving gave up to 3.9 times better output cost-efficiency', '1.5 million production tasks, 2026, models not named'],
            ],
            claimIds: ['llm_apis-122', 'llm_apis-123'],
        },
    },
    // QUIZ-820. From the reader's own case (one sample a call), to the largest effect (offline work on the production fleet).
    findings: [
        {
            heading: 'Several samples in one call against one sample a call',
            text: 'What happens when one call answers several samples at once? Answering several samples in one call cut token and time cost by up to five times, with comparable or better accuracy. Tests in 2023 on Codex across ten datasets found this, and the benefit held for GPT-3.5 and GPT-4. The number of samples in a batch and the complexity of the task change the result, so the gain is not fixed.',
            claimId: 'llm_apis-122',
            check: { statement: 'In 2023 tests on Codex, several samples in one call cut token and time cost but lowered accuracy.', verdict: 'False' },
            badge: '2023, Codex, GPT-3.5 and GPT-4',
        },
        {
            heading: 'Offline work as batch work against the interactive path',
            text: 'And what about the jobs that nobody waits for? Offline LLM work such as log summarization and bulk translation used up to 30 percent of production GPUs. Serving it as throughput-oriented batch work gave up to 3.9 times better output cost-efficiency. Data on 1.5 million production tasks and 23 billion requests across text and multimodal models in 2026 showed this, and the row does not name the models.',
            claimId: 'llm_apis-123',
            check: { statement: 'In 2026 production data, models not named, offline LLM work used up to 30 percent of production GPUs.', verdict: 'True' },
            badge: '1.5 million production tasks, 2026, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Offline work such as log summarization and bulk translation: up to what share of production GPUs did it use?',
                min: 0, max: 100, low: 30, high: 30, unit: '%', claimId: 'llm_apis-123',
                reveal: 'Up to 30 percent, across 1.5 million production tasks in 2026, with models that the row does not name.',
            },
            {
                question: 'That offline work served as throughput-oriented batch work: up to how many times better was its output cost-efficiency?',
                min: 1, max: 10, low: 3.9, high: 3.9, unit: ' times', claimId: 'llm_apis-123',
                reveal: 'Up to 3.9 times, in the same 2026 production data, with models that the row does not name.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team labels ten thousand support tickets with one ticket in each call. Every night, log summaries and bulk translations run on the same latency-first path as the chat traffic. The bill grows each month, and the team looks for a fix. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep one ticket in each call, because several samples in one call cost accuracy.',
                claimId: 'llm_apis-122',
                feedback: 'The finding "Several samples in one call against one sample a call" rules this out.',
            },
            {
                text: 'Leave the nightly jobs on the chat path, because offline work is too small a share of the GPUs to matter.',
                claimId: 'llm_apis-123',
                feedback: 'The finding "Offline work as batch work against the interactive path" rules this out.',
            },
            {
                text: 'Test several tickets in one call on your own task and watch the accuracy as the batch grows, and serve the nightly jobs as throughput-oriented batch work.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how the wait for an answer feels to the user.',
        seeLessonId: 'how-the-wait-feels',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howTheWaitFeels = {
    id: 'how-the-wait-feels',
    area: 'llm_apis',
    title: 'How the wait feels',
    claimIds: ['llm_apis-25', 'llm_apis-27', 'llm_apis-28', 'llm_apis-26'],
    headings: {
        idea: 'Is Faster Always Better for the User?',
        show: 'What the Wait Did',
        apply: 'Designing the Wait',
        close: 'Boss fight',
    },
    idea: 'Suppose that your chat assistant shows a blank screen until the answer arrives. The team sets one goal: get the first token out faster, whatever it costs. Every second shaved off goes on a slide, and the slide gets a round of applause. This lesson looks at how the wait for an answer feels to the user, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'Users who waited 2 seconds for the first token rated outputs as less thoughtful and useful than users who waited 9 or 20 seconds, and their interaction behavior did not change, in one controlled 2026 experiment on knowledge tasks with a model that the row does not name. Waiting-time satisfaction depended on end-to-end latency and response length in non-linear ways, in 2,189 ratings from 178 crowd workers in an emulated 2025 interface. Visible feedback during the wait, such as a typing indicator or conversational fillers, reduced perceived latency and its harm to satisfaction, in three 2024 and 2025 studies of LLM-powered chatbots and agents, with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-820. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A 2-second wait against a 9- or 20-second wait', 'The 2-second group rated outputs as less thoughtful and useful, and its interaction behavior did not change', 'One experiment, 2026, model not named'],
                ['Latency and response length against satisfaction', 'Satisfaction depended on both in non-linear ways', '178 crowd workers, 2025, model not named'],
                ['Visible feedback during the wait against none', 'A typing indicator or fillers reduced perceived latency and its harm to satisfaction', 'Three studies, 2024 and 2025, models not named'],
            ],
            claimIds: ['llm_apis-25', 'llm_apis-27', 'llm_apis-28'],
        },
    },
    // QUIZ-820. From the reader's own belief (faster is better), to the shape of the effect, to the fix during the wait.
    findings: [
        {
            heading: 'A 2-second wait against a 9- or 20-second wait',
            text: 'Does a faster first token make a better answer in the eyes of the user? Users who waited 2 seconds for the first token rated outputs as less thoughtful and useful than users who waited 9 or 20 seconds. Their interaction behavior did not change. One controlled 2026 experiment on knowledge tasks found this, and the row does not name the model. Long waits sometimes turned into frustration or doubts about reliability, so a longer wait is no free win.',
            claimId: 'llm_apis-25',
            check: { statement: 'In one 2026 experiment, users who waited 2 seconds rated outputs as more thoughtful than those who waited longer.', verdict: 'False' },
            badge: 'One experiment, 2026, model not named',
            withMyth: true,
        },
        {
            heading: 'Latency and response length against satisfaction',
            text: 'So is there one wait that suits every answer? Waiting-time satisfaction with an LLM depends on end-to-end latency and response length in non-linear ways. The 2,189 ratings from 178 crowd workers in an emulated 2025 interface showed this, and the row does not name the model. One latency target for short and long answers alike ignores the length side of that result.',
            claimId: 'llm_apis-27',
            check: { statement: 'In 2025 ratings from 178 crowd workers, satisfaction depended on latency and response length in non-linear ways.', verdict: 'True' },
            badge: '178 crowd workers, 2025, model not named',
        },
        {
            heading: 'Visible feedback during the wait against none',
            text: 'What can the interface do while the user waits? Visible feedback during the wait, such as a typing indicator or conversational fillers, reduces perceived latency and its harm to satisfaction. Three 2024 and 2025 studies of LLM-powered chatbots and agents found this, and the row does not name the models. In one of them, latency above 4 seconds degraded the experience without fillers.',
            claimId: 'llm_apis-28',
            check: { statement: 'In three 2024 and 2025 studies, a typing indicator or fillers left perceived latency unchanged.', verdict: 'False' },
            badge: 'Three studies, 2024 and 2025, models not named',
        },
    ],
    myth: {
        claimId: 'llm_apis-26',
        heading: 'The myth of the fastest answer',
        text: 'The belief goes like this: the faster an LLM response arrives, the better users judge it. We searched for this belief and found it contradicted. The 2026 experiment opens by naming it as the common assumption, and it found the reverse for answer quality. Earlier chatbot work from 2022, before LLMs, already found opposing effects of delay.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Some users waited only a short time for the first token, and rated outputs as less thoughtful and useful. How many seconds did they wait?',
                min: 0, max: 30, low: 2, high: 2, unit: ' seconds', claimId: 'llm_apis-25',
                reveal: '2 seconds, against 9 or 20 seconds for the other users, in one controlled 2026 experiment.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your chat assistant shows a blank screen until the answer arrives. The team plans to push the first token out as fast as possible, and to set one latency target for short and long answers alike. What do you do?',
        hook: true,
        options: [
            {
                text: 'Push the first token out as fast as possible, because users always judge a faster answer as better.',
                claimId: 'llm_apis-25',
                feedback: 'The finding "A 2-second wait against a 9- or 20-second wait" rules this out.',
            },
            {
                text: 'Set one latency target for every answer, because satisfaction falls in a straight line as the wait grows, whatever the length.',
                claimId: 'llm_apis-27',
                feedback: 'The finding "Latency and response length against satisfaction" rules this out.',
            },
            {
                text: 'Keep the blank screen, because what the user sees during the wait does not change how long it feels.',
                claimId: 'llm_apis-28',
                feedback: 'The finding "Visible feedback during the wait against none" rules this out.',
            },
            {
                text: 'Show a typing indicator or a filler during the wait, test the wait against the length of each answer, and do not treat the fastest first token as the goal.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what sets the time of a call.',
        seeLessonId: 'output-tokens-set-the-time',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.outputTokensSetTheTime = {
    id: 'output-tokens-set-the-time',
    area: 'llm_apis',
    title: 'Output tokens set the time',
    claimIds: ['llm_apis-108', 'llm_apis-109', 'llm_apis-112'],
    headings: {
        idea: 'What Sets the Time of a Call?',
        show: 'Which Side Came Out Ahead',
        apply: 'Timing the Call',
        close: 'Boss fight',
    },
    idea: 'Suppose that your calls feel slow, so the team cuts the system prompt in half and moves to the smallest model on the menu. Both moves look obvious: less to read, less to compute. Then the release puts a strict cap on output length for a phone app, and nobody looks at the choice of model again. This lesson looks at what sets the time of a call, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'The time of a call was driven by the tokens generated rather than the tokens read, and longer reasoning chains raised latency linearly, in a 2022 study of nine public models, a 2025 study on Qwen2.5-14B and a 2026 analysis of vision-language decoders, with the other models not named. A large model that answers in few tokens can finish sooner than a small model that answers at length, with comparable accuracy, in one 2026 study of vision-language models that the row does not name. Under a strict output-length budget, the best model size and prompt style differed from the best choice without a budget, in 2025 tests of about 30 LLMs that the row does not name.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides of a call. Which one came out ahead?',
            bins: ['The first one came out ahead', 'The second one came out ahead', 'The best choice differed between them'],
            // QUIZ-820. The recap after the findings, one card for each finding, in their order. The rows point in opposite directions, so the bins state each row (QUIZ-758-1).
            cards: [
                { label: 'What drives the time of a call: the tokens read, against the tokens generated', bin: 1, result: 'The tokens generated drove the time, in studies from 2022 to 2026, with Qwen2.5-14B named and the other models not.' },
                { label: 'Finishing sooner: a large model with few tokens, against a small model at length', bin: 0, result: 'The large model can finish sooner, with comparable accuracy, when it answers in few tokens and the small one answers at length, in one 2026 study of vision-language models not named.' },
                { label: 'The best model size and prompt style: under a strict output budget, against no budget', bin: 2, result: 'The best choice differed, in 2025 tests of about 30 LLMs that the row does not name.' },
            ],
        },
    },
    // QUIZ-820. From the reader's own case (a shorter prompt), to the model size, to the limit of a choice made with no budget.
    findings: [
        {
            heading: 'The tokens read against the tokens generated',
            text: 'What sets the time of a call, the tokens that the model reads or the tokens that it writes? The time of a call is driven by the number of tokens generated rather than the number read, and longer reasoning chains raise latency linearly. A 2022 study of nine public models, a 2025 study on Qwen2.5-14B and a 2026 analysis of vision-language decoders found this. The row names Qwen2.5-14B and does not name the other models.',
            claimId: 'llm_apis-108',
            check: { statement: 'In studies from 2022 to 2026, the tokens a model reads drove call time more than tokens generated.', verdict: 'False' },
            badge: '2022 to 2026, Qwen2.5-14B, others not named',
        },
        {
            heading: 'A large model with few tokens against a small model at length',
            text: 'Then surely the small model is the fast one? A large model that answers in few tokens can finish sooner than a small model that answers at length, with comparable accuracy. One 2026 study of vision-language models found this on simulated and real benchmarks, and the row does not name the models. The finding says can, not will: it holds when the large model answers in few tokens and the small one answers at length.',
            claimId: 'llm_apis-109',
            check: { statement: 'In one 2026 study, a large model with short answers could finish sooner than a small model answering at length.', verdict: 'True' },
            badge: 'One study, 2026 vision-language models, not named',
        },
        {
            heading: 'A strict output budget against no budget',
            text: 'So can you pick the best model and prompt once, and keep them? Under a strict output-length budget, the best model size and prompt style differ from the best choice without a budget. Tests of about 30 LLMs on common reasoning datasets in 2025 found this, with token budgets mapped to device latency, and the row does not name the models. So a choice made on a benchmark with no budget can be the wrong choice under a strict one.',
            claimId: 'llm_apis-112',
            check: { statement: 'In 2025 tests of about 30 LLMs, a strict output budget left the best model size unchanged.', verdict: 'False' },
            badge: 'About 30 LLMs, 2025, not named',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your calls feel slow. The team plans to cut the system prompt in half and to move to the smallest model, whose answers run long. The model size and prompt style came from a benchmark with no output budget, and the phone app will ship with a strict cap on output length. What do you do?',
        hook: true,
        options: [
            {
                text: 'Cut the system prompt in half, because the tokens that the model reads set the time of the call.',
                claimId: 'llm_apis-108',
                feedback: 'The finding "The tokens read against the tokens generated" rules this out.',
            },
            {
                text: 'Move to the smallest model, because a small model always finishes before a large one.',
                claimId: 'llm_apis-109',
                feedback: 'The finding "A large model with few tokens against a small model at length" rules this out.',
            },
            {
                text: 'Keep the model size and prompt style that won with no budget, because the best choice holds under a strict output cap.',
                claimId: 'llm_apis-112',
                feedback: 'The finding "A strict output budget against no budget" rules this out.',
            },
            {
                text: 'Measure the tokens that each call generates, time a large model with short answers against the small one, and pick the model size and prompt style under your own output budget.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover where the wait on the server comes from.',
        seeLessonId: 'where-the-server-wait-comes-from',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz820Lessons = [exports.batchingTheWork, exports.howTheWaitFeels, exports.outputTokensSetTheTime];
// ---- QUIZ-821: lessons 31 to 33, Latency & Streaming. ----
exports.whereTheServerWaitComesFrom = {
    id: 'where-the-server-wait-comes-from',
    area: 'llm_apis',
    title: 'Where the server wait comes from',
    claimIds: ['llm_apis-68', 'llm_apis-69', 'llm_apis-70', 'llm_apis-81'],
    headings: {
        idea: 'Why Does the First Word Take So Long?',
        show: 'What the Server Wait Showed',
        apply: 'Finding the Wait',
        close: 'Boss fight',
    },
    idea: 'Suppose that users of your chat feature wait several seconds before the first word appears. The obvious suspect is the big model, so the team plans a move to a smaller one. Meanwhile the serving dashboard says that everything is fine. This lesson looks at where the wait on a serving system comes from, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Time to first token on a public serving system was often driven by queuing rather than prompt processing, and 8B and 70B models showed nearly the same user-perceived latency, in a five-month 2025 to 2026 trace of 337,000 requests to Apertus models whose versions the row does not name. In the same trace, the observable features of a request predicted its output length poorly, so scheduling by expected size at arrival is hard. Standard serving metrics can improve while the user experience gets worse, in one 2024 analysis of open serving systems with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-821. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Queuing against prompt processing, and 8B against 70B', 'Queuing often drove time to first token, and the two sizes showed nearly the same user-perceived latency', 'Apertus trace, 2025 to 2026, versions not named'],
                ['The features of a request against its output length', 'The features predicted output length poorly, so scheduling by expected size at arrival is hard', 'The same Apertus trace, 2025 to 2026'],
                ['Standard serving metrics against the user experience', 'The metrics can improve while the user experience gets worse', 'One analysis, 2024, models not named'],
            ],
            claimIds: ['llm_apis-68', 'llm_apis-69', 'llm_apis-70'],
        },
    },
    // QUIZ-821. From the reader's own case (the wait before the first token), to the scheduling that the wait invites, to the metric that hides it.
    findings: [
        {
            heading: 'Queuing against prompt processing, and 8B against 70B',
            text: 'Where does the wait before the first token come from? On a public serving system, time to first token was often driven by queuing rather than prompt processing. And 8B and 70B models showed nearly the same user-perceived latency. A five-month trace of 337,000 requests to Apertus models, from 2025 to 2026, found this, and the row names the model family and its sizes but no model version. It covers one open model family on one public deployment.',
            claimId: 'llm_apis-68',
            check: { statement: 'In a 2025 to 2026 Apertus trace, 70B models had far higher user-perceived latency than 8B ones.', verdict: 'False' },
            badge: 'Apertus trace, 2025 to 2026, versions not named',
            withMyth: true,
        },
        {
            heading: 'The features of a request against its output length',
            text: 'Can the server at least tell which requests will run long? The observable features of a request predict its output length poorly. So scheduling requests by their expected size at arrival is hard. The same 2025 to 2026 trace of Apertus models found this, and the row names no model version.',
            claimId: 'llm_apis-69',
            check: { statement: 'In the 2025 to 2026 Apertus trace, the features of a request predicted its output length well.', verdict: 'False' },
            badge: 'The same Apertus trace, 2025 to 2026',
        },
        {
            heading: 'Standard serving metrics against the user experience',
            text: 'So can the serving dashboard tell you how users fare? Standard serving metrics can improve while the user experience gets worse. Delaying some tokens can raise SLO attainment, and abandoning requests can raise system throughput figures. One 2024 analysis across several open LLM serving systems and workloads found this, and the row does not name the models.',
            claimId: 'llm_apis-70',
            check: { statement: 'In one 2024 analysis, abandoning requests could raise system throughput figures.', verdict: 'True' },
            badge: 'One analysis, 2024, models not named',
        },
    ],
    myth: {
        claimId: 'llm_apis-81',
        heading: 'The myth of the faster small model',
        text: 'The belief goes like this: a smaller model always gives the user a faster response. A 2026 serving-trace study named this as a common assumption and contradicted it. There, 8B and 70B models showed nearly the same user-perceived latency, and queuing often drove time to first token.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Users of your public chat endpoint wait several seconds before the first token appears. The team serves a 70B model and blames its size. Find what drives the wait.',
        illustrative: true,
        clues: [
            { label: 'The smaller model', text: 'Last month the team moved half of the traffic to an 8B model, and the wait before the first token barely changed.' },
            { label: 'The prompts', text: 'Short prompts and long prompts wait about the same time before the first token.' },
            { label: 'The clock', text: 'The wait grows at the busy hours of the day, when many requests arrive at once.' },
            {
                label: 'The 2025 to 2026 serving trace', claimId: 'llm_apis-68',
                text: 'In a trace of Apertus models from 2025 to 2026, time to first token was often driven by queuing rather than prompt processing.',
            },
        ],
        suspects: ['The size of the model', 'The length of the prompts', 'Requests that wait in the queue'],
        culprit: 2,
        solution: 'Requests that wait in the queue. The move to the 8B model barely changed the wait, which rules out the size, and short and long prompts wait alike, which rules out prompt processing. The wait grows when many requests arrive at once, and in the 2025 to 2026 trace, queuing often drove time to first token.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Users of your public chat endpoint wait several seconds before the first token, and a colleague wants to move to a much smaller model. Another plans to schedule each request by the output length that its features predict at arrival. The serving dashboard shows higher SLO attainment and higher throughput this week, so a third says that the problem is gone. What do you do?',
        hook: true,
        options: [
            {
                text: 'Move to a much smaller model, because a smaller model gives the user a faster response.',
                claimId: 'llm_apis-68',
                feedback: 'The finding "Queuing against prompt processing, and 8B against 70B" rules this out.',
            },
            {
                text: 'Schedule each request by the output length that its features predict at arrival.',
                claimId: 'llm_apis-69',
                feedback: 'The finding "The features of a request against its output length" argues against this, in one 2025 to 2026 trace.',
            },
            {
                text: 'Call the problem solved, because SLO attainment and throughput went up.',
                claimId: 'llm_apis-70',
                feedback: 'The finding "Standard serving metrics against the user experience" rules this out.',
            },
            {
                text: 'Measure how much of the wait before the first token is spent in the queue, and track the wait and the abandoned requests that users see, beside the standard metrics.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a few long responses hold up the wait for every other request.',
        seeLessonId: 'the-long-tail-of-output',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.theLongTailOfOutput = {
    id: 'the-long-tail-of-output',
    area: 'llm_apis',
    title: 'The long tail of output',
    claimIds: ['llm_apis-113', 'llm_apis-111', 'llm_apis-110', 'llm_apis-114'],
    headings: {
        idea: 'Why Do a Few Long Answers Slow Everyone?',
        show: 'What the Long Answers Did',
        apply: 'Taming the Long Tail',
        close: 'Boss fight',
    },
    idea: 'Suppose that most answers from your model take a second or two, but now and then one runs for pages. Those rare answers look like a curiosity, not a problem. Yet at the busy hours, users complain that everything is slow. This lesson looks at the long tail of output and what it does to the wait, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'LLM output length follows a heavy-tailed distribution, so a few long responses dominate the wait for everyone else, in a 2026 analysis of serving data and a 2024 queueing study. Ordinary prompts can trigger excessively long outputs, and a fixed conciseness reminder shortened the long tail for most models, in 2026 tests of nine open and closed models that the row does not name. Capping the output length of a very small fraction of requests significantly reduced queueing delay for all of them, in one 2024 queueing model checked against simulation. A client-side scheduler needs only a coarse estimate of output size, and removing it inflated short-request p95 latency by up to 5.8 times, in one 2026 evaluation.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-821. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A few long responses against the rest', 'Output length is heavy-tailed, so a few long responses dominate the wait for everyone else', '2026 analysis, 2024 queueing study, models not named'],
                ['A fixed conciseness reminder against none', 'Ordinary prompts can trigger excessively long outputs, and the reminder shortened the long tail for most models', 'Nine models, 2026, not named'],
                ['A cap on a very small fraction of requests against no cap', 'The cap significantly reduced queueing delay for all requests', 'One queueing model and simulation, 2024'],
                ['A coarse size estimate against none in a client-side scheduler', 'A coarse estimate is enough, and removing it inflated short-request p95 latency by up to 5.8 times', 'One evaluation, 2026, models not named'],
            ],
            claimIds: ['llm_apis-113', 'llm_apis-111', 'llm_apis-110', 'llm_apis-114'],
        },
    },
    // QUIZ-821. From the reader's own case (a few long answers), to the smallest fix in the prompt, to a cap, to a scheduler on the client.
    findings: [
        {
            heading: 'A few long responses against the rest',
            text: 'Why does a rare long answer slow down everyone else? LLM output length follows a heavy-tailed distribution, so a few long responses dominate the wait for everyone else. A 2026 analysis of empirical serving data and a 2024 queueing study found this. The row does not name the models.',
            claimId: 'llm_apis-113',
            check: { statement: 'In a 2026 analysis and a 2024 study, a few long responses dominated the wait for everyone else.', verdict: 'True' },
            badge: '2026 analysis, 2024 queueing study, models not named',
        },
        {
            heading: 'A fixed conciseness reminder against none',
            text: 'Where do the long answers come from? Ordinary prompts can trigger excessively long outputs across open and closed models. A fixed conciseness reminder shortened the long tail for most models. Tests of nine open and closed models in 2026, with a 5,000-token cap, found this, and the row does not name the models.',
            claimId: 'llm_apis-111',
            check: { statement: 'In 2026 tests of nine models, a fixed conciseness reminder shortened the long tail for every model.', verdict: 'False' },
            badge: 'Nine models, 2026, not named',
        },
        {
            heading: 'A cap on a very small fraction of requests against no cap',
            text: 'Do you have to cap every request to help the queue? Capping the output length of a very small fraction of requests significantly reduced queueing delay for all of them. One 2024 queueing model, checked against event-driven simulation, found this. The row names no LLM: the result comes from a queueing model and a simulation.',
            claimId: 'llm_apis-110',
            check: { statement: 'In one 2024 queueing model, a cap on a very small fraction of requests reduced queueing delay for all.', verdict: 'True' },
            badge: 'One queueing model and simulation, 2024',
        },
        {
            heading: 'A coarse size estimate against none in a client-side scheduler',
            text: 'What if you call a hosted API and cannot touch its server? Client-side scheduling against a black-box LLM API needs only a coarse estimate of the output size of each request. Removing that estimate inflated short-request p95 latency by up to 5.8 times. One 2026 controlled evaluation of a client-side scheduler found this, and the row does not name the models.',
            claimId: 'llm_apis-114',
            check: { statement: 'In one 2026 evaluation, a client-side scheduler needed an exact estimate of the output size of each request.', verdict: 'False' },
            badge: 'One evaluation, 2026, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A client-side scheduler with its coarse estimate of output size removed: by up to how many times did short-request p95 latency grow?',
                min: 1, max: 10, low: 5.8, high: 5.8, unit: ' times', claimId: 'llm_apis-114',
                reveal: 'Up to 5.8 times, in one 2026 controlled evaluation of a client-side scheduler.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your service sends every request to a hosted LLM API whose server you cannot change. Most answers are short, but now and then an ordinary prompt sets off a very long one, and users at busy hours complain. The team has no output cap, no instruction on length, and a client-side scheduler that the team plans to drop because it cannot predict exact output sizes. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ignore the long answers, because a few rare responses cannot slow down the rest.',
                claimId: 'llm_apis-113',
                feedback: 'The finding "A few long responses against the rest" rules this out.',
            },
            {
                text: 'Leave the prompts as they are, because no reminder in the prompt changes how long the answers run.',
                claimId: 'llm_apis-111',
                feedback: 'The finding "A fixed conciseness reminder against none" rules this out.',
            },
            {
                text: 'Cap no request, because a cap must cover most requests before the queue moves faster.',
                claimId: 'llm_apis-110',
                feedback: 'The finding "A cap on a very small fraction of requests against no cap" argues against this, in a 2024 queueing model.',
            },
            {
                text: 'Drop the client-side scheduler, because a scheduler with only a coarse size estimate does not help.',
                claimId: 'llm_apis-114',
                feedback: 'The finding "A coarse size estimate against none in a client-side scheduler" rules this out.',
            },
            {
                text: 'Add a conciseness reminder, set an output cap that cuts only the rare very long answers, and keep the client-side scheduler with a coarse estimate of each output size.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how streaming changes the wait that the user sees.',
        seeLessonId: 'what-streaming-fixes',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatStreamingFixes = {
    id: 'what-streaming-fixes',
    area: 'llm_apis',
    title: 'What streaming fixes',
    claimIds: ['llm_apis-72', 'llm_apis-29', 'llm_apis-71', 'llm_apis-73'],
    headings: {
        idea: 'Does Streaming End the Wait?',
        show: 'What Streaming Did',
        apply: 'Streaming the Answer',
        close: 'Boss fight',
    },
    idea: 'Suppose that your chat feature feels slow, and someone says that the answer is streaming. Turn it on, and the words appear as the model writes them, so the wait is gone. Or is it? This lesson looks at what streaming fixes and what it leaves, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'For a reasoning model, the reasoning that runs before the answer is the main delay before the user sees usable content, in one 2026 study with models that the row does not name. Streamed chat responses stall under unstable networks because one lost packet blocks the rendering of later tokens that already arrived, in a 2024 measurement of ChatGPT, Claude and Bard. Pacing streamed text to the reader\'s rhythm reduced frustration against standard streaming on programming tasks, in one 2026 study with 24 participants. In a pipeline of several models, streaming each stage\'s partial output into the next cut time to first token by up to 93 percent with quality kept, in one 2025 study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-821. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The reasoning before the answer against the rest of the wait', 'The reasoning is the main delay before the user sees usable content', 'One study, 2026, models not named'],
                ['A stream on an unstable network against a stable one', 'One lost packet blocks the rendering of later tokens that already arrived', 'ChatGPT, Claude and Bard, 2024, versions not named'],
                ['Text paced to the reader against standard streaming', 'Pacing reduced frustration on programming tasks', 'One study, 24 participants, 2026, model not named'],
                ['Streaming between pipeline stages against waiting for each stage', 'Time to first token cut by up to 93 percent, with quality kept', 'One study, 2025, models not named'],
            ],
            claimIds: ['llm_apis-72', 'llm_apis-29', 'llm_apis-71', 'llm_apis-73'],
        },
    },
    // QUIZ-821. From what streaming cannot hide (the reasoning first), to the stream on the network, to its pace, to the largest effect between models.
    findings: [
        {
            heading: 'The reasoning before the answer against the rest of the wait',
            text: 'What does the user wait for when the model reasons first? For a reasoning model, the reasoning that runs before the answer is the main delay before the user sees usable content. One 2026 study of chain-of-thought streaming under varied network bandwidth found this. The row does not name the models.',
            claimId: 'llm_apis-72',
            check: { statement: 'In one 2026 study, models not named, network bandwidth was the main delay before usable content.', verdict: 'False' },
            badge: 'One study, 2026, models not named',
        },
        {
            heading: 'A stream on an unstable network against a stable one',
            text: 'Does the stream reach the user as it leaves the server? Streamed chat responses stall under unstable networks, because one lost packet blocks the rendering of later tokens that already arrived. A 2024 measurement of ChatGPT, Claude and Bard found this. The row names these products and no model version.',
            claimId: 'llm_apis-29',
            check: { statement: 'In a 2024 measurement, one lost packet blocked the rendering of later tokens that already arrived.', verdict: 'True' },
            badge: 'ChatGPT, Claude and Bard, 2024, versions not named',
        },
        {
            heading: 'Text paced to the reader against standard streaming',
            text: 'Can the pace of the stream matter too? Pacing streamed text to the rhythm of the reader reduced frustration against standard streaming on programming tasks. One controlled 2026 study with 24 participants found this, after a 12-person pilot. The row does not name the model that produced the text.',
            claimId: 'llm_apis-71',
            check: { statement: 'In one 2026 study, text paced to the reader raised frustration against standard streaming.', verdict: 'False' },
            badge: 'One study, 24 participants, 2026, model not named',
        },
        {
            heading: 'Streaming between pipeline stages against waiting for each stage',
            text: 'And what if one model feeds the next? In a pipeline of several models, streaming the partial output of each stage into the next cut time to first token by up to 93 percent with quality kept. One 2025 study on Mixture-of-Agents style inference found this, and the row does not name the models. The finding covers a pipeline of models, not a single call.',
            claimId: 'llm_apis-73',
            check: { statement: 'In one 2025 study, streaming between pipeline stages cut time to first token but lowered quality.', verdict: 'False' },
            badge: 'One study, 2025, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A pipeline of several models, where each stage streams its partial output into the next: by up to how many percent did time to first token drop?',
                min: 0, max: 100, low: 93, high: 93, unit: '%', claimId: 'llm_apis-73',
                reveal: 'By up to 93 percent, with quality kept, in one 2025 study on Mixture-of-Agents style inference.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your product runs a reasoning model behind a chat window, and many users connect over shaky mobile networks. The answer comes from a pipeline of three models, where each stage waits for the full output of the one before. The team plans to turn on standard token streaming in the window and call the wait solved. What do you do?',
        hook: true,
        options: [
            {
                text: 'Count on streaming to show usable content at once, because the reasoning before the answer adds little delay.',
                claimId: 'llm_apis-72',
                feedback: 'The finding "The reasoning before the answer against the rest of the wait" rules this out.',
            },
            {
                text: 'Assume that the stream reaches every user smoothly, because tokens that arrived render at once on any network.',
                claimId: 'llm_apis-29',
                feedback: 'The finding "A stream on an unstable network against a stable one" rules this out.',
            },
            {
                text: 'Show each token the moment it arrives, because the pace of the stream makes no difference to the reader.',
                claimId: 'llm_apis-71',
                feedback: 'The finding "Text paced to the reader against standard streaming" argues against this, on programming tasks.',
            },
            {
                text: 'Keep each stage of the pipeline waiting for the full output of the one before, because streaming between stages costs quality.',
                claimId: 'llm_apis-73',
                feedback: 'The finding "Streaming between pipeline stages against waiting for each stage" rules this out.',
            },
            {
                text: 'Stream the partial output between the pipeline stages, plan for the reasoning delay before usable content, test the stream on unstable networks, and pace the text to the reader.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how an app avoids a wait on each tool call.',
        seeLessonId: 'not-waiting-on-each-tool-call',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz821Lessons = [exports.whereTheServerWaitComesFrom, exports.theLongTailOfOutput, exports.whatStreamingFixes];
// ---- QUIZ-822: lessons 34 to 36, the end of Latency & Streaming and the start of Failures & Maintenance. ----
exports.notWaitingOnEachToolCall = {
    id: 'not-waiting-on-each-tool-call',
    area: 'llm_apis',
    title: 'Not waiting on each tool call',
    claimIds: ['llm_apis-125', 'llm_apis-126'],
    headings: {
        idea: 'Must the Model Wait on Each Tool Call?',
        show: 'What Each Timing Did',
        apply: 'Timing the Tool Calls',
        close: 'Boss fight',
    },
    idea: 'Suppose that your assistant takes spoken requests, so the instruction arrives in pieces while the user talks. Each time the model calls a function, it stops and waits for the result before it writes another word, like a cook who stares at the kettle. A colleague wants to swing the other way and fire each tool on the first words of the request. This lesson looks at when the model should wait on a tool call, in one study from 2024 and one from 2026.',
    show: {
        illustrative: false,
        alt: 'Letting the model keep generating while function calls run, rather than blocking on each call, cut task completion latency by 1.6 to 5.4 times, in one 2024 study on the Berkeley Function Calling Leaderboard tasks with models that the row does not name. Invoking a tool while the instruction was still arriving saved time but risked missing arguments and the wrong tool, and committing only when the tool state was complete improved accuracy, in one 2026 study on Glaive Function Calling v2 with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-822. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Generating while function calls run against blocking on each call', 'Task completion latency cut by 1.6 to 5.4 times', 'One study, 2024, models not named'],
                ['A tool call on a partial instruction against one on a complete tool state', 'The early call saved time but risked missing arguments and the wrong tool, and the complete state improved accuracy', 'One study, 2026, models not named'],
            ],
            claimIds: ['llm_apis-125', 'llm_apis-126'],
        },
    },
    // QUIZ-822. From the reader's own case (a model that blocks on each call), to the furthest step, a call before the instruction is complete.
    findings: [
        {
            heading: 'Generating while function calls run against blocking on each call',
            text: 'Does the model have to sit idle while each function call runs? Letting the model keep generating while function calls run, rather than blocking on each call, cut task completion latency by 1.6 to 5.4 times. One 2024 study found this on the Berkeley Function Calling Leaderboard tasks, and the row does not name the models. The figure is for the time to complete a task, not for whether its answers were right.',
            claimId: 'llm_apis-125',
            check: { statement: 'In one 2024 study, models not named, generating while function calls ran made tasks finish slower.', verdict: 'False' },
            badge: 'One study, 2024, models not named',
        },
        {
            heading: 'A tool call on a partial instruction against one on a complete tool state',
            text: 'Can the call start even earlier, while the user is still giving the instruction? Invoking a tool while the instruction is still arriving saves time, but it risks missing arguments and the wrong tool. Committing to the call only when the tool state is complete improved accuracy. One 2026 study found this on Glaive Function Calling v2 with instructions that arrived piece by piece, and the row does not name the models.',
            claimId: 'llm_apis-126',
            check: { statement: 'In one 2026 study, models not named, a tool call on a partial instruction risked the wrong tool.', verdict: 'True' },
            badge: 'One study, 2026, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A model that keeps generating while its function calls run, rather than blocking on each call: by how many times did task completion latency drop?',
                min: 1, max: 10, low: 1.6, high: 5.4, unit: ' times', claimId: 'llm_apis-125',
                reveal: 'By 1.6 to 5.4 times, in one 2024 study on the Berkeley Function Calling Leaderboard tasks.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant takes spoken requests, so each instruction arrives in pieces while the user talks. Today the model blocks on each function call until its result comes back. A colleague proposes to fire each tool as soon as the first words of the instruction arrive, to save time. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the model blocked on each function call, because generating while the calls run saves little time.',
                claimId: 'llm_apis-125',
                feedback: 'The finding "Generating while function calls run against blocking on each call" rules this out.',
            },
            {
                text: 'Fire each tool on the first words of the instruction, because the earliest call costs nothing in accuracy.',
                claimId: 'llm_apis-126',
                feedback: 'The finding "A tool call on a partial instruction against one on a complete tool state" rules this out.',
            },
            {
                text: 'Let the model keep generating while its function calls run, and commit to a tool call only when its tool state is complete.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what happens when the API refuses a call under a rate limit.',
        seeLessonId: 'rate-limits-and-retries',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.rateLimitsAndRetries = {
    id: 'rate-limits-and-retries',
    area: 'llm_apis',
    title: 'Rate limits and retries',
    claimIds: ['llm_apis-41', 'llm_apis-98', 'llm_apis-99', 'llm_apis-100'],
    headings: {
        idea: 'Is a Rate Limit Only a Short Wait?',
        show: 'What Each Retry Setup Did',
        apply: 'Handling a Shared Rate Limit',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team runs a fleet of coding agents on one API key, and the provider answers some calls with HTTP 429. Each agent backs off and tries again, so the problem should sort itself out. It is only a rate limit, after all, not a real outage. This lesson looks at rate limits and retries, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Rate limiting was the most damaging injected fault for tool-using agents, and LLM workloads made retries and rate limiting more disruptive at the API gateway than conventional workloads, in tests of Gemini 2.0 Flash and GPT-4o in 2026 and one 2026 gateway study. Without coordination, 72 to 100 percent of agents on one rate-limited endpoint failed under contention, and a coordinating proxy cut failures to 0 to 18 percent, in one 2026 study with models that the row does not name. Plain exponential backoff caused excessive retries on a shared quota, and adaptive client-side retry scheduling cut HTTP 429 errors by up to 97.3 percent, in one 2025 emulation on HTTP APIs in general.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-822. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Rate limiting against the other injected faults', 'The most damaging fault for tool-using agents, and more disruptive at the gateway for LLM workloads', 'Gemini 2.0 Flash, GPT-4o, 2026, and one gateway study'],
                ['A coordinating proxy against uncoordinated agents on one endpoint', 'Failures fell from 72 to 100 percent to 0 to 18 percent, with transparent retry the most important part', 'One study, 2026, models not named'],
                ['Adaptive retry scheduling against plain exponential backoff', 'Plain backoff caused excessive retries, and adaptive scheduling cut HTTP 429 errors by up to 97.3 percent', 'One 2025 emulation, HTTP APIs, no model'],
            ],
            claimIds: ['llm_apis-41', 'llm_apis-98', 'llm_apis-99'],
        },
    },
    // QUIZ-822. From the reader's own case (how much a rate limit hurts), to many agents on one endpoint, to the retry schedule of each client.
    findings: [
        {
            heading: 'Rate limiting against the other injected faults',
            text: 'How much harm does a rate limit do to a tool-using agent? Rate limiting was the most damaging injected fault for tool-using agents. LLM workloads also make retries and rate limiting more disruptive at the API gateway than conventional workloads do. Tests of Gemini 2.0 Flash and GPT-4o over 1,280 episodes in 2026, and one 2026 enterprise gateway study, found this.',
            claimId: 'llm_apis-41',
            check: { statement: 'In 2026 tests of Gemini 2.0 Flash and GPT-4o, rate limiting was the least damaging injected fault.', verdict: 'False' },
            badge: 'Two models and a gateway study, 2026',
        },
        {
            heading: 'A coordinating proxy against uncoordinated agents on one endpoint',
            text: 'What happens when many agents share one rate-limited endpoint? Without coordination, 72 to 100 percent of the agents failed under contention, and a coordinating proxy cut failures to 0 to 18 percent. Transparent retry was the most important single part of that proxy. One 2026 study found this with 5 to 50 concurrent coding agents on Anthropic, OpenAI and local APIs, and the row does not name the models.',
            claimId: 'llm_apis-98',
            check: { statement: 'In one 2026 study, models not named, a coordinating proxy cut agent failures to 0 to 18 percent.', verdict: 'True' },
            badge: 'One study, 2026, models not named',
            aside: {
                heading: 'Enough Capacity, and Still Lost',
                text: 'An incident motivated the study. It lost 3 of 11 agents, with enough total capacity for all of them.',
            },
        },
        {
            heading: 'Adaptive retry scheduling against plain exponential backoff',
            text: 'So how should each client retry after a 429? When independent clients share one quota, plain exponential backoff causes excessive retries. Adaptive client-side retry scheduling cut HTTP 429 errors by up to 97.3 percent. One 2025 emulation found this with real-world traces and up to 100 clients, on HTTP APIs in general rather than one LLM provider, and it names no model.',
            claimId: 'llm_apis-99',
            check: { statement: 'In a 2025 emulation of up to 100 clients, plain exponential backoff kept retries low.', verdict: 'False' },
            badge: 'One 2025 emulation, HTTP APIs, no model',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'llm_apis-100',
        heading: 'The myth of plain backoff',
        text: 'The belief goes like this: plain exponential backoff is enough to handle a rate limit that many clients share. We searched the research for this belief and found it contradicted. A 2025 study names it as the widely adopted client strategy, and found that it caused excessive retries and costs. A 2026 agent study found that uncoordinated retry failed under contention.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Many agents on one rate-limited API endpoint, with no coordination: what share of them failed under contention?',
                min: 0, max: 100, low: 72, high: 100, unit: '%', claimId: 'llm_apis-98',
                reveal: '72 to 100 percent, in one 2026 study with 5 to 50 concurrent coding agents.',
            },
            {
                question: 'Adaptive client-side retry scheduling on a shared quota: by up to how many percent did it cut HTTP 429 errors?',
                min: 0, max: 100, low: 97.3, high: 97.3, unit: '%', claimId: 'llm_apis-99',
                reveal: 'By up to 97.3 percent, in one 2025 emulation with up to 100 clients.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team runs 30 coding agents against one rate-limited API endpoint with a shared quota. Nobody tests the agents under a rate limit, because a rate limit only means a short wait. Each agent retries a 429 on its own with plain exponential backoff, and nothing coordinates the agents. What do you do?',
        hook: true,
        options: [
            {
                text: 'Treat a rate limit as a minor fault, and spend the test effort on other failures.',
                claimId: 'llm_apis-41',
                feedback: 'The finding "Rate limiting against the other injected faults" rules this out.',
            },
            {
                text: 'Let each agent call the endpoint on its own, because the total capacity is enough for all of them.',
                claimId: 'llm_apis-98',
                feedback: 'The finding "A coordinating proxy against uncoordinated agents on one endpoint" rules this out.',
            },
            {
                text: 'Keep plain exponential backoff in each client, because it is enough when many clients share a quota.',
                claimId: 'llm_apis-99',
                feedback: 'The finding "Adaptive retry scheduling against plain exponential backoff" rules this out.',
            },
            {
                text: 'Test the agents under injected rate limits, put a coordinating proxy with transparent retry in front of the shared endpoint, and schedule client retries adaptively.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to retry a tool call that may already have run.',
        seeLessonId: 'retrying-without-doing-it-twice',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.retryingWithoutDoingItTwice = {
    id: 'retrying-without-doing-it-twice',
    area: 'llm_apis',
    title: 'Retrying without doing it twice',
    claimIds: ['llm_apis-43', 'llm_apis-42', 'llm_apis-44'],
    headings: {
        idea: 'Is a Timed-Out Call Safe to Send Again?',
        show: 'What Each Retry Kept',
        apply: 'Retrying Safely',
        close: 'Boss fight',
    },
    idea: 'Suppose that your agent asks a tool to send an invoice, and the call times out. Did the invoice go out or not? The retry code assumes that it did not and sends it again, which is one way for a customer to get two invoices. This lesson looks at how to retry a tool call, or a whole provider, without doing the work twice, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'Tool calls are not atomic: a timeout after dispatch led to duplicate actions when the call was retried, and verify-before-retry with idempotency keys reduced duplicates, in a 2026 simulated environment with injected failures, with models that the row does not name. A 2026 gateway failure catalog found a streaming index collision that corrupted tool-call payloads. Stateless failover between providers kept the service up but preserved almost none of the conversation history, while forwarding history preserved 99.2 percent, and retries against a fallback needed backoff with jitter, in 750 failover events in 2026 with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-822. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Verify-before-retry with idempotency keys against a plain retry of a timed-out call', 'A plain retry after a timeout led to duplicate actions, and verify-before-retry with keys reduced them', 'A 2026 simulated environment, models not named'],
                ['Failover that forwards the history against stateless failover', 'Stateless failover kept almost none of the history, and forwarding kept 99.2 percent', '750 failover events, 2026, models not named'],
            ],
            claimIds: ['llm_apis-43', 'llm_apis-42'],
        },
    },
    // QUIZ-822. From the reader's own case (one timed-out tool call), to the larger failure, a whole provider.
    findings: [
        {
            heading: 'Verify-before-retry with idempotency keys against a plain retry of a timed-out call',
            text: 'When a tool call times out, did the action happen or not? Tool calls are not atomic: a timeout after dispatch leads to duplicate actions when the call is retried. Verify-before-retry with idempotency keys reduces the duplicates. A 2026 simulated environment with injected failures found this, and the row does not name the models. A 2026 gateway failure catalog adds a streaming index collision that corrupted tool-call payloads.',
            claimId: 'llm_apis-43',
            check: { statement: 'In a 2026 simulated environment, models not named, a retried timed-out tool call caused no duplicate actions.', verdict: 'False' },
            badge: 'A 2026 simulated environment, models not named',
            withMyth: true,
            aside: {
                heading: 'A Payload Corrupted on the Way',
                text: 'The gateway failure catalog also found a streaming index collision. It corrupted tool-call payloads.',
            },
        },
        {
            heading: 'Failover that forwards the history against stateless failover',
            text: 'And when a whole provider fails, what does the fallback keep? Stateless failover between providers keeps the service up but preserves almost none of the conversation history, while forwarding the history preserved 99.2 percent. Retries against a fallback need backoff with jitter. A 2026 test of 750 failover events found this, and the row does not name the models.',
            claimId: 'llm_apis-42',
            check: { statement: 'In 750 failover events in 2026, stateless failover preserved most of the conversation history.', verdict: 'False' },
            badge: '750 failover events, 2026, models not named',
        },
    ],
    myth: {
        claimId: 'llm_apis-44',
        heading: 'The myth of the safe retry',
        text: 'The belief goes like this: a timed-out tool call failed, so retrying it is safe. We searched the research for this belief and found it contradicted. The source names atomic success-or-failure as the assumption of existing agent frameworks, and measures the duplicate actions that it causes.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Failover between providers that forwarded the conversation history: what share of the history did it preserve?',
                min: 0, max: 100, low: 99.2, high: 99.2, unit: '%', claimId: 'llm_apis-42',
                reveal: '99.2 percent, in 750 failover events in 2026.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your agent calls a tool that sends invoices, and a call times out after it went out. The retry code treats the timeout as a failure and sends the call again. When the primary provider goes down, the service fails over to a second provider with no conversation history, and retries there at once. What do you do?',
        hook: true,
        options: [
            {
                text: 'Send the timed-out call again at once, because a timeout means that the call failed.',
                claimId: 'llm_apis-43',
                feedback: 'The finding "Verify-before-retry with idempotency keys against a plain retry of a timed-out call" rules this out.',
            },
            {
                text: 'Fail over with no history and retry the fallback at once, because the service stays up and that is what counts.',
                claimId: 'llm_apis-42',
                feedback: 'The finding "Failover that forwards the history against stateless failover" rules this out.',
            },
            {
                text: 'Give each tool call an idempotency key and check whether the action happened before a retry, forward the conversation history on failover, and retry the fallback with backoff and jitter.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover failures that the service does not report.',
        seeLessonId: 'failures-you-do-not-see',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz822Lessons = [exports.notWaitingOnEachToolCall, exports.rateLimitsAndRetries, exports.retryingWithoutDoingItTwice];
// ---- QUIZ-823: lessons 37 to 38, Failures & Maintenance. ----
exports.failuresYouDoNotSee = {
    id: 'failures-you-do-not-see',
    area: 'llm_apis',
    title: 'Failures you do not see',
    claimIds: ['llm_apis-46', 'llm_apis-45', 'llm_apis-107', 'llm_apis-106'],
    headings: {
        idea: 'Is a Green Dashboard Proof?',
        show: 'Where Each Failure Hid',
        apply: 'Watching for Hidden Failures',
        close: 'Boss fight',
    },
    idea: 'Suppose that your dashboard shows every call to the model as a success, and the error rate sits at a proud zero. Some weeks the answers still look odd, and nobody can say why. A green dashboard feels like proof, so the team moves on to the next ticket. This lesson looks at failures that a status code does not show, in incident data up to 2024 and in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'Public LLM service failures showed weekly and monthly periodicity, with Claude failing more often and ChatGPT taking longer to recover, in incident data up to 2024 on eight services from three providers. Commercial gateways silently substituted models, truncated output and deviated from announced pricing, and the most severe failures returned HTTP 200, in a 2026 measurement of ten gateways that names no model. Behind an enterprise API gateway, identity and SDK choices changed runtime behavior and private deployments made faults harder to localize, in one 2026 study that names no model. In self-hosted open models, most reliability failures came from the deployment stack rather than the model, in 705 failures reported in 2026 in the DeepSeek, Llama and Qwen ecosystems.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-823. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Outages on a schedule against outages at random', 'Failures showed weekly and monthly periodicity, Claude failed more often, and ChatGPT took longer to recover', 'Eight services, data up to 2024, models not named'],
                ['What a gateway returns against what it did', 'Gateways silently substituted models, truncated output and deviated from announced pricing, and the most severe failures returned HTTP 200', 'Ten gateways, 2026, models not named'],
                ['The identity and SDK behind an enterprise gateway', 'They changed runtime behavior, and private deployments made faults harder to localize', 'One study, 2026, models not named'],
                ['The deployment stack against the self-hosted model', 'Most reliability failures came from the deployment stack', '705 failures, 2026, DeepSeek, Llama and Qwen ecosystems'],
            ],
            claimIds: ['llm_apis-46', 'llm_apis-45', 'llm_apis-107', 'llm_apis-106'],
        },
    },
    // QUIZ-823. From the reader's own case (the provider), to the layers between the app and the model, to a model the team hosts.
    findings: [
        {
            heading: 'Outages on a schedule against outages at random',
            text: 'Can you plan for a provider outage, or does it strike at random? Public LLM service failures show weekly and monthly periodicity, with Claude failing more often and ChatGPT taking longer to recover. Incident data on eight services from three providers, up to 2024, showed this, and the row names the services, not the models. Provider behavior will have changed since then.',
            claimId: 'llm_apis-46',
            check: { statement: 'In incident data up to 2024, ChatGPT failed more often than Claude.', verdict: 'False' },
            badge: 'Eight services, to 2024, models not named',
        },
        {
            heading: 'What a commercial gateway returns against what it did',
            text: 'What does a gateway between you and the provider do to your calls? Commercial LLM API gateways silently substituted models, truncated output and deviated from announced pricing, and the most severe gateway failures returned HTTP 200. A 2026 measurement of ten commercial gateways found this, with a catalog of five failures, and the row does not name the models. So on these gateways, a success code did not show that the answer came whole from the model that you asked for.',
            claimId: 'llm_apis-45',
            check: { statement: 'In a 2026 study of ten gateways, the most severe failures returned HTTP 200.', verdict: 'True' },
            badge: 'Ten gateways, 2026, models not named',
        },
        {
            heading: 'The identity and SDK behind an enterprise gateway',
            text: 'And if your company puts its own API gateway in front of the model? Behind an enterprise API management layer, identity and SDK choices changed runtime behavior, and private deployments made faults harder to localize. One 2026 study of production LLM services found this, and the row does not name the models.',
            claimId: 'llm_apis-107',
            check: { statement: 'In one 2026 study, the SDK choice behind an enterprise gateway left runtime behavior unchanged.', verdict: 'False' },
            badge: 'One study, 2026, models not named',
        },
        {
            heading: 'The deployment stack against the self-hosted model',
            text: 'What if you host an open model yourself? In self-hosted open models, most reliability failures came from the deployment stack rather than from the model. 705 user-reported failures in the DeepSeek, Llama and Qwen ecosystems in 2026 showed this, and the row names the families, not the model versions. The finding covers open models that a team hosts, not a hosted API.',
            claimId: 'llm_apis-106',
            check: { statement: 'In 705 failures reported in 2026, most self-hosted failures came from the model itself.', verdict: 'False' },
            badge: '705 reported failures, 2026, model families only',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your app calls a hosted model through a commercial gateway that resells access at a lower price. For a week, users report answers that stop mid-sentence and read as if a weaker model wrote them. Your monitoring shows no failed call. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The status codes', text: 'Every call in that week returned HTTP 200.' },
            { label: 'The provider', text: 'The status page of the provider shows no incident in that week, and a direct call to the provider returns full answers.' },
            { label: 'The hosting', text: 'The team hosts no model. It calls a hosted model through the gateway.' },
            {
                label: 'The outage data up to 2024', claimId: 'llm_apis-46',
                text: 'In incident data up to 2024 on eight public LLM services, failures showed weekly and monthly periodicity.',
            },
            {
                label: 'The 2026 gateway study', claimId: 'llm_apis-45',
                text: 'In a 2026 measurement of ten commercial gateways, gateways silently substituted models and truncated output, and the most severe failures returned HTTP 200.',
            },
            {
                label: 'The 2026 self-hosting study', claimId: 'llm_apis-106',
                text: 'In 705 user-reported failures in 2026, most failures of self-hosted open models came from the deployment stack.',
            },
        ],
        suspects: ['An outage at the provider', 'The deployment stack of a self-hosted model', 'The gateway between the app and the provider'],
        culprit: 2,
        solution: 'The gateway between the app and the provider. The provider shows no incident and returns full answers to a direct call, which rules out an outage. The team hosts no model, which rules out a self-hosted deployment stack. In a 2026 measurement of ten gateways, gateways silently substituted models and truncated output, and the most severe failures returned HTTP 200.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your app calls a hosted model through a commercial gateway, and the monitoring counts each call with HTTP 200 as a success. The team treats provider outages as random, and plans nothing for them. A second team runs the model behind the company API gateway with another identity and SDK than the ones that it tested with. A third team self-hosts an open model, and looks for the cause of each failure in the model first. What do you do?',
        hook: true,
        options: [
            {
                text: 'Treat provider outages as random events, with no pattern to plan around.',
                claimId: 'llm_apis-46',
                feedback: 'The finding "Outages on a schedule against outages at random" rules this out.',
            },
            {
                text: 'Count each HTTP 200 from the gateway as a success, because a gateway failure always returns an error code.',
                claimId: 'llm_apis-45',
                feedback: 'The finding "What a commercial gateway returns against what it did" rules this out.',
            },
            {
                text: 'Test with one identity and SDK and deploy with another, because they do not change runtime behavior behind the gateway.',
                claimId: 'llm_apis-107',
                feedback: 'The finding "The identity and SDK behind an enterprise gateway" rules this out.',
            },
            {
                text: 'Look in the self-hosted model first when it fails, because most reliability failures come from the model.',
                claimId: 'llm_apis-106',
                feedback: 'The finding "The deployment stack against the self-hosted model" rules this out.',
            },
            {
                text: 'Check the content and the model of each answer, not only the status code, plan for outages that recur, test with the identity and SDK of production, and look at the deployment stack first when you self-host.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the retirement of a model that an integration calls.',
        seeLessonId: 'when-the-model-is-retired',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whenTheModelIsRetired = {
    id: 'when-the-model-is-retired',
    area: 'llm_apis',
    title: 'When the model is retired',
    claimIds: ['llm_apis-101', 'llm_apis-102'],
    headings: {
        idea: 'What Happens When a Model Retires?',
        show: 'How the Migrations Went',
        apply: 'Moving Off a Retired Model',
        close: 'Boss fight',
    },
    idea: 'Suppose that your app names its model in a string in the code, and the provider sends a notice that the model retires in a few months. Nothing breaks today, so the ticket sinks quietly down the backlog. The day after the shutdown, the calls start to fail. This lesson looks at how applications moved off retired models, in commits from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'An estimated 82 percent of migrations away from a retired model were committed after its shutdown date, after the application had started failing, and model identifiers were hard-coded in 94 percent of migrating applications, in 5,139 commits matched to OpenAI, Anthropic and Google retirements from 2024 to 2026, with models that the row does not name. Migrating took a median of 6 added lines in prompt-only applications and nearly 700 in fine-tuned ones, and only 8 percent of migrations switched provider, in the same GitHub study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-823. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Migrating before the shutdown date against after it', 'An estimated 82 percent migrated after the shutdown date, and 94 percent hard-coded the model identifier', '5,139 commits, 2024 to 2026, models not named'],
                ['Prompt-only applications against fine-tuned ones', 'A median of 6 added lines against nearly 700, and only 8 percent switched provider', 'GitHub study, 2024 to 2026, models not named'],
            ],
            claimIds: ['llm_apis-101', 'llm_apis-102'],
        },
    },
    // QUIZ-823. From the reader's own case (when to migrate), to the size of the migration.
    findings: [
        {
            heading: 'Migrating before the shutdown date against after it',
            text: 'When do teams move off a retired model? An estimated 82 percent of migrations were committed after the shutdown date, after the application had started failing, and model identifiers were hard-coded in 94 percent of migrating applications. An analysis of 5,139 commits matched to OpenAI, Anthropic and Google retirements from 2024 to 2026 found this, and the row names the providers, not the models.',
            claimId: 'llm_apis-101',
            check: { statement: 'In commits from 2024 to 2026, most migrations off a retired model came before the shutdown date.', verdict: 'False' },
            badge: '5,139 commits, 2024 to 2026, models not named',
            aside: {
                heading: 'Notice and abstraction',
                text: 'In the same commits, a provider-abstraction layer did not lower the share of late migrations. Longer notice did: 13 percent were late under a one-year notice, against 89 percent under 60 to 114 days.',
            },
        },
        {
            heading: 'Prompt-only applications against fine-tuned ones',
            text: 'How large is the migration itself? Migrating off a retired model took a median of 6 added lines in prompt-only applications and nearly 700 in fine-tuned ones, and only 8 percent of migrations switched provider. The same 2024 to 2026 GitHub study of OpenAI, Anthropic and Google retirements found this, and the row does not name the models.',
            claimId: 'llm_apis-102',
            check: { statement: 'In a 2024 to 2026 GitHub study, most migrations off a retired model switched provider.', verdict: 'False' },
            badge: 'GitHub study, 2024 to 2026, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Migrations away from a retired model: what estimated share was committed after the shutdown date?',
                min: 0, max: 100, low: 82, high: 82, unit: '%', claimId: 'llm_apis-101',
                reveal: 'An estimated 82 percent, after the application had started failing, in commits from 2024 to 2026.',
            },
            {
                question: 'Migrations off a retired model: what share switched to another provider?',
                min: 0, max: 100, low: 8, high: 8, unit: '%', claimId: 'llm_apis-102',
                reveal: 'Only 8 percent, in a 2024 to 2026 GitHub study of OpenAI, Anthropic and Google retirements.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your prompt-only app hard-codes the identifier of its model, and the provider announced that the model retires in 90 days. The team plans to migrate when the shutdown date comes. A colleague says that the migration means a large rewrite, so the team should put it off as long as it can. What do you do?',
        hook: true,
        options: [
            {
                text: 'Wait for the shutdown date, because the app keeps working until the migration lands.',
                claimId: 'llm_apis-101',
                feedback: 'The finding "Migrating before the shutdown date against after it" rules this out.',
            },
            {
                text: 'Put the migration off, because moving a prompt-only app off a retired model takes a large rewrite.',
                claimId: 'llm_apis-102',
                feedback: 'The finding "Prompt-only applications against fine-tuned ones" rules this out.',
            },
            {
                text: 'Track the retirement notice of each model that you call, and migrate the prompt-only app before the shutdown date, with a small change in mind.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover an upgrade to a newer model that regresses.',
        seeLessonId: 'an-upgrade-that-regresses',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz823Lessons = [exports.failuresYouDoNotSee, exports.whenTheModelIsRetired];
// ---- QUIZ-824: lessons 39 to 40, Failures & Maintenance. ----
exports.anUpgradeThatRegresses = {
    id: 'an-upgrade-that-regresses',
    area: 'llm_apis',
    title: 'An upgrade that regresses',
    claimIds: ['llm_apis-103', 'llm_apis-104'],
    headings: {
        idea: 'Is the Upgraded Model Better on Every Item?',
        show: 'What Each Check of an Upgrade Found',
        apply: 'Checking an Upgrade',
        close: 'Boss fight',
    },
    idea: 'Suppose that your provider releases a new version of the model, and its aggregate score on your eval goes up by a few points. Better on average surely means better everywhere, so the switch looks like a free win. Checking it takes an afternoon of reading outputs by hand, and the afternoon is already booked. This lesson looks at what a model upgrade does to single items, and how to find the items that got worse, in studies from 2024 and 2026.',
    show: {
        illustrative: false,
        alt: 'A model upgrade with a better aggregate score still regressed individual items: upgrades with up to 7.3 points of gain held up to 8.3 percent of items that reliably got worse, in a row that draws on three GPT-5.4 to GPT-5.6 upgrades in 2026 and on Llama 1 and Llama 2 base models in 2024. A regression-testing tool built for model migration let developers find twice as many errors as manual evaluation in the same time, in one 2024 study whose row does not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-824. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A better aggregate score against items that got worse', 'Upgrades with up to 7.3 points of gain held up to 8.3 percent of items that reliably got worse', 'GPT-5.4 to GPT-5.6, 2026, and Llama 1 to Llama 2, 2024'],
                ['A regression-testing tool against manual evaluation', 'Developers found twice as many errors as manual evaluation in the same time', 'One study, 2024, models not named'],
            ],
            claimIds: ['llm_apis-103', 'llm_apis-104'],
        },
    },
    // QUIZ-824. From the reader's own case (a better score), to the way to find what got worse.
    findings: [
        {
            heading: 'A better aggregate score against items that got worse',
            text: 'Does a higher score after an upgrade mean that no item got worse? A model upgrade with a better aggregate score still regresses individual items: upgrades with up to 7.3 points of gain held up to 8.3 percent of items that reliably got worse. The row draws on three GPT-5.4 to GPT-5.6 upgrades on 900 items, queried 50 times each in 2026, and on negative flips between the Llama 1 and Llama 2 base models in 2024.',
            claimId: 'llm_apis-103',
            check: { statement: 'In the 2024 and 2026 sources of the row, an upgrade with a better aggregate score left no item worse.', verdict: 'False' },
            badge: 'GPT-5.4 to GPT-5.6 in 2026, Llama in 2024',
        },
        {
            heading: 'A regression-testing tool against manual evaluation',
            text: 'So how do you find the items that got worse? A regression-testing tool built for model migration let developers find twice as many errors as manual evaluation in the same time. One 2024 study found this with automatic evaluation and user studies, and the row does not name the models. The finding compares the tool with manual evaluation in the same time, not with manual evaluation that gets more time.',
            claimId: 'llm_apis-104',
            check: { statement: 'In one 2024 study, a regression-testing tool for model migration found fewer errors than manual evaluation in the same time.', verdict: 'False' },
            badge: 'One study, 2024, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Model upgrades with up to 7.3 points of aggregate gain: up to what share of items reliably got worse?',
                min: 0, max: 30, low: 8.3, high: 8.3, unit: '%', claimId: 'llm_apis-103',
                reveal: 'Up to 8.3 percent, in a row whose sources are GPT-5.4 to GPT-5.6 upgrades in 2026 and Llama 1 to Llama 2 in 2024. The row does not say which source gave the figures.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your provider releases a new version of the model, and its aggregate score on your eval is several points higher. A colleague wants to switch all traffic today, because a higher score means that nothing got worse. If anybody checks the switch, the plan is to read a sample of outputs by hand. What do you do?',
        hook: true,
        options: [
            {
                text: 'Switch all traffic today, because a better aggregate score means that no single item got worse.',
                claimId: 'llm_apis-103',
                feedback: 'The finding "A better aggregate score against items that got worse" rules this out.',
            },
            {
                text: 'Check the switch by manual evaluation alone, because a regression-testing tool finds no more errors in the same time.',
                claimId: 'llm_apis-104',
                feedback: 'The finding "A regression-testing tool against manual evaluation" rules this out.',
            },
            {
                text: 'Compare the old and the new model item by item, run each item more than once, and use a regression-testing tool for the migration before the switch.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what an integration costs to keep once the model is in place.',
        seeLessonId: 'what-an-integration-costs-to-keep',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatAnIntegrationCostsToKeep = {
    id: 'what-an-integration-costs-to-keep',
    area: 'llm_apis',
    title: 'What an integration costs to keep',
    claimIds: ['llm_apis-105', 'llm_apis-48', 'llm_apis-49', 'llm_apis-47'],
    headings: {
        idea: 'What Does an LLM Integration Cost to Keep?',
        show: 'Where the Upkeep Went',
        apply: 'Keeping an Integration Running',
        close: 'Boss fight',
    },
    idea: 'Suppose that your app has called an LLM API for a year. The prompt sits in a config file, and three people edit it with commit messages like "tweak". When something breaks, the plan is to search for the answer online, as you do for any other library. This lesson looks at what an LLM integration costs to keep running, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Only 21.9 percent of prompt changes in LLM-integrated repositories were documented in their commit messages, in 1,262 prompt changes across 243 GitHub repositories in 2024, with no model named. OpenAI integrations accounted for 54.49 percent of LLM-specific self-admitted technical debt in 93,142 Python files, with prompt configuration the leading source, in one 2025 repository study that names the provider and no model. Of 3.8K reported bugs in Claude Code, Codex CLI and Gemini CLI, 37.3 percent stemmed from API, integration or configuration errors, in one 2026 study of public GitHub issues. 79.03 percent of LLM questions on Stack Overflow had no accepted resolution, in data from Stack Overflow and the OpenAI forum in 2024, with no model named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-824. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Documented prompt changes against undocumented ones', 'Only 21.9 percent were documented in their commit messages, and changes could introduce logical inconsistencies', '243 repositories, 2024, models not named'],
                ['OpenAI integrations and LangChain in self-admitted technical debt', 'OpenAI integrations accounted for 54.49 percent, with prompt configuration the leading source, and LangChain for 12.35 percent', 'One study, 2025, provider named, no model'],
                ['Integration errors among the bugs of three coding tools', '37.3 percent stemmed from API, integration or configuration errors, and API errors were the most common symptom at 18.3 percent', 'One study, 2026, three tools, no model'],
                ['LLM questions against questions in established fields', '79.03 percent of LLM questions on Stack Overflow had no accepted resolution', 'Stack Overflow and OpenAI forum, 2024, no model'],
            ],
            claimIds: ['llm_apis-105', 'llm_apis-48', 'llm_apis-49', 'llm_apis-47'],
        },
    },
    // QUIZ-824. From the reader's own case (a prompt edit), to the debt that it leaves, to the bugs that follow, to the help that is missing.
    findings: [
        {
            heading: 'Documented prompt changes against undocumented ones',
            text: 'Does anyone record why the prompt changed? Only 21.9 percent of prompt changes in LLM-integrated repositories were documented in their commit messages, and the changes could introduce logical inconsistencies. A look at 1,262 prompt changes across 243 GitHub repositories in 2024 found this, and the row does not name the models. The row is about the record of a change, not about which wording works better.',
            claimId: 'llm_apis-105',
            check: { statement: 'In 2024, most prompt changes across 243 GitHub repositories were documented in their commit messages.', verdict: 'False' },
            badge: '243 repositories, 2024, models not named',
        },
        {
            heading: 'OpenAI integrations and LangChain in self-admitted technical debt',
            text: 'Where does the debt pile up? OpenAI integrations account for 54.49 percent of LLM-specific self-admitted technical debt in 93,142 Python files, with prompt configuration the leading source. One 2025 repository study found this, and LangChain use accounted for 12.35 percent. The row names the provider, not a model.',
            claimId: 'llm_apis-48',
            check: { statement: 'In one 2025 repository study, LangChain use accounted for most LLM-specific self-admitted technical debt.', verdict: 'False' },
            badge: 'One study, 2025, provider named, no model',
        },
        {
            heading: 'Integration errors among the bugs of three coding tools',
            text: 'What breaks once the code runs? Of 3.8K reported bugs in Claude Code, Codex CLI and Gemini CLI, 37.3 percent stem from API, integration or configuration errors. One 2026 study of public GitHub issues found this, and API errors were the most common symptom at 18.3 percent. The row names the three tools, not the models behind them.',
            claimId: 'llm_apis-49',
            check: { statement: 'In one 2026 study of three coding tools, API errors were the most common bug symptom.', verdict: 'True' },
            badge: 'One study, 2026, three tools, no model',
        },
        {
            heading: 'LLM questions against questions in established fields',
            text: 'And when you get stuck, can you count on a forum answer? LLM questions go unresolved far more often than questions in established fields: 79.03 percent of LLM questions on Stack Overflow had no accepted resolution. Data from Stack Overflow and the OpenAI forum in 2024 showed this, and a second study of 29,057 forum questions also rated LLM API questions as hard. The row names no model.',
            claimId: 'llm_apis-47',
            check: { statement: 'In 2024 data, most LLM questions on Stack Overflow had an accepted resolution.', verdict: 'False' },
            badge: 'Stack Overflow and OpenAI forum, 2024, no model',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Prompt changes in LLM-integrated repositories: what share was documented in their commit messages?',
                min: 0, max: 100, low: 21.9, high: 21.9, unit: '%', claimId: 'llm_apis-105',
                reveal: '21.9 percent, across 1,262 prompt changes in 243 GitHub repositories in 2024.',
            },
            {
                question: 'Reported bugs in Claude Code, Codex CLI and Gemini CLI: what share stem from API, integration or configuration errors?',
                min: 0, max: 100, low: 37.3, high: 37.3, unit: '%', claimId: 'llm_apis-49',
                reveal: '37.3 percent of 3.8K reported bugs, in one 2026 study.',
            },
            {
                question: 'LLM questions on Stack Overflow: what share had no accepted resolution?',
                min: 0, max: 100, low: 79.03, high: 79.03, unit: '%', claimId: 'llm_apis-47',
                reveal: '79.03 percent, in 2024 data.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your app calls an LLM API through the OpenAI SDK, and its prompt configuration sits in one file that three people edit. The commit messages for prompt edits say "tweak". The tests check the model answers only, and when something breaks, the plan is to find the fix on a public forum. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the prompt edits out of the commit messages, because a prompt change cannot break the logic of the app.',
                claimId: 'llm_apis-105',
                feedback: 'The finding "Documented prompt changes against undocumented ones" rules this out.',
            },
            {
                text: 'Treat the prompt configuration as a one-time setup, because the debt of an LLM app sits elsewhere.',
                claimId: 'llm_apis-48',
                feedback: 'The finding "OpenAI integrations and LangChain in self-admitted technical debt" rules this out.',
            },
            {
                text: 'Test only the model answers, because API, integration and configuration errors are rare.',
                claimId: 'llm_apis-49',
                feedback: 'In three coding tools, these errors were 37.3 percent of reported bugs, a share that the source does not measure in other apps.',
            },
            {
                text: 'Count on public forum answers to resolve integration problems, as they do for established fields.',
                claimId: 'llm_apis-47',
                feedback: 'The finding "LLM questions against questions in established fields" rules this out.',
            },
            {
                text: 'Record each prompt change and its reason in the commit message, review the prompt configuration as code, test the API, integration and configuration paths, and plan time to solve problems that no forum answer resolves.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-824. The last lesson of the area. The plan gives it no Overlap link, so it sets no seeLessonId.
    bossFight: {
        notCovered: 'This lesson does not cover how the wording of a prompt changes its results.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz824Lessons = [exports.anUpgradeThatRegresses, exports.whatAnIntegrationCostsToKeep];
