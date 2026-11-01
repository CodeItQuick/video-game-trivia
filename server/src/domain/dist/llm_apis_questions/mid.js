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
        a: 'It improved every model by a similar margin',
        b: 'It hurt every model by a similar margin',
        c: 'It could help one model and hurt another on one task',
        e: 'It mattered only for models under 10B parameters',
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
    }
];
exports.default = llmApisMidQuestions;
