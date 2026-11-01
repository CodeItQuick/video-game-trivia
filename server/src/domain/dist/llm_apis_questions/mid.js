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
        question: 'What did retrieving a short list of relevant tools for each query do?',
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
        question: 'Which models paid the largest accuracy cost when asked to answer in JSON?',
        a: 'The largest frontier models, since they had most to lose',
        b: 'All models about equally, since the cost is in decoding',
        c: 'Smaller models that were already near their capacity',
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
        question: 'Which change did studies find reduces the harm of that wait to user satisfaction?',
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
        c: 'A duplicate action, unless the retry verifies first',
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
        question: 'How reliably did models such as GPT-5 and Claude 4.1 Opus follow rules like this?',
        a: 'Always, since the description is part of the schema',
        b: 'Reliably, except on parameters marked as optional',
        c: 'They frequently broke such basic formatting rules',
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
];
exports.default = llmApisMidQuestions;
