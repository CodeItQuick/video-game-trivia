"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmApisJuniorQuestions = [
    {
        setup: 'Your assistant can call 120 internal tools, and every request sends all 120 tool definitions to the model.',
        question: 'How often does the model pick the right tool?',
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
        question: 'What happened to answer accuracy on models under 3B?',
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
        question: 'Which field order kept accuracy closest to free-form output?',
        a: 'Label first, so the reasoning cannot bias the answer',
        b: 'Either order, since field order has no measured effect',
        c: 'Reason first, so the model thinks before it commits',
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
        question: 'What happened when easy queries went to a cheaper model?',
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
        question: 'What did benchmarks find on easy tasks like these?',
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
        setup: 'A user asks your booking tool to reserve a flight but never says which date. The `date` argument is required.',
        question: 'What do models tend to do here, per tool-use studies?',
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
        question: 'Which fault did the most damage to task success?',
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
    {
        setup: 'Your tool needs a required `account_id`, and users often leave it out of their request.',
        question: 'Which fix did a tool-use study find improved results?',
        a: 'Let the model guess a likely account',
        b: 'Remove the field from the schema',
        c: 'Prompt the model to ask for it',
        e: 'Raise the temperature so it explores',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Missing Arguments'],
        explanation: 'Models trained on next-token prediction tend to invent a missing argument and call the tool anyway, as a 2024 benchmark built from real user instructions found. Prompting the model to ask when information is missing improved results, and checking required arguments in code catches the rest.'
    },
    {
        setup: 'Your tool description says the `date` parameter must use ISO format, such as 2026-11-01.',
        question: 'How reliably did frontier models follow rules like this?',
        a: 'Always, once the rule was in the description',
        b: 'Never, since models ignore descriptions',
        c: 'Often broke the format with otherwise right values',
        e: 'Only when the date was in the user message',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Parameter Rules'],
        explanation: 'A 2025 benchmark of 750 cases on models including GPT-5 and Claude 4.1 Opus found that frontier models frequently broke format rules written into a tool parameter description, even when the argument was otherwise right. Validate the format in code instead of trusting the description.'
    },
    {
        setup: 'You replace a few lines of routing code with LLM function calling on a local 7B model.',
        question: 'What did a 2026 study measure as the main cost?',
        a: 'Frequent schema errors in the calls',
        b: 'A much larger codebase to maintain',
        c: 'Hundreds of milliseconds added per request',
        e: 'Lower accuracy than the old code',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Function Calling Cost'],
        explanation: 'A 2026 study on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B found function calling added 200 to 800 ms per request, 100 to 1,600 times the latency of deterministic code, while keeping 100 percent schema adherence at temperature 0. The codebase shrank by about a third, so the cost was latency, not correctness.'
    },
    {
        setup: 'In 2024 you require GPT-3.5, Claude 3 and Gemini 1.5 to answer reasoning tasks in strict JSON.',
        question: 'What happened to reasoning accuracy as the format got stricter?',
        a: 'It rose with each added constraint',
        b: 'It stayed flat at every strictness level',
        c: 'It fell, and fell further with strictness',
        e: 'It fell only for the XML format',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Format Tax'],
        explanation: 'A 2024 study of models from the GPT-3.5, Claude 3 and Gemini 1.5 generation found that requiring JSON or XML lowered reasoning accuracy, and stricter format constraints lowered it more. Later work traces most of this cost to schema design and model capacity.'
    },
    {
        setup: 'Your model answers math questions directly into a JSON schema, and accuracy is lower than in plain text.',
        question: 'Which change did 2026 studies find recovers the loss?',
        a: 'Shorten the schema to a single field',
        b: 'Ask for the answer before any reasoning',
        c: 'Let the model reason first, then format',
        e: 'Switch the output format from JSON to XML',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Draft Then Format'],
        explanation: 'Five 2026 studies found that letting the model reason before it formats recovers most of the accuracy that structured output costs: a reasoning field before the answer field, a free draft before constrained decoding, or a second formatting pass. The order of work matters more than the format.'
    },
    {
        setup: 'Your test only checks that each response parses against the JSON schema, and every response passes.',
        question: 'What did a 2026 small-model study find behind such passes?',
        a: 'Nothing, since a valid output is a correct one',
        b: 'Mostly harmless formatting differences',
        c: 'Many outputs that were valid and wrong',
        e: 'Errors that appear only in long outputs',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Valid but Wrong'],
        explanation: 'On sub-3B models in 2026, hard schema decoding raised validity to 100 percent while the share of outputs that were valid but wrong rose from 49.5 to 88.9 percent. A schema checks shape, so report validity and correctness as separate numbers.'
    },
    {
        setup: 'Your agent sends the same 10,000-token system prompt on every call to a hosted API.',
        question: 'What did provider prompt caching do in a 2026 study?',
        a: 'Raised cost because cached tokens cost extra',
        b: 'Cut cost only on the first call',
        c: 'Cut API cost by 41 to 80 percent',
        e: 'Changed nothing, since prompts are reread',
        mmr: 100,
        tags: ['Caching & Reuse', 'Prompt Caching'],
        explanation: 'Across OpenAI, Anthropic and Google in 2026, over 500 sessions with 10,000-token system prompts, provider prompt caching cut agent API costs by 41 to 80 percent and time to first token by 13 to 31 percent. Savings start only above the provider\'s cache minimum.'
    },
    {
        setup: 'Your cached prompt block ends with the latest tool results, which change on every call.',
        question: 'What did a 2026 study find gives steadier savings?',
        a: 'Caching every tool result with the prompt',
        b: 'Turning caching off for agent workloads',
        c: 'Leaving dynamic tool results out of the cache',
        e: 'Putting tool results at the very start',
        mmr: 100,
        tags: ['Caching & Reuse', 'Cache Boundaries'],
        explanation: 'A 2026 study across three providers found that putting dynamic content at the end of the system prompt and leaving dynamic tool results out of the cached block gave more consistent savings than caching the full context, which could even increase latency.'
    },
    {
        setup: 'Your users send requests that share one solution structure but differ in variable names and constants.',
        question: 'What did reusing verified steps of cached answers do?',
        a: 'Raised latency and lowered correctness',
        b: 'Matched a full model call on every measure',
        c: 'Cut latency and raised checked correctness',
        e: 'Helped only requests that matched exactly',
        mmr: 100,
        tags: ['Caching & Reuse', 'Step Reuse'],
        explanation: 'A 2026 micro-benchmark on math and JSON variants reused the steps of a cached answer that passed lightweight checks and regenerated only the failing parts. Mean latency fell from 2.13 to 0.67 seconds and checked correctness rose from 72.5 to 100 percent.'
    },
    {
        setup: 'A coding assistant sends all of its traffic to one frontier model, and the monthly bill is large.',
        question: 'What did a routing proxy on Claude Code traffic cut?',
        a: 'About 2 percent of the cost',
        b: 'Nothing, since coding needs the top model',
        c: 'About 46 percent of the cost',
        e: 'About 95 percent of the cost',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Routing'],
        explanation: 'A 2026 routing proxy on Claude Code traffic cut cost by 45.8 percent, and an 8-week production pilot cut cost by 58 percent. Earlier GPT-4-era studies reported savings from 40 percent of GPT-4 cost up to 98 percent. Most traffic does not need the strongest model.'
    },
    {
        setup: 'A teammate sets every request to high reasoning effort because more thinking must mean better answers.',
        question: 'What did GPT-5 and o-series tests find on easy tasks?',
        a: 'High effort beat low effort on every task',
        b: 'Low effort failed most easy tasks',
        c: 'Equal accuracy at low and high effort',
        e: 'Effort changed latency but not tokens',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Reasoning Effort'],
        explanation: 'Benchmarks of 53 and 33 models in 2025 found reasoning models spent about 18 times the tokens on basic math, and GPT-5 and o-series models gained nothing from low to high effort on easy tasks. Hard problems still benefit, so set effort per task.'
    },
    {
        setup: 'Your document pipeline sends every summary to one expensive model with the full input text.',
        question: 'What did per-request model choice and input trimming do?',
        a: 'Raised cost while quality stayed the same',
        b: 'Cut cost but lowered quality sharply',
        c: 'Cut cost 40 to 90 percent, quality up',
        e: 'Changed cost only for the shortest documents',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Model Selection'],
        explanation: 'A 2024 study predicted each model\'s output quality without calling it, chose the model per request and trimmed input tokens in a quality-aware way. On enterprise and open document-processing datasets this cut costs by 40 to 90 percent while raising quality by 4 to 7 percent.'
    },
    {
        setup: 'In an experiment, some users waited 2 seconds for the first token and others waited 20 seconds.',
        question: 'How did the wait change how users interacted?',
        a: 'Users with short waits sent far more prompts',
        b: 'Users with long waits quit far more often',
        c: 'Their interaction behavior did not change',
        e: 'Users with long waits wrote longer prompts',
        mmr: 100,
        tags: ['Latency & Streaming', 'Perceived Quality'],
        explanation: 'A controlled 2026 experiment found that users\' interaction behavior was robust to latency, while users with 2-second waits rated outputs as less thoughtful and useful than users who waited 9 or 20 seconds. Behavior varied by task type instead.'
    },
    {
        setup: 'Your voice agent sometimes takes over 4 seconds to answer, and it stays silent during the wait.',
        question: 'What did studies find eases the harm of such waits?',
        a: 'A longer and more detailed final answer',
        b: 'A fixed delay added to every answer',
        c: 'A filler or typing cue during the wait',
        e: 'A shorter system prompt for every call',
        mmr: 100,
        tags: ['Latency & Streaming', 'Wait Feedback'],
        explanation: 'Three 2024 and 2025 studies of LLM-powered chatbots and agents found that visible or audible feedback during the wait, such as a typing indicator or conversational fillers, reduced perceived latency and its harm to satisfaction. In one, latency above 4 seconds hurt the experience without fillers.'
    },
    {
        setup: 'You model user satisfaction as falling in a straight line with every extra second of latency.',
        question: 'What did 2,189 ratings of an LLM interface show instead?',
        a: 'Satisfaction did not depend on latency',
        b: 'Satisfaction depended on length alone',
        c: 'Non-linear effects of latency and length',
        e: 'A straight-line fall, as you modeled',
        mmr: 100,
        tags: ['Latency & Streaming', 'Waiting Satisfaction'],
        explanation: 'A 2025 crowdsourced study of 178 workers in an emulated LLM interface found that waiting-time satisfaction depended on end-to-end latency and response length in non-linear ways. A straight-line model of latency cost misses where users stop noticing and where they start to mind.'
    },
    {
        setup: 'Your team sees occasional rate-limit errors from the model API and plans to deal with them later.',
        question: 'How did fault injection rank rate limiting for tool-using agents?',
        a: 'The least damaging of the faults tested',
        b: 'About as damaging as partial responses',
        c: 'The most damaging of the faults tested',
        e: 'Harmless once retries were enabled',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Rate Limits'],
        explanation: 'Over 1,280 episodes with Gemini 2.0 Flash and GPT-4o in 2026, rate limiting was the most damaging injected fault, and an enterprise gateway study found LLM workloads make retries and rate limiting more disruptive than conventional workloads. Plan for limits in the design.'
    },
    {
        setup: 'A card-charging tool call times out after dispatch. A teammate says it failed, so a retry is safe.',
        question: 'What did a 2026 study find about blind retries here?',
        a: 'They are always safe after a timeout',
        b: 'They fail only if the network is down',
        c: 'They cause duplicate actions, which keys prevent',
        e: 'They cost tokens but never change state',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Idempotency'],
        explanation: 'Tool calls are not atomic: a timeout after dispatch can hide a call that succeeded. A 2026 study with injected failures found that blind retries caused duplicate actions, and verify-before-retry with idempotency keys reduced them.'
    },
    {
        setup: 'You want to know when public LLM services tend to fail, so you can plan your fallback.',
        question: 'What pattern did an outage study of eight services find?',
        a: 'Failures arrived at random with no pattern',
        b: 'Failures came only after model launches',
        c: 'Weekly and monthly cycles in failures',
        e: 'Failures came only during US nights',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Provider Outages'],
        explanation: 'A study of eight services from three providers, with incident data up to 2024, found weekly and monthly periodicity in failures, with Claude failing more often and ChatGPT taking longer to recover. Provider behavior will have changed since, so measure your own.'
    },
    {
        setup: 'A teammate wants to give the model every available tool, so that it can always pick the right one.',
        question: 'What did 2025 and 2026 tool-selection studies find?',
        a: 'More tools always meant better picks',
        b: 'The tool count made no difference',
        c: 'Picks got worse as the list grew',
        e: 'Only duplicate tool names caused errors',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Tool Selection'],
        explanation: 'Tool-calling accuracy fell as more tools were offered at once, by up to 85 percent in long-context models, and selection fell to 13.62 percent when every MCP tool was shown against 43.13 percent with a retrieved shortlist. On Claude Sonnet 4.6, an adaptive short list beat a fixed list of five.'
    },
    {
        setup: 'Your assistant serves Chinese and Igbo speakers, and tool calls fail more often than in English.',
        question: 'What did inference-time fixes achieve in a 2026 study?',
        a: 'They removed every language-induced error',
        b: 'They made results worse than no fix',
        c: 'They helped but stayed below English results',
        e: 'They worked only for Chinese speakers',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Multilingual Calls'],
        explanation: 'A 2026 benchmark in Chinese, Hindi and Igbo traced many failures to parameter values written in the user\'s language. Several inference-time strategies reduced these errors substantially, and none of them fully recovered English-level performance.'
    },
    {
        setup: 'You switch independent tool calls from one-at-a-time to parallel, and worry that accuracy will drop.',
        question: 'What did a 2023 study find happened to accuracy?',
        a: 'It fell sharply with parallel calls',
        b: 'It fell slightly as the price of speed',
        c: 'It rose by up to about 9 percent',
        e: 'It changed only for open models',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Parallel Calls'],
        explanation: 'A 2023 study that planned and ran independent function calls in parallel found accuracy rose by up to about 9 percent against a sequential ReAct loop, alongside latency gains of up to 3.7 times and cost savings of up to 6.7 times.'
    },
    {
        setup: 'You consider strict constrained decoding for every model in your fleet, from 0.5B to 8B.',
        question: 'Where did 2026 studies find it can lower accuracy?',
        a: 'On the largest models with simple schemas',
        b: 'Nowhere, since it only enforces syntax',
        c: 'On smaller models and complex grammars',
        e: 'Only on classification tasks',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Constrained Decoding'],
        explanation: 'Three 2026 studies on 0.5B to 8B models found constrained decoding always produced valid structure but did not reliably raise semantic accuracy, and it could degrade results for smaller models or complex grammars. Test it per model and per grammar.'
    },
    {
        setup: 'You plan to fix truncated JSON replies with simple deterministic rules instead of a second model call.',
        question: 'What overhead did a 2026 study measure for such rules?',
        a: 'About one extra second per reply',
        b: 'About the cost of a model call',
        c: 'Under a millisecond per reply',
        e: 'Several seconds on long replies',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'JSON Repair'],
        explanation: 'A 2026 study of early-exit decoding found that simple deterministic repair rules reached 100 percent parse success with sub-millisecond overhead, and the deeper exit layers were already stable. A mechanical fix for a mechanical failure is cheap.'
    },
    {
        setup: 'Your tasks need strict compliance with a nested schema, and you consider plain CSV to save tokens.',
        question: 'Which format did a 2026 study find suits such tasks?',
        a: 'CSV with no validation at all',
        b: 'Free prose that a script parses later',
        c: 'JSON with validation or constraints',
        e: 'TSV with the schema in a comment',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Output Formats'],
        explanation: 'A 2026 study comparing formats found CSV and TSV performed well for flat tabular tasks, while JSON with validation or constrained decoding suited tasks where stability and schema compliance were critical. Pick the format by the shape of the data.'
    },
    {
        setup: 'An EdTech app grades student answers with GPT-4 and considers a semantic cache.',
        question: 'What share could the cache serve in a 2025 study?',
        a: 'About 5 percent',
        b: 'About 15 percent',
        c: 'About 45 percent',
        e: 'About 95 percent',
        mmr: 100,
        tags: ['Caching & Reuse', 'Semantic Caching'],
        explanation: 'A 2025 study on 94,913 answers from 20,639 students found that 45.1 percent of GPT-4 grading requests could be served from a semantic cache, with hits 4 to 12 times faster than a model call.'
    },
    {
        setup: 'You expect prefix caching to help less as more users hit your server at the same time.',
        question: 'What did a 2026 H100 benchmark find about concurrency?',
        a: 'Concurrency removed the benefit entirely',
        b: 'Concurrency doubled the benefit',
        c: 'Concurrency barely changed cache effectiveness',
        e: 'Concurrency mattered only for long outputs',
        mmr: 100,
        tags: ['Caching & Reuse', 'Prefix Caching'],
        explanation: 'A 2026 benchmark on an NVIDIA H100 found that cache effectiveness was largely insensitive to concurrency and output length. Cache memory pressure was what eroded the first-token savings, and the remaining differences came from the scheduling layer.'
    },
    {
        setup: 'Your multi-agent workflow often recomputes an agent\'s fixed prompt even though the server caches prompts.',
        question: 'What did a 2025 study find was evicting those prompts?',
        a: 'A cache too small for any prompt',
        b: 'A bug in the agent framework',
        c: 'Least-recently-used eviction just before each reuse',
        e: 'Prompts that changed on every call',
        mmr: 100,
        tags: ['Caching & Reuse', 'Cache Eviction'],
        explanation: 'A 2025 study of multi-agent workflows found least-recently-used eviction often discarded an agent\'s cached prompt shortly before that agent ran again. Eviction that knew the workflow schedule gave up to 2.19 times speedup.'
    },
    {
        setup: 'You sample a 13B code model five times but have no unit tests to pick the best output.',
        question: 'How did ranking the outputs compare with one 70B output?',
        a: 'It beat the 70B output by 15 percent',
        b: 'It matched the 70B output exactly',
        c: 'It fell short of the 70B output',
        e: 'It beat the 70B output on every task',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Model Size'],
        explanation: 'A 2024 matched-budget study found that five 13B samples beat one 70B output by up to 15 percent when unit tests picked the winner. Without unit tests, ranking-based selection from the small model fell short of a single output from the larger one.'
    },
    {
        setup: 'Your company runs log summarization and bulk translation on the same GPUs as live chat.',
        question: 'What share of GPUs did such work use in 2026?',
        a: 'Under 1 percent',
        b: 'About 5 percent',
        c: 'Up to 30 percent',
        e: 'Over 90 percent',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Offline Batch Work'],
        explanation: 'A 2026 analysis of 1.5 million production tasks and 23 billion requests found offline work such as log summarization and bulk translation used up to 30 percent of GPUs, and a batch-oriented system gave up to 3.9 times better output cost-efficiency.'
    },
    {
        setup: 'Each time you raise your router\'s budget, more queries go to the most expensive model.',
        question: 'What did a 2026 study find about those extra queries?',
        a: 'They needed the expensive model',
        b: 'They were mostly malformed queries',
        c: 'They were within cheaper models\' reach',
        e: 'They came from one heavy user',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Routing Collapse'],
        explanation: 'A 2026 study on RouterBench found that as the cost budget grows, learned routers default to the most expensive model even when a cheaper one already suffices, which it called routing collapse. A ranking-based router cut cost about 17 percent at GPT-4-level quality.'
    },
    {
        setup: 'You cap output length only for the rare requests that run extremely long.',
        question: 'Who did a 2024 queueing study find benefits?',
        a: 'Only the capped requests',
        b: 'Nobody, since rare requests barely matter',
        c: 'All requests waiting in the queue',
        e: 'Only requests from new users',
        mmr: 100,
        tags: ['Latency & Streaming', 'Output Caps'],
        explanation: 'A 2024 queueing model, checked against simulation, found that enforcing a maximum output length on a very small fraction of requests significantly reduced queueing delay. Every request behind a very long one waits for it.'
    },
    {
        setup: 'A teammate says only attack prompts can make a model write thousands of unneeded tokens.',
        question: 'What did a 2026 benchmark find triggers such long outputs?',
        a: 'Only adversarial suffixes',
        b: 'Only jailbreak attempts',
        c: 'Ordinary plain-text prompts',
        e: 'Only very long system prompts',
        mmr: 100,
        tags: ['Latency & Streaming', 'Output Overflow'],
        explanation: 'A 2026 benchmark found that ordinary plain-text prompts, with no adversarial suffix, pushed nine open and closed models into heavy tails of excessive output, raising cost and latency. A fixed conciseness reminder shortened the tail for most models.'
    },
    {
        setup: 'Your model stops generating while each function call runs, then resumes when the result returns.',
        question: 'What does this blocking design cost, per a 2024 study?',
        a: 'Nothing, since calls run instantly',
        b: 'Only a few milliseconds per task',
        c: 'Up to about 5 times longer tasks',
        e: 'Accuracy, but no time at all',
        mmr: 100,
        tags: ['Latency & Streaming', 'Asynchronous Calls'],
        explanation: 'A 2024 study found synchronous function calling blocks inference, and an asynchronous design that let the model keep working while calls ran cut task completion latency by 1.6 to 5.4 times on Berkeley Function Calling Leaderboard tasks.'
    },
    {
        setup: 'A proxy in front of your agents offers admission control, backoff, token budgets, priority queues and retries.',
        question: 'Which part did a 2026 ablation find mattered most?',
        a: 'Admission control',
        b: 'Priority queuing',
        c: 'Transparent retry',
        e: 'Token budgets',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Shared Rate Limits'],
        explanation: 'A 2026 study of agents sharing one rate-limited endpoint found transparent retry was the single most important primitive, not admission control, though the parts worked best together. The proxy cut failures from 72 to 100 percent down to 0 to 18 percent.'
    },
    {
        setup: 'Your provider retires the model your app depends on, and you plan your migration.',
        question: 'How often did migrations in a GitHub study switch provider?',
        a: 'About 90 percent of the time',
        b: 'About half of the time',
        c: 'About 8 percent of the time',
        e: 'Never in any repository',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Provider Switching'],
        explanation: 'A 2024 to 2026 study of migrations off retired OpenAI, Anthropic and Google models found only 8 percent switched provider. Most teams moved to the same provider\'s successor model.'
    },
    {
        setup: 'You plan to check a model migration by reading a sample of outputs by hand.',
        question: 'What did a 2024 study find a regression tool did?',
        a: 'It found fewer errors than manual review',
        b: 'It found the same errors as manual review',
        c: 'It found twice as many errors',
        e: 'It removed the need for any review',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Migration Testing'],
        explanation: 'A 2024 study of a regression-testing tool for model migration found that participants identified twice as many errors as with manual evaluation, tried 75 percent more prompts and reached 12 percent higher metric scores in the same time.'
    },
    {
        setup: 'You add a retriever that picks a few relevant tools for each query from a catalog of 300.',
        question: 'What becomes the new weak point, per 2025-26 studies?',
        a: 'The size of the context window',
        b: 'The tool descriptions\' language',
        c: 'The retriever missing the right tool',
        e: 'The speed of the tool servers',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Tool Retrieval'],
        explanation: 'Retrieving a short list of tools cut description tokens by half or more and raised selection accuracy in four 2025 and 2026 studies. The retriever then becomes the bottleneck: when it misses the right tool, the model cannot pick it.'
    },
    {
        setup: 'Two models earn the same aggregate score on your tool-use benchmark.',
        question: 'What did a 19-model diagnostic find about pairs like these?',
        a: 'They fail in the same ways',
        b: 'They are interchangeable in production',
        c: 'They can fail in very different ways',
        e: 'They differ only in latency',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Failure Modes'],
        explanation: 'A 2026 benchmark of 19 models found that models with similar aggregate scores failed differently: skipping a needed tool, ignoring its result, inventing output or calling a tool when none was needed. The best reached 86.33 percent clean tool use.'
    },
    {
        setup: 'Your agent struggles when tools return errors or odd output, and you consider a bigger reasoning budget.',
        question: 'What helped recovery more in a 2026 benchmark?',
        a: 'A larger reasoning budget per step',
        b: 'A larger context window for tools',
        c: 'A hint on how to recover',
        e: 'A lower sampling temperature',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Tool Failures'],
        explanation: 'A 2026 benchmark of seven models found perturbed or unreliable tool output to be the dominant failure point for tool-calling agents, and recovery hints helped more than extra inference budget.'
    },
    {
        setup: 'You assume a frontier model such as Opus 4.7 pays no cost when asked for structured output.',
        question: 'What did a 2026 study measure on competition math?',
        a: 'A gain of about 5 points',
        b: 'Exactly zero change',
        c: 'A loss of about 5 points',
        e: 'A loss of about 36 points',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Model Capacity'],
        explanation: 'A 2026 study found the cost of structured output depends on model capacity: Claude Haiku lost 36.2 points and GPT-4o-mini 28 points, while Opus 4.7 still lost 5.3 points on competition math. Even large models are not immune on hard tasks.'
    },
    {
        setup: 'Your label definitions live in both the system prompt and the schema field descriptions.',
        question: 'What did a 2026 study\'s finding suggest you do?',
        a: 'Repeat each definition in both places',
        b: 'Add a third copy in the user message',
        c: 'Keep each definition in one place',
        e: 'Remove the schema descriptions',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Schema Descriptions'],
        explanation: 'A 2026 study found schema descriptions act as a second instruction channel, and conflicting definitions cut accuracy by 5 to 45 points. Keeping each definition in one place, and testing prompt and schema together, avoids the conflict.'
    },
    {
        setup: 'Your test checks that every expected value appears somewhere in a nested JSON reply.',
        question: 'What failure can this check miss, per a 2026 study?',
        a: 'Invalid JSON syntax anywhere',
        b: 'Values missing from the reply',
        c: 'Right values under wrong keys',
        e: 'Replies that run too long',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Nested Output'],
        explanation: 'Across six 2026 models from 7B to frontier, models put correct values in the wrong place before they got values wrong as output complexity grew. A check that only finds values anywhere in the reply misses this.'
    },
    {
        setup: 'Your provider caches the beginning of each prompt and reuses it when the next prompt starts the same way.',
        question: 'Which change breaks that reuse?',
        a: 'Adding a question at the end',
        b: 'Appending new turns to the conversation',
        c: 'Cutting old turns from the start',
        e: 'Streaming the answer to the user',
        mmr: 100,
        tags: ['Caching & Reuse', 'Prefix Caching'],
        explanation: 'A prefix cache matches only from the start of the prompt, so trimming old turns from the beginning changes every later position. Enterprise use reported in 2025 found context truncation can cut the prefix cache hit ratio by half.'
    },
    {
        setup: 'Your semantic cache uses one fixed similarity threshold for every cached prompt.',
        question: 'What did a 2025 per-prompt threshold give?',
        a: 'Fewer hits and more errors',
        b: 'The same hits and errors',
        c: 'More hits and far fewer errors',
        e: 'More errors but faster hits',
        mmr: 100,
        tags: ['Caching & Reuse', 'Similarity Thresholds'],
        explanation: 'A 2025 study found static thresholds give no correctness guarantee and unexpected error rates. Learning a threshold for each cached prompt met user-defined error bounds with up to 12.5 times higher hit rates and 26 times lower error rates.'
    },
    {
        setup: 'You pick the embedding model with the best offline benchmark score for your semantic cache.',
        question: 'What did a 2026 study find about it in operation?',
        a: 'It is always the best in operation',
        b: 'It matters only for large caches',
        c: 'It often ranks among the worst',
        e: 'It works only in English',
        mmr: 100,
        tags: ['Caching & Reuse', 'Cache Model Choice'],
        explanation: 'A 2026 study found the embedding models with the highest offline ranking scores were often the worst in operation at a fixed threshold, because ranking quality is not threshold usability. Measure the cache at the threshold you will run.'
    },
    {
        setup: 'A reasoning model answers simple arithmetic questions for your app.',
        question: 'How many more tokens did reasoning models spend here?',
        a: 'About the same number',
        b: 'About twice as many',
        c: 'About 18 times as many',
        e: 'About 1,000 times as many',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Reasoning Effort'],
        explanation: 'A 2025 benchmark of 53 models found reasoning models spent about 18 times the tokens on basic math without a matching accuracy gain. Easy tasks are where reasoning effort is most often wasted.'
    },
    {
        setup: 'You must choose between buying a commercial router and simply using two well-chosen models.',
        question: 'What did a 2026 test of six commercial routers find?',
        a: 'Routers beat any fixed pair of models',
        b: 'Routers were always cheaper at equal quality',
        c: 'None beat a random pick between two',
        e: 'Routers failed only on long queries',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Routing'],
        explanation: 'A 2026 study of six commercial routers across 14 settings found none outperformed a router that picks at random between two well-chosen models at matched cost. Choosing the two models well did most of the work.'
    },
    {
        setup: 'Your team runs everyday office tasks and wonders whether a small local model is enough.',
        question: 'Which tasks went best for most models in 2025?',
        a: 'Conceptual and abstract tasks',
        b: 'Open-ended strategy tasks',
        c: 'Aggregation and transformation tasks',
        e: 'Tasks needing long reasoning',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Right-Sizing'],
        explanation: 'A 2025 study of eleven models on ten occupational tasks found aggregation and transformation tasks yielded better performance, while conceptual tasks challenged most models. Smaller models such as Gemma-3 and Phi-4 did well on most tasks.'
    },
    {
        setup: 'You assume a small model always answers sooner than a large one.',
        question: 'When did a large model finish sooner in 2026?',
        a: 'When it ran on slower hardware',
        b: 'When its answer was much longer',
        c: 'When it answered in far fewer tokens',
        e: 'When the prompt was very long',
        mmr: 100,
        tags: ['Latency & Streaming', 'Model Size and Latency'],
        explanation: 'A 2026 study of vision-language models found that a large model answering in few tokens could be more efficient than a small model with a long output, with comparable accuracy. Count the tokens, not only the parameters.'
    },
    {
        setup: 'Users of your assistant wait 9 seconds for the first token instead of 2.',
        question: 'How did users in a 2026 experiment explain long waits?',
        a: 'As a server crash',
        b: 'As a network fault',
        c: 'As the AI deliberating',
        e: 'As a rate limit',
        mmr: 100,
        tags: ['Latency & Streaming', 'Perceived Quality'],
        explanation: 'In a controlled 2026 experiment, participants attributed delays to AI deliberation and rated outputs after 9 or 20 seconds as more thoughtful and useful than after 2 seconds, though long waits sometimes turned into frustration or doubts about reliability.'
    },
    {
        setup: 'Your client sends short interactive requests and long batch requests to one black-box API.',
        question: 'What did fair queuing give short requests in 2026?',
        a: 'Worse p90 latency than FIFO',
        b: 'No change from FIFO',
        c: 'About 32 percent better p90',
        e: 'Twice the long-request overhead',
        mmr: 100,
        tags: ['Latency & Streaming', 'Client Scheduling'],
        explanation: 'A 2026 controlled evaluation of client-side scheduling found fair queuing improved short-request p90 latency by 32 percent over FIFO at 17 percent long-request overhead, against short-priority scheduling\'s 27 percent gain at 116 percent overhead.'
    },
    {
        setup: 'Each of your services retries 429 errors on its own schedule against one shared quota.',
        question: 'Why did a 2025 study find this wastes retries?',
        a: 'Each retry is always admitted',
        b: 'The quota resets after every retry',
        c: 'No client sees the others\' load',
        e: 'The server ignores retry headers',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Retry Strategy'],
        explanation: 'A 2025 study found that when independent clients share a quota, none of them sees the others\' load, so retry attempts often fail and cost money. Adaptive client-side scheduling that inferred congestion cut 429 errors by up to 97.3 percent.'
    },
    {
        setup: 'You check commit messages to learn why a prompt in your repository changed last month.',
        question: 'What did a 2024 study suggest you will usually find?',
        a: 'A clear note on every change',
        b: 'A linked test for every change',
        c: 'A message that skips the prompt change',
        e: 'A full prompt history in the message',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Prompt Changes'],
        explanation: 'A 2024 study of 1,262 prompt changes in 243 GitHub repositories found only 21.9 percent were documented in commit messages. Most prompt changes leave no record of why they were made.'
    },
    {
        setup: 'Your company puts an existing API gateway in front of its new LLM service.',
        question: 'What gets harder in private deployments, per 2026 work?',
        a: 'Authentication of every user',
        b: 'Billing for each token used',
        c: 'Locating the cause of faults',
        e: 'Encrypting all of the traffic',
        mmr: 100,
        tags: ['Failures & Maintenance', 'API Gateways'],
        explanation: 'A 2026 study of production LLM services behind an enterprise API layer found private deployments weakened observability and made fault localization substantially harder, and that identity choices leaked into runtime behavior.'
    },
    {
        setup: 'Your tool returns a whole customer record when the model needs only the email address.',
        question: 'Which fix follows from long-input function calling studies?',
        a: 'Return even more fields for context',
        b: 'Raise the model\'s context window',
        c: 'Trim the response to needed fields',
        e: 'Repeat the record twice for emphasis',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Long Tool Responses'],
        explanation: 'A 2025 study found answer extraction from tool output degraded by 7 to 91 percent as responses grew, well inside the context window. Trimming tool output to the fields the model needs is a reliability fix as well as a cost fix.'
    },
    {
        setup: 'You test tool calling alone and JSON Schema output alone, and both work on your open model.',
        question: 'What happened with both on together, per 2026 work?',
        a: 'Both kept working as before',
        b: 'The schema stopped being enforced',
        c: 'The model stopped calling tools',
        e: 'The model called tools twice',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Tool Suppression'],
        explanation: 'A 2026 study reproduced tool suppression across several open-weight model families: with tool calling and a JSON Schema enabled together, models stopped invoking tools while staying schema-compliant. Testing each feature alone missed it.'
    },
    {
        setup: 'Your booking tool expects city codes such as `PAR`, and a French user writes "Paris" in French.',
        question: 'Which failure did a 2026 multilingual study find dominant?',
        a: 'Wrong tool chosen for the request',
        b: 'Intent misread in the user\'s language',
        c: 'Argument values left in the user\'s language',
        e: 'Calls refused for non-English input',
        mmr: 100,
        tags: ['Tool Calling & Selection', 'Multilingual Calls'],
        explanation: 'A 2026 benchmark found many multilingual tool-call failures happened despite correct intent understanding and tool selection. Parameter value language mismatch was the dominant failure mode, where the model wrote values in the user\'s language instead of the API\'s convention.'
    },
    {
        setup: 'In 2024, you require XML output from a GPT-3.5-era model for a reasoning task.',
        question: 'What did a 2024 study find this did to accuracy?',
        a: 'It raised accuracy above free text',
        b: 'It left accuracy unchanged',
        c: 'It lowered reasoning accuracy overall',
        e: 'It mattered only for JSON',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Format Tax'],
        explanation: 'A 2024 study of models from the GPT-3.5, Claude 3 and Gemini 1.5 generation found that requiring JSON or XML output lowered reasoning accuracy, and stricter format constraints lowered it more.'
    },
    {
        setup: 'You turn on constrained decoding for a classification task with an instruction-tuned model.',
        question: 'What did an 11-model study find for classification tasks?',
        a: 'Large accuracy gains',
        b: 'Large accuracy losses',
        c: 'Stable classification performance',
        e: 'Invalid labels in most outputs',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Constrained Decoding'],
        explanation: 'A 2025 study of 11 models found instruction-tuned models often lost accuracy under constrained decoding on generation tasks but stayed stable on classification tasks, while base models often benefited.'
    },
    {
        setup: 'Your small model sometimes returns a number as the string "42" where the schema wants an integer.',
        question: 'Can constrained decoding rescue this, per a 2026 study?',
        a: 'No, type errors resist decoding',
        b: 'Only on models over 4B',
        c: 'Yes, it rescues type coercion',
        e: 'Only with fine-tuning first',
        mmr: 100,
        tags: ['Structured Output & Schemas', 'Constrained Decoding'],
        explanation: 'A 2026 study of five 0.6B to 4B models found constrained decoding fully rescued type-coercion failures, while instruction-semantic failures such as a wrong multi-step function call resisted it.'
    },
    {
        setup: 'Your app keeps the system prompt fixed and appends each new turn to the end of the conversation.',
        question: 'Why does this layout suit a prefix cache?',
        a: 'The cache stores only the last turn',
        b: 'The cache ignores the system prompt',
        c: 'The start of each prompt stays identical',
        e: 'The cache works only for short prompts',
        mmr: 100,
        tags: ['Caching & Reuse', 'Prefix Caching'],
        explanation: 'A prefix cache reuses work only for an identical start of the prompt. Appending new turns keeps the start stable, while trimming old turns from the beginning changes it: enterprise use reported in 2025 found truncation can halve the prefix hit ratio.'
    },
    {
        setup: 'A cached answer for a similar request fails one of your checks in a single step.',
        question: 'What did a 2026 step-level cache do in that case?',
        a: 'Discarded the whole cached answer',
        b: 'Served the answer with the error',
        c: 'Regenerated only the failing step',
        e: 'Asked the user to retry later',
        mmr: 100,
        tags: ['Caching & Reuse', 'Step Reuse'],
        explanation: 'A 2026 step-level reuse layer split answers into steps, verified each step with lightweight checks and regenerated only the failing regions. Mean latency fell from 2.13 to 0.67 seconds and checked correctness rose from 72.5 to 100 percent.'
    },
    {
        setup: 'You compress each prompt differently based on the user\'s query to save tokens, and you also use prefix caching.',
        question: 'Why can the two work against each other?',
        a: 'Compression makes every prompt longer',
        b: 'Caching undoes all of the compression',
        c: 'Each compressed prefix differs per call',
        e: 'Compression turns off streaming output',
        mmr: 100,
        tags: ['Caching & Reuse', 'Compression and Caching'],
        explanation: 'Query-aware compression changes the prompt prefix on every call, so the prefix cache never matches. A 2026 study on the Claude Sonnet 4.6 API found this combination cost 40.1 percent more than no optimization at all.'
    },
    {
        setup: 'A teammate says the next size up in your model family will surely do better on your task.',
        question: 'What did a 2025 study of 26 models find?',
        a: 'Larger sizes always scored higher',
        b: 'Size never affected the score',
        c: 'Some larger sizes did no better',
        e: 'Only the smallest size worked',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Model Size'],
        explanation: 'A 2025 study of 26 open models found that size scaling generally held, but some steps to the next larger model gave plateaus or even worse results. Test the size step on your own task.'
    },
    {
        setup: 'Your pipeline sends every document, untrimmed, to the most expensive model available.',
        question: 'What did a 2024 study find per-request choices could save?',
        a: 'About 2 percent',
        b: 'About 10 percent',
        c: '40 to 90 percent',
        e: 'Over 99 percent',
        mmr: 100,
        tags: ['Cost & Model Selection', 'Model Selection'],
        explanation: 'A 2024 study that chose the model per request by predicted quality and trimmed input tokens cut costs by 40 to 90 percent while raising quality by 4 to 7 percent on document-processing tasks.'
    },
    {
        setup: 'Your provider says its SLO attainment improved this month.',
        question: 'Does that prove users get faster answers?',
        a: 'Yes, SLOs always track experience',
        b: 'Yes, if throughput also rose',
        c: 'No, delays can raise SLO scores',
        e: 'No, SLOs measure only cost',
        mmr: 100,
        tags: ['Latency & Streaming', 'Serving Metrics'],
        explanation: 'A 2024 analysis of LLM serving found that manually delaying the delivery of some tokens can improve SLO attainment, and abandoning requests can raise system metrics. A metric can improve while users wait longer.'
    },
    {
        setup: 'Your answer is built by three models in a row, and users wait for all three before seeing text.',
        question: 'What did a 2025 study find streaming between stages did?',
        a: 'Lowered answer quality sharply',
        b: 'Raised time to first token',
        c: 'Cut time to first token sharply',
        e: 'Changed only the final length',
        mmr: 100,
        tags: ['Latency & Streaming', 'Pipeline Streaming'],
        explanation: 'A 2025 study started the final response as soon as earlier stages produced partial output, which cut time to first token by up to 93 percent while keeping response quality.'
    },
    {
        setup: 'You must cut latency and can either shorten answers or switch to a smaller model.',
        question: 'What did a 2026 study find about length and size?',
        a: 'Model size always outweighs output length',
        b: 'Neither affects end-to-end latency at all',
        c: 'Fewer output tokens can outweigh size',
        e: 'Only the prompt length matters here',
        mmr: 100,
        tags: ['Latency & Streaming', 'Model Size and Latency'],
        explanation: 'A 2026 study found a large model answering in few tokens could beat a small model answering at length on end-to-end latency, with comparable accuracy, because output tokens are generated one at a time.'
    },
    {
        setup: 'You picked your model in tests with unlimited output length, then shipped it with a tight token budget.',
        question: 'What did a 2025 study of about 30 LLMs warn?',
        a: 'Budgets never change which model wins',
        b: 'Budgets always favor the largest model',
        c: 'Budgets can change which model is best',
        e: 'Budgets matter only for chat tasks',
        mmr: 100,
        tags: ['Latency & Streaming', 'Length Budgets'],
        explanation: 'A 2025 study of about 30 LLMs found the optimal model size and prompt style under strict output-length budgets differed from the unconstrained choice. Select under the budget you will ship.'
    },
    {
        setup: 'Your agents face timeouts, partial responses, schema drift and rate limits in production.',
        question: 'Which deserves design attention first, per a 2026 study?',
        a: 'Schema drift',
        b: 'Partial responses',
        c: 'Rate limits',
        e: 'Timeouts',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Rate Limits'],
        explanation: 'Over 1,280 agent episodes with Gemini 2.0 Flash and GPT-4o in 2026, rate limiting was the most damaging injected fault. Backoff, queueing and a retry budget belong in the first design.'
    },
    {
        setup: 'Your app uses a hosted model only through prompts, with no fine-tuning, and the model retires.',
        question: 'How large was a typical migration for such apps?',
        a: 'A full rewrite of the app',
        b: 'Several hundred lines',
        c: 'About 6 added lines',
        e: 'No change at all',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Migration Effort'],
        explanation: 'A 2024 to 2026 study of migrations off retired OpenAI, Anthropic and Google models found a median of 6 added lines for prompt-only applications against nearly 700 for fine-tuned ones. The hard part was migrating in time, not the size of the change.'
    },
    {
        setup: 'Your self-hosted Llama model crashes at runtime after an upgrade of the serving stack.',
        question: 'What did a 2026 study find runtime crashes usually signal?',
        a: 'Defects in the model weights',
        b: 'Bad prompts from users',
        c: 'Friction in the infrastructure',
        e: 'Attacks on the model',
        mmr: 100,
        tags: ['Failures & Maintenance', 'Self-Hosting'],
        explanation: 'A 2026 study of 705 failures in the DeepSeek, Llama and Qwen ecosystems found runtime crashes distinctively signaled infrastructure friction, while incorrect functionality pointed to tokenizer defects.'
    },
];
exports.default = llmApisJuniorQuestions;
