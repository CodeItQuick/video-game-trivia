# Building on LLM APIs: Practice Evidence

- **Area:** `llm_apis`
- **Banks:** `domain/src/llm_apis_questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L3
- **Passes:** 4
- **Last researched:** 2026-11-01

This area was opened on 2026-10-31 by QUIZ-315, for the `llm-apis` branch of
the AI-Assisted Developer track (E24). The ticket asked for the ledger at L2 in
one ticket, so the L1 landscape pass and the L2 graded pass ran in one session.
They are logged as two passes. The L2 pass holds the belief-aimed queries.

**What this ledger covers.** Tool calls, structured output, streaming, cost,
caching and rate limits, as measured when a developer builds on a hosted model.
API reference facts are definitional and stay out: what a tool schema field is
called, what a price is, or what a status code means. The ledger holds what
happens when a team uses these features.

**What it leaves to other ledgers (ADR 0003).**

- `llm_fundamentals` owns temperature and run-to-run nondeterminism, and silent
  drift of a named model over time. One query on each ran in this pass, and no
  claim from them is graded here.
- `prompting` owns prompt wording and format sensitivity of the prompt text.
  This ledger grades the output format a schema forces, not the wording.
- `context_retrieval` owns retrieval as a general technique. Rows `-01`, `-02`
  and `-13` grade tool retrieval only as a fix for a long tool list.
- `agentic_coding` owns the agent loop as a whole. Rows here grade the single
  tool call and its failure semantics.
- `ai_security` owns attacks, including inputs crafted to inflate reasoning
  tokens. No attack is graded here.

**Every claim names the model generation it was measured on**, in the claim or
in the boundary, for the reason that `prompting.md` gives: the object of study
moves, and a claim with no generation is unusable.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| llm_apis-01 | Tool-calling accuracy falls as more tools are offered at once: by 7 to 85 percent in long-context models, and tool selection fell to 13.62 percent when every MCP tool was shown against 43.13 percent with a retrieved shortlist | strong | 2025 and 2026 models. On Claude Sonnet 4.6 an adaptive short list gave 93.1 percent against 87.1 percent with a fixed list of five, so the length of the list matters as well as its content | [1][2][3][4] | `junior.ts#1:key` |
| llm_apis-02 | Retrieving a short list of relevant tools before the call cuts tool-description tokens by half or more and raises selection accuracy | strong | Four 2025 and 2026 studies on MCP-style tool catalogs of 100 tools or more. The retriever becomes the new bottleneck when it misses the right tool | [2][4][5][6] | `mid.ts#2:key` |
| llm_apis-03 | Function-calling accuracy degrades as tool responses grow, by 7 to 91 percent, and as the multi-turn conversation grows, by 13 to 40 percent | moderate | One study of 2025 long-context models with modified benchmarks | [1] | `mid.ts#1:key` |
| llm_apis-04 | Multi-hop tool use, where each call needs the result of the one before, is unsolved: the best of 14 models, GPT-4o, reached 49.04 percent | moderate | 995 queries, five 2024 and 2025 families: LLaMA3.1, Qwen2.5, Gemini1.5, Claude3.5 and GPT | [7] | `staff.ts#1:key` |
| llm_apis-05 | Success falls as dependent API calls chain, from 93 percent on single subtasks to 74 percent on clean 20-call chains, and repeated-run reliability separates models by 44 points where best-of-five separates them by 7 | moderate | 19 frontier and open-weight models in 2026. Chain success sat 33 points above the product of subtask rates, so errors are not independent | [8] | `senior.ts#1:key` |
| llm_apis-06 | When an instruction omits a required argument, models tend to invent a value and call the tool rather than ask the user | moderate | 2024 models on a benchmark built from real user instructions. Prompting the model to ask when needed improved the result | [9] | `junior.ts#9:key` |
| llm_apis-07 | Models with similar aggregate tool-use scores fail in different ways: skipping a needed tool, ignoring its result, inventing output, or calling a tool when none is needed | moderate | 19 models in 2026. The best reached 86.33 percent clean tool use, and Llama-3.1 models called tools on control tasks that needed none | [10] | `staff.ts#2:key` |
| llm_apis-08 | The number of calls needed in one response lowers tool-call accuracy most, by a factor of 1.59, ahead of optional parameters at 1.37 and parameter count at 1.22 | moderate | Ten 2026 models including GPT-5 Mini and Grok 4.1 Fast. Recall lagged precision, so models miss calls more than they make wrong ones | [11] | `staff.ts#3:key` |
| llm_apis-09 | Frontier models frequently break format rules written into a tool parameter description, such as an ISO date format, even when the argument is otherwise right | moderate | One 2025 benchmark of 750 cases, on models including GPT-5 and Claude 4.1 Opus | [12] | `mid.ts#10:key` |
| llm_apis-10 | Perturbed or unreliable tool output is the dominant failure point for tool-calling agents, and good performance with clean tools does not predict recovery from recoverable tool failures | moderate | Two 2026 benchmarks, seven models in one. Recovery hints helped more than extra inference budget | [13][14] | `senior.ts#8:key` |
| llm_apis-11 | Free-form chain of thought is insufficient and sometimes counterproductive for function calling, while structured reasoning templates cut tool-use errors by 3 to 12 percent relative | moderate | One 2025 study across several open and closed model series | [15] | `staff.ts#6:key` |
| llm_apis-12 | LLM function calling on local 7B and 8B models added 200 to 800 ms per request, 100 to 1,600 times the latency of deterministic code, while keeping 100 percent schema adherence at temperature 0 | moderate | One controlled 2026 study on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B. The codebase shrank by about a third, so the cost is latency, not correctness | [16] | `staff.ts#4:key` |
| llm_apis-13 | Giving the model every available tool lets it pick the right one | folklore | Searched for and contradicted. Accuracy falls as the tool list grows, and a shorter retrieved list beats the full catalog on accuracy and on tokens | [1][2][3][4] | `junior.ts#1:distractor` |
| llm_apis-14 | Requiring JSON or XML output lowered reasoning accuracy, and stricter format constraints lowered it more | moderate | 2024 models of the GPT-3.5, Claude 3 and Gemini 1.5 generation, and open-weight models in 2026. Later work traces most of the cost to schema design and model capacity, see `-15` and `-16` | [17][22] | — |
| llm_apis-15 | Letting the model reason before it formats recovers most of the accuracy that structured output costs: a reasoning field before the answer field, a free draft before constrained decoding, or a second formatting pass | strong | Five 2026 studies on open-weight and API models, including Claude Sonnet 4.6 and Opus 4.7. A required reasoning field raised schema-only accuracy by 15 to 24 points where there was headroom | [18][21][22][23][24] | `junior.ts#3:key` |
| llm_apis-16 | The accuracy cost of structured output depends on model capacity: models with headroom absorb it, and models near their limits lose up to 36 points | moderate | 2026. Claude Haiku lost 36.2 points, mostly to truncation, GPT-4o-mini lost 28 points, and Opus 4.7 still lost 5.3 points on competition math | [22][23] | `mid.ts#3:key` |
| llm_apis-17 | The effect of structured output is model-specific and can reverse between models on one task: it raised Gemini 2.5 Pro from 53 to 66 percent all-correct and cut GPT-5-Thinking from 76 to 53 percent | moderate | 100 radiology cases, plus a 22,140-run factorial study where o3-mini improved under structure and the GPT-4o family degraded | [25][26] | `mid.ts#4:key` |
| llm_apis-18 | On GPT-4o, causal analysis found no causal effect of structured output in 43 of 48 scenarios, where coarse metrics had reported positive, negative or neutral effects | moderate | One 2025 study across eight reasoning tasks. OpenAI o3 was more resilient to output format than GPT-4o and GPT-4.1 | [20] | `staff.ts#5:key` |
| llm_apis-19 | Hard schema decoding on sub-3B models raised schema validity from 61.5 to 100 percent while answer accuracy fell from 19.7 to 11.0 percent | moderate | Qwen2.5-0.5B, Qwen2.5-1.5B and SmolLM2-1.7B in 2026, and a 1B model in a second study. Frontier models were not measured this way | [19][24] | `junior.ts#2:key` |
| llm_apis-20 | An output that validates against its schema is a correct output | folklore | Searched for and contradicted. The source names this as the usual engineering assumption: wrong but schema-valid outputs rose from 49.5 to 88.9 percent under hard decoding, and models misplace correct values inside valid structures | [19][27] | `junior.ts#2:distractor` |
| llm_apis-21 | Schema field descriptions act as a second instruction channel: when they conflicted with the prompt, accuracy fell by 5 to 45 points, Claude Haiku 4.5 from 52.5 to 7 percent | moderate | One 2026 study, ten configurations from two vendors including GPT-4.1, GPT-5.4 and GPT-5.5 | [21] | `senior.ts#3:key` |
| llm_apis-22 | As nested output grows more complex, models put correct values in the wrong place before they get values wrong: DeepSeek-V4-Flash misplaced 35 percent of recalled values at the highest complexity | moderate | Six 2026 models from 7B to frontier. Qwen2.5-7B misplaced 74 percent | [27] | `senior.ts#2:key` |
| llm_apis-23 | Prompt constraints that are harmless alone can combine: JSON output, an expert persona and urgency wording together cut pass@1 by up to 12.2 points beyond the additive prediction on GPT-4o-mini | moderate | 2026, HumanEval+. The GPT-4.1 family was largely resistant, so the effect depends on the model family | [26] | `senior.ts#4:key` |
| llm_apis-24 | Requiring structured output lowers answer accuracy | contested | Credible 2024 to 2026 studies find a cost, no causal effect, or no cost on frontier models. Model capacity, field order and how the effect is measured decide the answer | [17][20][22][23] | — |
| llm_apis-25 | Users who waited 2 seconds for the first token rated outputs as less thoughtful and useful than users who waited 9 or 20 seconds, and their interaction behavior did not change | moderate | One controlled 2026 experiment on knowledge tasks. Long waits sometimes turned into frustration or doubts about reliability | [28] | `junior.ts#8:key` |
| llm_apis-26 | The faster an LLM response arrives, the better users judge it | folklore | Searched for and contradicted. The 2026 experiment opens by naming this as the common assumption, and found the reverse for answer quality. Earlier chatbot work from 2022, before LLMs, already found opposing effects of delay | [28][30] | `junior.ts#8:distractor` |
| llm_apis-27 | Waiting-time satisfaction with an LLM depends on end-to-end latency and response length in non-linear ways | moderate | 2,189 ratings from 178 crowd workers in an emulated 2025 interface | [29] | — |
| llm_apis-28 | Visible feedback during the wait, such as a typing indicator or conversational fillers, reduces perceived latency and its harm to satisfaction | strong | Three 2024 and 2025 studies of LLM-powered chatbots and agents. In one, latency above 4 seconds degraded the experience without fillers | [31][32][33] | `mid.ts#5:key` |
| llm_apis-29 | Streamed chat responses stall under unstable networks because one lost packet blocks the rendering of later tokens that already arrived | moderate | A 2024 measurement of ChatGPT, Claude and Bard, with the fix tested in simulation | [34] | `senior.ts#10:key` |
| llm_apis-30 | Routing or cascading queries between a cheap and an expensive model can match the expensive model's quality at a fraction of its cost | strong | GPT-4-era studies from 2023 and 2024 report up to 98 percent savings, 40 percent of GPT-4 cost, and over 2 times. In production, an 8-week 2026 pilot cut cost 58 percent, and a proxy on Claude Code traffic cut it 45.8 percent | [35][36][37][38][40] | `junior.ts#6:key` |
| llm_apis-31 | A router or cascade is only as good as the quality estimate that decides when to escalate, and raw model confidence is miscalibrated for that purpose | moderate | One 2024 theoretical and empirical analysis names the estimator as the critical factor. Two 2026 studies replace raw confidence with calibrated scores on open models | [39][41][42] | `senior.ts#6:key` |
| llm_apis-32 | Reasoning models spend far more tokens on easy problems without an accuracy gain: about 18 times the tokens on basic math, and GPT-5 and o-series models gained nothing from low to high reasoning effort | strong | 53 models in one 2025 study, 33 in another, and o1-mini against o3-mini in a third. Hard problems still benefit, so the claim is about easy tasks | [43][44][45] | `junior.ts#7:key` |
| llm_apis-33 | A higher reasoning effort or a longer thinking budget buys a better answer | folklore | Searched for and contradicted. One 2026 study names it as the implicit assumption of the field, and finds diminishing returns and correct answers abandoned under extended reasoning | [43][45][46] | `junior.ts#7:distractor` |
| llm_apis-34 | Accuracy generally declines as reasoning chains grow, even when problem difficulty is controlled, and newer generations decline less | moderate | o1-mini and o3-mini on Omni-MATH in 2025, and a 2026 budget sweep. This is correlation over chains, not proof that cutting a chain helps | [45][46] | `senior.ts#7:key` |
| llm_apis-35 | Provider prompt caching cut agent API costs by 41 to 80 percent and time to first token by 13 to 31 percent | strong | OpenAI, Anthropic and Google in 2026, over 500 sessions with 10,000-token system prompts. Research systems from 2023 and a 2026 Sonnet 4.6 study agree on direction. Savings start only above the provider cache minimum | [47][48][49] | `mid.ts#6:key` |
| llm_apis-36 | Where the cache boundary sits matters: putting dynamic content at the end of the system prompt and excluding dynamic tool results gave more consistent savings than caching the full context, which could increase latency | moderate | One 2026 study across three providers, with provider-specific differences | [47] | `junior.ts#4:key` |
| llm_apis-37 | Query-aware prompt compression changes the prompt prefix on every call and so defeats prefix caching: on a public agent benchmark it cost 40.1 percent more than no optimization | moderate | One 2026 study on the Claude Sonnet 4.6 API, which also measured a cache hit rate near 0.83 below about 3,500 tokens | [49] | `senior.ts#5:key` |
| llm_apis-38 | Semantic caches with one static similarity threshold give no correctness guarantee, and they return wrong answers when similar queries differ in a critical detail or in conversational context | moderate | Three 2025 studies on embedding caches in front of 2024 and 2025 models | [52][53][54] | `junior.ts#5:key` |
| llm_apis-39 | On repetitive customer-service queries, a semantic cache cut API calls by up to 68.8 percent with more than 97 percent of hits correct | moderate | 2023 and 2024 deployments in front of GPT models. The savings depend on how repetitive the traffic is | [50][51] | `mid.ts#9:key` |
| llm_apis-40 | A semantic cache is safe because similar questions deserve the same answer | folklore | Searched for and contradicted. Static thresholds give unexpected error rates, and multi-turn context makes similar wording mean different things | [52][53][54] | `junior.ts#5:distractor` |
| llm_apis-41 | Rate limiting was the most damaging injected fault for tool-using agents, and LLM workloads make retries and rate limiting more disruptive at the API gateway than conventional workloads do | moderate | Gemini 2.0 Flash and GPT-4o over 1,280 episodes in 2026, plus one 2026 enterprise gateway study | [55][65] | `junior.ts#10:key` |
| llm_apis-42 | Stateless failover between providers keeps the service up but preserves almost none of the conversation history, while forwarding history preserved 99.2 percent, and retries against a fallback need backoff with jitter | moderate | 750 failover events in 2026 | [56] | `mid.ts#8:key` |
| llm_apis-43 | Tool calls are not atomic: a timeout after dispatch leads to duplicate actions when the call is retried, and verify-before-retry with idempotency keys reduces duplicates | moderate | A 2026 simulated environment with injected failures, plus a 2026 gateway failure catalog that found a streaming index collision corrupting tool-call payloads | [57][58] | `mid.ts#7:key` |
| llm_apis-44 | A timed-out tool call failed, so retrying it is safe | folklore | Searched for and contradicted. The source names atomic success-or-failure as the assumption of existing agent frameworks, and measures the duplicate actions it causes | [57] | `mid.ts#7:distractor` |
| llm_apis-45 | Commercial LLM API gateways silently substituted models, truncated output and deviated from announced pricing, and the most severe gateway failures return HTTP 200 | moderate | Ten commercial gateways measured in 2026, plus a five-entry failure catalog | [58][59] | `senior.ts#9:key` |
| llm_apis-46 | Public LLM service failures show weekly and monthly periodicity, with Claude failing more often and ChatGPT taking longer to recover | moderate | Eight services from three providers, incident data up to 2024. Provider behavior will have changed since | [60] | `staff.ts#10:key` |
| llm_apis-47 | LLM questions go unresolved far more often than questions in established fields: 79.03 percent of LLM questions on Stack Overflow had no accepted resolution | moderate | Stack Overflow and the OpenAI forum in 2024. A second study of 29,057 forum questions also rated LLM API questions as hard | [61][62] | `staff.ts#7:key` |
| llm_apis-48 | OpenAI integrations account for 54.49 percent of LLM-specific self-admitted technical debt in 93,142 Python files, with prompt configuration the leading source | moderate | One 2025 repository study. LangChain use accounted for 12.35 percent | [63] | `staff.ts#8:key` |
| llm_apis-49 | 37.3 percent of 3.8K reported bugs in Claude Code, Codex CLI and Gemini CLI stem from API, integration or configuration errors | moderate | One 2026 study of public GitHub issues. API errors were the most common symptom at 18.3 percent | [64] | `staff.ts#9:key` |
| llm_apis-50 | Constrained decoding helped base models and degraded instruction-tuned models on generation tasks, while classification tasks stayed stable | moderate | 11 models across several benchmarks in 2025. Constrained models gained more from added few-shot examples than unconstrained ones | [66] | — |
| llm_apis-51 | Constrained decoding takes schema validity to 100 percent on small models but does not reliably raise semantic accuracy, and it can lower it for smaller models and complex grammars | strong | Three 2026 studies on 0.5B to 8B open models, including Qwen2.5, SmolLM2 and 11 on-device models. Frontier API models were not measured this way | [19][67][68] | — |
| llm_apis-52 | Constrained decoding rescues type-coercion failures but not instruction-semantic failures such as a wrong multi-step function call | moderate | Five 0.6B to 4B models from three families, 14 tasks, Outlines and XGrammar, in 2026 | [67] | — |
| llm_apis-53 | A correct answer can be unusable: with no format prompt, 7B to 9B models scored 0 percent on a strict JSON contract while solving up to 85 percent of the math, and GPT-4o failed by wrapping the JSON in a markdown fence | moderate | One 2026 study on GSM8K and MATH. An optimized system prompt reached 84 to 87 percent output accuracy | [69] | — |
| llm_apis-54 | Constrained decoding added 3.6 to 8.2 times the latency of unconstrained generation on 7B to 9B models | moderate | One 2026 study with local serving. Provider-hosted structured output was not timed | [69] | — |
| llm_apis-55 | JSON is not always the most efficient output format: CSV and TSV did well on flat tabular extraction, while validated or constrained JSON suited tasks that need schema compliance | moderate | One 2026 study on local open models and commercial lightweight models, measuring correctness, latency and tokens | [70] | — |
| llm_apis-56 | Changing only the wording of schema keys changed accuracy under constrained decoding, upward for some models and downward for others | moderate | Seven models on GSM8K and Math500 in 2026, stronger on GSM8K. Agrees with `-21` on field descriptions | [71][21] | — |
| llm_apis-57 | Format-following success varies widely by output shape: lists and composite objects failed most, with success from 0 to 100 percent across tasks | moderate | Gemini 1.5 Pro and a 4-bit Llama 3 8B in 2024, 82.55 percent on average over 24 experiments | [72] | — |
| llm_apis-58 | Most recent closed-weight API models show little or no format tax, and in open-weight models most of the loss comes from the format instruction in the prompt rather than from the decoder | moderate | Six open-weight and four API models in 2026. Decoupling reasoning from formatting recovered most of the loss | [22] | — |
| llm_apis-59 | Plain JSON generation was more accurate than constrained-decoding JSON, which used the fewest tokens | moderate | One 2026 benchmark on several open models, with significant degradation for some models under constraint | [73] | — |
| llm_apis-60 | Six commercial LLM routers across 14 settings did no better than a router that picks at random between two well-chosen models at matched cost, and some did more than 10 points worse | moderate | One 2026 study on a benchmark of eight task categories. The authors trace the gap to routers that ignore difficulty and prefer short queries | [74] | — |
| llm_apis-61 | As the cost budget grows, learned routers default to the most expensive model even when a cheaper one already suffices | moderate | One 2026 study on RouterBench, unimodal and multimodal. A ranking-based router cut cost about 17 percent at GPT-4-level quality | [75] | — |
| llm_apis-62 | Sampling several answers from a small model and keeping the best one lets a router cut cost by up to 60 percent with under a 1 percent quality drop | moderate | One 2025 study on real-world datasets, small open models against a large one | [76] | — |
| llm_apis-63 | Routing on the reasoning strategy as well as the model matched or beat the best single model while cutting tokens and API cost by up to 60 percent | moderate | One 2025 study on reasoning benchmarks, published at the Web Conference 2026 | [77] | — |
| llm_apis-64 | A model's own notion of difficulty differs from human difficulty, and routers that read the model's internal activations beat routers that read surface features such as query length | moderate | Two 2026 studies with open-weight encoders, one predicting closed-model success. Cost cut up to 70 percent on MATH and 74 percent in the other | [78][79] | — |
| llm_apis-65 | Whether a query can go safely to a cheaper model depends jointly on the model pair and the task | moderate | One 2026 study routing between Mixtral-8x7B and GPT-4 at a 24.5 times cost gap, plus all ten Router-Bench models | [80] | — |
| llm_apis-66 | In a production customer-service workload, over 70 percent of queries were routine and within reach of smaller models, and routing cut p99 latency from 1,847 to 387 ms | moderate | One 8-week 2026 enterprise pilot, about 5,000 queries a day | [40] | — |
| llm_apis-67 | A cluster-then-escalate cascade kept 97 to 99 percent of the strongest model's accuracy while cutting time per output token | moderate | One 2026 study. The cascade needs only correctness labels and adapts when the model pool changes | [81] | — |
| llm_apis-68 | Time to first token on a public serving system was often driven by queuing rather than prompt processing, and 8B and 70B models showed nearly the same user-perceived latency | moderate | A five-month trace of 337,000 requests to Apertus models, 2025 to 2026. One open model family on one public deployment | [82] | — |
| llm_apis-69 | The observable features of a request predict its output length poorly, so scheduling by expected size at arrival is hard | moderate | The same 2025 to 2026 Apertus trace | [82] | — |
| llm_apis-70 | Standard serving metrics can improve while the user experience gets worse: delaying some tokens can raise SLO attainment, and abandoning requests can raise system throughput figures | moderate | One 2024 analysis across several open LLM serving systems and workloads | [83] | — |
| llm_apis-71 | Pacing streamed text to the reader's rhythm reduced frustration against standard streaming on programming tasks | moderate | One controlled 2026 study with 24 participants, after a 12-person pilot | [84] | — |
| llm_apis-72 | For a reasoning model, the reasoning that runs before the answer is the main delay before the user sees usable content | moderate | One 2026 study of chain-of-thought streaming under varied network bandwidth | [85] | — |
| llm_apis-73 | In a pipeline of several models, streaming each stage's partial output into the next cut time to first token by up to 93 percent with quality kept | moderate | One 2025 study on Mixture-of-Agents style inference | [86] | — |
| llm_apis-74 | Under a matched compute budget, sampling a 13B code model five times and keeping the output that passes the unit tests beat one output from a 70B model by up to 15 percent | moderate | 2024 code models of several sizes on five tasks. Without unit tests to select the winner, ranking the small model's outputs fell short of the large model | [87] | — |
| llm_apis-75 | A larger model is always the better choice for a task | folklore | Named as a common belief in a 2024 study and contradicted there: repeated small-model calls with test selection beat one large-model call. Two 2025 and 2026 studies found smaller models good enough on most everyday tasks. Serves Cost & Model Selection | [87][88][90] | — |
| llm_apis-76 | Smaller open models such as Gemma-3 and Phi-4 gave strong, reliable results on most everyday occupational tasks, while GPT-4o led at a much higher cost | moderate | Eleven proprietary and open-weight models on ten tasks in 2025, judged by an LLM-based evaluation. Conceptual tasks challenged most models | [88] | — |
| llm_apis-77 | Model efficiency forms a Pareto frontier: the first increases in energy buy large gains, and the last few points of performance cost orders of magnitude more | moderate | 70 or more small models from 2023 to 2025 against two popular LLMs, on five task benchmarks, in 2026 | [89] | — |
| llm_apis-78 | A smaller model is automatically the more efficient choice | folklore | Named as a common assumption in a 2026 study of 70 or more small models and contradicted there: smaller was not automatically more efficient, and more energy did not guarantee better results. Serves Cost & Model Selection | [89] | — |
| llm_apis-79 | Within one model family, the next larger model sometimes gave no gain or did worse on a task, so the size step must be tested rather than assumed | moderate | 26 open models on knowledge-graph engineering tasks in 2025. The effects were local, and size scaling held in general | [90] | — |
| llm_apis-80 | A dynamic router beats sending everything to one well-chosen model | folklore | Searched for and contradicted. A 2026 study names the promise of routers and finds six commercial routers no better than a random pick between two well-chosen models at matched cost. Serves Cost & Model Selection | [74] | — |
| llm_apis-81 | A smaller model always gives the user a faster response | folklore | Named as a common assumption in a 2026 serving-trace study and contradicted there: 8B and 70B models showed nearly the same user-perceived latency, and queuing drove time to first token. Serves Latency & Streaming | [82] | — |
| llm_apis-82 | Asking a model for JSON is a formatting choice that cannot change its answer | folklore | Named as the expectation and as the usual engineering assumption in two 2026 studies, and contradicted by both: the format request and hard constraints lowered accuracy on open and small models. Serves Structured Output & Schemas | [19][22] | — |
| llm_apis-83 | Semantic cache hit rates vary by query category: high-repetition categories such as code reached 40 to 60 percent, while volatile or low-repetition categories reached 5 to 15 percent | moderate | One 2025 analysis of heterogeneous LLM serving workloads. It also found one fixed threshold gave false hits in dense embedding regions and missed paraphrases in sparse ones | [91] | — |
| llm_apis-84 | A semantic cache that ignores how fresh its source is serves stale answers when the underlying knowledge changes, and freshness-aware invalidation cut stale hits by over 92 percent | moderate | Two 2026 studies of caches in front of retrieval-augmented systems, one on real web snapshots and one on a simulated enterprise FAQ | [92][93] | — |
| llm_apis-85 | A semantic cache hit returned 4 to 12 times faster than calling the model, and in one grading workload 45.1 percent of GPT-4 requests could be served from the cache | moderate | A 2025 EdTech deployment of 94,913 student answers graded by GPT-4, and a 2025 multi-turn cache that measured about 10 times lower latency | [94][53] | — |
| llm_apis-86 | About 31 percent of the queries sent to LLM web services repeat an earlier query | moderate | One 2024 user-centric caching study on ChatGPT-era services. The share depends on the workload | [95] | — |
| llm_apis-87 | Exact prompt matching misses prompts that reuse a structure with small variations, and a cache built for that case raised the hit rate by about 20 percent and cut end-to-end latency by about 34 percent in agent workflows | moderate | One 2025 study on repeatable and agentic workflows | [54] | — |
| llm_apis-88 | Verifying near-miss cache candidates with an LLM judge off the critical path served curated answers to 2.4 to 3.9 times more requests with no added latency | moderate | One 2026 trace-driven simulation on conversational and search traffic | [96] | — |
| llm_apis-89 | The embedding model with the best offline ranking score often makes the worst semantic cache at a fixed threshold | moderate | One 2026 study. The gap followed the training objective rather than the data scale | [97] | — |
| llm_apis-90 | The similarity model with the best offline ranking metric will make the best semantic cache | folklore | Named as standard practice in a 2026 study and contradicted there: models with the highest PR-AUC were often the worst in operation. Serves Caching & Reuse | [97] | — |
| llm_apis-91 | On real-world human-to-LLM chat data, caches that ignore semantic connections leave hits and tokens unused, and a semantic design raised the hit ratio by 63 percent and token savings by 77 percent relative to GPTCache | moderate | One 2024 study on real chat-service interaction data | [98] | — |
| llm_apis-92 | With tool calling and a JSON Schema constraint enabled together, several open-weight models stopped calling tools while staying schema-compliant, because the schema mask made the tool-call tokens unreachable | moderate | One 2026 study reproduced in a production agent across several open model families. Each feature worked when tested alone | [99] | — |
| llm_apis-93 | Calls to tools that do not exist concentrate on the raw-JSON invocation surface rather than native tool calling, and model scale does not prevent them: a 675B model matched a 7B to 8B one | moderate | Ten hosted models in 2026, 322 hallucinated calls. Merging several MCP servers into one namespace caused new ones, even in frontier models | [100] | — |
| llm_apis-94 | A parameter-level error in a tool call led to a wrong final answer about 62 percent of the time, and some agents reported tool results they never obtained | moderate | 14,750 traces from nine proprietary and four open-weight models in 2026, under human-validated judging | [101] | — |
| llm_apis-95 | In non-English conversations, tool calls fail even after the right intent and tool are chosen, mostly because the model writes parameter values in the user's language | moderate | One 2026 benchmark in Chinese, Hindi and Igbo. Inference-time fixes reduced the errors and none reached English-level results | [102] | — |
| llm_apis-96 | A separate critic model that flags tool-call errors raised tool-calling accuracy by up to 13 percent over zero-shot prompting and self-correction | moderate | One 2025 study on the Schema-Guided Dialogue dataset, with eight error types | [103] | — |
| llm_apis-97 | Giving a model explicit actions to defer a tool call or ask for clarification reduced tool hallucinations and raised task reliability | moderate | One 2024 study on open models with a dedicated benchmark. Agrees with `-06` | [104] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-10-31 | L1 | 6 | Landscape over tool calls, structured output, cost, caching, nondeterminism and streaming |
| 2 | 2026-10-31 | L2 | 6 | 49 claims graded: 7 strong, 35 moderate, 6 folklore, 1 contested |
| 3 | 2026-11-01 | L3 | 3 | Boundary pass aimed at structured output, routing and latency: 24 keyable claims, `-50` to `-73`. `-24` stays contested |
| 4 | 2026-11-01 | L3 | 3 | Folklore pass aimed at the disconnect: 6 folklore rows and 18 keyable claims, `-74` to `-97` |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `large language model function calling tool use accuracy empirical evaluation`
- `structured output JSON format constraints effect on LLM reasoning performance`
- `LLM API inference cost reduction caching model cascade routing empirical`
- `prompt caching semantic cache LLM API cost latency savings evaluation`
- `LLM output non-determinism temperature zero repeated API calls same input different outputs`
- `streaming responses time to first token perceived latency user experience LLM chatbot`
- `challenges developers face integrating LLM APIs empirical study issues Stack Overflow GitHub`
- `LLM behavior changes over time same model version API drift`
- `reasoning models overthinking excessive tokens cost without accuracy gain`
- `number of tools in context degrades LLM tool selection accuracy tool retrieval`
- `LLM API rate limits errors retries reliability production failures measurement`
- `practitioner assumptions about LLM applications not supported by evidence misconceptions developers`
- `structured output JSON mode constrained decoding accuracy moderating factors model size task type`
- `LLM routing cascade cost savings when routing fails distribution shift query difficulty`
- `LLM streaming time to first token end-to-end latency user satisfaction factors`
- `common assumption that larger more expensive LLM always better, smaller models sufficient for most production tasks`
- `LLM caching misconceptions cache hit rate stale responses semantic cache false positives production evaluation`
- `assumption LLM tool calling reliable in production, function calling errors hallucinated tool names arguments empirical analysis`

