"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz814Lessons = exports.theSchemaIsAPromptToo = exports.whatConstrainedDecodingFixes = exports.aValidOutputCanBeWrong = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
        alt: 'Hard schema decoding on sub-3B models raised schema validity from 61.5 to 100 percent while answer accuracy fell from 19.7 to 11.0 percent, on Qwen2.5-0.5B, Qwen2.5-1.5B and SmolLM2-1.7B in 2026, and a 1B model in a second study. As nested output grew more complex, models put correct values in the wrong place before they got values wrong: DeepSeek-V4-Flash misplaced 35 percent of recalled values at the highest complexity, in six 2026 models from 7B to frontier. In the same tests, Qwen2.5-7B misplaced 74 percent.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-814. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Schema validity against answer accuracy under hard schema decoding', 'Validity rose from 61.5 to 100 percent while accuracy fell from 19.7 to 11.0 percent', 'Qwen2.5-0.5B, Qwen2.5-1.5B, SmolLM2-1.7B, 2026'],
                ['Values in the wrong place against wrong values in nested output', 'Misplaced values came first: 35 percent for DeepSeek-V4-Flash at the highest complexity, 74 percent for Qwen2.5-7B', 'Six 2026 models, 7B to frontier'],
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
            text: 'So where does a valid output go wrong? As nested output grows more complex, models put correct values in the wrong place before they get values wrong. At the highest complexity, DeepSeek-V4-Flash misplaced 35 percent of the values that it recalled. In the same tests, Qwen2.5-7B misplaced 74 percent. Tests of six 2026 models from 7B to frontier found this, and the row names only these two models.',
            claimId: 'llm_apis-22',
            check: { statement: 'In 2026 tests of six models, models got nested values wrong before they put values in the wrong place.', verdict: 'False' },
            badge: 'Six 2026 models, 7B to frontier',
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
    idea: 'Suppose that your model returns broken JSON now and then, and a library offers constrained decoding: the model can only emit tokens that fit the grammar. One flag, and the parse errors stop. It is tempting to think that the answers get better too. This lesson looks at what constrained decoding fixes and what it does not, in studies from 2025 and 2026.',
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
        alt: 'When schema field descriptions conflicted with the prompt, accuracy fell by 5 to 45 points, and Claude Haiku 4.5 fell from 52.5 to 7 percent, in one 2026 study of ten configurations from two vendors, including GPT-4.1, GPT-5.4 and GPT-5.5. Changing only the wording of schema keys changed accuracy under constrained decoding, upward for some models and downward for others, in 2026 tests of seven models that the source does not name. Rewriting a JSON schema so that a model can read it raised extraction accuracy by up to 64.7 percent and cut extraction errors by 92 percent within the first retry, in one 2025 industry study.',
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
    // QUIZ-814. No seeLessonId: the next lesson of the group, picking-an-output-format, comes in QUIZ-815 (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover how to pick an output format.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz814Lessons = [exports.aValidOutputCanBeWrong, exports.whatConstrainedDecodingFixes, exports.theSchemaIsAPromptToo];
