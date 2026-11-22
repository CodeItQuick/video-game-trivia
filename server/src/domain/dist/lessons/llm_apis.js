"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz812Lessons = exports.howTheCallIsMade = exports.whenAToolCallGoesWrong = exports.gettingTheArgumentsRight = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
// ---- QUIZ-812: lessons 4 to 6, Tool Calling & Selection. ----
exports.gettingTheArgumentsRight = {
    id: 'getting-the-arguments-right',
    area: 'llm_apis',
    title: 'Getting the arguments right',
    claimIds: ['llm_apis-06', 'llm_apis-97', 'llm_apis-09', 'llm_apis-95'],
    headings: {
        idea: 'Does the Right Tool Get the Right Arguments?',
        show: 'What Each Argument Problem Did',
        apply: 'Filling In the Arguments',
        close: 'Boss fight',
    },
    idea: 'Suppose that your assistant books meetings through a calendar tool. A user types "book a call with Priya" and gives no date, and the tool needs one. The parameter description says to write the date in ISO format, and many of your users write in Hindi. Surely a model that picks the right tool also fills in the right arguments. This lesson looks at the arguments of a tool call, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'When an instruction omitted a required argument, models tended to invent a value and call the tool rather than ask the user, on a 2024 benchmark with models that the row does not name. Explicit actions to defer a call or ask for clarification reduced tool hallucinations and raised task reliability, in one 2024 study on open models that the row does not name. Frontier models frequently broke format rules written into a tool parameter description, in one 2025 benchmark of 750 cases on models including GPT-5 and Claude 4.1 Opus. In non-English conversations, tool calls failed even after the right tool was chosen, mostly because the model wrote parameter values in the user\'s language, in one 2026 benchmark with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-812. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['An instruction with a missing argument: invent a value or ask', 'Models tended to invent a value and call the tool; prompting them to ask improved the result', '2024 benchmark, models not named'],
                ['Explicit actions to defer or ask, against none', 'Fewer tool hallucinations and higher task reliability', 'One study, 2024, open models not named'],
                ['A format rule in a parameter description, against an otherwise right argument', 'Frontier models frequently broke the rule, such as an ISO date format', 'One 2025 benchmark, GPT-5, Claude 4.1 Opus'],
                ['Non-English conversations, with the right tool chosen', 'Calls still failed, mostly from parameter values in the user\'s language', 'One 2026 benchmark, models not named'],
            ],
            claimIds: ['llm_apis-06', 'llm_apis-97', 'llm_apis-09', 'llm_apis-95'],
        },
    },
    // QUIZ-812. From the reader's own case (an argument the user left out), to its fix, to an argument in the wrong format, to one in the wrong language.
    findings: [
        {
            heading: 'An instruction with a missing argument: invent a value or ask',
            text: 'What does the model do when the user leaves out a required argument? When an instruction omits a required argument, models tend to invent a value and call the tool rather than ask the user. A 2024 benchmark built from real user instructions found this, and the row does not name the models. Prompting the model to ask when needed improved the result.',
            claimId: 'llm_apis-06',
            check: { statement: 'On a 2024 benchmark, models not named, models tended to ask the user for a missing argument.', verdict: 'False' },
            badge: '2024 benchmark, models not named',
        },
        {
            heading: 'Explicit actions to defer or ask, against none',
            text: 'Can you give the model a way out of the call? Giving a model explicit actions to defer a tool call or ask for clarification reduced tool hallucinations and raised task reliability. One 2024 study on open models found this with a dedicated benchmark, and the row does not name the models. The row says that this agrees with the finding on missing arguments.',
            claimId: 'llm_apis-97',
            check: { statement: 'In one 2024 study on open models, explicit actions to defer or ask raised tool hallucinations.', verdict: 'False' },
            badge: 'One study, 2024, open models not named',
        },
        {
            heading: 'A format rule in a parameter description, against an otherwise right argument',
            text: 'And when the argument is there, does it follow the format that the parameter description asks for? Frontier models frequently break format rules written into a tool parameter description, such as an ISO date format, even when the argument is otherwise right. One 2025 benchmark of 750 cases found this, on models including GPT-5 and Claude 4.1 Opus, and the row does not name the others.',
            claimId: 'llm_apis-09',
            check: { statement: 'In one 2025 benchmark, GPT-5 and Claude 4.1 Opus always kept the ISO date rule of a parameter.', verdict: 'False' },
            badge: 'One 2025 benchmark, GPT-5, Claude 4.1 Opus',
        },
        {
            heading: 'Non-English conversations, with the right tool chosen',
            text: 'Do the calls hold up when your users do not write in English? In non-English conversations, tool calls fail even after the right intent and tool are chosen, mostly because the model writes parameter values in the user\'s language. One 2026 benchmark in Chinese, Hindi and Igbo found this, and the row does not name the models. Inference-time fixes reduced the errors, and none reached English-level results.',
            claimId: 'llm_apis-95',
            check: { statement: 'In one 2026 benchmark, an inference-time fix brought non-English tool calls to English-level results.', verdict: 'False' },
            badge: 'One 2026 benchmark, models not named',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your assistant books meetings through a calendar tool. It picks the right tool every time, yet many calls for your users who write in Hindi fail at the calendar API. Find what goes wrong.',
        illustrative: true,
        clues: [
            { label: 'The tool choice', text: 'The logs show the calendar tool chosen in every failed call.' },
            { label: 'The date field', text: 'Every failed call carries its date in the ISO format that the parameter description asks for.' },
            { label: 'The failed arguments', text: 'In the failed calls, the city and the meeting room fields are written in Hindi script. The calendar API expects their English names.' },
            {
                label: 'The 2025 format study', claimId: 'llm_apis-09',
                text: 'In one 2025 benchmark of 750 cases, frontier models including GPT-5 and Claude 4.1 Opus frequently broke format rules written into a tool parameter description, such as an ISO date format.',
            },
            {
                label: 'The 2026 language study', claimId: 'llm_apis-95',
                text: 'In one 2026 benchmark in Chinese, Hindi and Igbo, tool calls failed even after the right intent and tool were chosen, mostly because the model wrote parameter values in the user\'s language.',
            },
        ],
        suspects: ['The model picks the wrong tool', 'The date format rule in the parameter description', 'The language of the parameter values'],
        culprit: 2,
        solution: 'The language of the parameter values. The logs show the right tool in every failed call, which rules out the tool choice, and every date keeps the ISO format, which rules out the date rule. In one 2026 benchmark, tool calls in Chinese, Hindi and Igbo failed mostly because the model wrote parameter values in the user\'s language.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your calendar tool needs a date, and users often leave it out. The model has no action to ask for clarification or to defer the call. The parameter description asks for an ISO date, and nothing checks it before the call. You test the calls in English only, though many of your users write in Hindi. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the model handle a missing date, because a model asks the user when an argument is missing.',
                claimId: 'llm_apis-06',
                feedback: 'The finding "An instruction with a missing argument: invent a value or ask" rules this out.',
            },
            {
                text: 'Give the model only the tool itself, because an action to defer or ask makes no difference.',
                claimId: 'llm_apis-97',
                feedback: 'The finding "Explicit actions to defer or ask, against none" rules this out.',
            },
            {
                text: 'Trust the ISO rule in the parameter description, because frontier models keep the format rules written there.',
                claimId: 'llm_apis-09',
                feedback: 'The finding "A format rule in a parameter description, against an otherwise right argument" rules this out.',
            },
            {
                text: 'Test in English only, because a call with the right tool works in any language.',
                claimId: 'llm_apis-95',
                feedback: 'The finding "Non-English conversations, with the right tool chosen" rules this out.',
            },
            {
                text: 'Give the model actions to ask for a missing argument or to defer the call, check the format of each argument in code before the call, and test the calls in each language that your users write in.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what happens after a tool call goes wrong.',
        seeLessonId: 'when-a-tool-call-goes-wrong',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whenAToolCallGoesWrong = {
    id: 'when-a-tool-call-goes-wrong',
    area: 'llm_apis',
    title: 'When a tool call goes wrong',
    claimIds: ['llm_apis-07', 'llm_apis-94', 'llm_apis-10', 'llm_apis-96'],
    headings: {
        idea: 'What Happens After a Tool Call Goes Wrong?',
        show: 'What Each Failure Did',
        apply: 'Catching a Bad Call',
        close: 'Boss fight',
    },
    idea: 'Suppose that your agent calls a weather tool, and the tool returns half a JSON document. The model writes a reply anyway, and it sounds sure of itself. Your logs show only the final answer, so the bad call stays hidden. You chose the model for its top tool-use score, so what could go wrong? This lesson looks at the ways that a tool call goes wrong and what catches the errors, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Models with similar aggregate tool-use scores failed in different ways, in 2026 tests of 19 models, where Llama-3.1 models called tools on control tasks that needed none. A parameter-level error in a tool call led to a wrong final answer about 62 percent of the time, in 2026 traces from nine proprietary and four open-weight models that the row does not name. Perturbed or unreliable tool output was the dominant failure point, and clean-tool results did not predict recovery, in two 2026 benchmarks with models that the row does not name. A separate critic model raised tool-calling accuracy by up to 13 percent over zero-shot prompting and self-correction, in one 2025 study with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-812. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Similar aggregate tool-use scores, against the ways that each model fails', 'The models failed in different ways: a skipped tool, an ignored result, invented output, or a call that no task needed', '19 models, 2026, Llama-3.1 named'],
                ['A parameter-level error, against the final answer', 'A wrong final answer about 62 percent of the time, and some agents reported results they never obtained', '13 models, 2026, not named'],
                ['Clean tools, against perturbed or unreliable tool output', 'Unreliable output was the dominant failure point, and clean-tool results did not predict recovery', 'Two 2026 benchmarks, models not named'],
                ['A separate critic model, against self-correction', 'Tool-calling accuracy up by up to 13 percent', 'One study, 2025, models not named'],
            ],
            claimIds: ['llm_apis-07', 'llm_apis-94', 'llm_apis-10', 'llm_apis-96'],
        },
    },
    // QUIZ-812. From the reader's own case (a model chosen by its score), to an error in a call, to bad tool output, to what catches the errors.
    findings: [
        {
            heading: 'Similar aggregate tool-use scores, against the ways that each model fails',
            text: 'Two models with the same tool-use score: do they fail the same way? Models with similar aggregate tool-use scores fail in different ways: skipping a needed tool, ignoring its result, inventing output, or calling a tool when none is needed. Tests of 19 models in 2026 found this, and the row names no model for the general finding. In those tests, Llama-3.1 models called tools on control tasks that needed none.',
            claimId: 'llm_apis-07',
            check: { statement: 'In 2026 tests of 19 models, models with similar tool-use scores failed in the same ways.', verdict: 'False' },
            badge: '19 models, 2026, Llama-3.1 named',
        },
        {
            heading: 'A parameter-level error, against the final answer',
            text: 'How often does a wrong argument turn into a wrong answer? A parameter-level error in a tool call led to a wrong final answer about 62 percent of the time, and some agents reported tool results that they never obtained. An analysis of 14,750 traces from nine proprietary and four open-weight models in 2026 found this, under human-validated judging. The row does not name the models.',
            claimId: 'llm_apis-94',
            check: { statement: 'In 2026 traces from 13 models, a parameter-level error rarely led to a wrong final answer.', verdict: 'False' },
            badge: '13 models, 2026, not named',
        },
        {
            heading: 'Clean tools, against perturbed or unreliable tool output',
            text: 'What if the tool itself returns bad output? Perturbed or unreliable tool output is the dominant failure point for tool-calling agents, and good performance with clean tools does not predict recovery from recoverable tool failures. Two 2026 benchmarks found this, with seven models in one of them, and the row does not name the models. Recovery hints helped more than extra inference budget.',
            claimId: 'llm_apis-10',
            check: { statement: 'In two 2026 benchmarks, good results with clean tools predicted recovery from tool failures.', verdict: 'False' },
            badge: 'Two 2026 benchmarks, models not named',
        },
        {
            heading: 'A separate critic model, against self-correction',
            text: 'So can a second model catch the errors? A separate critic model that flags tool-call errors raised tool-calling accuracy by up to 13 percent over zero-shot prompting and self-correction. One 2025 study found this on the Schema-Guided Dialogue dataset, with eight error types, and the row does not name the models.',
            claimId: 'llm_apis-96',
            check: { statement: 'In one 2025 study, self-correction raised tool-calling accuracy more than a separate critic model.', verdict: 'False' },
            badge: 'One study, 2025, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A parameter-level error in a tool call: about how often did it lead to a wrong final answer?',
                min: 0, max: 100, low: 62, high: 62, unit: '%', claimId: 'llm_apis-94',
                reveal: 'About 62 percent of the time, in 2026 traces from 13 models that the row does not name.',
            },
            {
                question: 'A separate critic model that flags tool-call errors: by up to how many percent did it raise tool-calling accuracy?',
                min: 0, max: 50, low: 13, high: 13, unit: '%', claimId: 'llm_apis-96',
                reveal: 'Up to 13 percent, in one 2025 study on the Schema-Guided Dialogue dataset.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team picked its model for its top aggregate tool-use score. The team tested the agent with clean tools only, though one tool sometimes returns broken output. When the model writes a wrong argument, the team expects the final answer to come out right anyway. The model checks its own calls, and nothing else does. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the aggregate tool-use score, because models with the same score fail in the same ways.',
                claimId: 'llm_apis-07',
                feedback: 'The finding "Similar aggregate tool-use scores, against the ways that each model fails" rules this out.',
            },
            {
                text: 'Ignore wrong arguments in the calls, because the final answer usually comes out right anyway.',
                claimId: 'llm_apis-94',
                feedback: 'The finding "A parameter-level error, against the final answer" rules this out.',
            },
            {
                text: 'Test with clean tools only, because good results there predict recovery from tool failures.',
                claimId: 'llm_apis-10',
                feedback: 'The finding "Clean tools, against perturbed or unreliable tool output" rules this out.',
            },
            {
                text: 'Let the model correct its own calls, because a separate critic adds nothing over self-correction.',
                claimId: 'llm_apis-96',
                feedback: 'The finding "A separate critic model, against self-correction" rules this out.',
            },
            {
                text: 'Test how your model fails on your own tools, test it with broken tool output, give it recovery hints, and try a separate critic model that flags tool-call errors.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the form in which the model makes the call.',
        seeLessonId: 'how-the-call-is-made',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howTheCallIsMade = {
    id: 'how-the-call-is-made',
    area: 'llm_apis',
    title: 'How the call is made',
    claimIds: ['llm_apis-11', 'llm_apis-131', 'llm_apis-92', 'llm_apis-12'],
    headings: {
        idea: 'Which Form Should the Call Take?',
        show: 'What Each Form of the Call Did',
        apply: 'Choosing the Form of the Call',
        close: 'Boss fight',
    },
    idea: 'Suppose that your app converts dates and units through a tool call on a small local model. The model thinks out loud before each call, then writes the call as JSON. It works, so the next step is to add a JSON Schema constraint on top, because more structure can only help. This lesson looks at the form of the call itself, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Free-form chain of thought was insufficient and sometimes counterproductive for function calling, while structured reasoning templates cut tool-use errors by 3 to 12 percent relative, in one 2025 study with models that the row does not name. Acting through executable code rather than JSON or text tool calls raised success by up to 20 percent, in 2024 tests of 17 LLMs that the row does not name. With tool calling and a JSON Schema constraint on together, several open-weight models stopped calling tools, in one 2026 study with models that the row does not name. LLM function calling on local 7B and 8B models added 200 to 800 ms per request and kept 100 percent schema adherence at temperature 0, in one 2026 study on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-812. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Free-form chain of thought, against a structured reasoning template', 'Free-form was insufficient and sometimes counterproductive; templates cut tool-use errors by 3 to 12 percent relative', 'One study, 2025, models not named'],
                ['Executable code, against JSON or text tool calls', 'Success up by up to 20 percent', '17 LLMs, 2024, not named'],
                ['Tool calling and a JSON Schema constraint together, against each alone', 'Several open-weight models stopped calling tools while staying schema-compliant', 'One study, 2026, open models not named'],
                ['LLM function calling on local models, against deterministic code', '200 to 800 ms more per request, with 100 percent schema adherence at temperature 0', 'One 2026 study, three named local models'],
            ],
            claimIds: ['llm_apis-11', 'llm_apis-131', 'llm_apis-92', 'llm_apis-12'],
        },
    },
    // QUIZ-812. From the reader's own case (the reasoning before the call), to the form of the call, to two features at once, to whether a model call is needed at all.
    findings: [
        {
            heading: 'Free-form chain of thought, against a structured reasoning template',
            text: 'Does it help to let the model think out loud before it calls a function? Free-form chain of thought is insufficient and sometimes counterproductive for function calling, while structured reasoning templates cut tool-use errors by 3 to 12 percent relative. One 2025 study found this across several open and closed model series, and the row does not name the models.',
            claimId: 'llm_apis-11',
            check: { statement: 'In one 2025 study, free-form chain of thought always improved function calling.', verdict: 'False' },
            badge: 'One study, 2025, models not named',
        },
        {
            heading: 'Executable code, against JSON or text tool calls',
            text: 'What form should the call itself take? Letting a model act through executable code rather than JSON or text tool calls raised success by up to 20 percent. Tests of 17 LLMs on API-Bank and a new benchmark in 2024 found this, and the row does not name the models.',
            claimId: 'llm_apis-131',
            check: { statement: 'In 2024 tests of 17 LLMs, JSON tool calls beat executable code on success.', verdict: 'False' },
            badge: '17 LLMs, 2024, not named',
        },
        {
            heading: 'Tool calling and a JSON Schema constraint together, against each alone',
            text: 'Can you turn on tool calling and a JSON Schema constraint at once? With both enabled together, several open-weight models stopped calling tools while staying schema-compliant, because the schema mask made the tool-call tokens unreachable. One 2026 study found this and reproduced it in a production agent across several open model families, and the row does not name the models. Each feature worked when tested alone.',
            claimId: 'llm_apis-92',
            check: { statement: 'In one 2026 study, open-weight models with both features on kept calling tools.', verdict: 'False' },
            badge: 'One study, 2026, open models not named',
        },
        {
            heading: 'LLM function calling on local models, against deterministic code',
            text: 'And when does a function call need a model at all? LLM function calling on local 7B and 8B models added 200 to 800 ms per request, 100 to 1,600 times the latency of deterministic code, while keeping 100 percent schema adherence at temperature 0. One controlled 2026 study found this on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B. The codebase shrank by about a third, so the cost is latency, not correctness.',
            claimId: 'llm_apis-12',
            check: { statement: 'In one 2026 study on local 7B and 8B models, function calling added 200 to 800 ms per request.', verdict: 'True' },
            badge: 'One 2026 study, three named local models',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Executable code in place of JSON or text tool calls: by up to how many percent did success rise?',
                min: 0, max: 50, low: 20, high: 20, unit: '%', claimId: 'llm_apis-131',
                reveal: 'Up to 20 percent, in 2024 tests of 17 LLMs that the row does not name.',
            },
            {
                question: 'LLM function calling on local 7B and 8B models: how many milliseconds did it add per request?',
                min: 0, max: 2000, low: 200, high: 800, unit: ' ms', claimId: 'llm_apis-12',
                reveal: '200 to 800 ms per request, in one 2026 study on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team sends every date conversion and unit change through an LLM function call on a local 7B model. The prompt asks the model to think freely before each call, and the calls go out as JSON. Next week the team plans to turn on a JSON Schema constraint as well as tool calling, because each worked in its own test. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the free-form thinking before each call, because more reasoning always helps function calling.',
                claimId: 'llm_apis-11',
                feedback: 'The finding "Free-form chain of thought, against a structured reasoning template" rules this out.',
            },
            {
                text: 'Keep the JSON tool calls, because executable code gives no gain in success.',
                claimId: 'llm_apis-131',
                feedback: 'The finding "Executable code, against JSON or text tool calls" rules this out.',
            },
            {
                text: 'Turn on the schema constraint with tool calling, because each feature worked when tested alone.',
                claimId: 'llm_apis-92',
                feedback: 'The finding "Tool calling and a JSON Schema constraint together, against each alone" rules this out.',
            },
            {
                text: 'Keep the date conversions on the model, because a function call adds no real latency over plain code.',
                claimId: 'llm_apis-12',
                feedback: 'The finding "LLM function calling on local models, against deterministic code" rules this out.',
            },
            {
                text: 'Use a structured reasoning template, try executable code as the form of the call, test tool calling and the schema constraint together before release, and keep deterministic work in plain code.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-812. No seeLessonId: the next lesson, the-format-tax, opens the next group in QUIZ-813, and that merge adds the link (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover what a forced output format does to the quality of the answer.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz812Lessons = [exports.gettingTheArgumentsRight, exports.whenAToolCallGoesWrong, exports.howTheCallIsMade];
