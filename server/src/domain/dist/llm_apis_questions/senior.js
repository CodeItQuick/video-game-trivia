"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmApisSeniorQuestions = [
    {
        setup: 'An agent must complete 20 dependent API calls in sequence. Across 19 models, a single subtask succeeded ' +
            '93 percent of the time.',
        question: 'What happened to success on the full 20-call chain?',
        a: 'It fell to near zero, as independent errors predict',
        b: 'It stayed near 93 percent, since steps do not interact',
        c: 'It fell to about 74 percent, above the independent product',
        e: 'It rose, because later calls corrected earlier ones',
        mmr: 300,
        tags: ['Tool Calling & Selection', 'Reliability'],
        explanation: 'Success fell to 74 percent on clean 20-call chains, which is 33 points above what multiplying ' +
            'independent subtask rates predicts, so errors are not independent. The same study found that asking for ' +
            'success on all five runs separated models by 44 points, against 7 for best-of-five.'
    },
    {
        question: 'As nested JSON output grows more complex, which failure appears first?',
        a: 'Syntax errors that make the JSON fail to parse',
        b: 'Wrong values written into the intended fields',
        c: 'Correct values written into the wrong fields',
        e: 'Output truncated before the structure closes',
        mmr: 300,
        tags: ['Structured Output & Schemas', 'Schema Design'],
        explanation: 'Measured separately, structural placement degraded earlier and more sharply than content accuracy. ' +
            'At the highest complexity, even DeepSeek-V4-Flash with reasoning misplaced 35 percent of the values it ' +
            'recalled. The output parses and the facts are right, but they sit under the wrong keys.'
    },
    {
        setup: 'Your system prompt defines a label one way, and the description of a schema field defines it another way.',
        question: 'What happened when a study tested this kind of conflict?',
        a: 'The system prompt always took priority',
        b: 'The model blended the two definitions evenly',
        c: 'The schema could override it, costing up to 45 points',
        e: 'The API rejected the request as malformed',
        mmr: 300,
        tags: ['Structured Output & Schemas', 'Schema Design'],
        explanation: 'Schema descriptions act as a second instruction channel. Wrong schema instructions dropped ' +
            'accuracy by 5 to 45 points, with Claude Haiku 4.5 falling from 52.5 to 7 percent. Keep definitions in one ' +
            'place, and treat prompt and schema together as one surface to test.'
    },
    {
        setup: 'JSON output, an expert persona and urgent wording were each harmless when tested alone.',
        question: 'What did a factorial study find when all three were combined on GPT-4o-mini?',
        a: 'The three effects added up exactly',
        b: 'The constraints cancelled each other out',
        c: 'Pass rates fell beyond the additive prediction',
        e: 'Only the persona had any measurable effect',
        mmr: 300,
        tags: ['Structured Output & Schemas', 'Model Choice'],
        explanation: 'The combination cut pass@1 by up to 12.2 points beyond what the single-factor results predicted. ' +
            'The GPT-4.1 family was largely resistant, so the effect depends on the model family. Testing one prompt ' +
            'change at a time can miss what the changes do together.'
    },
    {
        setup: 'You add query-aware prompt compression, which compresses the prompt differently for each query, on top of ' +
            'provider prompt caching.',
        question: 'What did measurements on a public agent benchmark find?',
        a: 'It was the cheapest of all the strategies tested',
        b: 'The savings from the two techniques added together',
        c: 'It broke the prefix cache and cost more than doing nothing',
        e: 'It lowered accuracy while saving money on each call',
        mmr: 300,
        tags: ['Caching & Reuse', 'Cost'],
        explanation: 'A prefix cache only matches an identical prefix, and per-query compression makes every prefix ' +
            'different. On the benchmark it was the most expensive strategy, 40.1 percent above no optimization. ' +
            'Compressing the same way for every query kept the cache working and was the cheapest option.'
    },
    {
        question: 'Which factor did analyses of model routing and cascading identify as decisive for their success?',
        a: 'How many models are available in the pool',
        b: 'How large the price gap is between the models',
        c: 'How good the estimate is that decides to escalate',
        e: 'Whether all the models share one tokenizer',
        mmr: 300,
        tags: ['Cost & Model Selection', 'Routing'],
        explanation: 'A cascade saves money only if it knows when the cheap answer is good enough. The quality ' +
            'estimator was identified as the critical factor, and raw model confidence was miscalibrated for the job, ' +
            'so newer designs calibrate the score before they set an escalation threshold.'
    },
    {
        setup: 'Comparing o1-mini and o3-mini on a math benchmark, researchers related the length of each reasoning chain ' +
            'to whether the answer was correct.',
        question: 'What did they find, with problem difficulty controlled?',
        a: 'Longer chains were more often correct',
        b: 'Chain length had no relation to accuracy',
        c: 'Accuracy declined as chains grew longer',
        e: 'Only the older model gained from longer chains',
        mmr: 300,
        tags: ['Cost & Model Selection', 'Reasoning Models'],
        explanation: 'Accuracy generally declined with chain length across models and compute settings, and the newer ' +
            'model declined less. The finding is a correlation over chains: it does not show that cutting a chain ' +
            'short would help, but it does show that a long chain is not a sign of a good answer.'
    },
    {
        question: 'Which perturbation did a stage-wise robustness benchmark find most damaging to tool-calling agents?',
        a: 'Rewording the intent of the user request',
        b: 'Renaming parts of the tool interface',
        c: 'Changing the tool output the agent reads back',
        e: 'Changing the runtime environment of the tool',
        mmr: 300,
        tags: ['Tool Calling & Selection', 'Reliability'],
        explanation: 'Perturbed tool output was the dominant bottleneck across seven models. A second benchmark found ' +
            'that agents that do well with clean tools often fail under recoverable faults, and that recovery hints ' +
            'helped more than extra inference budget. Clean-tool accuracy does not predict production behavior.'
    },
    {
        setup: 'You access several vendors\' models through a third-party gateway that routes each request upstream.',
        question: 'What did a measurement study of 10 commercial gateways find?',
        a: 'Responses matched the upstream APIs exactly',
        b: 'Differences were limited to added latency',
        c: 'Silent model swaps, truncation and billing gaps',
        e: 'Every failure surfaced as an HTTP error code',
        mmr: 300,
        tags: ['Failures & Maintenance', 'Cost'],
        explanation: 'Gateways silently substituted models, truncated output, degraded multi-turn memory and charged ' +
            'away from announced prices. A separate failure catalog found that the most severe gateway failures return ' +
            'HTTP 200 and pass health checks, so only checks on the content itself detect them.'
    },
    {
        setup: 'Users read streamed chatbot answers over a lossy mobile network.',
        question: 'Why did measurements find stalls in token rendering?',
        a: 'The model slows its generation to match the network',
        b: 'The client waits for the full answer before rendering',
        c: 'One lost packet blocks later tokens that already arrived',
        e: 'The server restarts generation after each lost packet',
        mmr: 300,
        tags: ['Latency & Streaming', 'Reliability'],
        explanation: 'Streaming over an ordered transport means a single lost packet holds back every later token until ' +
            'it is retransmitted, even when those tokens are already on the device. ChatGPT, Claude and Bard all ' +
            'stalled more under unstable networks, and sending unacknowledged tokens again in later packets cut stalls.'
    }
];
exports.default = llmApisSeniorQuestions;
