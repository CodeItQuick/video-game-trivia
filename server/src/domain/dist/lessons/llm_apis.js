"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz820Lessons = exports.outputTokensSetTheTime = exports.howTheWaitFeels = exports.batchingTheWork = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
                { label: 'Finishing sooner: a large model with few tokens, against a small model at length', bin: 0, result: 'The large model can finish sooner, with comparable accuracy, only when it answers in few tokens and the small one answers at length, in one 2026 study of vision-language models not named.' },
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
            text: 'Then surely the small model is the fast one? A large model that answers in few tokens can finish sooner than a small model that answers at length, with comparable accuracy. One 2026 study of vision-language models found this on simulated and real benchmarks, and the row does not name the models. The finding says can, not will: it needs the large model to answer in few tokens and the small one to answer at length.',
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
    // QUIZ-820. No seeLessonId: the next lesson of the group, where-the-server-wait-comes-from, comes in QUIZ-821 (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover where the wait on the server comes from.',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz820Lessons = [exports.batchingTheWork, exports.howTheWaitFeels, exports.outputTokensSetTheTime];
