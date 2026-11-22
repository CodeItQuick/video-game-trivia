"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz823Lessons = exports.whenTheModelIsRetired = exports.failuresYouDoNotSee = exports.quiz811Lessons = exports.callsThatDependOnCalls = exports.whatMakesOneCallHarder = exports.fewerToolsInFrontOfTheModel = void 0;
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
// ---- QUIZ-823: lessons 37 to 38, Failures & Maintenance. ----
exports.failuresYouDoNotSee = {
    id: 'failures-you-do-not-see',
    area: 'llm_apis',
    title: 'Failures you do not see',
    claimIds: ['llm_apis-46', 'llm_apis-45', 'llm_apis-107', 'llm_apis-106'],
    headings: {
        idea: 'Is a Green Dashboard Proof?',
        show: 'Where Each Failure Hid',
        apply: 'Watching for Hidden Failures',
        close: 'Boss fight',
    },
    idea: 'Suppose that your dashboard shows every call to the model as a success, and the error rate sits at a proud zero. Some weeks the answers still look odd, and nobody can say why. A green dashboard feels like proof, so the team moves on to the next ticket. This lesson looks at failures that a status code does not show, in incident data up to 2024 and in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'Public LLM service failures showed weekly and monthly periodicity, with Claude failing more often and ChatGPT taking longer to recover, in incident data up to 2024 on eight services from three providers. Commercial gateways silently substituted models, truncated output and deviated from announced pricing, and the most severe failures returned HTTP 200, in a 2026 measurement of ten gateways that names no model. Behind an enterprise API gateway, identity and SDK choices changed runtime behavior and private deployments made faults harder to localize, in one 2026 study that names no model. In self-hosted open models, most reliability failures came from the deployment stack rather than the model, in 705 failures reported in 2026 in the DeepSeek, Llama and Qwen ecosystems.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-823. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Outages on a schedule against outages at random', 'Failures showed weekly and monthly periodicity, Claude failed more often, and ChatGPT took longer to recover', 'Eight services, data up to 2024, models not named'],
                ['What a gateway returns against what it did', 'Gateways silently substituted models, truncated output and deviated from announced pricing, and the most severe failures returned HTTP 200', 'Ten gateways, 2026, models not named'],
                ['The identity and SDK behind an enterprise gateway', 'They changed runtime behavior, and private deployments made faults harder to localize', 'One study, 2026, models not named'],
                ['The deployment stack against the self-hosted model', 'Most reliability failures came from the deployment stack', '705 failures, 2026, DeepSeek, Llama and Qwen ecosystems'],
            ],
            claimIds: ['llm_apis-46', 'llm_apis-45', 'llm_apis-107', 'llm_apis-106'],
        },
    },
    // QUIZ-823. From the reader's own case (the provider), to the layers between the app and the model, to a model the team hosts.
    findings: [
        {
            heading: 'Outages on a schedule against outages at random',
            text: 'Can you plan for a provider outage, or does it strike at random? Public LLM service failures show weekly and monthly periodicity, with Claude failing more often and ChatGPT taking longer to recover. Incident data on eight services from three providers, up to 2024, showed this, and the row names the services, not the models. Provider behavior will have changed since then.',
            claimId: 'llm_apis-46',
            check: { statement: 'In incident data up to 2024, ChatGPT failed more often than Claude.', verdict: 'False' },
            badge: 'Eight services, to 2024, models not named',
        },
        {
            heading: 'What a commercial gateway returns against what it did',
            text: 'What does a gateway between you and the provider do to your calls? Commercial LLM API gateways silently substituted models, truncated output and deviated from announced pricing, and the most severe gateway failures returned HTTP 200. A 2026 measurement of ten commercial gateways found this, with a catalog of five failures, and the row does not name the models. So on these gateways, a success code did not show that the answer came whole from the model that you asked for.',
            claimId: 'llm_apis-45',
            check: { statement: 'In a 2026 study of ten gateways, the most severe failures returned HTTP 200.', verdict: 'True' },
            badge: 'Ten gateways, 2026, models not named',
        },
        {
            heading: 'The identity and SDK behind an enterprise gateway',
            text: 'And if your company puts its own API gateway in front of the model? Behind an enterprise API management layer, identity and SDK choices changed runtime behavior, and private deployments made faults harder to localize. One 2026 study of production LLM services found this, and the row does not name the models.',
            claimId: 'llm_apis-107',
            check: { statement: 'In one 2026 study, the SDK choice behind an enterprise gateway left runtime behavior unchanged.', verdict: 'False' },
            badge: 'One study, 2026, models not named',
        },
        {
            heading: 'The deployment stack against the self-hosted model',
            text: 'What if you host an open model yourself? In self-hosted open models, most reliability failures came from the deployment stack rather than from the model. 705 user-reported failures in the DeepSeek, Llama and Qwen ecosystems in 2026 showed this, and the row names the families, not the model versions. The finding covers open models that a team hosts, not a hosted API.',
            claimId: 'llm_apis-106',
            check: { statement: 'In 705 failures reported in 2026, most self-hosted failures came from the model itself.', verdict: 'False' },
            badge: '705 reported failures, 2026, model families only',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your app calls a hosted model through a commercial gateway that resells access at a lower price. For a week, users report answers that stop mid-sentence and read as if a weaker model wrote them. Your monitoring shows no failed call. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The status codes', text: 'Every call in that week returned HTTP 200.' },
            { label: 'The provider', text: 'The status page of the provider shows no incident in that week, and a direct call to the provider returns full answers.' },
            { label: 'The hosting', text: 'The team hosts no model. It calls a hosted model through the gateway.' },
            {
                label: 'The outage data up to 2024', claimId: 'llm_apis-46',
                text: 'In incident data up to 2024 on eight public LLM services, failures showed weekly and monthly periodicity.',
            },
            {
                label: 'The 2026 gateway study', claimId: 'llm_apis-45',
                text: 'In a 2026 measurement of ten commercial gateways, gateways silently substituted models and truncated output, and the most severe failures returned HTTP 200.',
            },
            {
                label: 'The 2026 self-hosting study', claimId: 'llm_apis-106',
                text: 'In 705 user-reported failures in 2026, most failures of self-hosted open models came from the deployment stack.',
            },
        ],
        suspects: ['An outage at the provider', 'The deployment stack of a self-hosted model', 'The gateway between the app and the provider'],
        culprit: 2,
        solution: 'The gateway between the app and the provider. The provider shows no incident and returns full answers to a direct call, which rules out an outage. The team hosts no model, which rules out a self-hosted deployment stack. In a 2026 measurement of ten gateways, gateways silently substituted models and truncated output, and the most severe failures returned HTTP 200.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your app calls a hosted model through a commercial gateway, and the monitoring counts each call with HTTP 200 as a success. The team treats provider outages as random, and plans nothing for them. A second team runs the model behind the company API gateway with another identity and SDK than the ones that it tested with. A third team self-hosts an open model, and looks for the cause of each failure in the model first. What do you do?',
        hook: true,
        options: [
            {
                text: 'Treat provider outages as random events, with no pattern to plan around.',
                claimId: 'llm_apis-46',
                feedback: 'The finding "Outages on a schedule against outages at random" rules this out.',
            },
            {
                text: 'Count each HTTP 200 from the gateway as a success, because a gateway failure always returns an error code.',
                claimId: 'llm_apis-45',
                feedback: 'The finding "What a commercial gateway returns against what it did" rules this out.',
            },
            {
                text: 'Test with one identity and SDK and deploy with another, because they do not change runtime behavior behind the gateway.',
                claimId: 'llm_apis-107',
                feedback: 'The finding "The identity and SDK behind an enterprise gateway" rules this out.',
            },
            {
                text: 'Look in the self-hosted model first when it fails, because most reliability failures come from the model.',
                claimId: 'llm_apis-106',
                feedback: 'The finding "The deployment stack against the self-hosted model" rules this out.',
            },
            {
                text: 'Check the content and the model of each answer, not only the status code, plan for outages that recur, test with the identity and SDK of production, and look at the deployment stack first when you self-host.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the retirement of a model that an integration calls.',
        seeLessonId: 'when-the-model-is-retired',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whenTheModelIsRetired = {
    id: 'when-the-model-is-retired',
    area: 'llm_apis',
    title: 'When the model is retired',
    claimIds: ['llm_apis-101', 'llm_apis-102'],
    headings: {
        idea: 'What Happens When a Model Retires?',
        show: 'How the Migrations Went',
        apply: 'Moving Off a Retired Model',
        close: 'Boss fight',
    },
    idea: 'Suppose that your app names its model in a string in the code, and the provider sends a notice that the model retires in a few months. Nothing breaks today, so the ticket sinks quietly down the backlog. The day after the shutdown, the calls start to fail. This lesson looks at how applications moved off retired models, in commits from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'An estimated 82 percent of migrations away from a retired model were committed after its shutdown date, after the application had started failing, and model identifiers were hard-coded in 94 percent of migrating applications, in 5,139 commits matched to OpenAI, Anthropic and Google retirements from 2024 to 2026, with models that the row does not name. Migrating took a median of 6 added lines in prompt-only applications and nearly 700 in fine-tuned ones, and only 8 percent of migrations switched provider, in the same GitHub study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-823. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Migrating before the shutdown date against after it', 'An estimated 82 percent migrated after the shutdown date, and 94 percent hard-coded the model identifier', '5,139 commits, 2024 to 2026, models not named'],
                ['Prompt-only applications against fine-tuned ones', 'A median of 6 added lines against nearly 700, and only 8 percent switched provider', 'GitHub study, 2024 to 2026, models not named'],
            ],
            claimIds: ['llm_apis-101', 'llm_apis-102'],
        },
    },
    // QUIZ-823. From the reader's own case (when to migrate), to the size of the migration.
    findings: [
        {
            heading: 'Migrating before the shutdown date against after it',
            text: 'When do teams move off a retired model? An estimated 82 percent of migrations were committed after the shutdown date, after the application had started failing, and model identifiers were hard-coded in 94 percent of migrating applications. An analysis of 5,139 commits matched to OpenAI, Anthropic and Google retirements from 2024 to 2026 found this, and the row names the providers, not the models.',
            claimId: 'llm_apis-101',
            check: { statement: 'In commits from 2024 to 2026, most migrations off a retired model came before the shutdown date.', verdict: 'False' },
            badge: '5,139 commits, 2024 to 2026, models not named',
            aside: {
                heading: 'Notice and abstraction',
                text: 'In the same commits, a provider-abstraction layer did not lower the share of late migrations. Longer notice did: 13 percent were late under a one-year notice, against 89 percent under 60 to 114 days.',
            },
        },
        {
            heading: 'Prompt-only applications against fine-tuned ones',
            text: 'How large is the migration itself? Migrating off a retired model took a median of 6 added lines in prompt-only applications and nearly 700 in fine-tuned ones, and only 8 percent of migrations switched provider. The same 2024 to 2026 GitHub study of OpenAI, Anthropic and Google retirements found this, and the row does not name the models.',
            claimId: 'llm_apis-102',
            check: { statement: 'In a 2024 to 2026 GitHub study, most migrations off a retired model switched provider.', verdict: 'False' },
            badge: 'GitHub study, 2024 to 2026, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Migrations away from a retired model: what estimated share was committed after the shutdown date?',
                min: 0, max: 100, low: 82, high: 82, unit: '%', claimId: 'llm_apis-101',
                reveal: 'An estimated 82 percent, after the application had started failing, in commits from 2024 to 2026.',
            },
            {
                question: 'Migrations off a retired model: what share switched to another provider?',
                min: 0, max: 100, low: 8, high: 8, unit: '%', claimId: 'llm_apis-102',
                reveal: 'Only 8 percent, in a 2024 to 2026 GitHub study of OpenAI, Anthropic and Google retirements.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your prompt-only app hard-codes the identifier of its model, and the provider announced that the model retires in 90 days. The team plans to migrate when the shutdown date comes. A colleague says that the migration means a large rewrite, so the team should put it off as long as it can. What do you do?',
        hook: true,
        options: [
            {
                text: 'Wait for the shutdown date, because the app keeps working until the migration lands.',
                claimId: 'llm_apis-101',
                feedback: 'The finding "Migrating before the shutdown date against after it" rules this out.',
            },
            {
                text: 'Put the migration off, because moving a prompt-only app off a retired model takes a large rewrite.',
                claimId: 'llm_apis-102',
                feedback: 'The finding "Prompt-only applications against fine-tuned ones" rules this out.',
            },
            {
                text: 'Track the retirement notice of each model that you call, and migrate the prompt-only app before the shutdown date, with a small change in mind.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-823. No seeLessonId: the next lesson of the group, an-upgrade-that-regresses, comes in QUIZ-824 (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover an upgrade to a newer model that regresses.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz823Lessons = [exports.failuresYouDoNotSee, exports.whenTheModelIsRetired];
