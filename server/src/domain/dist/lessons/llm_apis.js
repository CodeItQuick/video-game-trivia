"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz821Lessons = exports.whatStreamingFixes = exports.theLongTailOfOutput = exports.whereTheServerWaitComesFrom = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
        text: 'The belief goes like this: a smaller model always gives the user a faster response. The 2025 to 2026 serving trace named this as a common assumption and contradicted it. There, 8B and 70B models showed nearly the same user-perceived latency, and queuing often drove time to first token.',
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
                feedback: 'The finding "The features of a request against its output length" rules this out.',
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
    // QUIZ-821. No seeLessonId: the next lesson of the group, not-waiting-on-each-tool-call, comes in QUIZ-822 (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover how an app avoids a wait on each tool call.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz821Lessons = [exports.whereTheServerWaitComesFrom, exports.theLongTailOfOutput, exports.whatStreamingFixes];