The nondeterminism and drift queries returned material that `llm_fundamentals`
already grades, so no row here rests on them. The last query returned papers
on LLMs as research participants and yielded nothing for this area.

## Open gaps

**Pass 3 (QUIZ-386) took the ledger to L3.** Every `strong` and `moderate` row
already named its model generation and its regime, so the three boundary
queries went at the three lines whose boundaries decide an answer: structured
output, routing and latency. `-24` stays `contested` with its reason: `-58`
finds little or no format tax on recent closed-weight models, while `-16`,
`-19` and `-51` find a real cost on small and open models, so model capacity
decides the answer. `-60` and `-61` bound `-30`: routing saves money in
studies, and commercial routers measured in 2026 did no better than a random
pick between two good models. Caching & Reuse, Failures & Maintenance and
Tool Calling & Selection gained nothing in this pass.

**Pass 4 (QUIZ-387) harvested folklore.** Three queries aimed at the
disconnect gave six folklore rows, each from a source that names the belief
and then measures against it: `-75`, `-78` and `-80` serve Cost & Model
Selection, `-81` Latency & Streaming, `-82` Structured Output & Schemas and
`-90` Caching & Reuse. Folklore per line: Tool Calling & Selection 1,
Structured Output & Schemas 2, Caching & Reuse 2, Cost & Model Selection 4,
Latency & Streaming 2, Failures & Maintenance 1. Failures & Maintenance and
Tool Calling & Selection found no new named belief, so their distractors lean
on the findings that a weaker answer contradicts. One uncertainty-based cascade
result (25 of 27 setups) was not graded, because it pulls against `-31` and
one 2024 study cannot settle the pair.

