"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmApisMidQuestions = [
    {
        setup: 'Your tool returns a 20,000-token JSON payload, and the conversation with the user is already long.',
        question: 'What did measurements of function calling under long inputs show?',
        a: 'No effect, as long as everything fits in the context window',
        b: 'A drop only once the input passes the window limit',
        c: 'Accuracy falls as tool responses and turns grow longer',
        e: 'Accuracy rises, because the model has more data to use',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Long Context'],
        explanation: 'Answer retrieval from tool output degraded by 7 to 91 percent as tool responses grew, and accuracy ' +
            'fell by 13 to 40 percent as multi-turn conversations lengthened, well inside the context window. Trimming ' +
            'tool output to the fields the model needs is a reliability fix, not only a cost fix.'
    },
    {
        setup: 'A Model Context Protocol (MCP) server, which exposes tools to a model, offers over 100 tools.',
        question: 'What did retrieving a short tool list per query do?',
        a: 'It cut tokens but lowered tool selection accuracy',
        b: 'It raised accuracy but roughly doubled token cost',
        c: 'It cut tokens and raised tool selection accuracy',
        e: 'It changed neither tokens nor accuracy measurably',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Tool Selection'],
        explanation: 'Several studies found both effects together: tool-description tokens fell by half or more and ' +
            'selection accuracy rose, in one case from 13.62 to 43.13 percent. The cost moves to the retriever, which ' +
            'now has to find the right tool, so its misses become the failures to watch.'
    },
    {
        setup: 'You ask models of several sizes to answer in JSON on hard reasoning tasks.',
        question: 'Which models paid the largest accuracy cost?',
        a: 'The largest frontier models, since they had most to lose',
        b: 'All models about equally, since the cost is in decoding',
        c: 'Smaller models, since they were near their capacity',
        e: 'Reasoning models, since JSON interrupts their thinking',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Model Choice'],
        explanation: 'Models with headroom absorbed the format with little or no loss, while models near their limits ' +
            'lost up to 36 points, partly by running out of tokens. Reasoning models such as o3 proved more resilient ' +
            'to format than GPT-4o. Test the format on the model you will actually ship.'
    },
    {
        setup: 'You add structured output to a pipeline and test it on models from two vendors.',
        question: 'What did studies find about its effect across different models?',
        a: 'It improved every model by a similar margin on that task',
        b: 'It hurt every model by a similar margin on that task',
        c: 'It could help one model and hurt another on one task',
        e: 'It mattered only for small models under 10B parameters',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Model Choice'],
        explanation: 'On the same radiology task, structured output raised Gemini 2.5 Pro from 53 to 66 percent fully ' +
            'correct and cut GPT-5-Thinking from 76 to 53 percent. In a code study, o3-mini improved under structure ' +
            'while the GPT-4o family degraded. A result on one model does not transfer to another.'
    },
    {
        setup: 'Your model takes several seconds before any text appears.',
        question: 'Which change reduced the harm of that wait?',
        a: 'Hide all output until the full answer is complete',
        b: 'Add a fixed delay so that every wait feels the same',
        c: 'Show visible feedback, such as a typing indicator',
        e: 'Shorten every answer regardless of the task asked',
        mmr: 200,
        tags: ['Latency & Streaming', 'Latency'],
        explanation: 'Typing indicators, conversational fillers and other feedback during the wait reduced perceived ' +
            'latency and its effect on satisfaction across three studies. The wait itself did not change; what changed ' +
            'was whether the user could tell that something was happening.'
    },
    {
        setup: 'Agents with 10,000-token system prompts ran on three major providers with prompt caching turned on.',
        question: 'What range of API cost reduction did the study measure?',
        a: 'Under 5 percent, since only the input side is cached',
        b: 'About 10 to 20 percent across all three providers',
        c: 'About 41 to 80 percent, depending on the provider',
        e: 'Over 95 percent for every provider and every task',
        mmr: 200,
        tags: ['Caching & Reuse', 'Cost'],
        explanation: 'Across more than 500 agent sessions, caching cut API cost by 41 to 80 percent and time to first ' +
            'token by 13 to 31 percent. The savings start only above each provider cache minimum, and they depend on ' +
            'keeping the cached prefix identical from call to call.'
    },
    {
        setup: 'A payment tool call times out after the request was sent, and your agent framework retries it.',
        question: 'What risk did fault-injection studies of tool calls show here?',
        a: 'None, since a timeout means the first call failed',
        b: 'Only the extra latency that the retry itself adds',
        c: 'Duplicate actions, unless the retry verifies first',
        e: 'Loss of the earlier turns in the conversation',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Tool Calls'],
        explanation: 'A timeout after dispatch says nothing about whether the action happened. Frameworks that treat ' +
            'a tool call as a clean success or failure produced duplicate actions; checking the postcondition before ' +
            'retrying and sending an idempotency key, which lets the server ignore a repeat, reduced them.'
    },
    {
        setup: 'Your primary LLM provider is rate limiting you, so a proxy fails over to a second provider without ' +
            'forwarding any conversation state.',
        question: 'What did a benchmark of 750 failover events find?',
        a: 'Uptime and conversation history were both kept',
        b: 'Uptime was lost, but conversation history was kept',
        c: 'Uptime was kept, but almost all history was lost',
        e: 'Both were lost until the primary provider recovered',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Rate Limits'],
        explanation: 'Stateless failover kept the service answering and preserved close to none of the conversation, ' +
            'so users silently lost context. Forwarding the history preserved 99.2 percent. Retries against the ' +
            'fallback also needed exponential backoff with jitter, or they caused retry storms against its own limits.'
    },
    {
        setup: 'A customer-service chatbot receives many repeated questions, and you add a semantic cache in front of ' +
            'the model.',
        question: 'What did a measured deployment of this kind report?',
        a: 'Hit rates under 5 percent, too low to be worth it',
        b: 'Large savings, but most of the cached answers wrong',
        c: 'Up to 68.8 percent fewer calls, with hits mostly right',
        e: 'Savings only once the cache was retrained each week',
        mmr: 200,
        tags: ['Caching & Reuse', 'Cost'],
        explanation: 'On repetitive customer-service traffic, API calls fell by up to 68.8 percent and more than 97 ' +
            'percent of cache hits were correct. That depends on the traffic: the same design on varied or ' +
            'context-heavy queries returns wrong answers, which is where verified or context-aware caches come in.'
    },
    {
        setup: 'A tool parameter description says that the date must be in ISO format.',
        question: 'How reliably did GPT-5 and Claude 4.1 Opus follow it?',
        a: 'Always, since the description is part of the schema',
        b: 'Reliably, except on parameters marked as optional',
        c: 'Frequently, breaking even basic formatting rules',
        e: 'Only when the rule was repeated in the user turn',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Structured Output'],
        explanation: 'A benchmark that embeds checkable format rules in parameter descriptions found that current ' +
            'frontier models frequently ignore them, even when the argument value is otherwise right. Validate and ' +
            'normalize arguments in code before the tool runs, rather than trusting the description.'
    },
    {
        setup: 'Your agent sometimes calls tools that do not exist in its registry.',
        question: 'What did a 2026 study link to fewer invented tools?',
        a: 'Moving to a much larger hosted model',
        b: 'Adding more tools to the registry',
        c: 'Using native tool calls, not raw JSON',
        e: 'Raising the sampling temperature',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Invented Tools'],
        explanation: 'Across ten hosted models in 2026, calls to tools that do not exist concentrated on the raw-JSON invocation surface, 34 cases against 3 for native tool calling, and a 675B model did no better than a 7B to 8B one. Validate every call against the registry in code.'
    },
    {
        setup: 'Your dialogue system makes tool-call errors such as calling too early or misreading results.',
        question: 'What did adding a separate critic model achieve?',
        a: 'No gain over plain self-correction',
        b: 'A drop in accuracy from extra feedback',
        c: 'Up to 13 percent better tool-call accuracy',
        e: 'Gains only on single-turn requests',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Error Critics'],
        explanation: 'A 2025 study trained a separate critic to flag eight kinds of tool-call error in multi-turn dialogue, and its feedback raised tool-calling accuracy by up to 13 percent over zero-shot prompting and self-correction. A check that knows the error types catches what the model misses about itself.'
    },
    {
        setup: 'A tool returns a large, nested JSON response, and the model must extract three values from it.',
        question: 'How well did 2025 frontier models handle this?',
        a: 'Perfectly, since JSON is easy to read',
        b: 'Well, once the response fit in context',
        c: 'Unreliably, with results varying by strategy',
        e: 'Badly only when the keys were unsorted',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Tool Outputs'],
        explanation: 'Fifteen open and closed models in 2025 found processing complex JSON tool responses hard, even frontier models, and the processing strategy changed results by 3 to 50 percent. The best approach depended on the size of the response and the reasoning the extraction needed.'
    },
    {
        setup: 'You turn on constrained decoding for a base model and for its instruction-tuned version on a generation task.',
        question: 'What did an 11-model study find for the two versions?',
        a: 'Both versions improved by the same margin',
        b: 'Both versions degraded by the same margin',
        c: 'Base gained while the tuned version lost',
        e: 'Neither version changed on generation tasks',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Constrained Decoding'],
        explanation: 'A 2025 study of 11 models found that constrained decoding often helped base models and degraded instruction-tuned models on generation tasks, while classification stayed stable. Constrained models also gained more from extra few-shot examples.'
    },
    {
        setup: 'Your pipeline asks Gemini 1.5 Pro and Llama 3 8B for several output formats.',
        question: 'Which output shapes failed format instructions most often?',
        a: 'Single numbers and short strings',
        b: 'Plain yes or no answers',
        c: 'Lists and composite objects',
        e: 'Dates written in ISO format',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Output Shapes'],
        explanation: 'A 2024 benchmark of six tasks found 82.55 percent format success on average for Gemini 1.5 Pro and a 4-bit Llama 3 8B, with results from 0 to 100 percent across tasks. Lists and composite objects were the hardest shapes. Test the output shape you actually need.'
    },
    {
        setup: 'Your extraction schema was written for human developers, and the model often fills fields wrongly.',
        question: 'What did rewriting the schema for the model do?',
        a: 'Nothing, since the schema only shapes syntax',
        b: 'Lowered accuracy, since longer schemas confuse',
        c: 'Raised accuracy and cut extraction errors',
        e: 'Helped only the smallest model tested',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Schema Design'],
        explanation: 'A 2025 industry study rewrote JSON schemas for model consumption and raised extraction accuracy by up to 64.7 percent on one dataset, with extraction errors down 92 percent within the first retry. The model reads a schema as instructions, so its wording matters.'
    },
    {
        setup: 'One semantic cache serves both code questions and casual chat for your product.',
        question: 'How did hit rates compare across query categories?',
        a: 'Both categories hit at about the same rate',
        b: 'Chat hit far more often than code',
        c: 'Code hit far more often than chat',
        e: 'Neither reached even a 1 percent hit rate',
        mmr: 200,
        tags: ['Caching & Reuse', 'Hit Rates'],
        explanation: 'A 2025 analysis of mixed LLM traffic found high-repetition categories such as code reaching 40 to 60 percent hit rates, while volatile or conversational categories reached 5 to 15 percent. One fixed similarity threshold also gave false hits in dense embedding regions and missed paraphrases in sparse ones.'
    },
    {
        setup: 'Your agent workflow sends the same prompt template many times with small changes in names and numbers.',
        question: 'Why does an exact-match prompt cache help little here?',
        a: 'Templates are too long to store',
        b: 'Exact matches return stale answers',
        c: 'Small variations break every exact match',
        e: 'Agents never repeat any request',
        mmr: 200,
        tags: ['Caching & Reuse', 'Structural Reuse'],
        explanation: 'A 2025 study found that exact prompt matching misses prompts that reuse one structure with small variations, and a cache built for that case raised the hit rate by about 20 percent and cut end-to-end latency by about 34 percent in agent workflows. Plain semantic caching is no fix either, since it can ignore the detail that changed.'
    },
    {
        setup: 'Your service truncates long conversations to fit the context, and you rely on a prefix cache.',
        question: 'What did an enterprise KV cache study report about truncation?',
        a: 'It doubles the prefix cache hit ratio',
        b: 'It has no effect on the cache',
        c: 'It can halve the prefix cache hit ratio',
        e: 'It only affects the decoding speed',
        mmr: 200,
        tags: ['Caching & Reuse', 'Prefix Caching'],
        explanation: 'Enterprise use of an open KV cache layer, reported in 2025, found that context truncation, a technique widely used in industry, can cut the prefix cache hit ratio by half. Cutting the start of a conversation changes the prefix, and a prefix cache matches only from the start.'
    },
    {
        setup: 'One answer from your small model is often worse than one answer from the large model.',
        question: 'What did sampling several small-model answers do for routing?',
        a: 'Raised cost above the large model alone',
        b: 'Lowered quality to the small model\'s level',
        c: 'Cut cost up to 60 percent, quality kept',
        e: 'Made no difference to the routing choice',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Routing'],
        explanation: 'A 2025 study let the router choose both the model and how many answers to sample from it, then kept the best. Several small-model samples stayed cheaper than one large-model answer, and the router cut cost by up to 60 percent with under a 1 percent quality drop.'
    },
    {
        setup: 'An enterprise customer-service team sends every query to its frontier model.',
        question: 'What share did a 2026 pilot find routine?',
        a: 'Under 10 percent of the queries',
        b: 'About a quarter of the queries',
        c: 'Over 70 percent of the queries',
        e: 'None, since support queries are complex',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Routine Traffic'],
        explanation: 'In an 8-week 2026 enterprise pilot of about 5,000 queries a day, over 70 percent of queries were routine tasks within reach of smaller models. Routing them cut inference cost by 58 percent and p99 latency from 1,847 to 387 ms while 91 percent of responses were still accepted.'
    },
    {
        setup: 'Log summarization and bulk translation run through the same low-latency path as your chat traffic.',
        question: 'What did a production study find for such offline work?',
        a: 'It used under 1 percent of the GPUs',
        b: 'It ran best on the interactive path',
        c: 'It gained up to 3.9x cost-efficiency as batch work',
        e: 'It could not be batched at all',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Offline Batch Work'],
        explanation: 'Across 1.5 million production tasks in 2026, offline work such as log summarization and bulk translation used up to 30 percent of GPUs, and serving it as throughput-oriented batch work gave up to 3.9 times better output cost-efficiency. Work that nobody waits for does not need the interactive path.'
    },
    {
        setup: 'A few requests on your endpoint produce extremely long outputs, and every user waits longer.',
        question: 'What did a queueing model find a small cap does?',
        a: 'Raises the delay for every request',
        b: 'Changes the delay only for capped requests',
        c: 'Cuts queueing delay for all requests',
        e: 'Has no measurable effect on the queue',
        mmr: 200,
        tags: ['Latency & Streaming', 'Output Caps'],
        explanation: 'A 2024 queueing model, checked against simulation, found that capping the output length of a very small fraction of requests significantly reduced queueing delay for everyone. Long outputs hold the server, so every request behind them waits.'
    },
    {
        setup: 'You plan server capacity from the average output length of your LLM requests.',
        question: 'What does the distribution of output lengths look like?',
        a: 'Normal, with most requests near the mean',
        b: 'Uniform, with every length equally likely',
        c: 'Heavy-tailed, with a few very long outputs',
        e: 'Fixed, since the model stops at one length',
        mmr: 200,
        tags: ['Latency & Streaming', 'Output Distribution'],
        explanation: 'A 2026 analysis of serving data found output length heavy-tailed and fitted it with a log-t distribution, and a 2024 queueing study showed a few long outputs dominate the wait. Plan for the tail, not the mean.'
    },
    {
        setup: 'Your model calls a slow function and waits idle until each result returns before it continues.',
        question: 'What did asynchronous function calling change in a 2024 study?',
        a: 'It raised errors from out-of-order results',
        b: 'It saved time only on single calls',
        c: 'It cut completion time 1.6 to 5.4x',
        e: 'It slowed tasks by adding interrupts',
        mmr: 200,
        tags: ['Latency & Streaming', 'Asynchronous Calls'],
        explanation: 'A 2024 study let the model keep generating while function calls ran and notified it by interrupt when results arrived. On Berkeley Function Calling Leaderboard tasks this cut end-to-end completion latency by 1.6 to 5.4 times against synchronous calls.'
    },
    {
        setup: 'Your provider retires the model behind two apps: one uses only prompts, the other a fine-tuned model.',
        question: 'How did migration effort compare in a GitHub study?',
        a: 'About equal for the two kinds of app',
        b: 'Larger for the prompt-only app',
        c: 'Far larger for the fine-tuned app',
        e: 'Zero for both, since names are swapped',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Migration Effort'],
        explanation: 'A 2024 to 2026 study of migrations off retired OpenAI, Anthropic and Google models found a median of 6 added lines for prompt-only apps and nearly 700 for fine-tuned ones. Only 8 percent of migrations switched to another provider.'
    },
    {
        setup: 'Your repository changes its prompts often as features ship.',
        question: 'How often did repos document prompt changes in commit messages?',
        a: 'Almost always, in over 90 percent',
        b: 'About half of the time',
        c: 'Rarely, in about 22 percent',
        e: 'Never, in any repository studied',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Prompt Changes'],
        explanation: 'A 2024 analysis of 1,262 prompt changes across 243 GitHub repositories found that only 21.9 percent were documented in commit messages, and some changes introduced logical inconsistencies. A prompt is code that changes behavior, and it deserves the same change record.'
    },
    {
        setup: 'Your LLM service runs behind an enterprise API gateway with its own identity and SDK layers.',
        question: 'What did a 2026 production study find this layer does?',
        a: 'It is operationally neutral for LLM calls',
        b: 'It removes the need for retries entirely',
        c: 'It changes runtime behavior and hides faults',
        e: 'It only adds a fixed small delay',
        mmr: 200,
        tags: ['Failures & Maintenance', 'API Gateways'],
        explanation: 'A 2026 study of production LLM services behind an enterprise gateway found that identity and SDK choices changed runtime behavior, private deployments made faults harder to localize, and LLM workloads made retries and rate limiting more disruptive. The gateway is not operationally neutral.'
    },
    {
        setup: 'Your MCP server, which exposes tools to a model, offers 200 tools, and prompts grow long.',
        question: 'What did a per-query tool shortlist cost in accuracy?',
        a: 'A sharp fall in selection accuracy',
        b: 'No change, but tokens doubled',
        c: 'Nothing; accuracy rose and tokens fell',
        e: 'A small fall in exchange for fewer tokens',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Tool Retrieval'],
        explanation: 'Four 2025 and 2026 studies on catalogs of 100 tools or more found that retrieving a short list before the call cut tool-description tokens by half or more and raised selection accuracy. The retriever becomes the new bottleneck when it misses the right tool.'
    },
    {
        setup: 'Your workflow chains 20 dependent API calls, and the model solves each step alone 93 percent of the time.',
        question: 'What did a 2026 benchmark measure for clean 20-call chains?',
        a: 'About 93 percent, the single-step rate',
        b: 'Near zero, the product of the step rates',
        c: 'About 74 percent end to end',
        e: 'About 99 percent, since steps reinforce',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Dependent Calls'],
        explanation: 'Across 19 models in 2026, success fell from 93 percent on single subtasks to 74 percent on clean 20-call chains, and chain success sat 33 points above the product of the subtask rates, so the errors were not independent. Repeated-run reliability separated models by 44 points.'
    },
    {
        setup: 'Your evaluation counts tool calls the model makes wrongly and tool calls it should have made but did not.',
        question: 'Which error was more common across ten 2026 models?',
        a: 'Wrong calls, as precision lagged recall',
        b: 'Both errors were equally common',
        c: 'Missed calls, as recall lagged precision',
        e: 'Neither, since accuracy was near perfect',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Missed Calls'],
        explanation: 'A 2026 benchmark of ten models including GPT-5 Mini and Grok 4.1 Fast found recall lower than precision, about 72 against 88 percent overall, so models missed calls more often than they made wrong ones. Count the calls that never happened.'
    },
    {
        setup: 'You run a 7B model locally and turn on constrained decoding with a standard library to enforce JSON.',
        question: 'What latency did a 2026 study measure for this setup?',
        a: 'About the same as unconstrained output',
        b: 'Half the latency, since fewer tokens are tried',
        c: '3.6 to 8.2 times the unconstrained latency',
        e: 'Ten times faster than a hosted API',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Decoding Overhead'],
        explanation: 'One 2026 study on 7B to 9B local models measured 3.6 to 8.2 times the latency of unconstrained generation under constrained decoding, and it also degraded task performance in several settings. Optimized grammar engines report overhead near zero, so the engine decides the cost.'
    },
    {
        setup: 'Claude Haiku loses many points when you require a strict output structure on hard math.',
        question: 'What caused most of that loss in a 2026 study?',
        a: 'Wrong keys in the output schema',
        b: 'Slower decoding of the JSON',
        c: 'Truncation before the answer finished',
        e: 'Refusals to follow the schema',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Model Capacity'],
        explanation: 'A 2026 study found the cost of structured output depends on model capacity: Claude Haiku lost 36.2 points, mostly to truncation, GPT-4o-mini lost 28 points, and Opus 4.7 still lost 5.3 points on competition math. Models near their limits run out of room.'
    },
    {
        setup: 'A schema field description says score 1 to 10, while your prompt says 1 to 5.',
        question: 'What did a 2026 study find conflicts like this do?',
        a: 'The prompt always wins over the schema',
        b: 'The model averages the two instructions',
        c: 'The accuracy falls by up to 45 points',
        e: 'The API rejects the request',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Schema Descriptions'],
        explanation: 'A 2026 study of ten configurations including GPT-4.1, GPT-5.4 and GPT-5.5 found that schema field descriptions act as a second instruction channel. When they conflicted with the prompt, accuracy fell by 5 to 45 points, Claude Haiku 4.5 from 52.5 to 7 percent.'
    },
    {
        setup: 'You add query-aware prompt compression to cut tokens, and your provider also offers prefix caching.',
        question: 'What did a 2026 cost study find the combination did?',
        a: 'Doubled savings by stacking the two',
        b: 'Saved exactly as much as caching alone',
        c: 'Cost 40 percent more than doing nothing',
        e: 'Saved money only on short prompts',
        mmr: 200,
        tags: ['Caching & Reuse', 'Compression and Caching'],
        explanation: 'Query-aware compression changes the prompt prefix on every call, so it defeats prefix caching. On a public agent benchmark with the Claude Sonnet 4.6 API in 2026, it cost 40.1 percent more than no optimization at all.'
    },
    {
        setup: 'A teammate says a semantic cache is safe because two similar questions deserve the same answer.',
        question: 'What did 2025 cache studies find breaks this in conversations?',
        a: 'Nothing, since similar wording means the same',
        b: 'Only spelling mistakes in the question',
        c: 'Earlier turns that change what a question means',
        e: 'Only questions longer than one sentence',
        mmr: 200,
        tags: ['Caching & Reuse', 'Multi-Turn Caching'],
        explanation: 'Three 2025 studies of embedding caches found static thresholds give no correctness guarantee, and that the same words can need different answers once earlier turns in a conversation change their meaning. Context-aware caches encode the conversation, not only the last message.'
    },
    {
        setup: 'A customer-service bot answers the same few dozen questions all day through a GPT model.',
        question: 'How many API calls did a semantic cache save here?',
        a: 'Under 5 percent of the calls',
        b: 'All of them, with no wrong hits',
        c: 'Up to about 69 percent, nearly all correct',
        e: 'None, since every chat is unique',
        mmr: 200,
        tags: ['Caching & Reuse', 'Semantic Caching'],
        explanation: 'In 2023 and 2024 deployments in front of GPT models, a semantic cache cut API calls by up to 68.8 percent on repetitive customer-service queries, with more than 97 percent of hits correct. The savings depend on how repetitive the traffic is.'
    },
    {
        setup: 'You cluster incoming queries, send each cluster to its cheapest adequate model, and escalate low-quality answers.',
        question: 'How much of the strongest model\'s accuracy did this keep?',
        a: 'About half of its accuracy',
        b: 'About three quarters of its accuracy',
        c: '97 to 99 percent of its accuracy',
        e: 'More than the strongest model alone',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Cascades'],
        explanation: 'A 2026 cluster-then-escalate cascade kept 97 to 99 percent of the strongest model\'s accuracy while cutting time per output token. It needed only task-correctness labels and adapted when the model pool changed.'
    },
    {
        setup: 'You plan to upgrade to the next larger model in the same open family to raise accuracy on your task.',
        question: 'What did a 26-model study find about such steps?',
        a: 'Every larger model scored strictly higher',
        b: 'Larger models were always worse on tasks',
        c: 'Some steps up gave no gain or did worse',
        e: 'Size had no relation to scores at all',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Model Size'],
        explanation: 'A 2025 study of 26 open models on knowledge-graph engineering tasks found that size scaling held in general, but some steps to the next larger model in a family gave no gain or did worse. Test the size step on your task rather than assuming it.'
    },
    {
        setup: 'Your cascade escalates to the large model whenever the small model\'s raw confidence falls below a threshold.',
        question: 'What did routing research identify as the weak point?',
        a: 'The price of the large model',
        b: 'The number of models in the cascade',
        c: 'The quality estimate deciding escalation',
        e: 'The network latency between the models',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Escalation'],
        explanation: 'A 2024 analysis identified the quality estimate that decides when to escalate as the critical factor in routing and cascading, and raw model confidence is miscalibrated for it. Two 2026 studies replaced raw confidence with calibrated scores on open models.'
    },
    {
        setup: 'A large model answers in 50 tokens, while a small model needs 600 tokens to reach the same answer.',
        question: 'Which finished sooner end to end in a 2026 study?',
        a: 'The small one, since small models are fast',
        b: 'Both took the same time',
        c: 'The large one, by writing fewer tokens',
        e: 'Neither, since both hit the time limit',
        mmr: 200,
        tags: ['Latency & Streaming', 'Model Size and Latency'],
        explanation: 'A 2026 study of vision-language models found that a large model answering in few tokens could finish sooner than a small model answering at length, with comparable accuracy. Output length can matter more than model size for latency.'
    },
    {
        setup: 'Your product must answer within a strict output-token budget to meet a latency target.',
        question: 'What did a 30-model study find under such budgets?',
        a: 'The best unconstrained model always stayed best',
        b: 'The largest model always won',
        c: 'The best model size and prompt changed',
        e: 'Every model scored the same',
        mmr: 200,
        tags: ['Latency & Streaming', 'Length Budgets'],
        explanation: 'A 2025 study of about 30 LLMs on reasoning datasets found that under strict output-length budgets the best choice of model size and prompt style differed from the unconstrained choice. Choose the model under the budget you will actually ship.'
    },
    {
        setup: 'Users on unstable mobile networks report that streamed answers freeze and then jump ahead.',
        question: 'What did a 2024 chat app measurement find causes this?',
        a: 'The model pausing to think mid-answer',
        b: 'The browser rendering each token slowly',
        c: 'A lost packet blocking later tokens',
        e: 'The server sending tokens out of order',
        mmr: 200,
        tags: ['Latency & Streaming', 'Streaming Stalls'],
        explanation: 'A 2024 measurement of ChatGPT, Claude and Bard found that streamed responses stall under unstable networks because one lost packet blocks the rendering of later tokens that already arrived. Putting unacknowledged tokens into each new packet removed most stalls in simulation.'
    },
    {
        setup: 'Your team is stuck on an LLM API integration issue and plans to search Stack Overflow.',
        question: 'What share of LLM questions there went unresolved in 2024?',
        a: 'About 10 percent',
        b: 'About 40 percent',
        c: 'About 79 percent',
        e: 'About 99 percent',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Developer Support'],
        explanation: 'A 2024 study found that 79.03 percent of LLM questions on Stack Overflow had no accepted resolution, far more than in established fields, and a second study of 29,057 OpenAI forum questions also rated LLM API questions as hard. Budget time for problems nobody has solved yet.'
    },
    {
        setup: 'You audit self-admitted technical debt comments in Python projects that call LLMs.',
        question: 'Which integration carried the largest share in a 2025 study?',
        a: 'LangChain pipelines',
        b: 'Local Hugging Face models',
        c: 'OpenAI API integrations',
        e: 'Vector database clients',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Technical Debt'],
        explanation: 'A 2025 study of 93,142 Python files found OpenAI integrations accounted for 54.49 percent of LLM-specific self-admitted technical debt, with prompt configuration the leading source, and LangChain use for 12.35 percent.'
    },
    {
        setup: 'You review bug reports for AI coding CLIs such as Claude Code, Codex CLI and Gemini CLI.',
        question: 'What share stemmed from API, integration or configuration errors?',
        a: 'About 5 percent',
        b: 'About 15 percent',
        c: 'About 37 percent',
        e: 'About 80 percent',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Integration Bugs'],
        explanation: 'A 2026 study of 3.8K public GitHub issues found that 37.3 percent of bugs in Claude Code, Codex CLI and Gemini CLI came from API, integration or configuration errors, and API errors were the most common symptom at 18.3 percent.'
    },
    {
        setup: 'Your open-weight agent stops calling tools once you add a JSON Schema to the reply.',
        question: 'What did a 2026 study find restores tool calls?',
        a: 'Removing all of the tool descriptions',
        b: 'Raising the model\'s sampling temperature',
        c: 'Running tools and schema in two passes',
        e: 'Adding more tools to every request',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Tool Suppression'],
        explanation: 'A 2026 study traced tool suppression to the schema\'s grammar mask making tool-call tokens unreachable, and a transparent two-pass execution that ran tools first and then generated the schema-constrained reply restored tool invocation without retraining.'
    },
    {
        setup: 'You compare a separate critic model with asking the main model to check its own tool calls.',
        question: 'Which did a 2025 dialogue study find more accurate?',
        a: 'Self-correction by the main model',
        b: 'Neither, since both added nothing',
        c: 'Feedback from a separate critic model',
        e: 'Zero-shot prompting with no check',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Error Critics'],
        explanation: 'A 2025 study on the Schema-Guided Dialogue dataset found a separate critic trained on eight tool-call error types raised tool-calling accuracy by up to 13 percent over zero-shot prompting and self-correction.'
    },
    {
        setup: 'Your team uses one fixed strategy for every tool response, whatever its size.',
        question: 'What did a 2025 study find decides the best strategy?',
        a: 'The model vendor alone',
        b: 'The programming language of the tool',
        c: 'The response size and reasoning needed',
        e: 'The time of day of the call',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Tool Outputs'],
        explanation: 'A 2025 study of 15 open and closed models found the best tool-response processing strategy depended on the nature and size of the tool output and the complexity of the reasoning required, and strategy choice moved results by 3 to 50 percent.'
    },
    {
        setup: 'You tune the system prompt carefully but name schema keys `a`, `b` and `c` under constrained decoding.',
        question: 'What did a 2026 study find about schema keys?',
        a: 'They do not enter the model\'s context',
        b: 'They matter only without constraints',
        c: 'They act as an instruction channel',
        e: 'They affect only the parsing speed',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Schema Wording'],
        explanation: 'A 2026 study found schema-key tokens enter the model\'s context and act as an implicit instruction channel under constrained decoding. Changing only the key wording moved accuracy up for some models and down for others across seven models.'
    },
    {
        setup: 'Your format success rate varies widely from task to task with the same model.',
        question: 'What range did a 2024 benchmark of six tasks find?',
        a: 'Between 95 and 100 percent',
        b: 'Between 50 and 60 percent',
        c: 'Anywhere from 0 to 100 percent',
        e: 'Exactly 82 percent on every task',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Output Shapes'],
        explanation: 'A 2024 benchmark on Gemini 1.5 Pro and a 4-bit Llama 3 8B found 82.55 percent format success on average across 24 experiments, with results from 0 to 100 percent by task, model and prompting strategy.'
    },
    {
        setup: 'Your open-weight model loses accuracy in JSON, and you blame the constrained decoder.',
        question: 'Where did a 2026 study find most loss enters?',
        a: 'In the JSON parser of the SDK',
        b: 'In the constrained decoder itself',
        c: 'In the format instruction itself',
        e: 'In the tokenizer of the model',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Format Tax'],
        explanation: 'A 2026 study of six open-weight and four API models found sampling bias from constrained decoding explained only a fraction of the format tax. Format-requesting instructions alone caused most of the loss, before any decoder constraint was applied.'
    },
    {
        setup: 'You compare embedding models for a semantic cache using PR-AUC from an offline benchmark.',
        question: 'What did a 2026 study find PR-AUC ignores?',
        a: 'The size of the embedding vectors',
        b: 'The language of the queries',
        c: 'The scores at a fixed threshold',
        e: 'The cost of the embedding calls',
        mmr: 200,
        tags: ['Caching & Reuse', 'Cache Model Choice'],
        explanation: 'A 2026 study found PR-AUC measures how well scores rank and ignores whether they are usable at a fixed threshold, so models with the highest PR-AUC were often the worst in operation. It proposed a cache-aware precision metric.'
    },
    {
        setup: 'You compare a semantic cache design against GPTCache on real chat-service logs.',
        question: 'What gains did a 2024 study report for its design?',
        a: 'No gain over GPTCache',
        b: 'About 5 percent more hits',
        c: 'About 63 percent more hits',
        e: 'Hits only on exact repeats',
        mmr: 200,
        tags: ['Caching & Reuse', 'Semantic Caching'],
        explanation: 'A 2024 study on real human-to-LLM chat data found existing caches failed to use semantic connections, and its design raised the cache hit ratio by 63 percent and token savings by 77 percent relative to GPTCache.'
    },
    {
        setup: 'Your prefix cache shares GPU memory with active requests, and memory runs tight at peak.',
        question: 'What did a 2026 benchmark find happens to first-token savings?',
        a: 'They grow under memory pressure',
        b: 'They stay the same at any memory level',
        c: 'They shrink under memory pressure',
        e: 'They vanish only on short prompts',
        mmr: 200,
        tags: ['Caching & Reuse', 'Prefix Caching'],
        explanation: 'A 2026 H100 benchmark of vLLM and TensorRT-LLM found a regime where prefix reuse gave substantial first-token latency reductions and a regime where cache pressure eroded them. Memory, not concurrency, set the limit.'
    },
    {
        setup: 'Your router picks a model but always takes exactly one answer from it.',
        question: 'Why did a 2025 study find such routers overspend?',
        a: 'Large models are always the cheaper option',
        b: 'Small models refuse most of the queries',
        c: 'One small answer often loses to the large',
        e: 'Routers cannot read any query difficulty',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Routing'],
        explanation: 'A 2025 study found routers that take a single response from a small model end up overusing the large model, because one small-model answer is often not good enough. Sampling several small answers and keeping the best cut cost up to 60 percent with under 1 percent quality drop.'
    },
    {
        setup: 'You can choose both the model and the reasoning strategy for each query, under a budget.',
        question: 'What did a 2025 routing table cut while matching accuracy?',
        a: 'Accuracy, to save more money',
        b: 'Latency only, with cost unchanged',
        c: 'Tokens and cost, up to 60 percent',
        e: 'Nothing, since strategies cost the same',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Strategy Routing'],
        explanation: 'A 2025 study built a routing table that estimated cost and performance for model and strategy pairs, and it matched or beat the best single model while cutting token use and API cost by up to 60 percent.'
    },
    {
        setup: 'A router calibrated on math queries between two models now serves general-knowledge questions.',
        question: 'What did a 2026 conformal routing study find about this?',
        a: 'Routability is the same for every task',
        b: 'Routability depends only on price',
        c: 'Routability depends on pair and task',
        e: 'Routability depends on query length',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Routability'],
        explanation: 'A 2026 study routing between Mixtral-8x7B and GPT-4 on GSM8K and MMLU, plus all ten Router-Bench models, found routability jointly dependent on the model pair and the task. A validation-tuned baseline crossed its violation bound on GSM8K.'
    },
    {
        setup: 'You study how long LLM answers and long waits together shape user satisfaction.',
        question: 'What relationship did a 2025 study of 178 users find?',
        a: 'No relationship with latency',
        b: 'A simple straight-line decline',
        c: 'Non-linear, in latency and length',
        e: 'Only answer length mattered',
        mmr: 200,
        tags: ['Latency & Streaming', 'Waiting Satisfaction'],
        explanation: 'A 2025 controlled study with 2,189 ratings from 178 crowd workers in an emulated interface found significant non-linear relationships between end-to-end latency, response length and waiting-time satisfaction.'
    },
    {
        setup: 'Your time to first token is high, and you assume prompt processing is the cause.',
        question: 'What did a public serving trace find often drives it?',
        a: 'The size of the model',
        b: 'The length of the output',
        c: 'The wait in the queue',
        e: 'The user\'s network',
        mmr: 200,
        tags: ['Latency & Streaming', 'Queuing'],
        explanation: 'A 2025 to 2026 trace of 337,000 requests to Apertus models found time to first token was often driven by queuing rather than prefill compute, especially for small requests. Fix the queue before you shrink the model.'
    },
    {
        setup: 'You picked your model and prompt style in tests with no output limit, then add a strict budget.',
        question: 'What did a 2025 study find about that earlier choice?',
        a: 'It stays best under any budget',
        b: 'It improves under a budget',
        c: 'It may no longer be best',
        e: 'It fails only on long prompts',
        mmr: 200,
        tags: ['Latency & Streaming', 'Length Budgets'],
        explanation: 'A 2025 study of about 30 LLMs found that under strict output-length budgets the best model size and prompt style changed from the unconstrained choice. Evaluate under the latency budget you will ship.'
    },
    {
        setup: 'Your team edits prompts during feature work without tests that check model responses.',
        question: 'What risk did a 2024 study of prompt changes find?',
        a: 'Changes never affect model responses',
        b: 'Changes only affect response length',
        c: 'Inconsistencies and misaligned responses',
        e: 'Changes break only the build',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Prompt Changes'],
        explanation: 'A 2024 study of 1,262 prompt changes in 243 repositories found most changes came during feature development, only 21.9 percent were documented, and changes could introduce logical inconsistencies and misalign with the model\'s responses.'
    },
    {
        setup: 'Your self-hosted model runs but produces wrong output rather than crashing.',
        question: 'What did a 2026 failure study link this symptom to?',
        a: 'Network outages',
        b: 'GPU memory errors',
        c: 'Tokenizer defects',
        e: 'Prompt injection',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Self-Hosting'],
        explanation: 'A 2026 study of 705 user-reported failures in the DeepSeek, Llama and Qwen ecosystems found runtime crashes signaled infrastructure friction, while incorrect functionality was a signature of internal tokenizer defects.'
    },
    {
        setup: 'Your enterprise gateway handles LLM traffic and conventional API traffic with the same rate limits.',
        question: 'What did a 2026 gateway study find for LLM traffic?',
        a: 'Limits never triggered on LLM calls',
        b: 'Retries were cheaper than usual',
        c: 'Retries and limits hurt more',
        e: 'LLM calls needed no gateway',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Rate Limits'],
        explanation: 'A 2026 enterprise gateway study found that the latency, cost and quota profile of LLM requests made retries and rate limiting more disruptive than conventional workloads, and an agent study ranked rate limiting the most damaging injected fault.'
    },
    {
        setup: 'Your queries need several tool calls in sequence, each using the last result.',
        question: 'Which model led a 2025 multi-hop benchmark?',
        a: 'Claude 3.5, near 80 percent',
        b: 'LLaMA 3.1, near 60 percent',
        c: 'GPT-4o, near 49 percent',
        e: 'Gemini 1.5, near 90 percent',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Multi-Hop Calls'],
        explanation: 'A 2025 benchmark of 995 multi-hop queries across 14 models from the LLaMA3.1, Qwen2.5, Gemini1.5, Claude3.5 and GPT families found the best, GPT-4o, reached 49.04 percent. Dependent tool calls were far from solved.'
    },
    {
        setup: 'Your benchmark uses clean, complete instructions, so models never meet a missing argument.',
        question: 'What did a benchmark built from real user instructions find?',
        a: 'Real instructions are always complete',
        b: 'Models ask whenever a value is missing',
        c: 'Models invent missing values and call',
        e: 'Models refuse incomplete requests',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Missing Arguments'],
        explanation: 'A 2024 benchmark built from real user instructions found that, due to next-token training, models tend to generate a missing argument arbitrarily and call the tool, which risks hallucinated actions. An ask-when-needed prompt improved results.'
    },
    {
        setup: 'You weigh free-form chain of thought against a structured reasoning template before each tool call.',
        question: 'How much did templates cut tool-use errors in 2025?',
        a: 'Not at all in any test',
        b: 'By about 50 percent',
        c: 'By 3 to 12 percent',
        e: 'By about 90 percent',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Reasoning Before Calls'],
        explanation: 'A 2025 study found free-form chain of thought insufficient and sometimes counterproductive for function calling, while structured reasoning templates cut tool-use errors by 3 to 12 percent relative across several open and closed model series.'
    },
    {
        setup: 'In a 2026 code study, you test structured output on o3-mini and on the GPT-4o family.',
        question: 'What did a 22,140-run factorial study find?',
        a: 'Both improved under structure',
        b: 'Both degraded under structure',
        c: 'o3-mini improved, GPT-4o degraded',
        e: 'Neither changed under structure',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Model Choice'],
        explanation: 'A 22,140-run factorial study found o3-mini improved under structured output while the GPT-4o family degraded, and a radiology study saw Gemini 2.5 Pro gain while GPT-5-Thinking lost. The direction of the effect is model-specific.'
    },
    {
        setup: 'You compare GPT-4o, GPT-4.1 and o3 on how much output format changes their reasoning.',
        question: 'Which was most resilient to format in a 2025 study?',
        a: 'OpenAI GPT-4o',
        b: 'OpenAI GPT-4.1',
        c: 'OpenAI o3',
        e: 'All three equally',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Causal Measurement'],
        explanation: 'A 2025 causal-inference study across eight reasoning tasks found OpenAI o3 more resilient to output format than GPT-4o and GPT-4.1, and no causal effect of structured output on GPT-4o in 43 of 48 scenarios.'
    },
    {
        setup: 'A 1.5B model calls a calendar tool correctly 91.5 percent of the time with prompt-only JSON.',
        question: 'What happened under a hard tool-call schema in 2026?',
        a: 'It rose to 100 percent',
        b: 'It stayed at 91.5 percent',
        c: 'It fell to 48 percent',
        e: 'It fell to 0 percent',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Constraint Tax'],
        explanation: 'In a 2026 study, Qwen2.5-1.5B reached 91.5 percent executable accuracy with prompt-only JSON and 48.0 percent under the same hard tool-call schema, while both modes were 100 percent schema-valid. The error was semantic, not structural.'
    },
    {
        setup: 'You plan to cache the full context of each agent call, tool results included.',
        question: 'What did a 2026 study find full-context caching could do?',
        a: 'Always give the best savings',
        b: 'Remove every cache miss',
        c: 'Increase latency in some cases',
        e: 'Lower cost by 99 percent',
        mmr: 200,
        tags: ['Caching & Reuse', 'Cache Boundaries'],
        explanation: 'A 2026 study across three providers found caching the full context, dynamic tool results included, could increase latency, while caching only the stable prefix and leaving dynamic results out gave more consistent savings.'
    },
    {
        setup: 'Your prefix cache serves multi-turn chats and templated single-turn requests together.',
        question: 'Which two reuse patterns did a 2026 study separate?',
        a: 'Hot and cold reuse',
        b: 'Local and remote reuse',
        c: 'Session and structural reuse',
        e: 'Exact and fuzzy reuse',
        mmr: 200,
        tags: ['Caching & Reuse', 'Prefix Caching'],
        explanation: 'A 2026 eviction study separated session reuse in multi-turn requests from structural reuse in templated single-turn requests, and found reuse rates differ by up to 756 times across prompt parts. One eviction rule for both patterns wastes cache.'
    },
    {
        setup: 'You compare o1-mini and o3-mini on how accuracy changes as their reasoning chains grow.',
        question: 'Which declined less as chains grew in 2025?',
        a: 'The older o1-mini',
        b: 'Both declined equally',
        c: 'The newer o3-mini',
        e: 'Neither one declined',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Reasoning Length'],
        explanation: 'A 2025 study on Omni-MATH found accuracy generally declined as reasoning chains grew, even at controlled difficulty, and the newer o3-mini declined less than o1-mini: it thinks harder, not longer.'
    },
    {
        setup: 'Your router estimates cost and quality for every model and strategy pair before it chooses.',
        question: 'What did a 2025 study call this lookup?',
        a: 'A model leaderboard',
        b: 'A price list',
        c: 'A routing table',
        e: 'A cache index',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Strategy Routing'],
        explanation: 'A 2025 study learned vector representations of models and reasoning strategies, built a routing table that estimates cost and performance for each pair, and consulted it per query. It matched the best single model at up to 60 percent lower cost.'
    },
    {
        setup: 'You assume a model finds the same problems hard that humans find hard.',
        question: 'What did a 2026 study of paired results find?',
        a: 'Model and human difficulty match',
        b: 'Humans find more problems hard',
        c: 'Model difficulty differs from human',
        e: 'Difficulty is random for models',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Routing Signals'],
        explanation: 'A 2026 study using problems with both human and model results found models encode a model-specific notion of difficulty distinct from human difficulty, and the gap grew with extended reasoning. Probes on that signal routed queries at up to 70 percent lower cost.'
    },
    {
        setup: 'You assume that a smaller model always uses less energy for the same task.',
        question: 'What did a 2026 study of 70 small models find?',
        a: 'Smaller models always used less energy',
        b: 'Energy gains always bought accuracy',
        c: 'Smaller was not automatically efficient',
        e: 'Energy use was the same for all',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Model Size'],
        explanation: 'A 2026 study of 70 or more small models from 2023 to 2025 challenged common assumptions: smaller models were not automatically more efficient, more energy did not guarantee better results, and the last points of performance cost orders of magnitude more energy.'
    },
    {
        setup: 'Your scheduler must order requests before their outputs are known.',
        question: 'What made size-aware scheduling hard in a public trace?',
        a: 'Prompt length was always zero',
        b: 'Outputs were all the same length',
        c: 'Input features predicted output poorly',
        e: 'Requests arrived too slowly',
        mmr: 200,
        tags: ['Latency & Streaming', 'Length Prediction'],
        explanation: 'A 2025 to 2026 trace of 337,000 requests found observable input features were weak predictors of output length, which makes size-aware scheduling at arrival difficult, and a large share of requests were dominated by prefill or queuing rather than decoding.'
    },
    {
        setup: 'Your streaming interface releases text in uneven bursts as fast as it arrives.',
        question: 'What did a 2026 pacing system align delivery with?',
        a: 'The server\'s token generation rate',
        b: 'A fixed one-second display tick',
        c: 'The reader\'s rhythm and task complexity',
        e: 'The network\'s packet size limits',
        mmr: 200,
        tags: ['Latency & Streaming', 'Token Pacing'],
        explanation: 'A 2026 study built a scheduler that aligned text delivery with individual reading rhythms and task complexity in structured units. In a controlled study of 24 people on programming tasks, it reduced frustration against standard streaming.'
    },
    {
        setup: 'Your assistant can plan a tool call while instructions still arrive, or wait for the whole message.',
        question: 'What did a 2026 study separate for speed and safety?',
        a: 'Reading and writing',
        b: 'Prompting and parsing',
        c: 'Planning and execution',
        e: 'Retrieval and ranking',
        mmr: 200,
        tags: ['Latency & Streaming', 'Early Invocation'],
        explanation: 'A 2026 study separated internal tool planning from external tool execution, called think-commit decoupling, so the agent could plan early while committing a call only when the tool state was complete and stable.'
    },
    {
        setup: 'Your app depends on a fine-tuned model that its provider will retire.',
        question: 'How large was the median such migration?',
        a: 'About 6 added lines',
        b: 'About 60 added lines',
        c: 'Nearly 700 added lines',
        e: 'Over 10,000 added lines',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Migration Effort'],
        explanation: 'A 2024 to 2026 study of migrations off retired OpenAI, Anthropic and Google models found a median of 6 added lines for prompt-only applications and nearly 700 for fine-tuned ones. Fine-tuning raises the cost of every retirement.'
    },
    {
        setup: 'An upgrade loses 2 points on aggregate, so you plan to skip it.',
        question: 'What did a 2026 item-level study find inside aggregate losses?',
        a: 'Only regressions on every item',
        b: 'No change on any single item',
        c: 'Many items that reliably improved',
        e: 'Losses only in mathematics',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Model Upgrades'],
        explanation: 'Across GPT-5.4 to GPT-5.6 upgrades in 2026, edges with aggregate losses still held up to 10.7 percent of items that reliably improved, and edges with gains held up to 8.3 percent that regressed. Read item-level results for the items you care about.'
    },
    {
        setup: 'You use a dedicated tool for regression testing during a model migration.',
        question: 'How many more prompts did users try in 2024?',
        a: 'About 5 percent more',
        b: 'About the same number',
        c: 'About 75 percent more',
        e: 'About 10 times more',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Migration Testing'],
        explanation: 'A 2024 user study of a regression-testing tool built for model migration found participants tried 75 percent more prompts, found twice as many errors and reached 12 percent higher metric scores than with manual evaluation in the same time.'
    },
    {
        setup: 'You add a "defer" action so that your model can hold off on a tool call when unsure.',
        question: 'What did a 2024 study find this did to efficiency?',
        a: 'It wasted steps on every task',
        b: 'It made tasks far slower',
        c: 'It improved reliability and efficiency',
        e: 'It changed nothing measurable',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Clarifying Actions'],
        explanation: 'A 2024 study expanded the tool-use action space with defer and clarify actions and found tool hallucinations fell while task reliability and efficiency both improved, since fewer wrong calls meant fewer wasted steps.'
    },
    {
        setup: 'You assume frontier models read any JSON tool response correctly, so you skip processing strategies.',
        question: 'What did a 15-model study find in 2025?',
        a: 'Frontier models read all JSON reliably',
        b: 'Only open models struggled',
        c: 'Even frontier models found it hard',
        e: 'Strategy never changed results',
        mmr: 200,
        tags: ['Tool Calling & Selection', 'Tool Outputs'],
        explanation: 'A 2025 study of 15 open and closed models found processing structured JSON tool responses remained difficult even for frontier models, and the processing strategy changed results by 3 to 50 percent.'
    },
    {
        setup: 'You send GSM8K questions with no system prompt and require strict JSON answers.',
        question: 'What output accuracy did 7B to 9B models reach?',
        a: 'About 85 percent',
        b: 'About 50 percent',
        c: '0 percent',
        e: '100 percent',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Format Prompts'],
        explanation: 'A 2026 study found naive prompting with no system prompt gave up to 85 percent task accuracy on GSM8K but 0 percent output accuracy, the joint of correct math and valid JSON, across all models tested.'
    },
    {
        setup: 'You add constrained decoding to a local 8B model to get valid JSON for a real-time feature.',
        question: 'What latency cost did a 2026 study measure?',
        a: 'None at all',
        b: 'About 10 percent',
        c: '3.6 to 8.2 times',
        e: 'Over 100 times',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Decoding Overhead'],
        explanation: 'A 2026 study of 7B to 9B models measured 3.6 to 8.2 times the latency under constrained decoding in its local setup. Optimized grammar engines report much lower overhead, so measure the engine you run.'
    },
    {
        setup: 'You put task instructions in both the prompt and the schema keys under constrained decoding.',
        question: 'How did the two channels combine in a 2026 study?',
        a: 'They added up exactly',
        b: 'The prompt always overrode the keys',
        c: 'They interacted in a non-additive way',
        e: 'The keys were always ignored',
        mmr: 200,
        tags: ['Structured Output & Schemas', 'Schema Wording'],
        explanation: 'A 2026 study across seven models found prompt-level and schema-level instructions interacted non-additively, and changing key wording alone moved accuracy up or down by model. The evidence was stronger on GSM8K than on Math500.'
    },
    {
        setup: 'Your workflow repeats prompts that share a structure, with new values each time.',
        question: 'What hit rate did a 2025 generative cache reach?',
        a: 'About 8 percent',
        b: 'About 30 percent',
        c: 'About 83 percent',
        e: 'About 100 percent',
        mmr: 200,
        tags: ['Caching & Reuse', 'Structural Reuse'],
        explanation: 'A 2025 generative cache that synthesized variation-aware responses for structurally similar prompts reached an 83 percent hit rate with minimal incorrect hits on datasets without exact prompt repetition.'
    },
    {
        setup: 'You could solve low cache hits on RAG prompts by buying a 1 TB prefix cache.',
        question: 'What hit rate did prefix caching reach with 1 TB?',
        a: 'About 95 percent',
        b: 'About 64 percent',
        c: 'About 18 percent',
        e: 'About 3 percent',
        mmr: 200,
        tags: ['Caching & Reuse', 'Non-Prefix Reuse'],
        explanation: 'A 2026 testbed on a Zipfian RAG-style workload found prefix caching reached only a 17.9 percent token hit rate even with 1 TB of cache, against 63.9 percent for segment reuse at 30 GB. Capacity does not fix a prefix that keeps changing.'
    },
    {
        setup: 'Your team doubts that a semantic cache helps an LLM grading service enough to matter.',
        question: 'How much faster were hits than GPT-4 calls?',
        a: 'About the same',
        b: 'About 1.5 times',
        c: '4 to 12 times',
        e: 'About 1,000 times',
        mmr: 200,
        tags: ['Caching & Reuse', 'Semantic Caching'],
        explanation: 'A 2025 study of 94,913 student answers found 45.1 percent of GPT-4 grading requests could come from a semantic cache, with response times 4 to 12 times faster on cache hits.'
    },
    {
        setup: 'You batch six few-shot samples into each call to a chat model such as GPT-4.',
        question: 'What did a 2023 study find for chat models?',
        a: 'Batching broke the chat models entirely',
        b: 'Batching helped only the Codex model',
        c: 'Batching savings held for chat models',
        e: 'Batching doubled the cost per sample',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Batch Prompting'],
        explanation: 'A 2023 batch prompting study cut token and time cost by up to five times on Codex with six samples a batch, and found the benefits also held for chat models such as GPT-3.5 and GPT-4.'
    },
    {
        setup: 'Your longest reasoning chains are often the wrong ones, so you plan to cap chain length to raise accuracy.',
        question: 'What does the chain-length evidence not show?',
        a: 'That accuracy falls as chains grow',
        b: 'That newer models decline less',
        c: 'That cutting a chain will help',
        e: 'That the decline held at equal difficulty',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Reasoning Length'],
        explanation: 'Studies of o1-mini and o3-mini in 2025 and a 2026 budget sweep found accuracy generally declined as chains grew, at controlled difficulty, and newer generations declined less. This is a correlation over chains, not proof that cutting a chain raises accuracy.'
    },
    {
        setup: 'A 2024 router trained on human preference data chooses between a strong and a weak model.',
        question: 'What cost cut did it report with quality kept?',
        a: 'About 5 percent',
        b: 'About 20 percent',
        c: 'Over 2 times',
        e: 'No cut at all',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Routing'],
        explanation: 'A 2024 study trained routers on human preference data and cut costs by over 2 times in some cases without compromising response quality. Other GPT-4-era studies reported savings up to 98 percent, and a 2026 production pilot cut cost 58 percent.'
    },
    {
        setup: 'Your router predicts a scalar quality score for each model and picks the highest.',
        question: 'Why does this collapse toward the largest model?',
        a: 'Its scores are always exact',
        b: 'Large models are always the cheaper',
        c: 'Small errors flip the model ranking',
        e: 'Its budgets are far too small',
        mmr: 200,
        tags: ['Cost & Model Selection', 'Routing Collapse'],
        explanation: 'A 2026 study found routers trained to predict scalar scores make discrete comparisons, so small prediction errors flip the ranking between models and the router defaults to the most expensive one as the budget grows.'
    },
    {
        setup: 'Your scheduler ranks requests by a single predicted output length.',
        question: 'What did a tail-aware score cut in a 2026 study?',
        a: 'Throughput by about half',
        b: 'Nothing measurable at all',
        c: 'Per-token latency by 2.31 times',
        e: 'Prompt length by a third',
        mmr: 200,
        tags: ['Latency & Streaming', 'Output Distribution'],
        explanation: 'A 2026 study fitted output length with a heavy-tailed log-t distribution and scheduled by a tail-inflated expectation instead of a point estimate. Per-token latency fell 2.31 times online, and offline throughput rose 1.42 times.'
    },
    {
        setup: 'Your model can be told by interrupt when a running function call returns.',
        question: 'Which benchmark tasks did a 2024 study test this on?',
        a: 'Chess puzzle tasks',
        b: 'Image caption tasks',
        c: 'Berkeley function-calling tasks',
        e: 'Spoken dialogue tasks',
        mmr: 200,
        tags: ['Latency & Streaming', 'Asynchronous Calls'],
        explanation: 'A 2024 study of asynchronous function calling used an in-context interrupt protocol and fine-tuning, and cut end-to-end task completion latency by 1.6 to 5.4 times on Berkeley Function Calling Leaderboard tasks.'
    },
    {
        setup: 'You built a new token transport for streaming chat on lossy networks.',
        question: 'How much did a 2024 design cut stalls in simulation?',
        a: 'About 5 percent',
        b: 'About 20 percent',
        c: 'About 71 percent',
        e: 'All stalls removed',
        mmr: 200,
        tags: ['Latency & Streaming', 'Streaming Transport'],
        explanation: 'A 2024 study put new tokens and unacknowledged tokens into each packet so every packet renders alone, and cut the stall ratio by 71.0 percent against the retransmission method common in real chatbots.'
    },
    {
        setup: 'Your multi-provider proxy forwards the conversation history to the fallback provider during failover.',
        question: 'How much context did this preserve in a 2026 benchmark?',
        a: 'About 10 percent',
        b: 'About half',
        c: 'About 99 percent',
        e: 'None of it',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Failover'],
        explanation: 'Across 750 failover events in 2026, a history-forwarding proxy preserved 99.2 percent of conversational context, while stateless failover preserved almost none of it while still keeping the service up.'
    },
    {
        setup: 'You plan on-call coverage for your dependency on public LLM services.',
        question: 'What timing pattern did an outage study find in failures?',
        a: 'No pattern at all',
        b: 'Failures only on weekends',
        c: 'Weekly and monthly cycles',
        e: 'Failures only after holidays',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Provider Outages'],
        explanation: 'A study of eight public LLM services from three providers, with incident data up to 2024, found weekly and monthly periodicity in failures. Provider behavior will have changed since, so track your own incident data.'
    },
    {
        setup: 'You keep model names hard-coded in your app, as most migrating apps did.',
        question: 'What share of migrating apps hard-coded model names?',
        a: 'About 10 percent',
        b: 'About half',
        c: 'About 94 percent',
        e: 'None of them',
        mmr: 200,
        tags: ['Failures & Maintenance', 'Model Retirement'],
        explanation: 'A 2024 to 2026 study of 5,139 migrations off retired models found model identifiers hard-coded in 94 percent of migrating applications, and an estimated 82 percent of migrations were committed after the shutdown date.'
    },
];
exports.default = llmApisMidQuestions;
