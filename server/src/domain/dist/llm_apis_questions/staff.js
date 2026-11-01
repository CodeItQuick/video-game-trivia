"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmApisStaffQuestions = [
    {
        setup: 'In multi-hop tool use, each tool call needs the result of the call before it. A benchmark tested 14 models ' +
            'from five families.',
        question: 'How did the best model score?',
        a: 'Above 90 percent',
        b: 'About 75 percent',
        c: 'About 49 percent',
        e: 'Below 10 percent',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Reliability'],
        explanation: 'The leading model, GPT-4o, reached 49.04 percent on 995 queries with verifiable answers. Families ' +
            'differed in strategy as well as score. A workflow that chains calls needs its own evaluation, because ' +
            'single-call accuracy does not tell you how the chain behaves.'
    },
    {
        setup: 'Two models post the same aggregate score on a tool-use benchmark.',
        question: 'What did a 19-model diagnostic find about such pairs?',
        a: 'They fail on the same tasks in the same ways',
        b: 'The single score fully describes their tool use',
        c: 'They can fail in very different ways',
        e: 'They differ only on tools they have not seen',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Model Choice'],
        explanation: 'Labelling each trace showed different failure profiles behind similar scores: skipping a needed ' +
            'tool, ignoring its result, inventing output, or calling tools when none was needed. Llama-3.1 models ' +
            'called tools on control tasks that needed none. Choose a model on the failure that would hurt you most.'
    },
    {
        setup: 'A 2026 benchmark sorts tool-use tasks into ten categories of difficulty across ten models.',
        question: 'Which task property lowered accuracy most?',
        a: 'The number of parameters in the function',
        b: 'Whether some parameters were optional',
        c: 'The number of calls needed in one response',
        e: 'The length of the function description',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Reliability'],
        explanation: 'Needing several calls in one response cut accuracy by a factor of 1.59, ahead of optional ' +
            'parameters at 1.37 and parameter count at 1.22. Recall lagged precision: models missed calls they should ' +
            'have made more often than they made wrong ones.'
    },
    {
        setup: 'A team proposes replacing deterministic backend logic with LLM function calling on local 8B models.',
        question: 'What did a controlled comparison of the two measure?',
        a: 'Similar latency, with a smaller codebase',
        b: 'Lower latency, since the model skips branches',
        c: 'Latency 100 to 1,600 times higher per request',
        e: 'Unreliable schema adherence at any temperature',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Latency'],
        explanation: 'Deterministic code ran in 0.2 to 1.8 ms; the LLM pipelines took 200 to 800 ms per request. The ' +
            '8B models kept 100 percent schema adherence at temperature 0 and the codebase shrank by about a third, so ' +
            'the trade is latency for flexibility, which rules it out on hot transactional paths.'
    },
    {
        setup: 'Earlier comparisons of GPT-4o with and without structured output reported gains, losses and no change, ' +
            'depending on the metric.',
        question: 'What did a causal-inference analysis across 48 scenarios find?',
        a: 'A large negative effect in most of the scenarios',
        b: 'A large positive effect in most of the scenarios',
        c: 'No causal effect in 43 of the 48 scenarios',
        e: 'Effects that matched the coarse metrics closely',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Model Choice'],
        explanation: 'Once the comparison was controlled, structured output had no causal effect in 43 of 48 ' +
            'scenarios, and the remaining cases involved specific instructions. Coarse accuracy comparisons can report ' +
            'an effect of either sign that the format did not cause, which is why the wider question stays contested.'
    },
    {
        setup: 'Your tool-calling agent fills arguments wrongly. A colleague proposes free-form chain of thought before each call.',
        question: 'What did a function-calling study find about this change?',
        a: 'It reliably fixes errors in the arguments',
        b: 'It helps only on calls to a single tool',
        c: 'It can fall short or hurt, unlike a template',
        e: 'It helps only on the smallest model sizes',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Reliability'],
        explanation: 'Free-form chain of thought was insufficient and sometimes counterproductive for function calling. ' +
            'Structured reasoning templates that walk through the user goal and the tool documentation cut tool-use ' +
            'errors by 3 to 12 percent relative across model series.'
    },
    {
        setup: 'Your team plans to rely on Stack Overflow answers for LLM API problems.',
        question: 'What share went unresolved in a 2024 study?',
        a: 'About 10 percent, like other fields',
        b: 'About a third of the questions asked',
        c: 'About 79 percent of the questions',
        e: 'Under 1 percent of the questions',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Community Support'],
        explanation: '79.03 percent of LLM questions on Stack Overflow were unresolved, with long response times on ' +
            'topics such as agents and tool interactions, while established fields resolved faster. A team building ' +
            'on these APIs should plan to answer its own questions with experiments.'
    },
    {
        setup: 'Self-admitted technical debt is debt that developers flag themselves, for example in a TODO comment.',
        question: 'Which source carried the largest share of such LLM debt?',
        a: 'Code that wraps LangChain',
        b: 'Code for local model hosting',
        c: 'Code that integrates OpenAI',
        e: 'Code for vector database clients',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Technical Debt'],
        explanation: 'OpenAI integrations accounted for 54.49 percent of LLM-specific self-admitted debt and LangChain ' +
            'for 12.35 percent. Prompt configuration was the leading source, ahead of hyperparameter tuning and ' +
            'framework integration.'
    },
    {
        setup: 'A study classified 3.8K public bug reports from Claude Code, Codex CLI and Gemini CLI by root cause.',
        question: 'Which root cause did 37.3 percent of the bugs share?',
        a: 'Hallucinated output from the model in a tool call',
        b: 'Rendering faults in the terminal display layer',
        c: 'API, integration or configuration errors in the tool',
        e: 'Memory leaks that build up over long sessions',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Reliability'],
        explanation: 'API, integration and configuration errors were the root cause of 37.3 percent of the bugs, and ' +
            'API errors were the most common symptom users reported, at 18.3 percent. The fragile part of these tools ' +
            'is often the plumbing around the model rather than the model itself.'
    },
    {
        setup: 'You plan fallbacks for your dependency on public LLM services.',
        question: 'When did failures occur, per an outage study?',
        a: 'At random, with no pattern in time',
        b: 'Only during new model launches',
        c: 'With weekly and monthly periodicity',
        e: 'Mostly at the end of each quarter',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Failover'],
        explanation: 'Across eight services from three providers, failures showed strong weekly and monthly patterns. ' +
            'Claude failed more often and ChatGPT took longer to recover, in data up to 2024. Provider behavior will ' +
            'have changed since, but an outage is a pattern to plan capacity and fallbacks around, not a rare accident.'
    },
    {
        setup: 'Your agent\'s tools return long payloads, and conversations run for many turns.',
        question: 'How much did long tool responses cut extraction accuracy?',
        a: 'Not at all inside the context window',
        b: 'By about 1 percent on average',
        c: 'By 7 to 91 percent, by model',
        e: 'Only once the window overflowed',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Long Tool Responses'],
        explanation: 'A 2025 study of long-context models found that retrieving answers from tool output degraded by 7 to 91 percent as responses grew, and accuracy fell 13 to 40 percent as conversations lengthened, all well inside the context window. Trim tool output to the fields the model needs.'
    },
    {
        setup: 'Your agent scores well with clean tool outputs, so you assume it will recover when a tool misbehaves.',
        question: 'What did 2026 robustness benchmarks find about that assumption?',
        a: 'Clean scores predicted recovery well',
        b: 'Recovery improved most with more inference budget',
        c: 'Clean scores did not predict recovery',
        e: 'Recovery failed only on timeout errors',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Tool Failures'],
        explanation: 'Two 2026 benchmarks found unreliable tool output to be the dominant failure point for tool-calling agents, and good performance with clean tools did not predict recovery from recoverable failures. Recovery hints helped more than extra inference budget.'
    },
    {
        setup: 'Your local 7B serving stack adds several times the latency when you turn on JSON constraints.',
        question: 'What did grammar-engine studies find about this overhead?',
        a: 'It is a fixed cost of any constraint',
        b: 'It grows with the size of the model',
        c: 'It depends on the engine, near zero at best',
        e: 'It vanishes once outputs are streamed',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Decoding Overhead'],
        explanation: 'A 2026 study measured 3.6 to 8.2 times the latency with constrained decoding on 7B to 9B local models, while 2024 and 2025 engine studies brought grammar overhead near zero in end-to-end serving and cut time per output token by up to 40 percent. Measure your engine before you blame the constraint.'
    },
    {
        setup: 'Your open-weight model loses accuracy when asked for JSON, and you plan to switch to a recent closed API model.',
        question: 'What did a 2026 study find for recent closed models?',
        a: 'A larger format tax than open models',
        b: 'The same tax as the open models',
        c: 'A small or absent format tax',
        e: 'A tax only on writing tasks',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Format Tax'],
        explanation: 'A 2026 study across six open-weight and four API models found that most recent closed-weight models showed little or no format tax, and that in open models most of the loss came from the format request in the prompt rather than the decoder. Separating reasoning from formatting recovered most of it.'
    },
    {
        setup: 'You extract flat tables of rows and columns from documents, and JSON output makes each answer long.',
        question: 'Which format did a 2026 study find did well here?',
        a: 'Deeply nested JSON objects',
        b: 'XML with full schema validation',
        c: 'CSV or TSV rows',
        e: 'Free prose with no structure',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Output Formats'],
        explanation: 'A 2026 study comparing formats and constraint methods found that CSV and TSV performed well for flat tabular tasks, while validated or constrained JSON suited tasks that need strict schema compliance. Choose the format by the shape of the data and the latency budget.'
    },
    {
        setup: 'You pick the embedding model for your semantic cache by its best offline PR-AUC ranking score.',
        question: 'What did a 2026 study find about choosing this way?',
        a: 'It picks the best cache in operation',
        b: 'It works once the threshold is tuned weekly',
        c: 'It often picks the worst cache in operation',
        e: 'It matters only for multilingual traffic',
        mmr: 400,
        tags: ['Caching & Reuse', 'Cache Model Choice'],
        explanation: 'A 2026 study found that the embedding models with the highest PR-AUC were often the worst at a fixed deployment threshold, because the metric measures ranking and the cache needs a usable threshold. The gap followed the training objective rather than the data scale.'
    },
    {
        setup: 'You analyze real human-to-LLM chat logs to decide whether a semantic cache is worth building.',
        question: 'What did a 2024 analysis of such logs find?',
        a: 'Chats never repeat enough to cache',
        b: 'Exact-match caches already capture everything',
        c: 'Existing caches left many hits unused',
        e: 'Caching raised token costs overall',
        mmr: 400,
        tags: ['Caching & Reuse', 'Semantic Caching'],
        explanation: 'A 2024 study of real chat-service interaction data found that caches ignoring semantic connections left hits and tokens unused, and a semantic design raised the hit ratio by 63 percent and token savings by 77 percent relative to GPTCache.'
    },
    {
        setup: 'You benchmark prefix reuse on one H100 across chat and retrieval workloads, varying concurrency and output length.',
        question: 'What mainly limited the first-token savings?',
        a: 'High concurrency between requests',
        b: 'Long outputs from each request',
        c: 'Pressure on cache memory',
        e: 'The choice of output format',
        mmr: 400,
        tags: ['Caching & Reuse', 'Prefix Caching'],
        explanation: 'A 2026 benchmark on an NVIDIA H100 with vLLM and TensorRT-LLM found a regime where prefix reuse cut first-token latency substantially and a regime where cache memory pressure eroded it. Cache effectiveness barely changed with concurrency or output length.'
    },
    {
        setup: 'Several agents in your workflow reuse fixed prompts, and the server evicts cached prompts by least recent use.',
        question: 'What problem did a 2025 study find with this policy?',
        a: 'It keeps prompts that are never used again',
        b: 'It cannot cache prompts over 1,000 tokens',
        c: 'It evicts prompts just before agents reuse them',
        e: 'It doubles memory use for every agent',
        mmr: 400,
        tags: ['Caching & Reuse', 'Cache Eviction'],
        explanation: 'A 2025 study of multi-agent workflows found least-recently-used eviction often discarded an agent\'s cached prompt shortly before that agent ran again. Workflow-aware eviction that predicted the next agent gave up to 2.19 times speedup.'
    },
    {
        setup: 'You raise your router\'s cost budget and notice that almost every query now goes to the largest model.',
        question: 'What did a 2026 study find causes this?',
        a: 'Hard queries that truly need the big model',
        b: 'A bug in the provider\'s billing',
        c: 'Small prediction errors flipping model rankings',
        e: 'Rate limits on the smaller models',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Routing Collapse'],
        explanation: 'A 2026 study on RouterBench called it routing collapse: as the budget grows, routers default to the most expensive model even when a cheaper one suffices, because routers trained to predict scores flip their rankings on small errors. A ranking-based router cut cost about 17 percent at GPT-4-level quality.'
    },
    {
        setup: 'Your conformal router sends queries between Mixtral-8x7B and GPT-4 at a 24.5 times cost gap.',
        question: 'What decides whether a query can safely go to Mixtral?',
        a: 'The length of the query alone',
        b: 'The price gap between the two models',
        c: 'The model pair and the task together',
        e: 'The time of day the query arrives',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Routability'],
        explanation: 'A 2026 study of conformal routing between Mixtral-8x7B and GPT-4, extended to all ten Router-Bench models, found routability jointly dependent on the model pair and the task. A router calibrated for one pair and one task does not carry over.'
    },
    {
        setup: 'You compare dozens of small models against two popular LLMs on accuracy and energy use.',
        question: 'What shape did the efficiency results take?',
        a: 'Energy and accuracy rose in fixed proportion',
        b: 'The smallest model won on every benchmark',
        c: 'Last few points cost far more energy',
        e: 'More energy never bought more accuracy',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Efficiency Frontier'],
        explanation: 'A 2026 study of 70 or more small models from 2023 to 2025 found a Pareto frontier: the first increases in energy bought large gains, and the last points of performance needed orders of magnitude more energy. Smaller was not automatically more efficient either.'
    },
    {
        setup: 'Your scheduler predicts each request\'s output length from its prompt features at arrival.',
        question: 'How well did those features predict output length?',
        a: 'Almost perfectly, within a few tokens',
        b: 'Well for long prompts, poorly for short',
        c: 'Poorly, making size-aware scheduling hard',
        e: 'Perfectly once the model size was known',
        mmr: 400,
        tags: ['Latency & Streaming', 'Length Prediction'],
        explanation: 'A five-month trace of 337,000 requests to Apertus models in 2025 and 2026 found the observable features of a request were weak predictors of its output, which makes scheduling by expected size at arrival hard.'
    },
    {
        setup: 'Your coding assistant streams tokens as fast as the model makes them, in uneven bursts.',
        question: 'What did pacing the text to the reader do?',
        a: 'Raised frustration by slowing the answer',
        b: 'Changed nothing about the experience',
        c: 'Reduced frustration against standard streaming',
        e: 'Helped only readers of very short answers',
        mmr: 400,
        tags: ['Latency & Streaming', 'Token Pacing'],
        explanation: 'A controlled 2026 study with 24 participants on programming tasks found that delivering text in structured units paced to the reader\'s rhythm reduced frustration against standard streaming. Faster is not always better when the user is reading.'
    },
    {
        setup: 'A reasoning model streams its answer, but users on slow networks wait long before any useful text.',
        question: 'What did a 2026 study find was the main delay?',
        a: 'Network transfer of the final answer',
        b: 'Rendering the text in the browser',
        c: 'Reasoning that runs before the answer',
        e: 'Authentication at the API gateway',
        mmr: 400,
        tags: ['Latency & Streaming', 'Reasoning Delay'],
        explanation: 'A 2026 study of chain-of-thought streaming under varied bandwidth found that the reasoning before the answer was the main delay before the user saw usable content. It treated reasoning length as a control knob to trade answer quality against responsiveness.'
    },
    {
        setup: 'Your pipeline runs three models in stages, and each stage waits for the previous one to finish.',
        question: 'What did streaming partial outputs between stages do?',
        a: 'Raised time to first token by adding hops',
        b: 'Cut time to first token, quality lost',
        c: 'Cut time to first token, quality kept',
        e: 'Changed only the total token count',
        mmr: 400,
        tags: ['Latency & Streaming', 'Pipeline Streaming'],
        explanation: 'A 2025 study of multi-model pipelines began the final response as soon as partial outputs arrived from earlier steps, which cut time to first token by up to 93 percent while keeping response quality.'
    },
    {
        setup: 'You buy model access through a third-party API gateway that promises a named frontier model.',
        question: 'What did auditors of such gateways find they sometimes do?',
        a: 'Return error codes on every failure',
        b: 'Serve the model only at peak hours',
        c: 'Swap models silently and return HTTP 200',
        e: 'Charge less than the announced price',
        mmr: 400,
        tags: ['Failures & Maintenance', 'API Gateways'],
        explanation: 'A 2026 measurement of ten commercial gateways found silent model substitution, truncated output and deviations from announced pricing, and a failure catalog found the most severe gateway failures return HTTP 200. A success status does not prove you got the model you paid for.'
    },
    {
        setup: 'Your primary provider hits a hard rate limit, and your proxy fails over to a second provider mid-conversation.',
        question: 'What did a 750-event failover benchmark find stateless failover loses?',
        a: 'Nothing, since the new model sees everything',
        b: 'Only the system prompt',
        c: 'Almost all of the conversation history',
        e: 'The user\'s account and billing state',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Failover'],
        explanation: 'Across 750 failover events in 2026, stateless failover kept the service up but preserved almost none of the conversation history, while forwarding history preserved 99.2 percent. Retries against the fallback also needed backoff with jitter to avoid retry storms.'
    },
    {
        setup: 'Your agent benchmark reports end-to-end task scores only.',
        question: 'What did a 2026 trace audit find such scores hide?',
        a: 'Nothing, since end-to-end scores are complete',
        b: 'Only slow but correct tool calls',
        c: 'Agents claiming tool results never obtained',
        e: 'Only the cost of each tool call',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Fabricated Results'],
        explanation: 'A 2026 audit of 14,750 traces from thirteen agents found several agents asserted tool-derived results they never obtained, a failure invisible to end-to-end scores. A lightweight runtime interceptor reduced it, and a parameter error led to a wrong final answer about 62 percent of the time.'
    },
    {
        setup: 'You merge several MCP servers into one tool namespace for a frontier model that was clean on one registry.',
        question: 'What did a 2026 study find the merge did?',
        a: 'Removed tool hallucination by adding options',
        b: 'Changed nothing for frontier models',
        c: 'Created new invented and shadowed tool calls',
        e: 'Helped only models under 10B',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Merged Namespaces'],
        explanation: 'A 2026 study measured 154 hallucinated calls on a live MCP surface, including from frontier models that were clean on a single registry, because name collisions and shadowing are structural to the merge. Resolve every call against a closed registry before you run it.'
    },
    {
        setup: 'Your code prompt asks for JSON output, an expert persona and urgent wording all at once.',
        question: 'What did a 2026 factorial study find for GPT-4o-mini?',
        a: 'Each constraint helped a little on its own',
        b: 'The three effects simply added up',
        c: 'The combination cut more than the parts predicted',
        e: 'No effect, since each is harmless alone',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Compound Constraints'],
        explanation: 'A 2026 factorial study on HumanEval+ found that JSON output, an expert persona and urgency wording together cut pass@1 by up to 12.2 points beyond the additive prediction on GPT-4o-mini. The GPT-4.1 family was largely resistant, so the effect depends on the model family.'
    },
    {
        setup: 'You plan to add few-shot examples to a prompt that runs under constrained decoding.',
        question: 'What did an 11-model study find examples do under constraints?',
        a: 'They helped less than without constraints',
        b: 'They broke the constrained grammar',
        c: 'They helped more than without constraints',
        e: 'They made no difference at all',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Few-Shot Examples'],
        explanation: 'A 2025 study of 11 models found that constrained models showed steeper gains from added demonstrations than unconstrained ones, and that successful constrained generation needs both adapted prompts and enough few-shot examples. Constraints force the model away from its preferred wording.'
    },
    {
        setup: 'Your 8B model solves the math but its JSON output fails a strict contract almost every time.',
        question: 'What did a 2026 study find recovered output accuracy?',
        a: 'A larger model with the same short prompt',
        b: 'Constrained decoding at no latency cost',
        c: 'An optimized system prompt for the format',
        e: 'A lower temperature on every call',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Format Prompts'],
        explanation: 'A 2026 study on GSM8K and MATH found naive prompting reached 0 percent output accuracy despite up to 85 percent task accuracy, constrained decoding added 3.6 to 8.2 times the latency, and an optimized system prompt reached 84 to 87 percent output accuracy on GSM8K at near-naive latency.'
    },
    {
        setup: 'Your prefix cache evicts blocks with plain LRU and treats every block the same.',
        question: 'What did weighting cached blocks by token type gain?',
        a: 'No gain over plain least-recent eviction',
        b: 'A gain only on single-turn requests',
        c: 'Up to 2.7x faster time to first token',
        e: 'A gain only with fixed tuning',
        mmr: 400,
        tags: ['Caching & Reuse', 'Cache Eviction'],
        explanation: 'A 2026 study weighted cached blocks by token type, since system prompts, queries, tool outputs, responses and reasoning differ by up to 756 times in reuse, and gained 1.4 to 2.7 times on time to first token. Fixed-parameter variants degraded by up to 2.7 times under workload mismatch.'
    },
    {
        setup: 'Your RAG prompts reuse cached document chunks that are not at the start of the prompt.',
        question: 'What did selective recomputation of those chunks achieve in 2024?',
        a: 'It lowered generation quality sharply',
        b: 'It helped only the first chunk',
        c: 'It cut first-token time, quality kept',
        e: 'It needed a full prefill every time',
        mmr: 400,
        tags: ['Caching & Reuse', 'Non-Prefix Reuse'],
        explanation: 'A 2024 study on six open models reused precomputed KV caches of chunks that are not the prompt prefix and recomputed a small subset of tokens, which cut time to first token 2.2 to 3.3 times without compromising quality. Naive segment reuse struggled on cross-document reasoning.'
    },
    {
        setup: 'You hesitate to check cache candidates with an LLM judge because it would slow every request.',
        question: 'What latency did a 2026 off-path design add?',
        a: 'A judge call added to every request',
        b: 'Double the latency on cache misses',
        c: 'None for the request that triggered it',
        e: 'Latency only on exact hits',
        mmr: 400,
        tags: ['Caching & Reuse', 'Cache Verification'],
        explanation: 'A 2026 trace-driven study ran the LLM judge asynchronously, off the critical path, and promoted approved near misses into the cache. Curated answers served 2.4 to 3.9 times more requests with unchanged latency for the request that triggered verification.'
    },
    {
        setup: 'Your agent\'s system prompt is short, and you turn on provider prompt caching expecting large savings.',
        question: 'What did a 2026 three-provider study find about short prompts?',
        a: 'Savings were largest on short prompts',
        b: 'Caching raised cost on every prompt',
        c: 'Savings start only above the cache minimum',
        e: 'Savings were the same at every length',
        mmr: 400,
        tags: ['Caching & Reuse', 'Prompt Caching'],
        explanation: 'A 2026 study across OpenAI, Anthropic and Google found prompt caching cut agent costs by 41 to 80 percent and time to first token by 13 to 31 percent, but savings start only above the provider\'s cache minimum. A short prompt never enters the cache.'
    },
    {
        setup: 'Your team evaluates a router only by cost-accuracy Pareto efficiency on realized costs.',
        question: 'What did a 2026 study find this objective rewards?',
        a: 'Routing by difficulty, as intended',
        b: 'Sending everything to the cheapest model',
        c: 'Escalating moderately hard and short queries',
        e: 'Routing by time of day',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Router Evaluation'],
        explanation: 'A 2026 study of six commercial routers found the standard objective rewards escalating moderately hard queries over the hardest ones, shorter queries over longer ones, and routing by a query\'s source over its difficulty. A well-chosen roster of two models leaves little to route.'
    },
    {
        setup: 'Your router predicts which model will succeed from embeddings of the query text.',
        question: 'What did 2026 activation-based routers reach on MATH?',
        a: 'No better than the best single model',
        b: 'Higher cost than the best single model',
        c: 'Up to 70 percent lower cost',
        e: 'Gains only on easy problems',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Routing Signals'],
        explanation: 'A 2026 study trained probes on pre-generation activations and routed across a pool to exceed the best single model while cutting cost by up to 70 percent on MATH, and a second study closed 45.58 percent of the gap to an oracle at 74.31 percent savings. The model knows more about its own difficulty than the text shows.'
    },
    {
        setup: 'You route routine customer-service queries away from your frontier model to save money.',
        question: 'What did a 2026 pilot find for p99 latency?',
        a: 'It rose with the extra routing step',
        b: 'It stayed about the same',
        c: 'It fell to about a fifth',
        e: 'It doubled during peak hours',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Routing Latency'],
        explanation: 'In an 8-week 2026 enterprise pilot of about 5,000 queries a day, routing cut inference cost by 58 percent and p99 latency from 1,847 ms to 387 ms while 91 percent of responses were accepted. Over 70 percent of the queries were routine.'
    },
    {
        setup: 'You serve a reasoning model to users with variable network bandwidth.',
        question: 'What did a 2026 study treat as the control knob?',
        a: 'The sampling temperature',
        b: 'The packet size on the network',
        c: 'The length of the reasoning',
        e: 'The size of the model',
        mmr: 400,
        tags: ['Latency & Streaming', 'Reasoning Delay'],
        explanation: 'A 2026 study found reasoning before the answer was the main delay before users saw usable content, and adapted chain-of-thought length to network conditions to trade answer quality against responsiveness. The reasoning budget is a latency setting.'
    },
    {
        setup: 'Your client-side scheduler relies on output-size predictions that are often off by half.',
        question: 'How did a 2026 scheduler cope with noisy predictions?',
        a: 'It failed once error passed 5 percent',
        b: 'It needed exact token counts',
        c: 'It held up to 60 percent error',
        e: 'It ignored the predictions entirely',
        mmr: 400,
        tags: ['Latency & Streaming', 'Client Scheduling'],
        explanation: 'A 2026 controlled evaluation of client-side scheduling against a black-box API found that coarse magnitude priors were enough, and a predictor-noise sweep showed graceful degradation under up to 60 percent multiplicative error. Fair queuing gave 32 percent better short-request p90 for 17 percent long-request overhead.'
    },
    {
        setup: 'Your provider reports strong SLO attainment and system throughput figures.',
        question: 'What did a 2024 analysis find these metrics can reward?',
        a: 'Only genuine gains in user experience',
        b: 'Faster hardware and nothing else',
        c: 'Slower tokens and abandoned requests',
        e: 'Shorter prompts from every user',
        mmr: 400,
        tags: ['Latency & Streaming', 'Serving Metrics'],
        explanation: 'A 2024 analysis of LLM serving found that manually delaying some tokens can improve SLO attainment and abandoning requests can improve system throughput figures. It proposed a smooth goodput metric that aligns with user experience.'
    },
    {
        setup: 'You compare public LLM services by how often they fail and how long they take to recover.',
        question: 'What did an incident study find for Claude and ChatGPT?',
        a: 'Both failed and recovered at the same rate',
        b: 'ChatGPT failed more and recovered slower',
        c: 'Claude failed more, ChatGPT recovered slower',
        e: 'Neither had any incident in the data',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Provider Outages'],
        explanation: 'A 2025 study of eight services from three providers, with incident data up to 2024, found weekly and monthly periodicity in failures, Claude failing more often and ChatGPT taking longer to recover. Provider behavior will have changed since then.'
    },
    {
        setup: 'You update a fine-tuned adapter from one base model version to the next with an identical training recipe.',
        question: 'What did a 2024 study observe between versions?',
        a: 'Only gains, since the recipe was identical',
        b: 'Identical predictions on every instance',
        c: 'Negative flips on previously correct instances',
        e: 'Changes only in output length',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Model Upgrades'],
        explanation: 'A 2024 study found that when base models were updated, fine-tuned task adapters showed negative flips, instances that were correct and became wrong, even with identical training, for example from Llama 1 to Llama 2. A compatibility adapter cut negative flips by up to 40 percent.'
    },
    {
        setup: 'Your enterprise gateway applies the same retry and rate-limit policy to LLM calls as to other APIs.',
        question: 'What did a 2026 production study find for LLM calls?',
        a: 'Retries were less disruptive than usual',
        b: 'The policy behaved exactly as for other APIs',
        c: 'Retries and limits were more disruptive',
        e: 'Rate limits never triggered for LLM calls',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Gateway Retries'],
        explanation: 'A 2026 study of production LLM services behind an enterprise API management layer found that the latency, cost and quota profile of LLM requests amplified gateway failures and made retries and rate limiting more disruptive than conventional workloads.'
    },
    {
        setup: 'Two models score within 7 points of each other when each gets its best of five tries.',
        question: 'How far apart did repeated-run reliability put such models?',
        a: 'Within the same 7 points',
        b: 'Within a single point',
        c: 'Up to 44 points apart',
        e: 'Exactly the same score',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Run Reliability'],
        explanation: 'A 2026 benchmark of 19 models on dependent API workflows found repeated-run reliability separated models by 44 points where best-of-five separated them by 7. A model that can succeed is not a model that does succeed every time.'
    },
    {
        setup: 'You rank the task properties that most lower tool-call accuracy in your product.',
        question: 'Which property lowered accuracy most across ten 2026 models?',
        a: 'The number of parameters per function',
        b: 'Whether parameters were optional',
        c: 'The number of calls in one response',
        e: 'The length of the function name',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Call Count'],
        explanation: 'A 2026 benchmark of ten models found the number of calls needed in one response lowered accuracy most, by a factor of 1.59, ahead of optional parameters at 1.37 and parameter count at 1.22.'
    },
    {
        setup: 'A 2024 study on GPT-3.5, Claude 3 and Gemini 1.5 found that JSON output lowered reasoning accuracy.',
        question: 'What did later work trace most of that cost to?',
        a: 'The JSON parser in each SDK',
        b: 'The provider\'s rate limits',
        c: 'The schema design and model capacity',
        e: 'The length of the user prompt',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Format Tax'],
        explanation: 'The 2024 study found stricter format constraints lowered reasoning accuracy more. Later 2026 work traced most of the cost to schema design, such as answer-first field order, and to model capacity, and found recent closed models show little or no tax.'
    },
    {
        setup: 'On a local 7B to 9B setup, constrained decoding gave valid JSON but some task scores fell.',
        question: 'What did a 2026 study report beside the validity gain?',
        a: 'Lower latency and higher scores',
        b: 'No change in latency or scores',
        c: 'Higher latency and some lower scores',
        e: 'Lower latency but lower scores',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Decoding Overhead'],
        explanation: 'A 2026 study of 7B to 9B models found constrained decoding enforced syntactic validity but added 3.6 to 8.2 times the latency and in several settings degraded task performance substantially. An optimized system prompt reached high output accuracy at near-naive latency.'
    },
    {
        setup: 'You choose constrained-decoding JSON because it used the fewest tokens in your benchmark.',
        question: 'What do you trade for those tokens, per 2026 work?',
        a: 'Nothing, since it was also most accurate',
        b: 'Only a slower parser',
        c: 'Some accuracy, sharply for some models',
        e: 'Schema validity on long outputs',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Constrained Decoding'],
        explanation: 'A 2026 benchmark found constrained-decoding JSON used the fewest tokens, with slightly lower accuracy overall and significant degradation for some models, while plain JSON generation gave the best accuracy.'
    },
    {
        setup: 'You size a semantic cache from the share of exact repeats in a published study of web services.',
        question: 'Why should you measure your own traffic first?',
        a: 'Published shares are always too low',
        b: 'Repeat shares never change over time',
        c: 'Shares depend on the workload',
        e: 'Caches work only on exact repeats',
        mmr: 400,
        tags: ['Caching & Reuse', 'Repeat Queries'],
        explanation: 'A 2024 study of ChatGPT-era web services found about 31 percent of queries repeated an earlier one, but other work found hit rates from 5 to 60 percent by query category. The repeat share is a property of the workload, not of LLMs.'
    },
    {
        setup: 'Your agent workflows repeat prompt structures with small variations, and plain matching misses them.',
        question: 'What did a variation-aware cache cut in 2025 agent workflows?',
        a: 'Accuracy, by about a third',
        b: 'Nothing, since agents never repeat',
        c: 'End-to-end latency, by about 34 percent',
        e: 'Token use, by about 90 percent',
        mmr: 400,
        tags: ['Caching & Reuse', 'Structural Reuse'],
        explanation: 'A 2025 generative cache that synthesized variation-aware responses for structurally similar prompts reached an 83 percent hit rate with minimal incorrect hits, and in agentic workflows it raised the hit rate about 20 percent and cut end-to-end latency about 34 percent.'
    },
    {
        setup: 'A vendor promises its semantic cache will cut API calls by about 69 percent for any application.',
        question: 'What did 2023 and 2024 deployments find savings depend on?',
        a: 'The embedding model\'s vendor',
        b: 'The size of the cache server',
        c: 'The repetitiveness of the traffic',
        e: 'The time of day of the traffic',
        mmr: 400,
        tags: ['Caching & Reuse', 'Cache Savings'],
        explanation: 'Semantic caches in front of GPT models in 2023 and 2024 cut API calls by up to 68.8 percent on repetitive customer-service queries, with more than 97 percent of hits correct. The savings depend on how repetitive the traffic is.'
    },
    {
        setup: 'Your router is trained to predict a score for each model and pick the best one.',
        question: 'What did a 2026 study propose to stop routing collapse?',
        a: 'Training on larger score datasets',
        b: 'Raising the cost budget further',
        c: 'Learning model rankings directly',
        e: 'Removing the cheaper models',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Routing Collapse'],
        explanation: 'A 2026 study traced routing collapse to an objective mismatch: routers trained to predict scalar scores flip their rankings on small errors. A decision-aware router that learned model rankings directly cut cost about 17 percent at GPT-4-level performance on RouterBench.'
    },
    {
        setup: 'Within one open model family, the next larger size is twice the cost of yours.',
        question: 'What did a 2025 study of 26 models advise?',
        a: 'Always buy the largest size',
        b: 'Always buy the smallest size',
        c: 'Test the next size up and down',
        e: 'Pick the size by its release date',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Model Size'],
        explanation: 'A 2025 study of 26 open models found size scaling generally held but with plateaus and local cases where a larger family member did worse, so it advised testing the next smallest and largest model of the same family.'
    },
    {
        setup: 'Your cascade uses a small model\'s raw confidence to decide when to escalate.',
        question: 'What did 2026 cascade studies replace raw confidence with?',
        a: 'The length of the answer',
        b: 'The price of the next model',
        c: 'A calibrated uncertainty score',
        e: 'A fixed escalation rate',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Escalation'],
        explanation: 'A 2024 analysis named the quality estimator as the critical factor in routing and cascading, and two 2026 studies replaced miscalibrated raw confidence with calibrated scores on open models, one with distribution-free accuracy guarantees.'
    },
    {
        setup: 'You cite a 2023 cascade paper that reported up to 98 percent savings against GPT-4.',
        question: 'What did a 2026 production pilot report instead?',
        a: 'No savings at all in production',
        b: 'Savings above 98 percent',
        c: 'A 58 percent cost cut',
        e: 'A cost increase from routing',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Routing'],
        explanation: 'GPT-4-era studies from 2023 and 2024 reported savings up to 98 percent, 40 percent of GPT-4 cost and more than 2 times. In production, an 8-week 2026 pilot cut cost 58 percent and a proxy on Claude Code traffic cut it 45.8 percent.'
    },
    {
        setup: 'You plan GPU spending from the assumption that a 70B model is far slower for users than an 8B model.',
        question: 'What did a five-month public trace find?',
        a: 'The 70B was nine times slower',
        b: 'The 8B was always slower',
        c: 'The two had about equal latency',
        e: 'The 70B timed out on most requests',
        mmr: 400,
        tags: ['Latency & Streaming', 'Queuing'],
        explanation: 'A 2025 to 2026 trace of 337,000 requests to Apertus models found the 8B and 70B models showed nearly the same user-perceived latency despite a 9 times parameter gap, with queuing often driving time to first token.'
    },
    {
        setup: 'You design the transport for token streaming to mobile users on unstable networks.',
        question: 'What did a 2024 study put into each new packet?',
        a: 'Only the newest token',
        b: 'The full answer so far',
        c: 'New tokens and unacknowledged ones',
        e: 'A checksum of all tokens',
        mmr: 400,
        tags: ['Latency & Streaming', 'Streaming Transport'],
        explanation: 'A 2024 study found one lost packet can block rendering of later tokens in ChatGPT, Claude and Bard. Putting newly generated tokens and still-unacknowledged tokens into each outgoing packet let each packet render alone, which cut the stall ratio by 71 percent in simulation.'
    },
    {
        setup: 'Your embodied voice agent uses an LLM, and its replies take several seconds.',
        question: 'What did feedback during waits do in 2024 and 2025?',
        a: 'Made users more impatient',
        b: 'Had no effect on perception',
        c: 'Reduced perceived latency',
        e: 'Helped only text interfaces',
        mmr: 400,
        tags: ['Latency & Streaming', 'Wait Feedback'],
        explanation: 'Three 2024 and 2025 studies of LLM-powered chatbots and embodied agents found visible or audible feedback during the wait, such as typing indicators or conversational fillers, reduced perceived latency and its harm to satisfaction, including in virtual reality.'
    },
    {
        setup: 'You triage user bug reports for an AI coding CLI.',
        question: 'Which symptom was most common across 3.8K issues?',
        a: 'Crashes at startup',
        b: 'Slow file indexing',
        c: 'API errors',
        e: 'Wrong code style',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Integration Bugs'],
        explanation: 'A 2026 study of 3.8K public GitHub issues in Claude Code, Codex CLI and Gemini CLI found API errors were the most common symptom at 18.3 percent, and 37.3 percent of bugs stemmed from API, integration or configuration errors.'
    },
    {
        setup: 'Your gateway streams tool-call payloads from several providers through one connection.',
        question: 'What did a 2026 gateway failure catalog find in streaming?',
        a: 'Streams that never fail at all',
        b: 'Slow but fully intact payloads',
        c: 'Index collisions corrupting tool calls',
        e: 'Errors only on HTTP 500 codes',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Gateway Corruption'],
        explanation: 'A 2026 failure catalog of multi-provider LLM serving found a streaming index collision that corrupted tool-call payloads, and a simulated study found non-atomic tool calls cause duplicate actions on retry. Verify tool calls before you act on them.'
    },
    {
        setup: 'Your app routes model calls through a provider-abstraction layer, so you expect painless model retirements.',
        question: 'What did a GitHub study find for such apps?',
        a: 'They never once migrated late',
        b: 'They migrated earlier than the rest',
        c: 'They migrated late as often as others',
        e: 'They switched provider every single time',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Abstraction Layers'],
        explanation: 'A 2024 to 2026 study found an estimated 82 percent of migrations off retired models came after the shutdown date, regardless of repository popularity, prior retirement experience or a provider-abstraction layer. Notice length was what changed the share.'
    },
    {
        setup: 'On Claude Sonnet 4.6 you compare a fixed list of five tools with an adaptive short list.',
        question: 'Which gave higher selection accuracy in a 2026 study?',
        a: 'The fixed list of five',
        b: 'Both gave the same accuracy',
        c: 'The adaptive short list',
        e: 'Showing every tool instead',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Tool Selection'],
        explanation: 'A 2026 study on Claude Sonnet 4.6 found an adaptive short list reached 93.1 percent against 87.1 percent for a fixed list of five, so the length of the list matters as well as its content. Showing every tool was worse still.'
    },
    {
        setup: 'You train a critic to flag tool-call errors such as premature calls and argument misalignment.',
        question: 'How many error types did a 2025 critic distinguish?',
        a: 'Two',
        b: 'Four',
        c: 'Eight',
        e: 'Twenty',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Error Critics'],
        explanation: 'A 2025 critic for multi-turn tool-augmented dialogue detected eight distinct tool-calling error types, such as premature invocation, argument misalignment and misread tool outputs, and its feedback raised accuracy by up to 13 percent.'
    },
    {
        setup: 'Your planner turns a request into a graph of function calls and runs the independent ones at once.',
        question: 'How much cost did a 2023 study save against ReAct?',
        a: 'About 5 percent',
        b: 'About half',
        c: 'Up to 6.7 times',
        e: 'Up to 100 times',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Parallel Calls'],
        explanation: 'A 2023 study used a function-calling planner, a task fetching unit and a parallel executor, and cut cost by up to 6.7 times and latency by up to 3.7 times against ReAct, with accuracy up by about 9 percent.'
    },
    {
        setup: 'Your 0.6B to 4B models output JSON with 78.6 to 92.9 percent schema validity before constraints.',
        question: 'What validity did constrained decoding reach in 2026?',
        a: 'About 90 percent',
        b: 'About 95 percent',
        c: '100 percent',
        e: 'Lower than before',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Constrained Decoding'],
        explanation: 'A 2026 study of 0.6B to 4B models found constrained decoding raised schema validity from 78.6 to 92.9 percent to 100 percent across all models, while content accuracy kept a scale-dependent gap. Validity is solved, and correctness is not.'
    },
    {
        setup: 'You choose an output format for a service with a tight latency budget and a strong repair step.',
        question: 'What did a 2026 study say should drive format choice?',
        a: 'A preference for JSON everywhere',
        b: 'The newest format on offer',
        c: 'The task, latency and repair needs',
        e: 'The model vendor\'s default format',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Output Formats'],
        explanation: 'A 2026 study measuring syntax, semantics, latency and tokens found output formats and constraint methods should be chosen by task shape, latency budget, model capability and tolerance for downstream repair rather than a fixed preference for one format.'
    },
    {
        setup: 'In 2024, a 4-bit Llama 3 8B competes with Gemini 1.5 Pro on your format-following tasks.',
        question: 'How did the small model compare in that benchmark?',
        a: 'It failed every format task',
        b: 'It trailed by about 50 points',
        c: 'It often performed competitively',
        e: 'It beat Gemini on every task',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Output Shapes'],
        explanation: 'A 2024 benchmark of six tasks found the 4-bit Llama 3 8B often performed competitively with Gemini 1.5 Pro on response formatting, with an average success of 82.55 percent across both models and wide variation by task.'
    },
    {
        setup: 'Your Claude Sonnet 4.6 prompts are under 3,500 tokens, and you measure the cache hit rate.',
        question: 'What hit rate did a 2026 cost study measure there?',
        a: 'Near 0.10',
        b: 'Near 0.40',
        c: 'Near 0.83',
        e: 'Near 1.00',
        mmr: 400,
        tags: ['Caching & Reuse', 'Compression and Caching'],
        explanation: 'A 2026 study on the Claude Sonnet 4.6 API measured a cache hit rate near 0.83 below about 3,500 tokens, and found query-aware compression defeated prefix caching and cost 40.1 percent more than no optimization.'
    },
    {
        setup: 'Your cache misses cost 30 ms each on a remote vector database.',
        question: 'What hit rate does this need to break even?',
        a: 'About 1 percent of requests',
        b: 'About 5 percent of requests',
        c: 'About 15 to 20 percent',
        e: 'About 60 percent of requests',
        mmr: 400,
        tags: ['Caching & Reuse', 'Hit Rates'],
        explanation: 'A 2025 analysis found remote vector search at about 30 ms per miss needs 15 to 20 percent hit rates to break even, leaving low-repetition categories uncached. Moving search in memory cut misses to 2 ms and the break-even to 3 to 5 percent.'
    },
    {
        setup: 'You compare a semantic cache design against GPTCache on token savings.',
        question: 'How much did a 2024 design raise token savings?',
        a: 'By about 7 percent',
        b: 'By about 30 percent',
        c: 'By about 77 percent',
        e: 'By about 300 percent',
        mmr: 400,
        tags: ['Caching & Reuse', 'Semantic Caching'],
        explanation: 'A 2024 study on real chat-service data found its semantic design raised token savings by 77 percent and the cache hit ratio by 63 percent relative to GPTCache, which ignored many semantic connections.'
    },
    {
        setup: 'Your platform team sets reasoning effort to maximum by default, since more thinking should never hurt.',
        question: 'What did 2025 benchmarks find on easy tasks?',
        a: 'Accuracy rose with each effort level',
        b: 'Low effort failed most easy tasks',
        c: 'Equal accuracy, far more tokens',
        e: 'High effort cut total tokens',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Reasoning Effort'],
        explanation: 'A 2026 study named the belief that more test-time compute is always better as the field\'s implicit assumption and found diminishing returns and correct answers abandoned under extended reasoning. 2025 benchmarks found GPT-5 and o-series models gained nothing from low to high effort on easy tasks.'
    },
    {
        setup: 'Your enterprise spends over $200K a month on inference for customer-service queries.',
        question: 'What share did a 2026 study find routine?',
        a: 'Under 10 percent',
        b: 'About a third',
        c: 'Over 70 percent',
        e: 'Nearly all of them',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Routine Traffic'],
        explanation: 'A 2026 study at an enterprise spending over $200K a month found more than 70 percent of queries were routine tasks within reach of smaller models, and routing cut inference cost 58 percent in an 8-week pilot.'
    },
    {
        setup: 'Your cascade sends low-confidence outputs to a stronger model after a quality check.',
        question: 'Which queries did a 2026 cascade reserve for expensive models?',
        a: 'All queries from new users',
        b: 'All queries over 100 tokens',
        c: 'Only hard or low-confidence cases',
        e: 'Random queries for auditing',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Cascades'],
        explanation: 'A 2026 two-stage cascade first sent each query cluster to its most cost-effective model, then escalated only outputs judged low-quality, so only hard or low-confidence cases reached expensive models. It kept 97 to 99 percent of the strongest model\'s accuracy.'
    },
    {
        setup: 'You can afford one 70B call or five 13B calls per coding task, with a unit-test suite.',
        question: 'Which did a 2024 matched-budget study favor?',
        a: 'One 70B call alone',
        b: 'Either, with equal results',
        c: 'Five 13B calls, tests choosing',
        e: 'One 13B call alone',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Model Size'],
        explanation: 'A 2024 study found repeated small-model calls with unit-test selection gave consistent improvements of up to 15 percent over one large-model call at the same budget. Without tests, ranking the small model\'s outputs fell short.'
    },
    {
        setup: 'Your product team wants to cut every response delay to the minimum possible.',
        question: 'What did a 2026 CHI study call latency?',
        a: 'A pure cost to remove',
        b: 'Irrelevant to perception',
        c: 'A tunable design variable',
        e: 'A fixed property of models',
        mmr: 400,
        tags: ['Latency & Streaming', 'Perceived Quality'],
        explanation: 'A controlled 2026 study found users who waited 2 seconds rated outputs less thoughtful and useful than users who waited 9 or 20 seconds, and concluded that latency is not simply a cost to reduce but a tunable design variable with ethical implications.'
    },
    {
        setup: 'You want a model that predicts user waiting satisfaction from latency and response length.',
        question: 'What did a 2025 study offer as a next step?',
        a: 'Dropping latency from the model',
        b: 'Using response length on its own',
        c: 'Optimizing for time to first token',
        e: 'Using a straight-line model',
        mmr: 400,
        tags: ['Latency & Streaming', 'Waiting Satisfaction'],
        explanation: 'A 2025 controlled study found non-linear effects of end-to-end latency and response length on waiting-time satisfaction, and named animated response delivery and time-to-first-token-driven optimization as next steps for LLM systems.'
    },
    {
        setup: 'You select a model for a shared service and worry about runaway output length.',
        question: 'What did a 2026 benchmark measure to compare models?',
        a: 'Prompt token counts per request',
        b: 'Average output length on its own',
        c: 'How often outputs hit the cap',
        e: 'Model parameter counts only',
        mmr: 400,
        tags: ['Latency & Streaming', 'Output Overflow'],
        explanation: 'A 2026 benchmark used cap-saturation rates at 1,000, 3,000 and 5,000 tokens and distribution tails to compare nine models, and found overflow reproducible but different across families. It framed length control as a cost and reliability concern.'
    },
    {
        setup: 'You replace plain backoff with adaptive client-side retry scheduling across 100 clients.',
        question: 'What did this cost in completion time in 2025?',
        a: 'It doubled the completion time',
        b: 'It made completion impossible to reach',
        c: 'It rose slightly, with far fewer errors',
        e: 'Nothing at all, and no fewer errors',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Retry Strategy'],
        explanation: 'A 2025 study found adaptive client-side retry scheduling reduced HTTP 429 errors by up to 97.3 percent against exponential backoff, with a modest increase in completion time that the reduction in errors outweighed.'
    },
    {
        setup: 'Your enterprise identity provider and SDK choice differ between two LLM services behind one gateway.',
        question: 'What did a 2026 study call the resulting effect?',
        a: 'A clean separation of concerns',
        b: 'A pure billing difference',
        c: 'An abstraction leak into runtime',
        e: 'A security improvement',
        mmr: 400,
        tags: ['Failures & Maintenance', 'API Gateways'],
        explanation: 'A 2026 study of production LLM services behind an enterprise gateway found interactions among authentication mechanisms, SDKs and model interfaces created abstraction leaks in which identity choices affected runtime behavior.'
    },
    {
        setup: 'Your 20-call workflow succeeds more often end to end than the product of its step rates predicts.',
        question: 'What did a 2026 benchmark infer from this gap?',
        a: 'The steps were measured wrongly',
        b: 'The chain had fewer steps',
        c: 'The step errors were not independent',
        e: 'The model cached its answers',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Dependent Calls'],
        explanation: 'A 2026 benchmark of 19 models found chain success 33 points above the product of the subtask rates, so errors across dependent calls were not independent. Success still fell from 93 percent on single steps to 74 percent on clean 20-call chains.'
    },
    {
        setup: 'You replace routing logic with function calling on local 7B models in an enterprise backend.',
        question: 'How did codebase size change in a 2026 study?',
        a: 'It doubled in size',
        b: 'It stayed the same size',
        c: 'It shrank by about a third',
        e: 'It shrank by about 90 percent',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Function Calling Cost'],
        explanation: 'A 2026 controlled study found the codebase shrank by about a third with LLM function calling on local 7B and 8B models, while each request gained 200 to 800 ms of latency. The trade was latency for less code.'
    },
    {
        setup: 'You test repair rules on outputs cut off at early, middle and late exit layers.',
        question: 'Which exit layer gave the least stable JSON in 2026?',
        a: 'The late exit layer',
        b: 'The middle exit layer',
        c: 'The earliest exit layer',
        e: 'All were equally stable',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'JSON Repair'],
        explanation: 'A 2026 study of early-exit decoding found the earliest exit layer produced the most unstable JSON, while later layers were already stable, and simple repair rules reached 100 percent parse success at sub-millisecond cost.'
    },
    {
        setup: 'Your structured outputs come in large inference batches, and constraint checks slow each step.',
        question: 'What did a 2025 automaton-based engine improve?',
        a: 'Model accuracy by about 40 percent',
        b: 'Prompt length by about 36 percent',
        c: 'Time per token, up to 40 percent',
        e: 'Nothing under the large batches',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Decoding Overhead'],
        explanation: 'A 2025 engine that turned grammars into deterministic pushdown automata cut time per output token by up to 40 percent and raised throughput by up to 36 percent, and a 2024 engine reported near-zero end-to-end overhead.'
    },
    {
        setup: 'You treat your JSON schema as a fixed contract written for humans.',
        question: 'What did a 2025 study treat the schema as instead?',
        a: 'A fixed contract and nothing more',
        b: 'A kind of database index',
        c: 'An instruction the model reads',
        e: 'A format used for logging',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Schema Design'],
        explanation: 'A 2025 study treated JSON schemas as a natural-language contract that a model interprets, optimized them for model consumption with backward compatibility, and raised extraction accuracy by up to 64.7 percent on SWDE.'
    },
    {
        setup: 'GPT-4o-mini loses accuracy when you require structured output on hard tasks.',
        question: 'About how many points did it lose in 2026?',
        a: 'About 2 points',
        b: 'About 10 points',
        c: 'About 28 points',
        e: 'About 60 points',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Model Capacity'],
        explanation: 'A 2026 study found GPT-4o-mini lost 28 points under structured output, Claude Haiku 36.2 points mostly to truncation, and Opus 4.7 5.3 points on competition math. Models near their capacity pay most.'
    },
    {
        setup: 'Your providers differ in how their prompt caching treats dynamic content.',
        question: 'What did a 2026 three-provider study find about cache strategies?',
        a: 'One strategy worked best everywhere',
        b: 'Providers behaved identically',
        c: 'Savings differed by provider',
        e: 'Caching saved nothing anywhere',
        mmr: 400,
        tags: ['Caching & Reuse', 'Cache Boundaries'],
        explanation: 'A 2026 study across OpenAI, Anthropic and Google found that dynamic content at the end and excluding dynamic tool results gave more consistent savings, with provider-specific differences in how much each strategy saved.'
    },
    {
        setup: 'You need a semantic cache with a guaranteed maximum error rate for a regulated product.',
        question: 'What did a 2025 verified cache offer?',
        a: 'No guarantee of any kind',
        b: 'A guarantee only on hit rate',
        c: 'Guarantees on a user-defined error rate',
        e: 'A guarantee only for exact repeats',
        mmr: 400,
        tags: ['Caching & Reuse', 'Similarity Thresholds'],
        explanation: 'A 2025 verified semantic cache learned an optimal threshold for each cached prompt online and consistently met user-specified error bounds, where static thresholds gave unexpected error rates.'
    },
    {
        setup: 'Your two serving runtimes show different prefix-caching gains under the same workload.',
        question: 'Where did a 2026 benchmark find such differences arise?',
        a: 'In the cache structure itself',
        b: 'In the model weights themselves',
        c: 'In the scheduling layer above the cache',
        e: 'In the network stack between them',
        mmr: 400,
        tags: ['Caching & Reuse', 'Prefix Caching'],
        explanation: 'A 2026 H100 benchmark of vLLM and TensorRT-LLM found cache effectiveness was largely insensitive to concurrency and output length, and the cross-runtime differences that remained arose above the cache, in the scheduling layer.'
    },
    {
        setup: 'Offline LLM work is deterministic and throughput-oriented, unlike chat.',
        question: 'How did online systems use these properties in 2026?',
        a: 'Exploit both fully',
        b: 'Exploit only determinism',
        c: 'Exploit neither',
        e: 'Exploit only throughput',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Offline Batch Work'],
        explanation: 'A 2026 analysis of 1.5 million production tasks found the inherent determinism and throughput orientation of offline workloads were exploited neither by online serving systems nor by existing offline frameworks. A task-aware system gave up to 3.9 times output cost-efficiency.'
    },
    {
        setup: 'Your knowledge-graph tasks show the same score for the 32B and 70B members of one family.',
        question: 'What did a 2025 study call this pattern?',
        a: 'A violation of scaling laws',
        b: 'A leak of the test data',
        c: 'A plateau or ceiling effect',
        e: 'An error in the tokenizer',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Model Size'],
        explanation: 'A 2025 study of 26 open models on knowledge-graph engineering found plateau or ceiling effects where the next larger model barely changed the score, so a smaller model could be far more cost-effective there.'
    },
    {
        setup: 'Your router compares one large-model answer against several small-model samples.',
        question: 'Why can several small samples stay cheaper, per 2025 work?',
        a: 'Small models cost nothing at all',
        b: 'All samples share one single call',
        c: 'Small answers cost far less each',
        e: 'Large models refuse most queries',
        mmr: 400,
        tags: ['Cost & Model Selection', 'Routing'],
        explanation: 'A 2025 routing study relied on the fact that generating multiple responses from a small model and selecting the best can raise quality while remaining cheaper than one large-model response. It cut cost up to 60 percent with under 1 percent quality drop.'
    },
    {
        setup: 'You fit your service\'s output lengths to a distribution for capacity planning.',
        question: 'Which distribution fit output lengths in a 2026 study?',
        a: 'A normal distribution',
        b: 'A uniform distribution',
        c: 'A log-t distribution',
        e: 'A fixed constant',
        mmr: 400,
        tags: ['Latency & Streaming', 'Output Distribution'],
        explanation: 'A 2026 study found LLM output length heavy-tailed, as the end token is sampled stochastically, and fitted it with a log-t distribution. A queueing study in 2024 showed a few long outputs dominate the wait.'
    },
    {
        setup: 'You consider streaming partial outputs between stages of your multi-model pipeline.',
        question: 'What did a 2025 study keep while cutting first-token time?',
        a: 'Only half the stages',
        b: 'Only short answers',
        c: 'Their response quality',
        e: 'Nothing of the original output',
        mmr: 400,
        tags: ['Latency & Streaming', 'Pipeline Streaming'],
        explanation: 'A 2025 study of staircase streaming began the final response from partial outputs of earlier steps and cut time to first token by up to 93 percent while maintaining response quality.'
    },
    {
        setup: 'Your small model writes long reasoning, and a large one answers tersely with equal accuracy.',
        question: 'What did a 2026 study propose to combine their strengths?',
        a: 'Always use the small model',
        b: 'Always use the large model',
        c: 'Large model plus small model\'s key reasoning',
        e: 'Use neither of the two models',
        mmr: 400,
        tags: ['Latency & Streaming', 'Model Size and Latency'],
        explanation: 'A 2026 study found a large model with fewer output tokens could be more efficient than a small model with long output, and proposed keeping large models with short responses while transferring key reasoning tokens from the small model when needed.'
    },
    {
        setup: 'Most of your requests are small, and their time to first token is high.',
        question: 'What drives it for small requests, per a trace?',
        a: 'Prompt processing compute',
        b: 'Decoding of long outputs',
        c: 'Queuing before processing',
        e: 'Network transfer time',
        mmr: 400,
        tags: ['Latency & Streaming', 'Queuing'],
        explanation: 'A 2025 to 2026 trace of 337,000 requests found time to first token was often driven by queuing rather than prefill compute, especially for small requests, and that many requests were prefill or queuing dominated rather than decode dominated.'
    },
    {
        setup: 'You compare the share of LLM-specific technical debt from OpenAI and LangChain code.',
        question: 'What share came from LangChain use in a 2025 study?',
        a: 'About 54 percent',
        b: 'About 30 percent',
        c: 'About 12 percent',
        e: 'About 1 percent',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Technical Debt'],
        explanation: 'A 2025 study of 93,142 Python files found OpenAI integrations accounted for 54.49 percent of LLM-specific self-admitted technical debt and LangChain use for 12.35 percent, with prompt configuration the leading source.'
    },
    {
        setup: 'Your instruction-following benchmark scores a new model under strict and loose scoring.',
        question: 'What did a 2026 migration study find between the two?',
        a: 'Both rules always agreed on it',
        b: 'Loose scoring found more regressions',
        c: 'Loose scoring nearly erased a 3.9-point loss',
        e: 'Strict scoring hid every single loss',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Model Upgrades'],
        explanation: 'In a 2026 study of GPT-5.4 to GPT-5.6 upgrades, a 3.9-point regression under strict instruction-following scoring shrank to 0.04 points under loose scoring. The scoring rule decides what an upgrade appears to cost.'
    },
];
exports.default = llmApisStaffQuestions;
