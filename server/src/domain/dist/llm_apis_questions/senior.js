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
        a: 'The system prompt always took priority over the schema',
        b: 'The model blended the two definitions evenly in its answers',
        c: 'The schema could override it, costing up to 45 points',
        e: 'The API rejected the request as a malformed schema',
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
    },
    {
        setup: 'An agent passes one wrong parameter to a tool early in a multi-step task.',
        question: 'How often did it lead to a wrong final answer?',
        a: 'Almost never, since later steps correct it',
        b: 'About 10 percent of the time',
        c: 'About 62 percent of the time',
        e: 'Every time, without any exception',
        mmr: 300,
        tags: ['Tool Calling & Selection', 'Error Propagation'],
        explanation: 'In 14,750 traces from thirteen proprietary and open-weight agents in 2026, a parameter-level error propagated to a wrong final answer with a human-calibrated probability of about 0.62. Some agents also reported tool results they had never obtained, which end-to-end scores hid.'
    },
    {
        setup: 'Your model often picks a wrong tool when a request is ambiguous.',
        question: 'What did giving it explicit defer and clarify actions do?',
        a: 'Raised tool hallucination by adding choices',
        b: 'Slowed every task with no reliability gain',
        c: 'Reduced tool hallucination and raised reliability',
        e: 'Helped only when the tool list was short',
        mmr: 300,
        tags: ['Tool Calling & Selection', 'Clarifying Actions'],
        explanation: 'A 2024 study expanded the action space so that a model could defer a tool call, ask for clarification or change its selection, and tool hallucinations fell while task reliability rose. It agrees with the finding that models invent a missing argument when asking is not an option.'
    },
    {
        setup: 'Your agent emits each action as a JSON tool call. A colleague suggests letting it write executable Python instead.',
        question: 'What did a 17-model study find for code actions?',
        a: 'Lower success, since code is harder to validate',
        b: 'Equal success with far higher token cost',
        c: 'Up to 20 percent higher success',
        e: 'Gains only for models over 100B',
        mmr: 300,
        tags: ['Tool Calling & Selection', 'Code Actions'],
        explanation: 'Across 17 LLMs on API-Bank and a new benchmark in 2024, expressing actions as executable code rather than JSON or text tool calls raised success by up to 20 percent, partly because code can compose several tools in one action. Code actions need a sandbox, which is a separate design cost.'
    },
    {
        setup: 'Constrained decoding fixes every malformed type in your small model\'s output, such as a number sent as a string.',
        question: 'Which failures did a 2026 study find it cannot fix?',
        a: 'Missing closing braces in the JSON',
        b: 'Values given the wrong data type',
        c: 'Wrong multi-step function call logic',
        e: 'Keys that are not in the schema',
        mmr: 300,
        tags: ['Structured Output & Schemas', 'Constrained Decoding'],
        explanation: 'A 2026 study of five 0.6B to 4B models found that constrained decoding rescued type-coercion failures but not instruction-semantic ones, such as a wrong multi-step function call. Its reach ends exactly where schema conformance ends.'
    },
    {
        setup: 'Under constrained decoding, you rename one schema key from `answer` to `final_answer_after_checking`.',
        question: 'What did a seven-model study find such key wording does?',
        a: 'Nothing, since keys are only structure',
        b: 'Lowers accuracy for every model tested',
        c: 'Moves accuracy, up or down by model',
        e: 'Matters only when the prompt is empty',
        mmr: 300,
        tags: ['Structured Output & Schemas', 'Schema Wording'],
        explanation: 'A 2026 study on GSM8K and Math500 across seven models found that changing only schema-key wording changed accuracy, upward for some models and downward for others, and that prompt and schema instructions interacted. It agrees with the finding that field descriptions act as a second instruction channel.'
    },
    {
        setup: 'You compare plain JSON generation against constrained-decoding JSON on several open models.',
        question: 'What did a 2026 benchmark find between the two?',
        a: 'Constrained JSON was more accurate and cheaper',
        b: 'Both were equal on accuracy and tokens',
        c: 'Plain JSON was more accurate, constrained cheaper',
        e: 'Plain JSON was cheaper and less accurate',
        mmr: 300,
        tags: ['Structured Output & Schemas', 'Constrained Decoding'],
        explanation: 'A 2026 benchmark found plain JSON generation more accurate than constrained-decoding JSON, which used the fewest tokens, and some models degraded significantly under the constraint. Cheaper output is not the same as better output.'
    },
    {
        setup: 'Your curated static cache misses many paraphrases because its similarity threshold is strict.',
        question: 'What did verifying near misses with an LLM judge do?',
        a: 'Added judge latency to every request',
        b: 'Served more wrong answers from the cache',
        c: 'Served curated answers far more often',
        e: 'Lowered coverage by rejecting good matches',
        mmr: 300,
        tags: ['Caching & Reuse', 'Cache Verification'],
        explanation: 'A 2026 trace-driven study checked near-miss cache candidates with an LLM judge off the critical path and promoted approved matches. Curated answers then served 2.4 to 3.9 times more requests, and the request that triggered the check saw no added latency.'
    },
    {
        setup: 'Your prompts contain a system prompt, a user query, tool outputs and the model\'s reasoning, all in one prefix cache.',
        question: 'How did reuse rates differ across these prompt parts?',
        a: 'All parts were reused at similar rates',
        b: 'Reasoning was reused far more than system prompts',
        c: 'Reuse varied up to 756x by part',
        e: 'Only user queries were ever reused',
        mmr: 300,
        tags: ['Caching & Reuse', 'Prefix Caching'],
        explanation: 'A 2026 study found that system prompts, user queries, tool outputs, responses and reasoning differ by up to 756 times in how often they are reused from a prefix cache. An eviction policy that treats every block alike throws away the parts most likely to come back.'
    },
    {
        setup: 'Your RAG prompts reuse the same documents, but each request puts a different system prompt before them.',
        question: 'How did exact-prefix caching do on such a workload?',
        a: 'Near perfectly, since documents repeat',
        b: 'Better than any segment-level approach',
        c: 'Poorly, about 3 percent of tokens hit',
        e: 'Well, once the cache reached 1 TB',
        mmr: 300,
        tags: ['Caching & Reuse', 'Non-Prefix Reuse'],
        explanation: 'A 2026 vLLM testbed on a retrieval-style workload found exact-prefix caching reached a 3.3 percent token hit rate, against 63.9 percent for segment reuse, and only 17.9 percent even with 1 TB of cache. A 2024 study reused such chunks with selective recomputation and cut time to first token 2.2 to 3.3 times.'
    },
    {
        setup: 'A vendor claims its dynamic router beats sending everything to one carefully chosen model.',
        question: 'What did a test of six commercial routers find?',
        a: 'Every router beat the best single model',
        b: 'Routers cut cost by half at equal quality',
        c: 'None beat a random pick between two models',
        e: 'Routers only lost on the easiest queries',
        mmr: 300,
        tags: ['Cost & Model Selection', 'Routing'],
        explanation: 'A 2026 study of six commercial routers across 14 settings found none outperformed a router that picks at random between two well-chosen models at matched cost, and some did more than 10 points worse. The routers ignored difficulty and favored short queries.'
    },
    {
        setup: 'Your router chooses only which model takes each reasoning query, never how it reasons.',
        question: 'What did also routing the reasoning strategy achieve?',
        a: 'Higher accuracy at a much higher cost',
        b: 'Lower accuracy than the best single model',
        c: 'Matched accuracy at up to 60 percent less cost',
        e: 'No change, since strategy follows the model',
        mmr: 300,
        tags: ['Cost & Model Selection', 'Strategy Routing'],
        explanation: 'A 2025 study routed each query to a model and a reasoning strategy together and matched or beat the best single model while cutting token use and API cost by up to 60 percent. How a model reasons is a cost decision as much as which model it is.'
    },
    {
        setup: 'Your router guesses query difficulty from surface features such as query length.',
        question: 'Which routing signal did 2026 studies find works better?',
        a: 'The length of the user\'s query',
        b: 'Keyword matches against past queries',
        c: 'The model\'s own internal activations',
        e: 'The source the query came from',
        mmr: 300,
        tags: ['Cost & Model Selection', 'Routing Signals'],
        explanation: 'Two 2026 studies found that a model\'s notion of difficulty differs from human difficulty, and that probes on internal activations predicted success better than surface features such as query length. Routing on those signals cut cost by up to 70 percent on MATH.'
    },
    {
        setup: 'Your serving dashboard shows SLO attainment rising, yet users complain that answers feel slower.',
        question: 'How can standard serving metrics improve while experience worsens?',
        a: 'They cannot, since metrics track experience',
        b: 'Only through a bug in the dashboard',
        c: 'Delaying or dropping requests can raise them',
        e: 'Only when streaming is turned off',
        mmr: 300,
        tags: ['Latency & Streaming', 'Serving Metrics'],
        explanation: 'A 2024 analysis of LLM serving systems found that manually delaying some tokens can improve SLO attainment and abandoning requests can improve system throughput figures, both while the user experience gets worse. Pick a metric that a user would recognize.'
    },
    {
        setup: 'You schedule requests against a black-box LLM API from your own client, with no view of the provider\'s queue.',
        question: 'What information did a 2026 client scheduler most need?',
        a: 'The provider\'s internal batch size',
        b: 'Exact token counts for every request',
        c: 'A coarse estimate of each output\'s size',
        e: 'Only the class label of each request',
        mmr: 300,
        tags: ['Latency & Streaming', 'Client Scheduling'],
        explanation: 'A 2026 controlled study found that client-side scheduling needs only a coarse magnitude prior on each request\'s output size, and that removing it inflated short-request p95 latency by up to 5.8 times. Class labels alone were not enough, and the scheduler tolerated up to 60 percent prediction error.'
    },
    {
        setup: 'To save time, your voice assistant calls a tool while the user is still speaking.',
        question: 'What risk did a 2026 study find in early invocation?',
        a: 'Higher cost but no change in accuracy',
        b: 'No risk once the intent is clear',
        c: 'Missing arguments and the wrong tool chosen',
        e: 'Slower answers than waiting to the end',
        mmr: 300,
        tags: ['Latency & Streaming', 'Early Invocation'],
        explanation: 'A 2026 study on incrementally arriving instructions found that invoking a tool early saves time but risks missing arguments, the wrong tool and violated later constraints. Committing only when the tool state was complete and stable improved accuracy.'
    },
    {
        setup: 'A provider\'s newer model scores 7 points higher on the benchmark you use for upgrade decisions.',
        question: 'What did item-level studies find hidden inside gains like this?',
        a: 'Nothing, since gains apply to every item',
        b: 'Gains on hard items, ties on easy ones',
        c: 'Items that reliably got worse',
        e: 'Losses only in other languages',
        mmr: 300,
        tags: ['Failures & Maintenance', 'Model Upgrades'],
        explanation: 'Across three GPT-5.4 to GPT-5.6 upgrades in 2026, upgrades with up to 7.3 points of aggregate gain held up to 8.3 percent of items that reliably regressed, and a 2024 study saw the same negative flips between Llama 1 and Llama 2. An aggregate score hides who loses.'
    },
    {
        setup: 'You must migrate your prompts from one model version to its successor.',
        question: 'What did a migration regression-testing tool help developers do?',
        a: 'Skip testing because the new model is better',
        b: 'Find about half as many errors as by hand',
        c: 'Find twice as many errors as by hand',
        e: 'Remove the need to change any prompt',
        mmr: 300,
        tags: ['Failures & Maintenance', 'Migration Testing'],
        explanation: 'A 2024 study of a regression-testing tool built for model migration found that developers using it identified twice as many errors as with manual evaluation, tried 75 percent more prompts and reached 12 percent higher metric scores in the same time.'
    },
    {
        setup: 'Your team self-hosts an open model, and users report crashes and wrong output.',
        question: 'Where did a study of 705 failures place most causes?',
        a: 'In the model weights themselves',
        b: 'In the user prompts sent to it',
        c: 'In the deployment stack around the model',
        e: 'In the GPU hardware alone',
        mmr: 300,
        tags: ['Failures & Maintenance', 'Self-Hosting'],
        explanation: 'A 2026 study of 705 user-reported failures in the DeepSeek, Llama and Qwen ecosystems found that self-hosting moved the reliability bottleneck from the model to the deployment stack. Crashes signaled infrastructure friction, and wrong output often pointed to tokenizer defects.'
    },
];
exports.default = llmApisSeniorQuestions;
