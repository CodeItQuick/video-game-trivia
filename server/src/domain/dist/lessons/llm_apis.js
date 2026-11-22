"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz818Lessons = exports.routersThatFallShort = exports.whatARouterDecidesOn = exports.routingBetweenCheapAndExpensiveModels = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
            text: 'Is a long query a hard query for the model? A model\'s own notion of difficulty differs from human difficulty, and routers that read the internal activations of the model beat routers that read surface features such as query length. Two 2026 studies found this with open-weight encoders, one of them predicting the success of a closed model, and the row does not name the models. Cost fell by up to 70 percent on MATH in one study, and by 74 percent in the other.',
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
    // QUIZ-818. No seeLessonId: the next lesson of the group, a-small-model-with-more-tries, comes in QUIZ-819 (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover a small model that tries a task more than once.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz818Lessons = [exports.routingBetweenCheapAndExpensiveModels, exports.whatARouterDecidesOn, exports.routersThatFallShort];
