"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz816Lessons = exports.howMuchTrafficRepeats = exports.cacheMemoryAndEviction = exports.whatBreaksAPrefixCacheHit = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
        alt: 'Truncating the context, a technique widely used in industry, can cut the prefix cache hit ratio by half, in enterprise-scale use of an open KV cache layer with vLLM and SGLang reported in 2025, with models that the row does not name. Parts of a prompt differed by up to 756 times in how often they were reused from a prefix cache, in one 2026 study with open models that the row does not name. Exact-prefix caching reached a 3.3 percent token hit rate where segment reuse reached 63.9 percent, and selective recomputation cut time to first token 2.2 to 3.3 times, in a 2026 vLLM testbed and a 2024 study on six open models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-816. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Truncating the context against keeping it whole', 'Truncation can cut the prefix cache hit ratio by half', 'Enterprise use, vLLM and SGLang, 2025, models not named'],
                ['One part of a prompt against another', 'Reuse from the prefix cache differed by up to 756 times between parts', 'One study, 2026, open models not named'],
                ['Exact-prefix caching against segment reuse', 'A 3.3 percent token hit rate against 63.9 percent, and time to first token cut 2.2 to 3.3 times', '2026 vLLM testbed and 2024 study of six open models, not named'],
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
    // QUIZ-816. No seeLessonId: the next lesson of the group, when-a-semantic-cache-is-wrong, comes in QUIZ-817 (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover a semantic cache hit that returns a wrong answer.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz816Lessons = [exports.whatBreaksAPrefixCacheHit, exports.cacheMemoryAndEviction, exports.howMuchTrafficRepeats];
