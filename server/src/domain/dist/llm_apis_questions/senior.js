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
    {
        setup: 'Each tool call in your task needs the result of the call before it.',
        question: 'How did the best of 14 models score here?',
        a: 'About 95 percent, near solved',
        b: 'About 75 percent',
        c: 'About 49 percent',
        e: 'Under 5 percent',
        mmr: 300,
        tags: ['Tool Calling & Selection', 'Multi-Hop Calls'],
        explanation: 'A 2025 benchmark of 995 multi-hop queries across five model families found the best of 14 models, GPT-4o, reached 49.04 percent. Tool use where each call depends on the previous result was far from solved for that generation.'
    },
    {
        setup: 'You give a model tools for tasks that need none, as a control, and watch what it does.',
        question: 'What did a 19-model diagnostic find some Llama-3.1 models do?',
        a: 'Answer directly and ignore the tools',
        b: 'Refuse every control task',
        c: 'Call tools the task did not need',
        e: 'Ask the user which tool to use',
        mmr: 300,
        tags: ['Tool Calling & Selection', 'Unneeded Calls'],
        explanation: 'A 2026 diagnostic benchmark found Llama-3.1 models called tools on control tasks that needed none, and at the same scale Llama-3.1-70B and Qwen2.5-72B differed by 89 points on control-task accuracy. Aggregate scores hide how a model fails.'
    },
    {
        setup: 'You add free-form chain-of-thought prompting to improve your model\'s function calls.',
        question: 'What did a 2025 study find works better?',
        a: 'More free-form reasoning on every call',
        b: 'No reasoning at all before the call',
        c: 'Structured reasoning templates for the call',
        e: 'A higher temperature during reasoning',
        mmr: 300,
        tags: ['Tool Calling & Selection', 'Reasoning Before Calls'],
        explanation: 'A 2025 study across several open and closed model series found free-form chain of thought insufficient and sometimes counterproductive for function calling, while structured reasoning templates cut tool-use errors by 3 to 12 percent relative.'
    },
    {
        setup: 'Structured output raised one model\'s accuracy on your radiology task, so you plan to use it for all models.',
        question: 'What did a 2026 radiology study warn against?',
        a: 'Assuming a gain on one model ever happens',
        b: 'Using structure on any medical task',
        c: 'Assuming the effect carries to other models',
        e: 'Testing structure on more than one model',
        mmr: 300,
        tags: ['Structured Output & Schemas', 'Model Choice'],
        explanation: 'On 100 radiology cases in 2026, structured output raised Gemini 2.5 Pro from 53 to 66 percent fully correct and cut GPT-5-Thinking from 76 to 53 percent, and a factorial study saw o3-mini improve while the GPT-4o family degraded. Test each model you ship.'
    },
    {
        setup: 'Coarse metrics show your structured output helping in some scenarios and hurting in others on GPT-4o.',
        question: 'What did a causal analysis of 48 scenarios find instead?',
        a: 'A strong harmful effect in every scenario',
        b: 'A strong helpful effect in most scenarios',
        c: 'A null causal effect in 43 of 48',
        e: 'An effect only on the smallest tasks',
        mmr: 300,
        tags: ['Structured Output & Schemas', 'Causal Measurement'],
        explanation: 'A 2025 causal-inference study on GPT-4o found no causal effect of structured output in 43 of 48 scenarios where coarse metrics had reported positive, negative or neutral effects. OpenAI o3 was more resilient to output format than GPT-4o and GPT-4.1.'
    },
    {
        setup: 'Your extraction schema grows deeply nested, and you check the output for wrong values.',
        question: 'Which failure did a 2026 study find appears first?',
        a: 'Wrong values in the right fields',
        b: 'Invalid JSON that fails to parse',
        c: 'Right values put in the wrong fields',
        e: 'Missing fields at the top level',
        mmr: 300,
        tags: ['Structured Output & Schemas', 'Nested Output'],
        explanation: 'Across six 2026 models from 7B to frontier, models put correct values in the wrong place before they got values wrong as nesting grew: DeepSeek-V4-Flash misplaced 35 percent of recalled values at the highest complexity and Qwen2.5-7B 74 percent. Check placement, not only values.'
    },
    {
        setup: 'Your semantic cache uses one fixed similarity threshold for code questions and chat alike.',
        question: 'What did a 2025 workload analysis find this causes?',
        a: 'Equal precision across all the query types',
        b: 'Only missed hits and never any false ones',
        c: 'False hits in dense regions, misses in sparse',
        e: 'Errors only in multilingual chat traffic',
        mmr: 300,
        tags: ['Caching & Reuse', 'Similarity Thresholds'],
        explanation: 'A 2025 analysis found code queries cluster densely in embedding space and conversational queries sparsely, so one fixed threshold gave false hits in dense regions and missed valid paraphrases in sparse ones. It proposed thresholds, TTLs and quotas set per category.'
    },
    {
        setup: 'Your RAG knowledge base changes, and you must decide which semantic cache entries to drop.',
        question: 'What did selective invalidation achieve in a 2026 study?',
        a: 'It emptied the cache after every update',
        b: 'It kept stale hits at the same rate',
        c: 'It cut stale hits by over 92 percent',
        e: 'It made the cache too slow to use',
        mmr: 300,
        tags: ['Caching & Reuse', 'Cache Invalidation'],
        explanation: 'A 2026 study monitored document-level changes in a RAG knowledge base and invalidated only cache entries similar to the changed content, which cut the stale hit rate by over 92 percent against standard semantic caching while keeping competitive hit rates.'
    },
    {
        setup: 'A teammate proposes semantic caching for prompts that share a template but differ in one critical value.',
        question: 'What risk did a 2025 study name with that approach?',
        a: 'Too few hits to justify the cache',
        b: 'Higher latency on every cache hit',
        c: 'Wrong answers that ignore the changed value',
        e: 'Cached answers expiring too quickly',
        mmr: 300,
        tags: ['Caching & Reuse', 'Structural Reuse'],
        explanation: 'A 2025 study found that semantic caching may produce incorrect responses by ignoring critical differences between structurally similar prompts, while exact matching misses them. Its variation-aware cache raised hit rate about 20 percent with minimal incorrect hits.'
    },
    {
        setup: 'You see that your reasoning model\'s longest chains are often its wrong answers, at equal difficulty.',
        question: 'What did 2025 and 2026 studies find about chain length?',
        a: 'Longer chains were reliably more accurate',
        b: 'Chain length had no link to accuracy',
        c: 'Accuracy generally fell as chains grew',
        e: 'Only the shortest chains were ever wrong',
        mmr: 300,
        tags: ['Cost & Model Selection', 'Reasoning Length'],
        explanation: 'Studies of o1-mini and o3-mini on Omni-MATH in 2025 and a 2026 budget sweep found accuracy generally declined as reasoning chains grew, even with difficulty controlled, and newer generations declined less. This is a correlation, not proof that cutting a chain helps.'
    },
    {
        setup: 'You plan to move most of your office-task traffic from GPT-4o to a small open model.',
        question: 'Which tasks did a 2025 study find hardest?',
        a: 'Short text summaries',
        b: 'Schedule generation',
        c: 'Conceptual tasks',
        e: 'Email drafts',
        mmr: 300,
        tags: ['Cost & Model Selection', 'Right-Sizing'],
        explanation: 'A 2025 study of eleven models on ten occupational tasks found smaller models such as Gemma-3 and Phi-4 strong on most tasks, while conceptual tasks challenged most models and aggregation and transformation tasks went best. Route by task type, not by habit.'
    },
    {
        setup: 'You plan to put as many samples as possible into each batched prompt to save cost.',
        question: 'What did a 2023 study find limits batching gains?',
        a: 'Nothing, since savings grow without limit',
        b: 'Only the provider\'s rate limit',
        c: 'The batch size and the task complexity',
        e: 'Only the length of each sample',
        mmr: 300,
        tags: ['Cost & Model Selection', 'Batch Prompting'],
        explanation: 'A 2023 study of batch prompting on Codex, GPT-3.5 and GPT-4 cut token and time cost by up to five times, and found that the number of samples in each batch and the complexity of the task both affect accuracy. Tune the batch size per task.'
    },
    {
        setup: 'You want to put short requests first, using each request\'s prompt features to guess its output length.',
        question: 'What did a public serving trace find about such guesses?',
        a: 'They were accurate within a few tokens',
        b: 'They worked well for every model size',
        c: 'They predicted output length poorly',
        e: 'They mattered only on short prompts',
        mmr: 300,
        tags: ['Latency & Streaming', 'Length Prediction'],
        explanation: 'A 2025 to 2026 trace of 337,000 requests to Apertus models found that observable input features were weak predictors of output length, which makes size-aware scheduling at arrival hard. Other work treats length as a distribution rather than a point estimate.'
    },
    {
        setup: 'Your team plans to stream tokens even faster, since faster streaming should always feel better.',
        question: 'What did a 2026 pacing study find for programming tasks?',
        a: 'Faster streaming always cut frustration',
        b: 'Pacing made no measurable difference',
        c: 'Reader-paced delivery cut frustration',
        e: 'Users preferred waiting for the full text',
        mmr: 300,
        tags: ['Latency & Streaming', 'Token Pacing'],
        explanation: 'A controlled 2026 study with 24 participants on programming tasks found that delivering text in structured units paced to the reader reduced frustration against standard streaming. Unpredictable bursts disrupt reading.'
    },
    {
        setup: 'Your reasoning model writes 10,000-token chains before answering, and users wait a long time.',
        question: 'How does latency grow as such chains get longer?',
        a: 'It stays flat after the first token',
        b: 'It grows only with the prompt length',
        c: 'It grows linearly with chain length',
        e: 'It shrinks as the model warms up',
        mmr: 300,
        tags: ['Latency & Streaming', 'Reasoning Latency'],
        explanation: 'Decoding writes one token at a time, so latency grows linearly with the length of the reasoning chain, as a 2025 compression study on Qwen2.5-14B noted for chains over 10,000 tokens. Compressing the chain by 40 percent cost under 0.4 percent accuracy on GSM8K there.'
    },
    {
        setup: 'A third-party gateway resells access to a named model at a discount, and every call returns HTTP 200.',
        question: 'What did a ten-gateway study find behind such codes?',
        a: 'Exactly the model and price announced',
        b: 'Errors that always surfaced as HTTP 500',
        c: 'Silent model swaps and truncated output',
        e: 'Failures only on streaming requests',
        mmr: 300,
        tags: ['Failures & Maintenance', 'API Gateways'],
        explanation: 'A 2026 measurement of ten commercial gateways found silent model substitution, truncated output and deviations from announced pricing, and a failure catalog found the most severe gateway failures return HTTP 200. Verify the model you receive.'
    },
    {
        setup: 'Your clients share a quota and retry with plain backoff. You consider an adaptive client-side retry scheduler.',
        question: 'How far did adaptive scheduling cut HTTP 429 errors?',
        a: 'By about 5 percent',
        b: 'Not at all, since quotas are fixed',
        c: 'By up to about 97 percent',
        e: 'By half, at triple the latency',
        mmr: 300,
        tags: ['Failures & Maintenance', 'Retry Strategy'],
        explanation: 'A 2025 emulation with real-world traces and up to 100 clients found adaptive client-side retry scheduling, which infers congestion from minimal feedback, cut HTTP 429 errors by up to 97.3 percent against exponential backoff, with a modest rise in completion time.'
    },
    {
        setup: 'Two providers retire models: one gives a year of notice, the other about two months.',
        question: 'How did notice length relate to late migration?',
        a: 'It made no difference to late migration',
        b: 'Longer notice led to more late migration',
        c: 'Longer notice sharply cut late migration',
        e: 'Only popular repositories migrated in time',
        mmr: 300,
        tags: ['Failures & Maintenance', 'Deprecation Notice'],
        explanation: 'A 2024 to 2026 study of migrations off retired models found 89 percent committed after shutdown under Anthropic\'s 60 to 114 days of notice against 13 percent under OpenAI\'s one-year notice. Repository popularity and a provider-abstraction layer did not change the share.'
    },
    {
        setup: 'Your tool-using model must either act or answer, with no option to wait or ask.',
        question: 'What did a 2024 study add to reduce tool hallucination?',
        a: 'A larger catalog of tools',
        b: 'A higher sampling temperature',
        c: 'Actions to defer or ask',
        e: 'Longer descriptions for each tool',
        mmr: 300,
        tags: ['Tool Calling & Selection', 'Clarifying Actions'],
        explanation: 'A 2024 study expanded the tool-use action space with indecisive actions so that a model could defer a call, seek clarification or adjust its tool choice, which reduced tool hallucinations and improved task reliability and efficiency.'
    },
    {
        setup: 'Your agent must combine several tools in one step, which JSON tool calls make awkward.',
        question: 'Why did code actions do better in a 2024 study?',
        a: 'They need no sandbox',
        b: 'They avoid all tool errors',
        c: 'Code composes several tools at once',
        e: 'Code runs faster than JSON',
        mmr: 300,
        tags: ['Tool Calling & Selection', 'Code Actions'],
        explanation: 'A 2024 study of 17 LLMs found executable code actions raised success by up to 20 percent over JSON or text formats, partly because code can compose several tools and revise earlier actions. Running generated code still needs a sandbox.'
    },
    {
        setup: 'Your local 7B function-calling layer keeps 100 percent schema adherence at temperature 0.',
        question: 'What did a 2026 study find the trade-off was?',
        a: 'Lower correctness than the plain code',
        b: 'A larger codebase to maintain',
        c: '100 to 1,600 times the latency',
        e: 'Frequent invalid arguments in calls',
        mmr: 300,
        tags: ['Tool Calling & Selection', 'Function Calling Cost'],
        explanation: 'A 2026 controlled study on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B found function calling added 200 to 800 ms, 100 to 1,600 times the latency of deterministic code, while the codebase shrank by about a third. The cost was latency, not correctness.'
    },
    {
        setup: 'You count on constrained decoding to fix your small model\'s multi-step function calls.',
        question: 'Where did a 2026 study find constrained decoding\'s reach ends?',
        a: 'At type coercion errors',
        b: 'At missing JSON braces',
        c: 'Where schema conformance ends',
        e: 'At keys outside the schema',
        mmr: 300,
        tags: ['Structured Output & Schemas', 'Constrained Decoding'],
        explanation: 'A 2026 study of 0.6B to 4B models found constrained decoding eliminated all structural failures and rescued type-coercion errors, while instruction-semantic failures such as multi-step function calling resisted it. Its reach ends exactly where schema conformance ends.'
    },
    {
        setup: 'You must choose a structured-generation engine for a high-throughput JSON service.',
        question: 'What did 2024 and 2025 engine studies find about overhead?',
        a: 'All engines add the same overhead',
        b: 'Overhead always exceeds 3 times',
        c: 'Engines differ, some near zero',
        e: 'Overhead depends only on model size',
        mmr: 300,
        tags: ['Structured Output & Schemas', 'Decoding Overhead'],
        explanation: 'A 2024 grammar engine reported up to 100 times faster grammar execution and near-zero overhead in end-to-end serving, and a 2025 engine cut time per output token by up to 40 percent. Unoptimized local setups measured 3.6 to 8.2 times the latency in 2026.'
    },
    {
        setup: 'Your schema has ambiguous field names that made sense to the developers who wrote it.',
        question: 'How fast did rewriting it cut extraction errors in 2025?',
        a: 'Not at all, even after many retries',
        b: 'By half after ten retries',
        c: 'By 92 percent within the first retry',
        e: 'Only after fine-tuning the model',
        mmr: 300,
        tags: ['Structured Output & Schemas', 'Schema Design'],
        explanation: 'A 2025 industry study treated JSON schemas as a contract the model reads, rewrote them for model consumption and cut extraction errors by 92 percent within the first retry, with up to 64.7 percent better accuracy on one dataset.'
    },
    {
        setup: 'Your agent workflow knows which agent runs next, but the cache evicts by least recent use.',
        question: 'What did schedule-aware eviction give in 2025?',
        a: 'No speedup over LRU eviction',
        b: 'A slowdown from extra bookkeeping',
        c: 'Up to 2.19 times speedup',
        e: 'Gains only for single workflows',
        mmr: 300,
        tags: ['Caching & Reuse', 'Cache Eviction'],
        explanation: 'A 2025 study abstracted the agent schedule as a step graph and evicted cache entries by how soon each agent would run, with background prefetching. It gave up to 1.83 times speedup for single workflows and 2.19 times with many concurrent workflows.'
    },
    {
        setup: 'Repeated requests share a solution structure but differ in output schema and numeric constants.',
        question: 'What share took the reuse-only path in a 2026 benchmark?',
        a: 'About 10 percent',
        b: 'About 40 percent',
        c: 'About 80 percent',
        e: 'All of them',
        mmr: 300,
        tags: ['Caching & Reuse', 'Step Reuse'],
        explanation: 'In a 2026 micro-benchmark on math and JSON variants, 79.7 percent of requests took the reuse-only path, 5.4 percent needed patching and 14.9 percent skipped reuse, while mean latency fell from 2.13 to 0.67 seconds.'
    },
    {
        setup: 'Your chat cache must answer follow-up questions whose meaning depends on earlier turns.',
        question: 'How much faster were context-aware cache hits than model calls?',
        a: 'About the same speed',
        b: 'About twice as fast',
        c: 'About ten times faster',
        e: 'About a thousand times faster',
        mmr: 300,
        tags: ['Caching & Reuse', 'Multi-Turn Caching'],
        explanation: 'A 2025 context-aware cache for multi-turn dialogue matched on the current query and the conversation history, improved precision and recall, and served cached responses with about 10 times lower latency than calling the LLM.'
    },
    {
        setup: 'Your cascade must adapt when you add or remove models from its pool.',
        question: 'What did a 2026 cluster-then-escalate cascade need to adapt?',
        a: 'A full retraining for each change',
        b: 'Human preference labels',
        c: 'Only labels of task correctness',
        e: 'A manual threshold per model',
        mmr: 300,
        tags: ['Cost & Model Selection', 'Cascades'],
        explanation: 'A 2026 two-stage cascade clustered queries, assigned each cluster its most cost-effective model and escalated low-quality outputs. It needed only task-correctness labels, adapted to changes in the model pool without manual reconfiguration, and kept 97 to 99 percent of the strongest model\'s accuracy.'
    },
    {
        setup: 'You plan to squeeze the last two points of accuracy by moving to a much larger model.',
        question: 'What did a 2026 efficiency study find those points cost?',
        a: 'About the same as earlier gains',
        b: 'Less energy than earlier gains',
        c: 'Orders of magnitude more energy',
        e: 'No extra energy at all',
        mmr: 300,
        tags: ['Cost & Model Selection', 'Efficiency Frontier'],
        explanation: 'A 2026 study of more than 70 small models found the efficiency landscape formed a Pareto frontier: initial increases in energy bought large gains, while the last percentage points of performance needed orders of magnitude more energy.'
    },
    {
        setup: 'You want to pick a model per request without calling every model first.',
        question: 'What did a 2024 study predict to make that choice?',
        a: 'The user\'s monthly budget alone',
        b: 'The length of the prompt alone',
        c: 'The output quality of each model',
        e: 'The provider\'s current server load',
        mmr: 300,
        tags: ['Cost & Model Selection', 'Model Selection'],
        explanation: 'A 2024 study predicted each LLM\'s output quality without invoking it, then chose models by an optimization over quality, cost and latency, and also trimmed tokens in a quality-aware way. Costs fell 40 to 90 percent while quality rose 4 to 7 percent.'
    },
    {
        setup: 'Your scheduler uses a single predicted output length for each request.',
        question: 'Why did a 2026 study reject a point estimate?',
        a: 'Lengths are fixed by the prompt',
        b: 'Lengths are identical across requests',
        c: 'Lengths are stochastic and heavy-tailed',
        e: 'Lengths depend only on temperature',
        mmr: 300,
        tags: ['Latency & Streaming', 'Output Distribution'],
        explanation: 'A 2026 study argued that output length is uncertain by nature, set by when the end token is sampled, and found it heavy-tailed and well fitted by a log-t distribution. A tail-aware score cut per-token latency 2.31 times against point-estimate scheduling.'
    },
    {
        setup: 'You let your agent call a tool as soon as it has enough of the instruction to guess the tool.',
        question: 'What did a 2026 study gate early calls on?',
        a: 'The user\'s current typing speed',
        b: 'A fixed time delay per call',
        c: 'A complete and stable tool state',
        e: 'The model\'s sampling temperature',
        mmr: 300,
        tags: ['Latency & Streaming', 'Early Invocation'],
        explanation: 'A 2026 study separated tool planning from tool execution and committed a call only when a discriminator judged the tool state complete and stable, with known arguments and no missing ones. That improved accuracy and reliability over incremental baselines.'
    },
    {
        setup: 'Your Mixture-of-Agents pipeline improves answers but adds a long wait before the first token.',
        question: 'How much did staircase streaming cut time to first token?',
        a: 'By about 5 percent only',
        b: 'By about 30 percent',
        c: 'By up to 93 percent',
        e: 'It did not change at all',
        mmr: 300,
        tags: ['Latency & Streaming', 'Pipeline Streaming'],
        explanation: 'A 2025 study began generating the final response as soon as partial outputs arrived from earlier stages, which cut time to first token by up to 93 percent while keeping response quality.'
    },
    {
        setup: 'Your team assumes LLM API questions are as easy to get answered as other programming questions.',
        question: 'How hard were LLM API forum questions in 2024?',
        a: 'Easier than most other topics',
        b: 'About the same as other topics',
        c: 'Hard, with many left unresolved',
        e: 'Unanswerable in every case',
        mmr: 300,
        tags: ['Failures & Maintenance', 'Developer Support'],
        explanation: 'A 2024 study of 29,057 OpenAI developer forum questions rated LLM API questions as hard, and a study of Stack Overflow found 79.03 percent of LLM questions without an accepted resolution, far more than in established fields.'
    },
    {
        setup: 'You look for the main source of LLM-specific technical debt inside OpenAI integrations.',
        question: 'What did a 2025 study find was the leading source?',
        a: 'Hard-coded API keys',
        b: 'Missing unit tests',
        c: 'Prompt configuration',
        e: 'Outdated SDK versions',
        mmr: 300,
        tags: ['Failures & Maintenance', 'Technical Debt'],
        explanation: 'A 2025 study of 93,142 Python files found OpenAI integrations held 54.49 percent of LLM-specific self-admitted technical debt, with prompt configuration the leading source.'
    },
    {
        setup: 'Your fallback provider has a strict rate limit, and many clients fail over to it at once.',
        question: 'What did a 2026 failover study say retries need?',
        a: 'Immediate retries with no delay',
        b: 'One retry per client, then give up',
        c: 'Asynchronous backoff with jitter',
        e: 'Retries only after a full minute',
        mmr: 300,
        tags: ['Failures & Maintenance', 'Failover'],
        explanation: 'A 2026 benchmark of 750 failover events found that asynchronous exponential backoff with jitter is needed to prevent cascading retry storms against strict-limit fallback APIs, and that forwarding history preserved 99.2 percent of conversational context.'
    },
];
exports.default = llmApisSeniorQuestions;
