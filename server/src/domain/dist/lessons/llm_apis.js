"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz815Lessons = exports.promptCachingAtTheProvider = exports.theSpeedAndRepairOfStructuredOutput = exports.pickingAnOutputFormat = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
    idea: 'Suppose that your team asks a small local model to solve word problems and to return each answer in a strict JSON contract, with no format prompt. Your spot checks show the right answers, so you assume that the output works too. A second job pulls flat rows out of documents, and it returns JSON as well, because JSON is the format that everyone knows. This lesson looks at what the output format does to an answer that is otherwise right, in studies from 2024 and 2026.',
    show: {
        illustrative: false,
        alt: 'With no format prompt, 7B to 9B models scored 0 percent on a strict JSON contract while solving up to 85 percent of the math, and GPT-4o failed by wrapping the JSON in a markdown fence, in one 2026 study that does not name the 7B to 9B models. Format-following success varied widely by output shape, and lists and composite objects failed most, with success from 0 to 100 percent across tasks, in 2024 tests of Gemini 1.5 Pro and a 4-bit Llama 3 8B. CSV and TSV did well on flat tabular extraction, while validated or constrained JSON suited tasks that need schema compliance, in one 2026 study that does not name the models.',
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
            check: { statement: 'In one 2026 study, models not named, JSON was the most efficient format for flat tabular extraction.', verdict: 'False' },
            badge: 'One study, 2026, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'With no format prompt, 7B to 9B models faced a strict JSON contract on math problems: what did they score on the contract?',
                min: 0, max: 100, low: 0, high: 0, unit: '%', claimId: 'llm_apis-53',
                reveal: '0 percent, while they solved up to 85 percent of the math, in one 2026 study that does not name the models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team runs a 7B local model with no format prompt, and it must return each math answer in a strict JSON contract. Your spot checks only look at whether the answer is right. The output holds lists inside objects, and a second job extracts flat tables in JSON too. What do you do?',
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
        notCovered: 'This lesson does not cover the latency of constrained decoding or the repair of broken JSON.',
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
    idea: 'Suppose that your team serves a 7B model on its own machines and turns on constrained decoding, so that every answer fits the schema. The answers now arrive slowly, and somebody says that constrained decoding is always slow, so it must go. Some generations also stop early and leave half a JSON object, and the code calls the model again each time. This lesson looks at what structured output costs in time, and how a broken output gets repaired, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Constrained decoding added 3.6 to 8.2 times the latency of unconstrained generation on 7B to 9B models, in one 2026 study with local serving that does not name the models. Optimized grammar engines brought the overhead of constrained decoding near zero in end-to-end serving, in two 2024 and 2025 engine studies that do not name the models. A generation that stopped early often left incomplete JSON, and simple deterministic repair rules reached 100 percent parse success at sub-millisecond cost, in one 2026 study that does not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-815. The recap after the findings, in their order. -54 and -129 point in opposite directions, so the table draws no bars (log entry 253).
            rows: [
                ['Constrained decoding against unconstrained generation on local serving', 'Added 3.6 to 8.2 times the latency on 7B to 9B models', 'One study, 2026, 7B to 9B, not named'],
                ['An optimized grammar engine against unoptimized local serving', 'Optimized grammar engines brought the overhead near zero in end-to-end serving', 'Two studies, 2024 and 2025, models not named'],
                ['Repair rules against a broken JSON output', 'Simple deterministic repair rules reached 100 percent parse success at sub-millisecond cost', 'One study, 2026, models not named'],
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
            heading: 'Repair rules against a broken JSON output',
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
                reveal: '3.6 to 8.2 times, in one 2026 study that does not name the models.',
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
                text: 'Call the model again for each incomplete JSON output, because broken JSON cannot be repaired.',
                claimId: 'llm_apis-127',
                feedback: 'The finding "Repair rules against a broken JSON output" rules this out.',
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
        alt: 'Provider prompt caching cut agent API costs by 41 to 80 percent and time to first token by 13 to 31 percent, in 2026 tests on OpenAI, Anthropic and Google that do not name the models. Putting dynamic content at the end of the system prompt and excluding dynamic tool results gave more consistent savings than caching the full context, in one 2026 study across three providers that does not name the models. Query-aware prompt compression changed the prompt prefix on every call and so defeated prefix caching, and it cost 40.1 percent more than no optimization, in one 2026 study on the Claude Sonnet 4.6 API.',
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
                reveal: 'By 41 to 80 percent, in 2026 tests on OpenAI, Anthropic and Google that do not name the models.',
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
    // QUIZ-815. No seeLessonId: the next lesson of the group, what-breaks-a-prefix-cache-hit, comes in QUIZ-816 (QUIZ-753-3). The coding-agent bill of agentic_coding-145 goes in notCovered with no link (QUIZ-756-1).
    bossFight: {
        notCovered: 'This lesson does not cover what breaks a prefix cache hit, or how compression raised the bill of a coding agent.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz815Lessons = [exports.pickingAnOutputFormat, exports.theSpeedAndRepairOfStructuredOutput, exports.promptCachingAtTheProvider];
