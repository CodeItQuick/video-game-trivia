"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz824Lessons = exports.whatAnIntegrationCostsToKeep = exports.anUpgradeThatRegresses = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
// ---- QUIZ-824: lessons 39 to 40, Failures & Maintenance. ----
exports.anUpgradeThatRegresses = {
    id: 'an-upgrade-that-regresses',
    area: 'llm_apis',
    title: 'An upgrade that regresses',
    claimIds: ['llm_apis-103', 'llm_apis-104'],
    headings: {
        idea: 'Is the Upgraded Model Better on Every Item?',
        show: 'What Each Check of an Upgrade Found',
        apply: 'Checking an Upgrade',
        close: 'Boss fight',
    },
    idea: 'Suppose that your provider releases a new version of the model, and its aggregate score on your eval goes up by a few points. Better on average surely means better everywhere, so the switch looks like a free win. Checking it takes an afternoon of reading outputs by hand, and the afternoon is already booked. This lesson looks at what a model upgrade does to single items, and how to find the items that got worse, in studies from 2024 and 2026.',
    show: {
        illustrative: false,
        alt: 'A model upgrade with a better aggregate score still regressed individual items: upgrades with up to 7.3 points of gain held up to 8.3 percent of items that reliably got worse, in a row that draws on three GPT-5.4 to GPT-5.6 upgrades in 2026 and on Llama 1 and Llama 2 base models in 2024. A regression-testing tool built for model migration let developers find twice as many errors as manual evaluation in the same time, in one 2024 study whose row does not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-824. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A better aggregate score against items that got worse', 'Upgrades with up to 7.3 points of gain held up to 8.3 percent of items that reliably got worse', 'GPT-5.4 to GPT-5.6, 2026, and Llama 1 to Llama 2, 2024'],
                ['A regression-testing tool against manual evaluation', 'Developers found twice as many errors as manual evaluation in the same time', 'One study, 2024, models not named'],
            ],
            claimIds: ['llm_apis-103', 'llm_apis-104'],
        },
    },
    // QUIZ-824. From the reader's own case (a better score), to the way to find what got worse.
    findings: [
        {
            heading: 'A better aggregate score against items that got worse',
            text: 'Does a higher score after an upgrade mean that no item got worse? A model upgrade with a better aggregate score still regresses individual items: upgrades with up to 7.3 points of gain held up to 8.3 percent of items that reliably got worse. The row draws on three GPT-5.4 to GPT-5.6 upgrades on 900 items, queried 50 times each in 2026, and on negative flips between the Llama 1 and Llama 2 base models in 2024.',
            claimId: 'llm_apis-103',
            check: { statement: 'In the 2024 and 2026 sources of the row, an upgrade with a better aggregate score left no item worse.', verdict: 'False' },
            badge: 'GPT-5.4 to GPT-5.6 in 2026, Llama in 2024',
        },
        {
            heading: 'A regression-testing tool against manual evaluation',
            text: 'So how do you find the items that got worse? A regression-testing tool built for model migration let developers find twice as many errors as manual evaluation in the same time. One 2024 study found this with automatic evaluation and user studies, and the row does not name the models. The finding compares the tool with manual evaluation in the same time, not with manual evaluation that gets more time.',
            claimId: 'llm_apis-104',
            check: { statement: 'In one 2024 study, a regression-testing tool for model migration found fewer errors than manual evaluation in the same time.', verdict: 'False' },
            badge: 'One study, 2024, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Model upgrades with up to 7.3 points of aggregate gain: up to what share of items reliably got worse?',
                min: 0, max: 30, low: 8.3, high: 8.3, unit: '%', claimId: 'llm_apis-103',
                reveal: 'Up to 8.3 percent, in a row whose sources are GPT-5.4 to GPT-5.6 upgrades in 2026 and Llama 1 to Llama 2 in 2024. The row does not say which source gave the figures.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your provider releases a new version of the model, and its aggregate score on your eval is several points higher. A colleague wants to switch all traffic today, because a higher score means that nothing got worse. If anybody checks the switch, the plan is to read a sample of outputs by hand. What do you do?',
        hook: true,
        options: [
            {
                text: 'Switch all traffic today, because a better aggregate score means that no single item got worse.',
                claimId: 'llm_apis-103',
                feedback: 'The finding "A better aggregate score against items that got worse" rules this out.',
            },
            {
                text: 'Check the switch by manual evaluation alone, because a regression-testing tool finds no more errors in the same time.',
                claimId: 'llm_apis-104',
                feedback: 'The finding "A regression-testing tool against manual evaluation" rules this out.',
            },
            {
                text: 'Compare the old and the new model item by item, run each item more than once, and use a regression-testing tool for the migration before the switch.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what an integration costs to keep once the model is in place.',
        seeLessonId: 'what-an-integration-costs-to-keep',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatAnIntegrationCostsToKeep = {
    id: 'what-an-integration-costs-to-keep',
    area: 'llm_apis',
    title: 'What an integration costs to keep',
    claimIds: ['llm_apis-105', 'llm_apis-48', 'llm_apis-49', 'llm_apis-47'],
    headings: {
        idea: 'What Does an LLM Integration Cost to Keep?',
        show: 'Where the Upkeep Went',
        apply: 'Keeping an Integration Running',
        close: 'Boss fight',
    },
    idea: 'Suppose that your app has called an LLM API for a year. The prompt sits in a config file, and three people edit it with commit messages like "tweak". When something breaks, the plan is to search for the answer online, as you do for any other library. This lesson looks at what an LLM integration costs to keep running, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Only 21.9 percent of prompt changes in LLM-integrated repositories were documented in their commit messages, in 1,262 prompt changes across 243 GitHub repositories in 2024, with no model named. OpenAI integrations accounted for 54.49 percent of LLM-specific self-admitted technical debt in 93,142 Python files, with prompt configuration the leading source, in one 2025 repository study that names the provider and no model. Of 3.8K reported bugs in Claude Code, Codex CLI and Gemini CLI, 37.3 percent stemmed from API, integration or configuration errors, in one 2026 study of public GitHub issues. 79.03 percent of LLM questions on Stack Overflow had no accepted resolution, in data from Stack Overflow and the OpenAI forum in 2024, with no model named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-824. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Documented prompt changes against undocumented ones', 'Only 21.9 percent were documented in their commit messages, and changes could introduce logical inconsistencies', '243 repositories, 2024, models not named'],
                ['OpenAI integrations and LangChain in self-admitted technical debt', 'OpenAI integrations accounted for 54.49 percent, with prompt configuration the leading source, and LangChain for 12.35 percent', 'One study, 2025, provider named, no model'],
                ['Integration errors among the bugs of three coding tools', '37.3 percent stemmed from API, integration or configuration errors, and API errors were the most common symptom at 18.3 percent', 'One study, 2026, three tools, no model'],
                ['LLM questions against questions in established fields', '79.03 percent of LLM questions on Stack Overflow had no accepted resolution', 'Stack Overflow and OpenAI forum, 2024, no model'],
            ],
            claimIds: ['llm_apis-105', 'llm_apis-48', 'llm_apis-49', 'llm_apis-47'],
        },
    },
    // QUIZ-824. From the reader's own case (a prompt edit), to the debt that it leaves, to the bugs that follow, to the help that is missing.
    findings: [
        {
            heading: 'Documented prompt changes against undocumented ones',
            text: 'Does anyone record why the prompt changed? Only 21.9 percent of prompt changes in LLM-integrated repositories were documented in their commit messages, and the changes could introduce logical inconsistencies. A look at 1,262 prompt changes across 243 GitHub repositories in 2024 found this, and the row does not name the models. The row is about the record of a change, not about which wording works better.',
            claimId: 'llm_apis-105',
            check: { statement: 'In 2024, most prompt changes across 243 GitHub repositories were documented in their commit messages.', verdict: 'False' },
            badge: '243 repositories, 2024, models not named',
        },
        {
            heading: 'OpenAI integrations and LangChain in self-admitted technical debt',
            text: 'Where does the debt pile up? OpenAI integrations account for 54.49 percent of LLM-specific self-admitted technical debt in 93,142 Python files, with prompt configuration the leading source. One 2025 repository study found this, and LangChain use accounted for 12.35 percent. The row names the provider, not a model.',
            claimId: 'llm_apis-48',
            check: { statement: 'In one 2025 repository study, LangChain use accounted for most LLM-specific self-admitted technical debt.', verdict: 'False' },
            badge: 'One study, 2025, provider named, no model',
        },
        {
            heading: 'Integration errors among the bugs of three coding tools',
            text: 'What breaks once the code runs? Of 3.8K reported bugs in Claude Code, Codex CLI and Gemini CLI, 37.3 percent stem from API, integration or configuration errors. One 2026 study of public GitHub issues found this, and API errors were the most common symptom at 18.3 percent. The row names the three tools, not the models behind them.',
            claimId: 'llm_apis-49',
            check: { statement: 'In one 2026 study of three coding tools, API errors were the most common bug symptom.', verdict: 'True' },
            badge: 'One study, 2026, three tools, no model',
        },
        {
            heading: 'LLM questions against questions in established fields',
            text: 'And when you get stuck, can you count on a forum answer? LLM questions go unresolved far more often than questions in established fields: 79.03 percent of LLM questions on Stack Overflow had no accepted resolution. Data from Stack Overflow and the OpenAI forum in 2024 showed this, and a second study of 29,057 forum questions also rated LLM API questions as hard. The row names no model.',
            claimId: 'llm_apis-47',
            check: { statement: 'In 2024 data, most LLM questions on Stack Overflow had an accepted resolution.', verdict: 'False' },
            badge: 'Stack Overflow and OpenAI forum, 2024, no model',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Prompt changes in LLM-integrated repositories: what share was documented in their commit messages?',
                min: 0, max: 100, low: 21.9, high: 21.9, unit: '%', claimId: 'llm_apis-105',
                reveal: '21.9 percent, across 1,262 prompt changes in 243 GitHub repositories in 2024.',
            },
            {
                question: 'Reported bugs in Claude Code, Codex CLI and Gemini CLI: what share stem from API, integration or configuration errors?',
                min: 0, max: 100, low: 37.3, high: 37.3, unit: '%', claimId: 'llm_apis-49',
                reveal: '37.3 percent of 3.8K reported bugs, in one 2026 study.',
            },
            {
                question: 'LLM questions on Stack Overflow: what share had no accepted resolution?',
                min: 0, max: 100, low: 79.03, high: 79.03, unit: '%', claimId: 'llm_apis-47',
                reveal: '79.03 percent, in 2024 data.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your app calls an LLM API through the OpenAI SDK, and its prompt configuration sits in one file that three people edit. The commit messages for prompt edits say "tweak". The tests check the model answers only, and when something breaks, the plan is to find the fix on a public forum. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the prompt edits out of the commit messages, because a prompt change cannot break the logic of the app.',
                claimId: 'llm_apis-105',
                feedback: 'The finding "Documented prompt changes against undocumented ones" rules this out.',
            },
            {
                text: 'Treat the prompt configuration as a one-time setup, because the debt of an LLM app sits elsewhere.',
                claimId: 'llm_apis-48',
                feedback: 'The finding "OpenAI integrations and LangChain in self-admitted technical debt" rules this out.',
            },
            {
                text: 'Test only the model answers, because API, integration and configuration errors are rare.',
                claimId: 'llm_apis-49',
                feedback: 'In three coding tools, these errors were 37.3 percent of reported bugs, so do not assume that they are rare.',
            },
            {
                text: 'Count on public forum answers to resolve integration problems, as they do for established fields.',
                claimId: 'llm_apis-47',
                feedback: 'The finding "LLM questions against questions in established fields" rules this out.',
            },
            {
                text: 'Record each prompt change and its reason in the commit message, review the prompt configuration as code, test the API, integration and configuration paths, and plan time to solve problems that no forum answer resolves.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-824. The last lesson of the area. The plan gives it no Overlap link, so it sets no seeLessonId.
    bossFight: {
        notCovered: 'This lesson does not cover how the wording of a prompt changes its results.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz824Lessons = [exports.anUpgradeThatRegresses, exports.whatAnIntegrationCostsToKeep];
