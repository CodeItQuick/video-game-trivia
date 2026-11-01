"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmApisJuniorQuestions = [
    {
        setup: 'Your assistant can call 120 internal tools, and every request sends all 120 tool definitions to the model.',
        question: 'What does the evidence predict for how often the model picks the right tool?',
        a: 'It rises, since the model always has every option it needs',
        b: 'It holds steady, since the model ignores unused definitions',
        c: 'It falls as the tool list grows, sometimes very sharply',
        e: 'It falls only when two of the tools share a similar name',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Tool Selection'],
        explanation: 'Measured tool-calling accuracy drops as more tools are offered at once, by up to 85 percent in ' +
            'long-context models. Sending only a short, retrieved list of relevant tools raised selection accuracy ' +
            'and cut tokens. More options are not free: each one is something the model can confuse with the right one.'
    },
    {
        setup: 'You switch a small model to strict schema decoding, which forces every response to match your JSON schema.',
        question: 'When this was measured on models under 3B parameters, what happened to answer accuracy?',
        a: 'It rose, because every response could now be parsed',
        b: 'It held steady, because only the syntax was constrained',
        c: 'It fell, even though schema validity reached 100 percent',
        e: 'It rose for short answers and fell for the longer ones',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Reliability'],
        explanation: 'Validity went from 61.5 to 100 percent while answer accuracy fell from 19.7 to 11.0 percent. The ' +
            'share of outputs that were valid but wrong rose sharply. A response that matches the schema has the right ' +
            'shape; nothing about the schema checks that the values in it are right.'
    },
    {
        setup: 'A classification schema has two fields: `label` holds the answer and `reasoning` holds the explanation.',
        question: 'Which field order did studies find keeps accuracy closest to free-form output?',
        a: 'Label first, so the reasoning cannot bias the answer',
        b: 'Either order, since field order has no measured effect',
        c: 'Reasoning first, so the model reasons before it commits',
        e: 'Alphabetical order, so the schema stays stable over time',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Schema Design'],
        explanation: 'The model writes the fields in order, so an answer-first schema makes it commit before it has ' +
            'reasoned. Reasoning-first ordering matched or beat free-form accuracy in several 2026 studies, and a ' +
            'required reasoning field before the label raised accuracy by 15 to 24 points where there was room to gain.'
    },
    {
        setup: 'You turn on provider prompt caching, which reuses work for an identical prompt prefix. Your system prompt ' +
            'starts with the current timestamp.',
        question: 'Which change gives more consistent savings?',
        a: 'Cache the whole context, including every tool result',
        b: 'Shorten the system prompt so that it is never cached',
        c: 'Move dynamic content, such as the timestamp, to the end',
        e: 'Send each request to a different model to spread load',
        mmr: 100,
        tags: ['Caching & Reuse', 'Cost'],
        explanation: 'A cache of this kind only matches an identical prefix, so anything that changes on every request ' +
            'must come after the stable part. Putting dynamic content at the end and leaving dynamic tool results out ' +
            'of the cached block gave more consistent savings than caching the full context, which sometimes added ' +
            'latency.'
    },
    {
        setup: 'A semantic cache returns a stored answer when a new question is close enough, by embedding similarity, ' +
            'to a question it has already answered.',
        question: 'What risk did research find with one fixed similarity threshold?',
        a: 'None, since similar questions deserve the same answer',
        b: 'Only a lower hit rate, with correctness left unaffected',
        c: 'Wrong answers when questions differ in a critical detail',
        e: 'More calls to the model than running with no cache at all',
        mmr: 100,
        tags: ['Caching & Reuse', 'Reliability'],
        explanation: 'Two questions can be close in embedding space and still need different answers, for example ' +
            'when one word changes the account or the date, or when earlier turns change the meaning. A single static ' +
            'threshold gave unexpected error rates, and newer designs verify a hit or learn a threshold per entry.'
    },
    {
        setup: 'Your application sends every query, easy or hard, to the most expensive model.',
        question: 'What did studies find when easy queries went to a cheaper model first?',
        a: 'Quality fell in proportion to the money that was saved',
        b: 'The router cost about as much as the money it saved',
        c: 'Quality near the strong model at a fraction of the cost',
        e: 'Savings appeared only when both models had one vendor',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Routing'],
        explanation: 'Routing and cascades matched the strong model on quality at a large discount in several studies, ' +
            'from about 40 percent of GPT-4 cost to reported savings of up to 98 percent, and a 58 percent cut in an ' +
            '8-week production pilot. Most traffic is easier than the hardest traffic, and only the hard part needs the ' +
            'expensive model.'
    },
    {
        setup: 'A reasoning model runs at high reasoning effort on simple arithmetic lookups.',
        question: 'What did benchmarks of reasoning models find on easy tasks like these?',
        a: 'More effort reliably bought a more accurate answer',
        b: 'Token use stayed low, since easy tasks need little thought',
        c: 'Many more tokens were spent with no gain in accuracy',
        e: 'Accuracy improved while the latency stayed the same',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Reasoning Models'],
        explanation: 'On basic math, reasoning models used about 18 times the tokens and were sometimes less accurate, ' +
            'and GPT-5 and o-series models gained nothing from low to high effort. Hard problems still benefit, so ' +
            'the effort setting is a cost decision to make per task, not a quality dial to leave at maximum.'
    },
    {
        setup: 'In a controlled experiment, people waited 2, 9 or 20 seconds for the first token of an answer.',
        question: 'How did the 2-second group rate the answers they received?',
        a: 'Highest, since faster answers always read as better',
        b: 'About the same as the two slower groups rated theirs',
        c: 'Less thoughtful and useful than the slower groups did',
        e: 'Higher on advice tasks and lower on creation tasks',
        mmr: 100,
        tags: ['Latency & Streaming', 'Latency'],
        explanation: 'Participants read a short wait as less deliberation, and rated the same kind of output as less ' +
            'thoughtful and useful. Their interaction behavior did not change. Latency still has a ceiling, since long ' +
            'waits sometimes turned into frustration, but faster is not automatically judged better.'
    },
    {
        setup: 'A user asks your booking tool to reserve a flight but never says which date, and `date` is a required ' +
            'argument.',
        question: 'What do models tend to do in this case, according to tool-use studies?',
        a: 'Refuse to call the tool and return an error message',
        b: 'Stop and ask the user for the date before the call',
        c: 'Invent a plausible date and call the tool with it',
        e: 'Call the tool with the date argument left empty',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Reliability'],
        explanation: 'Models trained to predict the next token tend to fill a missing argument with a plausible value ' +
            'rather than stop, which turns a gap in the request into a confident wrong action. Prompting the model to ' +
            'ask when information is missing improved results, and validating required arguments in code is cheaper ' +
            'still.'
    },
    {
        setup: 'Researchers injected timeouts, rate limits, partial responses and schema drift into tool-using agents.',
        question: 'Which of these faults did the most damage to task success?',
        a: 'Schema drift in the tool definitions',
        b: 'Partial responses from the tools',
        c: 'Rate limiting by the model API',
        e: 'Timeouts on individual tool calls',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Rate Limits'],
        explanation: 'Rate limiting was the most damaging fault in the ablations. LLM requests are slow and expensive, so ' +
            'a request that is throttled and retried costs far more than in a typical web workload. Backoff, queueing ' +
            'and a budget for retries belong in the design, not in a later fix.'
    },
    {
        setup: 'Your agent turns on tool calling and a strict JSON Schema for its reply. It runs an open-weight model.',
        question: 'What did a 2026 study see these models do?',
        a: 'Call every tool twice to satisfy both',
        b: 'Ignore the schema and answer in plain text',
        c: 'Stop calling tools while the JSON stays valid',
        e: 'Refuse the request with a schema error',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Tool Suppression'],
        explanation: 'Several open-weight model families in 2026 kept their output schema-compliant and quietly stopped invoking tools when both features were on, because the schema mask made the tool-call tokens unreachable. Each feature worked when tested alone, so test the two together before you ship.'
    },
    {
        setup: 'A user writes to your booking assistant in Hindi. The model picks the right tool, but the call still fails.',
        question: 'What did a multilingual study find as the main cause?',
        a: 'The tool name is translated into Hindi',
        b: 'The model refuses non-English tool calls',
        c: 'The argument values are in Hindi',
        e: 'The schema rejects all Unicode input',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Multilingual Calls'],
        explanation: 'A 2026 benchmark in Chinese, Hindi and Igbo found many failures after the model had understood the intent and chosen the right tool. The model wrote parameter values in the user\'s language where the API expected a language-neutral value. Normalize arguments in code before the call.'
    },
    {
        setup: 'Your assistant needs three independent lookups before it can answer. It now runs them one after another.',
        question: 'What did running independent calls in parallel do?',
        a: 'Raised latency due to coordination overhead',
        b: 'Cut latency but lowered answer accuracy',
        c: 'Cut latency and cost without losing accuracy',
        e: 'Changed nothing, since the calls are fast',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Parallel Calls'],
        explanation: 'A 2023 study that planned and ran independent function calls in parallel cut latency by up to 3.7 times and cost by up to 6.7 times against a one-call-at-a-time loop, and accuracy rose by about 9 percent. Calls that do not depend on each other do not need to wait for each other.'
    },
    {
        setup: 'A teammate says that turning on constrained decoding for your 1B model will make its answers more accurate.',
        question: 'What did studies of constrained decoding on small models find?',
        a: 'Valid output and a large accuracy gain',
        b: 'Invalid output, so the parser fails more',
        c: 'Valid output, but no reliable accuracy gain',
        e: 'No change to either validity or accuracy',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Constrained Decoding'],
        explanation: 'Three 2026 studies on models from 0.5B to 8B found that constrained decoding made every output schema-valid but did not reliably raise semantic accuracy, and on smaller models or complex grammars it sometimes lowered it. Validity and correctness are separate measurements.'
    },
    {
        setup: 'You ask GPT-4o for JSON with only a short format note, and your parser rejects every reply.',
        question: 'Why did a 2026 study see every reply rejected?',
        a: 'The JSON was cut off by a token limit',
        b: 'The keys came back in a random order',
        c: 'A markdown fence surrounded the JSON',
        e: 'The model replied in another language',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Format Failures'],
        explanation: 'With a minimal format prompt, GPT-4o scored 0 percent output accuracy in a 2026 study because it wrapped the JSON in a markdown code fence, and 7B to 9B models failed the same contract while still solving up to 85 percent of the problems. A correct answer that the parser cannot read is still a failure.'
    },
    {
        setup: 'Your service stops generation early to save time, and some replies end with half a JSON object.',
        question: 'What did a study find fixed most of these replies?',
        a: 'Retrying each reply on a larger model',
        b: 'Dropping the replies and asking again',
        c: 'Repairing the JSON with simple rules',
        e: 'Switching the whole service to plain text',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'JSON Repair'],
        explanation: 'A 2026 study of early-exit decoding in an educational service found that a lightweight deterministic repair step reached 100 percent parse success with sub-millisecond overhead. Truncated JSON is often a mechanical problem, and a mechanical fix is cheaper than another model call.'
    },
    {
        setup: 'Your grading app sends the same kinds of student answers to GPT-4 thousands of times a day.',
        question: 'What did a semantic cache do for such answers?',
        a: 'Served them slower than calling the model',
        b: 'Served none, since every answer is unique',
        c: 'Served many, 4 to 12 times faster',
        e: 'Served them only after a nightly rebuild',
        mmr: 100,
        tags: ['Caching & Reuse', 'Semantic Caching'],
        explanation: 'In a 2025 deployment over 94,913 student answers graded by GPT-4, 45.1 percent of requests could be served from a semantic cache, and a hit returned 4 to 12 times faster than a model call. A 2025 multi-turn cache measured about 10 times lower latency on hits.'
    },
    {
        setup: 'Before you build a cache, you want to know how often users of an LLM web service repeat a question.',
        question: 'Roughly what share of queries did one study find repeated?',
        a: 'Almost none, under 1 percent',
        b: 'Nearly all, over 90 percent',
        c: 'About a third, near 31 percent',
        e: 'About two thirds, near 70 percent',
        mmr: 100,
        tags: ['Caching & Reuse', 'Repeat Queries'],
        explanation: 'A 2024 caching study on ChatGPT-era web services found that about 31 percent of queries repeated an earlier query. The share depends on the workload, so measure your own traffic before you size a cache.'
    },
    {
        setup: 'Your semantic cache sits in front of a support bot whose help articles change every week.',
        question: 'What risk does a cache that ignores article updates carry?',
        a: 'Slower hits as the cache keeps growing',
        b: 'Lower hit rates but unchanged answers',
        c: 'Stale answers served after an article changes',
        e: 'Higher cost from extra embedding calls',
        mmr: 100,
        tags: ['Caching & Reuse', 'Cache Freshness'],
        explanation: 'Two 2026 studies found that a semantic cache that ignores whether its source has changed keeps serving stale answers, and freshness-aware invalidation cut stale hits by over 92 percent. A similarity match says nothing about whether the stored answer is still true.'
    },
    {
        setup: 'Your team uses GPT-4o for summaries, schedules and email drafts, and the bill keeps growing.',
        question: 'What did comparing eleven models find for such tasks?',
        a: 'Only the largest models produced usable work',
        b: 'Small models failed every task they tried',
        c: 'Smaller models did well on most tasks',
        e: 'All models scored the same on every task',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Right-Sizing'],
        explanation: 'A 2025 study of eleven proprietary and open-weight models on ten everyday office tasks found GPT-4o best overall but at a much higher cost, while smaller models such as Gemma-3 and Phi-4 did well on most tasks. Conceptual tasks were where most models struggled.'
    },
    {
        setup: 'You classify thousands of short reviews, one API call per review, with the same instructions each time.',
        question: 'What did answering several reviews in one call do?',
        a: 'Raised cost because each prompt grew longer',
        b: 'Lowered accuracy on every dataset tested',
        c: 'Cut token and time cost up to fivefold',
        e: 'Saved money only on the smallest models',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Batch Prompting'],
        explanation: 'Batch prompting put several samples into one call and cut token and time cost by up to five times on Codex in 2023, with comparable or better accuracy across ten datasets, and the benefit held for GPT-3.5 and GPT-4. The batch size and the task complexity change the result.'
    },
    {
        setup: 'A teammate says the 70B model is always a better choice for code generation than a 13B model.',
        question: 'What did a matched-budget study find with unit tests available?',
        a: 'One 70B output always beat the 13B model',
        b: 'The two sizes performed exactly the same',
        c: 'Five 13B outputs beat one 70B output',
        e: 'The 13B model failed to compile any code',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Model Size'],
        explanation: 'Under the same compute budget in 2024, sampling a 13B code model five times and keeping the output that passed the unit tests beat one output from a 70B model by up to 15 percent. Without tests to pick the winner, the small model\'s outputs fell short.'
    },
    {
        setup: 'Your endpoint reads a 2,000-token prompt and writes a 1,500-token answer, and users say it is slow.',
        question: 'Which part of the call mostly sets its duration?',
        a: 'The number of tokens in the prompt',
        b: 'The number of tools in the request',
        c: 'The number of tokens the model writes',
        e: 'The size of the system prompt alone',
        mmr: 100,
        tags: ['Latency & Streaming', 'Output Length'],
        explanation: 'Generation runs one token at a time, so the time of a call grows with the tokens written rather than the tokens read. A 2022 study of nine public models, a 2025 study on Qwen2.5-14B and a 2026 analysis all found output length drives latency. Ask for shorter answers before you shop for a faster model.'
    },
    {
        setup: 'Some ordinary user prompts make your model write thousands of tokens, which slows the service for everyone.',
        question: 'What did a 2026 benchmark find shortened these long answers?',
        a: 'Raising the output token cap',
        b: 'Switching to a larger model',
        c: 'Adding a fixed conciseness reminder',
        e: 'Turning on streaming for every user',
        mmr: 100,
        tags: ['Latency & Streaming', 'Output Overflow'],
        explanation: 'Across nine open and closed models in 2026, plain-text prompts produced heavy tails of very long outputs, and a fixed reminder to be concise shortened the tail for most models. Long outputs are a cost and latency risk, not only a style problem.'
    },
    {
        setup: 'A teammate wants to swap your 70B model for an 8B one so that users get answers faster.',
        question: 'What did a five-month serving trace find about this?',
        a: 'The 8B model answered about nine times faster',
        b: 'The 70B model answered faster than the 8B',
        c: 'Both showed nearly the same user-facing latency',
        e: 'Only the 8B model ever hit its timeouts',
        mmr: 100,
        tags: ['Latency & Streaming', 'Model Size and Latency'],
        explanation: 'A 2025 to 2026 trace of 337,000 requests to Apertus models found that 8B and 70B models had nearly the same latency for users, and that queuing rather than prompt processing often set the time to first token. A smaller model is not automatically a faster service.'
    },
    {
        setup: 'Your app hard-codes a model name, and the provider announces that the model will retire in two months.',
        question: 'When did most apps in a GitHub study migrate?',
        a: 'Within a week of the announcement',
        b: 'Halfway through the notice period',
        c: 'After the shutdown, once calls had failed',
        e: 'Before the announcement, by switching early',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Model Retirement'],
        explanation: 'An estimated 82 percent of migrations away from retired OpenAI, Anthropic and Google models in 2024 to 2026 were committed after the shutdown date, when the app had already started failing. Model names were hard-coded in 94 percent of migrating apps, and shorter notice made late migration more likely.'
    },
    {
        setup: 'Eleven coding agents share one rate-limited API key, and three of them die with HTTP 502 errors.',
        question: 'What did a 2026 study find cut failures like these?',
        a: 'Giving each agent a larger timeout',
        b: 'Running the agents on separate machines',
        c: 'Routing calls through a coordinating proxy',
        e: 'Lowering the temperature on each request',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Shared Rate Limits'],
        explanation: 'Uncoordinated agents sharing one rate-limited endpoint failed at 72 to 100 percent rates under contention in a 2026 study, while a proxy with admission control, backoff, token budgets and priority queues cut failures to 0 to 18 percent. Transparent retry was the most important single part.'
    },
    {
        setup: 'Many clients share one API quota, and each client retries a 429 error with plain exponential backoff.',
        question: 'What did a 2025 study find this setup causes?',
        a: 'Almost no wasted retries at all',
        b: 'Lower total cost than any other policy',
        c: 'Excessive retries and significant extra cost',
        e: 'Errors that stop as soon as load drops',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Retry Strategy'],
        explanation: 'When independent clients share a quota, none of them sees the others\' load, and plain exponential backoff in a 2025 emulation caused excessive retries and costs. Adaptive client-side retry scheduling cut HTTP 429 errors by up to 97.3 percent. Backoff is necessary, but on a shared limit it is not enough.'
    },
];
exports.default = llmApisJuniorQuestions;
