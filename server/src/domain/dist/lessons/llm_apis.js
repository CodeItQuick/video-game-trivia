"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz813Lessons = exports.theSameFormatOnAnotherModel = exports.reasonFirstFormatSecond = exports.theFormatTax = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
        scenario: 'Your team puts a strict JSON format on a reasoning task, because a format only changes the shape of the answer. The largest model kept its accuracy, so the team moves the same format to a small, cheap model that already runs near its limits on the task. Nobody compares the answers with and without the format. What do you do?',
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
            check: { statement: 'In five 2026 studies, a free draft before constrained decoding recovered most of the lost accuracy.', verdict: 'True' },
            badge: 'Five 2026 studies, Claude Sonnet 4.6, Opus 4.7',
        },
        {
            heading: 'Closed-weight API models against open-weight models, and the prompt against the decoder',
            text: 'Where is there a tax left to recover? Most recent closed-weight API models show little or no format tax. In open-weight models, most of the loss comes from the format instruction in the prompt rather than from the decoder. Tests of six open-weight and four API models in 2026 found this, and the row does not name the models. Decoupling reasoning from formatting recovered most of the loss.',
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
        alt: 'Structured output raised Gemini 2.5 Pro from 53 to 66 percent all-correct and cut GPT-5-Thinking from 76 to 53 percent on 100 radiology cases, in a study published in 2026. On GPT-4o, causal analysis found no causal effect of structured output in 43 of 48 scenarios, where coarse metrics had reported positive, negative or neutral effects, in one 2025 study. JSON output, an expert persona and urgency wording together cut pass@1 by up to 12.2 points beyond the additive prediction on GPT-4o-mini, on HumanEval+ in 2026.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-813. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Structured output on Gemini 2.5 Pro against GPT-5-Thinking', 'Gemini 2.5 Pro rose from 53 to 66 percent all-correct, and GPT-5-Thinking fell from 76 to 53 percent', '100 radiology cases, published 2026'],
                ['Causal analysis against coarse metrics', 'No causal effect of structured output in 43 of 48 scenarios on GPT-4o', 'One study, 2025, GPT-4o'],
                ['JSON with a persona and urgency against each one alone', 'Pass@1 fell by up to 12.2 points beyond the additive prediction on GPT-4o-mini', 'HumanEval+, 2026, GPT-4o-mini'],
            ],
            claimIds: ['llm_apis-17', 'llm_apis-18', 'llm_apis-23'],
        },
    },
    // QUIZ-813. From the reader's own case (one format on two models), to whether the measured effect was real, to the format combined with other constraints.
    findings: [
        {
            heading: 'Structured output on Gemini 2.5 Pro against GPT-5-Thinking',
            text: 'Does a format that helps one model help the next one? The effect of structured output is model-specific and can reverse between models on one task. On 100 radiology cases, it raised Gemini 2.5 Pro from 53 to 66 percent all-correct and cut GPT-5-Thinking from 76 to 53 percent, in a study published in 2026. A 22,140-run factorial study also found effects that differ by model: o3-mini improved under structure, and the GPT-4o family degraded.',
            claimId: 'llm_apis-17',
            check: { statement: 'On 100 radiology cases, structured output raised both Gemini 2.5 Pro and GPT-5-Thinking.', verdict: 'False' },
            badge: 'Gemini 2.5 Pro, GPT-5-Thinking, published 2026',
        },
        {
            heading: 'Causal analysis against coarse metrics on GPT-4o',
            text: 'So was the change in your before-and-after score caused by the format? On GPT-4o, causal analysis found no causal effect of structured output in 43 of 48 scenarios, where coarse metrics had reported positive, negative or neutral effects. One 2025 study found this across eight reasoning tasks. In the same study, OpenAI o3 was more resilient to output format than GPT-4o and GPT-4.1.',
            claimId: 'llm_apis-18',
            check: { statement: 'In one 2025 study on GPT-4o, coarse metrics and causal analysis agreed on most scenarios.', verdict: 'False' },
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
                reveal: '43 of 48, in one 2025 study, where coarse metrics had reported effects.',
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
    // QUIZ-813. No seeLessonId: the next lesson of the group, a-valid-output-can-be-wrong, comes in QUIZ-814 (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover output that passes its schema and is still wrong.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz813Lessons = [exports.theFormatTax, exports.reasonFirstFormatSecond, exports.theSameFormatOnAnotherModel];
