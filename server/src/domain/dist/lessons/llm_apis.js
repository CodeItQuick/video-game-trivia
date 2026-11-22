"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz819Lessons = exports.howMuchReasoningToPayFor = exports.isTheBiggerModelBetter = exports.aSmallModelWithMoreTries = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
    idea: 'Suppose that your team sends every code task to the largest model that it can buy, and it asks once. The bill is high, but nobody argues with the top of the price list. A smaller model looks like a cheaper way to get worse code. This lesson looks at what a small model gets from more than one try, in studies from 2024 and 2025.',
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
            badge: 'Eleven 2025 models, Gemma-3, Phi-4, GPT-4o',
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
    // QUIZ-819. No seeLessonId: the next lesson of the group, batching-the-work, comes in QUIZ-820 (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover how to batch the work of many calls.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz819Lessons = [exports.aSmallModelWithMoreTries, exports.isTheBiggerModelBetter, exports.howMuchReasoningToPayFor];
