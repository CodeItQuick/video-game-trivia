"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz822Lessons = exports.retryingWithoutDoingItTwice = exports.rateLimitsAndRetries = exports.notWaitingOnEachToolCall = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
        alt: 'Tool calls are not atomic: a timeout after dispatch led to duplicate actions when the call was retried, and verify-before-retry with idempotency keys reduced duplicates, in a 2026 simulated environment and a 2026 gateway failure catalog with models that the row does not name. Stateless failover between providers kept the service up but preserved almost none of the conversation history, while forwarding history preserved 99.2 percent, and retries against a fallback needed backoff with jitter, in 750 failover events in 2026 with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-822. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Verify-before-retry with idempotency keys against a plain retry of a timed-out call', 'A plain retry after a timeout led to duplicate actions, and verify-before-retry with keys reduced them', 'Two 2026 sources, models not named'],
                ['Failover that forwards the history against stateless failover', 'Stateless failover kept almost none of the history, and forwarding kept 99.2 percent', '750 failover events, 2026, models not named'],
            ],
            claimIds: ['llm_apis-43', 'llm_apis-42'],
        },
    },
    // QUIZ-822. From the reader's own case (one timed-out tool call), to the larger failure, a whole provider.
    findings: [
        {
            heading: 'Verify-before-retry with idempotency keys against a plain retry of a timed-out call',
            text: 'When a tool call times out, did the action happen or not? Tool calls are not atomic: a timeout after dispatch leads to duplicate actions when the call is retried. Verify-before-retry with idempotency keys reduces the duplicates. Two 2026 sources back this, a simulated environment with injected failures and a gateway failure catalog, and the row does not name the models.',
            claimId: 'llm_apis-43',
            check: { statement: 'In a 2026 simulated environment, models not named, a retried timed-out tool call caused no duplicate actions.', verdict: 'False' },
            badge: 'Two 2026 sources, models not named',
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
    // QUIZ-822. No seeLessonId: the next lesson of the group, failures-you-do-not-see, comes in QUIZ-823 (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover failures that the service does not report.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz822Lessons = [exports.notWaitingOnEachToolCall, exports.rateLimitsAndRetries, exports.retryingWithoutDoingItTwice];
