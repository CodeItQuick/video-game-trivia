"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz817Lessons = exports.cachesThatMatchMore = exports.choosingTheSimilarityModel = exports.whenASemanticCacheIsWrong = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
            check: { statement: 'In a 2025 benchmark, GPT-4o, the best of 14 models, solved most multi-hop queries.', verdict: 'False' },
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
    // QUIZ-811. No seeLessonId: the next lesson of the group, getting-the-arguments-right, comes in QUIZ-812 (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover how a model gets the arguments of a tool call right.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz811Lessons = [exports.fewerToolsInFrontOfTheModel, exports.whatMakesOneCallHarder, exports.callsThatDependOnCalls];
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
    // QUIZ-817. No seeLessonId: the next lesson, routing-between-cheap-and-expensive-models, opens Cost & Model Selection in QUIZ-818, and that merge adds the link (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover the choice between a cheap and an expensive model for a call.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz817Lessons = [exports.whenASemanticCacheIsWrong, exports.choosingTheSimilarityModel, exports.cachesThatMatchMore];