**Six folklore rows landed, and each one came from a source that names the
belief before it measures against it.** `-13`, `-20`, `-26`, `-33`, `-40` and
`-44`. The L3 pass needs boundaries more than new claims: most rows rest on
one 2025 or 2026 study, and the subject moves faster than replication does.

**Thin, and worth an aimed query each:**

- Streaming as an engineering choice. Every streaming row is about perception
  or transport. Nothing measured whether streaming changes error handling,
  partial-output bugs, or how often a client acts on an answer that later
  changes.
- Rate limits as a design input. `-41` and `-42` measure the damage. Nothing
  measured which client strategy, such as queueing, batching or token budgets,
  reduces it.
- Batch APIs and cost. No query reached asynchronous batch endpoints.
- Long-running cost in production. The cost rows are per-request or per-session.
  Nothing tracked an application's token bill over months.

**Uncovered by the bank:** `-14` and `-27` key no question. `-14` is the 2024
form of a finding that `-15` and `-16` refine, and `-27` is a weaker form of
`-25`. The contested row `-24` keys nothing by design.

**What no claim here can reach.** Prices, rate-limit numbers and parameter
names for a given provider. These change by the month and are reference
facts, not findings.

## Sources

1. [LongFuncEval: Measuring the effectiveness of long context models for function calling](https://consensus.app/papers/details/7065b46d479953eeb85434b51a014c27/?utm_source=claude_desktop) (K. Kate et al., 2025, 27 citations, ArXiv, DOI: 10.48550/arxiv.2505.10570)
2. [RAG-MCP: Mitigating Prompt Bloat in LLM Tool Selection via Retrieval-Augmented Generation](https://consensus.app/papers/details/4b802b3e07195fddbea8438a18d45a47/?utm_source=claude_desktop) (Tiantian Gan et al., 2025, 40 citations, ArXiv, DOI: 10.48550/arxiv.2505.03275)
3. [How Many Tools Should an LLM Agent See? A Chance-Corrected Answer](https://consensus.app/papers/details/a44b9a4e92fe5aaea752e564e036d225/?utm_source=claude_desktop) (Vyzantinos Repantis et al., 2026, 11 citations, ArXiv, DOI: 10.48550/arxiv.2605.24660)
4. [ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents](https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop) (Rahul Babu et al., 2026, 10 citations, ArXiv, DOI: 10.48550/arxiv.2606.06284)
5. [Semantic Tool Discovery for Large Language Models: A Vector-Based Approach to MCP Tool Selection](https://consensus.app/papers/details/d80040b8d7e053138e7f0388e14c638d/?utm_source=claude_desktop) (Sarat Mudunuri et al., 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2603.20313)
6. [Hi‐RAG: A Hierarchical Retrieval‐Augmented Generation Framework for Scalable and Generalisable Tool Selection in Large Language Model Agents](https://consensus.app/papers/details/56b66b5334105705b0a7da10baf239d8/?utm_source=claude_desktop) (Wei Tian et al., 2026, 2 citations, Expert Systems, DOI: 10.1111/exsy.70341)
7. [ToolHop: A Query-Driven Benchmark for Evaluating Large Language Models in Multi-Hop Tool Use](https://consensus.app/papers/details/a9faef6b492d5f2da269e77a72a8e7f2/?utm_source=claude_desktop) (Junjie Ye et al., 2025, 61 citations, DOI: 10.48550/arxiv.2501.02506)
8. [APIFlow-Bench: Measuring Whether Agents Survive Long, Dependent API Workflows](https://consensus.app/papers/details/9fe4c35dd8705992869be157eff85649/?utm_source=claude_desktop) (Zelin Wan et al., 2026, 2 citations, DOI: 10.48550/arxiv.2608.29128)
9. [Learning to Ask: When LLM Agents Meet Unclear Instruction](https://consensus.app/papers/details/1eabd136edba5e72a22c51a0ac39abdb/?utm_source=claude_desktop) (Wenxuan Wang et al., 2024, 58 citations, DOI: 10.18653/v1/2025.emnlp-main.1104)
10. [ToolFailBench: Diagnosing Tool-Use Failures in LLM Agents](https://consensus.app/papers/details/4f49d767fb1755a392df6dcbdb8832f9/?utm_source=claude_desktop) (Harsh Soni, 2026, 13 citations, ArXiv, DOI: 10.48550/arxiv.2607.04686)
11. [MultiCAT-Bench: A Multi-Categorical Agent Tool Use Benchmark](https://consensus.app/papers/details/8a38d4401e8255528b2184187868ebb1/?utm_source=claude_desktop) (A. Vyatkin et al., 2026, 2 citations, IEEE Access, DOI: 10.1109/access.2026.3710376)
12. [Instruction-Following Evaluation in Function Calling for Large Language Models](https://consensus.app/papers/details/07cbef01cd2c5fc49b0916a083a4eba4/?utm_source=claude_desktop) (Nikolai Skripko, 2025, 4 citations, ArXiv, DOI: 10.48550/arxiv.2509.18420)
13. [ToolRobustBench: Stage-Wise Perturbation Evaluation and Failure Diagnosis for Tool-Calling Agents](https://consensus.app/papers/details/821d89ab7f8d5af2a99fbfc27d409852/?utm_source=claude_desktop) (YiShan Zheng et al., 2026, 5 citations, DOI: 10.48550/arxiv.2608.23635)
14. [Beyond Function Calling: Benchmarking Tool-Using Agents under Tool-Environment Unreliability](https://consensus.app/papers/details/d402536b68e0515a806f242d223cb40f/?utm_source=claude_desktop) (Yang Tian et al., 2026, 10 citations, ArXiv, DOI: 10.48550/arxiv.2606.25819)
15. [Improving Large Language Models Function Calling and Interpretability via Guided-Structured Templates](https://consensus.app/papers/details/ba719efcecdc5a15a256fb436ccc7229/?utm_source=claude_desktop) (Hy Dang et al., 2025, 7 citations, DOI: 10.48550/arxiv.2509.18076)
16. [An Empirical Evaluation of LLM Function Calling in Enterprise Backend Systems: Latency, Reliability, and Development Trade-offs](https://consensus.app/papers/details/6832571fe69954498d55cdb26ac78854/?utm_source=claude_desktop) (M. A. Ala'anzy et al., 2026, 0 citations, ICECET 2026, DOI: 10.1109/icecet65726.2026.11633280)
17. [Let Me Speak Freely? A Study On The Impact Of Format Restrictions On Large Language Model Performance.](https://consensus.app/papers/details/cbd57e5c99845024b43f2ab0dfd3439a/?utm_source=claude_desktop) (Zhi Rui Tam et al., 2024, 137 citations, DOI: 10.48550/arxiv.2408.02442)
18. [Structure Tax: How Structured Output affects LLMs Performance](https://consensus.app/papers/details/23f9ab5cd0435092972186d797d2b9b5/?utm_source=claude_desktop) (Vineet Kumar et al., 2026, 0 citations, DOI: 10.48550/arxiv.2610.12056)
19. [The Constraint Tax: Measuring Validity-Correctness Tradeoffs in Structured Outputs for Small Language Models](https://consensus.app/papers/details/ee17c0bc7af550088964b69ccf332aad/?utm_source=claude_desktop) (Jaideep Ray, 2026, 5 citations, ArXiv, DOI: 10.48550/arxiv.2605.26128)
20. [Quantifying the Impact of Structured Output Format on Large Language Models through Causal Inference](https://consensus.app/papers/details/2b93f53aaf3251d8b00bc976754392fc/?utm_source=claude_desktop) (Han Yuan et al., 2025, 7 citations, DOI: 10.18653/v1/2026.findings-eacl.91)
21. [Your Prompt Is Not the Only Prompt: How Much Do LLMs Weight Structured-Output Schema Descriptions?](https://consensus.app/papers/details/b886fe4c6ef55bc5920690179216b883/?utm_source=claude_desktop) (Sin-Ying Lin, 2026, 3 citations, DOI: 10.48550/arxiv.2608.08254)
22. [The Format Tax](https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop) (Ivan Lee et al., 2026, 3 citations, ArXiv, DOI: 10.48550/arxiv.2604.03616)
23. [Capacity, Not Format: Rethinking Structured Reasoning Failures](https://consensus.app/papers/details/3a59e70beb1c5d29863e3a0f860e3005/?utm_source=claude_desktop) (Heng Fan, 2026, 3 citations, ArXiv, DOI: 10.48550/arxiv.2606.09410)
24. [The Hidden Cost of Structured Generation in LLMs: Draft-Conditioned Constrained Decoding](https://consensus.app/papers/details/6c80301daed95497bbf043c43ee9555f/?utm_source=claude_desktop) (A. Reddy et al., 2026, 6 citations, DOI: 10.48550/arxiv.2603.03305)
25. [Influence of structured output constraints on GPT-5-Thinking, Gemini 2.5 Pro, and open-weight LLMs for radiology protocol selection](https://consensus.app/papers/details/1da01904be6a5215aec90f9531cfcbb8/?utm_source=claude_desktop) (M. Bahaaeldin et al., 2026, 1 citations, European Radiology Experimental, DOI: 10.1186/s41747-026-00712-3)
26. [Compound Prompt Constraints in LLM Code Generation: A Factorial Study of Format, Persona, and Urgency](https://consensus.app/papers/details/5aca4483b99f56609cc0a06c02011244/?utm_source=claude_desktop) (Shrenik Jadhav et al., 2026, 0 citations, DOI: 10.48550/arxiv.2609.03156)
27. [Where vs What: Decomposing Structural and Content Failures in LLM-Generated Structured Outputs](https://consensus.app/papers/details/1c6a755e3e7e51e9a0f94e652a4926e2/?utm_source=claude_desktop) (Yiwen Zhang et al., 2026, 0 citations, DOI: 10.48550/arxiv.2608.25358)
28. [The Impact of Response Latency and Task Type on Human-LLM Interaction and Perception](https://consensus.app/papers/details/cd6bf56294c05192805dc43d6d5e71d7/?utm_source=claude_desktop) (Felicia Fang-Yi Tan et al., 2026, 7 citations, CHI 2026, DOI: 10.1145/3772318.3790716)
29. [Assessing the Influence of End-to-End Request Latency and Response Length on Waiting Time Satisfaction of LLM Users](https://consensus.app/papers/details/b7be780b6a0a5aeeab47f9b3e8467073/?utm_source=claude_desktop) (Florian Schlechte et al., 2025, 1 citations, QoMEX 2025, DOI: 10.1109/qomex65720.2025.11219949)
30. [Opposing Effects of Response Time in Human-Chatbot Interaction](https://consensus.app/papers/details/25a934351eb25a6fb564c455486118f9/?utm_source=claude_desktop) (Ulrich Gnewuch et al., 2022, 109 citations, Bus. Inf. Syst. Eng., DOI: 10.1007/s12599-022-00755-x)
31. [From Seconds to Sentiments: Differential Effects of Chatbot Response Latency on Customer Evaluations](https://consensus.app/papers/details/18cdbe87ea2a5f3b8ba82abbb9c11f2c/?utm_source=claude_desktop) (Kaeun Kim et al., 2025, 17 citations, International Journal of Human–Computer Interaction, DOI: 10.1080/10447318.2025.2508915)
32. [Mitigating Response Delays in Free-Form Conversations with LLM-powered Intelligent Virtual Agents](https://consensus.app/papers/details/b43d7ecde43d59b79778c4bfb14e834d/?utm_source=claude_desktop) (Mykola Maslych et al., 2025, 40 citations, CUI 2025, DOI: 10.1145/3719160.3736636)
33. [Investigating the Impact of Multimodal Feedback on User-Perceived Latency and Immersion with LLM-Powered Embodied Conversational Agents in Virtual Reality](https://consensus.app/papers/details/ca7cc3226f2956f8b4f01898a44fc582/?utm_source=claude_desktop) (Morad Elfleet et al., 2024, 35 citations, IVA 2024, DOI: 10.1145/3652988.3673965)
34. [Chatterbox: Robust Transport for LLM Token Streaming under Unstable Network](https://consensus.app/papers/details/cecc2b9dc13b594a9beedd7ced7d3ecb/?utm_source=claude_desktop) (Hanchen Li et al., 2024, 2 citations, ArXiv, DOI: 10.48550/arxiv.2401.12961)
35. [FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance](https://consensus.app/papers/details/724bf395d6a95d449b6ac241f2a115d4/?utm_source=claude_desktop) (Lingjiao Chen et al., 2023, 1206 citations, ArXiv, DOI: 10.48550/arxiv.2305.05176)
36. [Hybrid LLM: Cost-Efficient and Quality-Aware Query Routing](https://consensus.app/papers/details/9123c513bf805feda0288b7d0170a592/?utm_source=claude_desktop) (Dujian Ding et al., 2024, 505 citations, ArXiv, DOI: 10.48550/arxiv.2404.14618)
37. [RouteLLM: Learning to Route LLMs with Preference Data](https://consensus.app/papers/details/c8c2662d3c8a5019b041765c7ffe873a/?utm_source=claude_desktop) (Isaac Ong et al., 2024, 892 citations, ArXiv, DOI: 10.48550/arxiv.2406.18665)
38. [Large Language Model Cascades with Mixture of Thoughts Representations for Cost-efficient Reasoning](https://consensus.app/papers/details/8c3c6384ae0f5b76ae62b62820e26738/?utm_source=claude_desktop) (Murong Yue et al., 2023, 204 citations, ArXiv, DOI: 10.48550/arxiv.2310.03094)
39. [UCCI: Calibrated Uncertainty for Cost-Optimal LLM Cascade Routing](https://consensus.app/papers/details/4225293604605788bcc5bfcb57a31e95/?utm_source=claude_desktop) (Varun Kotte, 2026, 5 citations, ArXiv, DOI: 10.48550/arxiv.2605.18796)
40. [RouteNLP: Closed-Loop LLM Routing with Conformal Cascading and Distillation Co-Optimization](https://consensus.app/papers/details/2405acd6f29c59c8a2a8ff723d19bf4d/?utm_source=claude_desktop) (Dong Guo et al., 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2604.23577)
41. [A Unified Approach to Routing and Cascading for LLMs](https://consensus.app/papers/details/a2db570f3cce5fedb139a619a780512a/?utm_source=claude_desktop) (Jasper Dekoninck et al., 2024, 114 citations, ArXiv, DOI: 10.48550/arxiv.2410.10347)
42. [Conformal Cascade: Distribution-Free Accuracy Guarantees for Multi-Tier LLM Inference](https://consensus.app/papers/details/f4d15b76e7b653fb81e9950478af1e8e/?utm_source=claude_desktop) (Yi-Fan Dou et al., 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2607.25018)
43. [Do LLMs Overthink Basic Math Reasoning? Benchmarking the Accuracy-Efficiency Tradeoff in Language Models](https://consensus.app/papers/details/234cab4a4f82528c97e5ef1a730cc3a3/?utm_source=claude_desktop) (Gaurav Srivastava et al., 2025, 10 citations, DOI: 10.18653/v1/2026.findings-acl.1285)
44. [OptimalThinkingBench: Evaluating Over and Underthinking in LLMs](https://consensus.app/papers/details/95498c1dfb835f3a9516c7b4360f267a/?utm_source=claude_desktop) (Pranjal Aggarwal et al., 2025, 39 citations, ArXiv, DOI: 10.48550/arxiv.2508.13141)
45. [The relationship between reasoning and performance in large language models—o3 (mini) thinks harder, not longer](https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop) (Marthe Ballon et al., 2025, 52 citations, Scientific Reports, DOI: 10.1038/s41598-026-50923-2)
46. [When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling](https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop) (Shuran Zhou et al., 2026, 21 citations, DOI: 10.48550/arxiv.2604.10739)
47. [Don't Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks](https://consensus.app/papers/details/29aa5eb8e4a551bfbd9ea97da62ae385/?utm_source=claude_desktop) (Elias Lumer et al., 2026, 22 citations, ArXiv, DOI: 10.48550/arxiv.2601.06007)
48. [Prompt Cache: Modular Attention Reuse for Low-Latency Inference](https://consensus.app/papers/details/ba84ba1143da5ec88312c69e58f78fb8/?utm_source=claude_desktop) (In Gim et al., 2023, 408 citations, ArXiv, DOI: 10.48550/arxiv.2311.04934)
49. [Cache-Aware Prompt Compression:A Two-Tier Cost Model for LLM API Caching](https://consensus.app/papers/details/54da3359afc5564795e187c4134f44a9/?utm_source=claude_desktop) (Yangfan Song, 2026, 1 citations, ArXiv, DOI: 10.48550/arxiv.2607.15516)
50. [GPT Semantic Cache: Reducing LLM Costs and Latency via Semantic Embedding Caching](https://consensus.app/papers/details/af944924602656cab72aad7183eb769b/?utm_source=claude_desktop) (S. Regmi et al., 2024, 33 citations, ArXiv, DOI: 10.48550/arxiv.2411.05276)
51. [GPTCache: An Open-Source Semantic Cache for LLM Applications Enabling Faster Answers and Cost Savings](https://consensus.app/papers/details/f2650a9c92935cffb3d250886a2385c2/?utm_source=claude_desktop) (Bang Fu, 2023, 172 citations, NLP-OSS 2023, DOI: 10.18653/v1/2023.nlposs-1.24)
52. [vCache: Verified Semantic Prompt Caching](https://consensus.app/papers/details/d2d619ac3d7b5d17b8277a06455b1390/?utm_source=claude_desktop) (L. G. Schroeder et al., 2025, 19 citations, DOI: 10.48550/arxiv.2502.03771)
53. [ContextCache: Context-Aware Semantic Cache for Multi-Turn Queries in Large Language Models](https://consensus.app/papers/details/bd970311d30653c1b3168d64133095c2/?utm_source=claude_desktop) (Jianxin Yan et al., 2025, 16 citations, ArXiv, DOI: 10.14778/3750601.3750679)
54. [Generative Caching for Structurally Similar Prompts and Responses](https://consensus.app/papers/details/4e58558a36df5a999389bbcbb62f886a/?utm_source=claude_desktop) (Sarthak Chakraborty et al., 2025, 5 citations, ArXiv, DOI: 10.48550/arxiv.2511.17565)
55. [ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions](https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop) (Aayush Gupta, 2026, 48 citations, ArXiv, DOI: 10.48550/arxiv.2601.06112)
56. [ContinuityBench: A Benchmark and Systems Study of Stateful Failover in Multi-Provider LLM Routing](https://consensus.app/papers/details/8548b7d2ab0f5e2092c1c3f46a8228ea/?utm_source=claude_desktop) (Vishal Pandey et al., 2026, 3 citations, ArXiv, DOI: 10.48550/arxiv.2607.15899)
57. [Verified Tool Calls Improve LLM Agent Reliability Under Non-Atomic Failures](https://consensus.app/papers/details/89b0d4f8583458f4827663cce73bc63b/?utm_source=claude_desktop) (Isham Kalappurackal Mansoor et al., 2026, 10 citations, DOI: 10.48550/arxiv.2608.02645)
58. [FailureAtlas: A Taxonomy of Failure Modes in Multi-Provider LLM Serving Infrastructure](https://consensus.app/papers/details/6832d4876f7656519b29128fce9f5bfc/?utm_source=claude_desktop) (Vishal Pandey et al., 2026, 0 citations, ArXiv, DOI: 10.48550/arxiv.2607.17525)
59. [Behavioral Consistency and Transparency Analysis on Large Language Model API Gateways](https://consensus.app/papers/details/0318ae6bafcf56d1b45def4c697f1a7c/?utm_source=claude_desktop) (Guan-Jie Lin et al., 2026, 5 citations, IMC 2026, DOI: 10.1145/3777912.3809156)
60. [An Empirical Characterization of Outages and Incidents in Public Services for Large Language Models](https://consensus.app/papers/details/2388cb41c10557668316d5691ace1188/?utm_source=claude_desktop) (Xiaoyu Chu et al., 2025, 7 citations, ICPE 2025, DOI: 10.1145/3676151.3719372)
61. [Developer Challenges on Large Language Models: A Study of Stack Overflow and OpenAI Developer Forum Posts](https://consensus.app/papers/details/2bb2ae32e329515eaa889cec320c6556/?utm_source=claude_desktop) (Khairul Alam et al., 2024, 5 citations, ArXiv, DOI: 10.48550/arxiv.2411.10873)
62. [An Empirical Study on Challenges for LLM Application Developers](https://consensus.app/papers/details/08bb8e858f1a5f63aa013b2feb7ea6e3/?utm_source=claude_desktop) (Xiang Chen et al., 2024, 80 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3715007)
63. [PromptDebt: A Comprehensive Study of Technical Debt Across LLM Projects](https://consensus.app/papers/details/a07373a327b856719e01cfc792a08165/?utm_source=claude_desktop) (Ahmed Aljohani et al., 2025, 8 citations, EASE 2025, DOI: 10.1145/3756681.3756976)
64. [Engineering Pitfalls in AI Coding Tools: An Empirical Study of Bugs in Claude Code, Codex, and Gemini CLI](https://consensus.app/papers/details/0020add312c5549c935ef34b758b66a9/?utm_source=claude_desktop) (Ruixin Zhang et al., 2026, 9 citations, FSE 2026, DOI: 10.1145/3803437.3805213)
65. [Large Language Models as a Stress Test for Enterprise API Gateways](https://consensus.app/papers/details/27bda4bd5882568f9dfbbea761f3f5e1/?utm_source=claude_desktop) (Zi-Xin Wang, 2026, 0 citations, ICDCSW 2026, DOI: 10.1109/icdcsw72724.2026.00028)
66. [The Hidden Cost of Structure: How Constrained Decoding Affects Language Model Performance](https://consensus.app/papers/details/35a57311c4e65b379c95c6f320e1b862/?utm_source=claude_desktop) (Maximilian Schall et al., 2025, 15 citations, DOI: 10.26615/978-954-452-098-4-124)
67. [Constrained Decoding Eliminates Structural Failures in Small LLMs but Reveals a Scale-Dependent Semantic Gap](https://consensus.app/papers/details/bc93cf25ad62511abd46c208f4032e88/?utm_source=claude_desktop) (Akash Chavan, 2026, 1 citations, DOI: 10.48550/arxiv.2609.23742)
68. [StructureBench: A Unified Benchmark Suite for Multi-Scenario Structured Generation Tasks with On-Device Models](https://consensus.app/papers/details/9bcc0308f2cf5b5290786eb6b6c65cfa/?utm_source=claude_desktop) (Xiao-Kun Xiong et al., 2026, 0 citations, IJCAI 2026, DOI: 10.24963/ijcai.2026/267)
69. [When Correct Isn't Usable: Improving Structured Output Reliability in Small Language Models](https://consensus.app/papers/details/c681b96f67fe5162ae4119ac060f025a/?utm_source=claude_desktop) (C. Galeone et al., 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2605.02363)
70. [Research on Structured Output of Large Language Models Based on Dual-Dimensional Testing](https://consensus.app/papers/details/53a4c56247b45c69bae682b35d66b5d9/?utm_source=claude_desktop) (Chao Zhang, 2026, 0 citations, Applied and Computational Engineering, DOI: 10.54254/2755-2721/2026.gl37071)
71. [Schema Key Wording as an Instruction Channel in Structured Generation under Constrained Decoding](https://consensus.app/papers/details/b2abf9fd18275f3ab25b5ee9de214f65/?utm_source=claude_desktop) (Yi-Fan Le, 2026, 4 citations, ArXiv, DOI: 10.48550/arxiv.2604.14862)
72. [StructuredRAG: JSON Response Formatting with Large Language Models](https://consensus.app/papers/details/249b875153365e7581af57cf9cac82a3/?utm_source=claude_desktop) (C. Shorten et al., 2024, 48 citations, ArXiv, DOI: 10.48550/arxiv.2408.11061)
73. [Token-Oriented Object Notation vs JSON: A Benchmark of Plain and Constrained Decoding Generation](https://consensus.app/papers/details/b6fd8cd92abc5701baed61ebbbfd1e96/?utm_source=claude_desktop) (I. Matveev, 2026, 4 citations, ArXiv, DOI: 10.48550/arxiv.2603.03306)
74. [Dynamic LLM Routers are Often Misguided](https://consensus.app/papers/details/cc8e4e1ff5695a20924f856deeaf60f1/?utm_source=claude_desktop) (Sam Wang et al., 2026, 1 citations, DOI: 10.48550/arxiv.2610.02762)
75. [When Routing Collapses: On the Degenerate Convergence of LLM Routers](https://consensus.app/papers/details/da6fa589e0af5c5790074b8ecf2b53a8/?utm_source=claude_desktop) (Guannan Lai et al., 2026, 13 citations, ArXiv, DOI: 10.48550/arxiv.2602.03478)
76. [BEST-Route: Adaptive LLM Routing with Test-Time Optimal Compute](https://consensus.app/papers/details/73d082688c81538f99d1268283b4d715/?utm_source=claude_desktop) (Dujian Ding et al., 2025, 85 citations, ArXiv, DOI: 10.48550/arxiv.2506.22716)
77. [Adaptive Model and Strategy Routing for Cost-Efficient LLM Services](https://consensus.app/papers/details/23c8cfd6347757c39a5156aa9d8e81d6/?utm_source=claude_desktop) (Zhi-Hong Pan et al., 2025, 23 citations, Proceedings of the ACM Web Conference 2026, DOI: 10.1145/3774904.3792556)
78. [LLMs Encode Their Failures: Predicting Success from Pre-Generation Activations](https://consensus.app/papers/details/373e7f7191ab504cab5962ba051fa9ca/?utm_source=claude_desktop) (William Lugoloobi et al., 2026, 18 citations, ArXiv, DOI: 10.48550/arxiv.2602.09924)
79. [LLM Router: Rethinking Routing with Prefill Activations](https://consensus.app/papers/details/f61a71b8813e54aea5372cf046c91da5/?utm_source=claude_desktop) (Tanay Varshney et al., 2026, 6 citations, ArXiv, DOI: 10.48550/arxiv.2603.20895)
80. [Conformal LLM Routing with Distribution-Free Safety Guarantees](https://consensus.app/papers/details/11b88673388f539db2c5f762f9a00a66/?utm_source=claude_desktop) (I. Uddin et al., 2026, 7 citations, DOI: 10.18653/v1/2026.acl-srw.70)
81. [Cluster, Route, Escalate: Cascaded Framework for Cost-Aware LLM Serving](https://consensus.app/papers/details/dec219bf885a531ebee7102d709683c8/?utm_source=claude_desktop) (Yasmin Moslem et al., 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2606.27457)
82. [Where the Time Goes: Analysis of a Public LLM Serving System](https://consensus.app/papers/details/ecd8977d4aa25c07bf72532a4f0df1ac/?utm_source=claude_desktop) (Ehsan Yousefzadeh-Asl-Miandoab et al., 2026, 0 citations, EuroMLSys 2026, DOI: 10.1145/3805621.3807650)
83. [Revisiting Service Level Objectives and System Level Metrics in Large Language Model Serving](https://consensus.app/papers/details/836adbd7216a5301b45e50941027ed43/?utm_source=claude_desktop) (Zhi-Bin Wang et al., 2024, 13 citations, DOI: 10.48550/arxiv.2410.14257)
84. [Just-in-Time Tokens: Adaptive Token Pacing for Cognitive-Friendly LLM Streaming](https://consensus.app/papers/details/a5aae834ac455221a1c384b6309d5053/?utm_source=claude_desktop) (Hailiang Zhu et al., 2026, 0 citations, CHI EA 2026, DOI: 10.1145/3772363.3798936)
85. [DRLLMS: Network-Adaptive Reasoning Control for Interactive LLM Streaming](https://consensus.app/papers/details/3368074200395859b005c8ebe001303a/?utm_source=claude_desktop) (Tao Lyu et al., 2026, 0 citations, NOSSDAV 2026, DOI: 10.1145/3798065.3798072)
86. [Staircase Streaming for Low-Latency Multi-Agent Inference](https://consensus.app/papers/details/e2a85cf1225f554ab30f9d9f4f57fa3c/?utm_source=claude_desktop) (Junlin Wang et al., 2025, 4 citations, ArXiv, DOI: 10.48550/arxiv.2510.05059)
87. [The Larger the Better? Improved LLM Code-Generation via Budget Reallocation](https://consensus.app/papers/details/59a1358baa36595e85a2b3cb1ff157aa/?utm_source=claude_desktop) (Michael Hassid et al., 2024, 54 citations, ArXiv, DOI: 10.48550/arxiv.2404.00725)
88. [Sustainability via LLM Right-sizing](https://consensus.app/papers/details/8662a804147755ebb123801ca625a21d/?utm_source=claude_desktop) (Jennifer Haase et al., 2025, 3 citations, IEEE Transactions on Sustainable Computing, DOI: 10.1109/tsusc.2026.3697261)
89. [Mapping the Efficiency Landscape of Small Language Models](https://consensus.app/papers/details/b8aa42dd72e252dfb3b9e2d276046695/?utm_source=claude_desktop) (Fabian Reichwald et al., 2026, 0 citations, IJCAI 2026, DOI: 10.24963/ijcai.2026/627)
90. [How do Scaling Laws Apply to Knowledge Graph Engineering Tasks? The Impact of Model Size on Large Language Model Performance](https://consensus.app/papers/details/df663a765f135d0680d550776ce1caca/?utm_source=claude_desktop) (Desiree Heim et al., 2025, 5 citations, ArXiv, DOI: 10.48550/arxiv.2505.16276)
91. [Category-Aware Semantic Caching for Heterogeneous LLM Workloads](https://consensus.app/papers/details/032752b7f2b6583a9d8c440cbf2b55c0/?utm_source=claude_desktop) (Chen Wang et al., 2025, 6 citations, ArXiv, DOI: 10.48550/arxiv.2510.26835)
92. [Risk-Constrained Freshness-Aware Semantic Caching for Open-Web Retrieval-Augmented LLMs](https://consensus.app/papers/details/1fcca3621c21550f8f05a693a6762339/?utm_source=claude_desktop) (Muhammad Mansoor et al., 2026, 3 citations, ArXiv, DOI: 10.48550/arxiv.2607.04281)
93. [CacheSense: Freshness-Aware Semantic Caching with Selective Invalidation for LLM-Serving Backends](https://consensus.app/papers/details/bb7becbb06bb546abbc7d82d62ed9773/?utm_source=claude_desktop) (Si-Yuan Dang et al., 2026, 17 citations, CAIBDA 2026, DOI: 10.1109/caibda70336.2026.11621808)
94. [Evaluating Semantic Caching in Practice: A Study on a LLM-Driven Distributed Application in a Brazilian EdTech](https://consensus.app/papers/details/df97655d5ad85d6485a746c8df87f261/?utm_source=claude_desktop) (Henrique Lopes Nóbrega et al., 2025, 0 citations, SBRC 2025, DOI: 10.5753/sbrc_estendido.2025.6685)
95. [MeanCache: User-Centric Semantic Cache for Large Language Model Based Web Services](https://consensus.app/papers/details/9f22d1b3895f5d068af2614ef00e4f7b/?utm_source=claude_desktop) (authors not returned, 11 citations; the 2024 IPDPS version is by Waris Gill et al.)
96. [Asynchronous Verified Semantic Caching for Tiered LLM Architectures](https://consensus.app/papers/details/94479ad684eb574dbf3ae38e43cf88bb/?utm_source=claude_desktop) (Asmita Singh et al., 2026, 3 citations, EuroMLSys 2026, DOI: 10.1145/3805621.3807627)
97. [Closing the Operational Gap in Semantic Caching](https://consensus.app/papers/details/610327e26688506188294897751bbcb7/?utm_source=claude_desktop) (Aditeya Baral et al., 2026, 1 citations)
98. [SCALM: Towards Semantic Caching for Automated Chat Services with Large Language Models](https://consensus.app/papers/details/bce4ca3e48db5ec49b14ba2e99ff7430/?utm_source=claude_desktop) (Jiaxing Li et al., 2024, 32 citations, IWQoS 2024, DOI: 10.1109/iwqos61813.2024.10682957)
99. [Constraint Tax in Open-Weight LLMs: An Empirical Study of Tool Calling Suppression Under Structured Output Constraints](https://consensus.app/papers/details/7f4eed2f741d5d72a07b358cfd318574/?utm_source=claude_desktop) (Fang-Zheng Li et al., 2026, 3 citations, ArXiv, DOI: 10.48550/arxiv.2606.25605)
100. [Closed-World Resolution Against Tool Hallucination in LLM Agents](https://consensus.app/papers/details/d70e9768f8005db896c00672784a8657/?utm_source=claude_desktop) (Lax Iyer, 2026, 0 citations)
101. [Auditing Automated Evaluation, Error Propagation, and Runtime Mitigation in Tool-Using Language Agents](https://consensus.app/papers/details/acf787dc0f7a5339bc846685d7c7e9e2/?utm_source=claude_desktop) (Bhaskar Gurram, 2026, 12 citations, DOI: 10.48550/arxiv.2604.16706)
102. [Lost in Execution: On the Multilingual Robustness of Tool Calling in Large Language Models](https://consensus.app/papers/details/b454a757c7225545a8095ea578b14c34/?utm_source=claude_desktop) (Zheng Luo et al., 2026, 14 citations, ArXiv, DOI: 10.48550/arxiv.2601.05366)
103. [ToolCritic: Detecting and Correcting Tool-Use Errors in Dialogue Systems](https://consensus.app/papers/details/24d1415f1bd05e2b806205a8bd8aaa74/?utm_source=claude_desktop) (Hassan Hamad et al., 2025, 6 citations, ArXiv, DOI: 10.48550/arxiv.2510.17052)
104. [Reducing Tool Hallucination via Reliability Alignment](https://consensus.app/papers/details/fea634fc5cb15dc790bc72020a19201a/?utm_source=claude_desktop) (Hong-Shen Xu et al., 2024, 54 citations, ArXiv, DOI: 10.48550/arxiv.2412.04141)
