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
    }
];
exports.default = llmApisJuniorQuestions;
