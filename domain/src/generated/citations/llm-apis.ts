// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: llm_apis

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "About how much time does caching save on the long reply?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-118",
            "claim": "Prefix reuse gives large first-token latency savings in one regime and loses them under cache memory pressure, while its effectiveness barely changes with concurrency or output length",
            "grade": "moderate",
            "boundary": "One 2026 benchmark on an NVIDIA H100 with vLLM and TensorRT-LLM, on chat and retrieval workloads",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "PrefixBench-H100: Characterizing Prefix Reuse and Time-to-First-Token in H100 LLM Serving",
                    "url": "https://consensus.app/papers/details/6ef288113b6f5590ad8c9ee953afed24/?utm_source=claude_desktop",
                    "authors": "Omkar Shewale et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Does your test of the room lookup support your colleague's plan for the new tool?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-128",
            "claim": "Processing a complex JSON tool response remains hard even for frontier models, and the processing strategy changed results by 3 to 50 percent",
            "grade": "moderate",
            "boundary": "15 open and closed models in 2025. The best strategy depended on the size of the output and the reasoning it needed",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "How Good Are LLMs at Processing Tool Outputs?",
                    "url": "https://consensus.app/papers/details/e2e692ff4e5356c78b43562ea85e859e/?utm_source=claude_desktop",
                    "authors": "K. Kate et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "For which hotel question do you need a different way to handle the result?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-128",
            "claim": "Processing a complex JSON tool response remains hard even for frontier models, and the processing strategy changed results by 3 to 50 percent",
            "grade": "moderate",
            "boundary": "15 open and closed models in 2025. The best strategy depended on the size of the output and the reasoning it needed",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "How Good Are LLMs at Processing Tool Outputs?",
                    "url": "https://consensus.app/papers/details/e2e692ff4e5356c78b43562ea85e859e/?utm_source=claude_desktop",
                    "authors": "K. Kate et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "For which questions could this limit cause trouble?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-89",
            "claim": "The embedding model with the best offline ranking score often makes the worst semantic cache at a fixed threshold",
            "grade": "moderate",
            "boundary": "One 2026 study. The gap followed the training objective rather than the data scale",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Closing the Operational Gap in Semantic Caching",
                    "url": "https://consensus.app/papers/details/610327e26688506188294897751bbcb7/?utm_source=claude_desktop",
                    "authors": "Aditeya Baral et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can more thinking spoil an answer that was right?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-34",
            "claim": "Accuracy generally declines as reasoning chains grow, even when problem difficulty is controlled, and newer generations decline less",
            "grade": "moderate",
            "boundary": "o1-mini and o3-mini on Omni-MATH in 2025, and a 2026 budget sweep. This is correlation over chains, not proof that cutting a chain helps",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "The relationship between reasoning and performance in large language models—o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                },
                {
                    "n": 46,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can the bill fall this much while the answers stay as good?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-30",
            "claim": "Routing or cascading queries between a cheap and an expensive model can match the expensive model's quality at a fraction of its cost",
            "grade": "strong",
            "boundary": "GPT-4-era studies from 2023 and 2024 report up to 98 percent savings, 40 percent of GPT-4 cost, and over 2 times. In production, an 8-week 2026 pilot cut cost 58 percent, and a proxy on Claude Code traffic cut it 45.8 percent",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance",
                    "url": "https://consensus.app/papers/details/724bf395d6a95d449b6ac241f2a115d4/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 36,
                    "title": "Hybrid LLM: Cost-Efficient and Quality-Aware Query Routing",
                    "url": "https://consensus.app/papers/details/9123c513bf805feda0288b7d0170a592/?utm_source=claude_desktop",
                    "authors": "Dujian Ding et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "RouteLLM: Learning to Route LLMs with Preference Data",
                    "url": "https://consensus.app/papers/details/c8c2662d3c8a5019b041765c7ffe873a/?utm_source=claude_desktop",
                    "authors": "Isaac Ong et al.",
                    "year": 2024
                },
                {
                    "n": 38,
                    "title": "Large Language Model Cascades with Mixture of Thoughts Representations for Cost-efficient Reasoning",
                    "url": "https://consensus.app/papers/details/8c3c6384ae0f5b76ae62b62820e26738/?utm_source=claude_desktop",
                    "authors": "Murong Yue et al.",
                    "year": 2023
                },
                {
                    "n": 40,
                    "title": "RouteNLP: Closed-Loop LLM Routing with Conformal Cascading and Distillation Co-Optimization",
                    "url": "https://consensus.app/papers/details/2405acd6f29c59c8a2a8ff723d19bf4d/?utm_source=claude_desktop",
                    "authors": "Dong Guo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can the map screen get JSON without losing the good routes?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-15",
            "claim": "Letting the model reason before it formats recovers most of the accuracy that structured output costs: a reasoning field before the answer field, a free draft before constrained decoding, or a second formatting pass",
            "grade": "strong",
            "boundary": "Five 2026 studies on open-weight and API models, including Claude Sonnet 4.6 and Opus 4.7. A required reasoning field raised schema-only accuracy by 15 to 24 points where there was headroom",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Structure Tax: How Structured Output affects LLMs Performance",
                    "url": "https://consensus.app/papers/details/23f9ab5cd0435092972186d797d2b9b5/?utm_source=claude_desktop",
                    "authors": "Vineet Kumar et al.",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Your Prompt Is Not the Only Prompt: How Much Do LLMs Weight Structured-Output Schema Descriptions?",
                    "url": "https://consensus.app/papers/details/b886fe4c6ef55bc5920690179216b883/?utm_source=claude_desktop",
                    "authors": "Sin-Ying Lin",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Capacity, Not Format: Rethinking Structured Reasoning Failures",
                    "url": "https://consensus.app/papers/details/3a59e70beb1c5d29863e3a0f860e3005/?utm_source=claude_desktop",
                    "authors": "Heng Fan",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "The Hidden Cost of Structured Generation in LLMs: Draft-Conditioned Constrained Decoding",
                    "url": "https://consensus.app/papers/details/6c80301daed95497bbf043c43ee9555f/?utm_source=claude_desktop",
                    "authors": "A. Reddy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can the provider charge less for the slower answers?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-123",
            "claim": "Offline LLM work such as log summarization and bulk translation used up to 30 percent of production GPUs, and serving it as throughput-oriented batch work gave up to 3.9 times better output cost-efficiency",
            "grade": "moderate",
            "boundary": "1.5 million production tasks and 23 billion requests across text and multimodal models, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Batched in Back: Characterizing and Optimizing Offline LLM Inference in Production with ACDC",
                    "url": "https://consensus.app/papers/details/f6c1bfe89a2254af8e052ed7301247ab/?utm_source=claude_desktop",
                    "authors": "Le-Ping Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How could readers see the friendly summary start sooner?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-73",
            "claim": "In a pipeline of several models, streaming each stage's partial output into the next cut time to first token by up to 93 percent with quality kept",
            "grade": "moderate",
            "boundary": "One 2025 study on Mixture-of-Agents style inference",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Staircase Streaming for Low-Latency Multi-Agent Inference",
                    "url": "https://consensus.app/papers/details/e2a85cf1225f554ab30f9d9f4f57fa3c/?utm_source=claude_desktop",
                    "authors": "Junlin Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How could the travel assistant finish both jobs sooner?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-125",
            "claim": "Letting the model keep generating while function calls run, rather than blocking on each call, cut task completion latency by 1.6 to 5.4 times",
            "grade": "moderate",
            "boundary": "One 2024 study on the Berkeley Function Calling Leaderboard tasks",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Asynchronous LLM Function Calling",
                    "url": "https://consensus.app/papers/details/34aa7658d97f5bda94193b44fdb08269/?utm_source=claude_desktop",
                    "authors": "In Gim et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How do the costs of sending the guide compare?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-37",
            "claim": "Query-aware prompt compression changes the prompt prefix on every call and so defeats prefix caching: on a public agent benchmark it cost 40.1 percent more than no optimization",
            "grade": "moderate",
            "boundary": "One 2026 study on the Claude Sonnet 4.6 API, which also measured a cache hit rate near 0.83 below about 3,500 tokens",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Cache-Aware Prompt Compression:A Two-Tier Cost Model for LLM API Caching",
                    "url": "https://consensus.app/papers/details/54da3359afc5564795e187c4134f44a9/?utm_source=claude_desktop",
                    "authors": "Yangfan Song",
                    "year": 2026
                }
            ]
        }
    ],
    "How do the four tries help the homework app save money?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-62",
            "claim": "Sampling several answers from a small model and keeping the best one lets a router cut cost by up to 60 percent with under a 1 percent quality drop",
            "grade": "moderate",
            "boundary": "One 2025 study on real-world datasets, small open models against a large one",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "BEST-Route: Adaptive LLM Routing with Test-Time Optimal Compute",
                    "url": "https://consensus.app/papers/details/73d082688c81538f99d1268283b4d715/?utm_source=claude_desktop",
                    "authors": "Dujian Ding et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How does constrained decoding make the replies fit?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-51",
            "claim": "Constrained decoding takes schema validity to 100 percent on small models but does not reliably raise semantic accuracy, and it can lower it for smaller models and complex grammars",
            "grade": "strong",
            "boundary": "Three 2026 studies on 0.5B to 8B open models, including Qwen2.5, SmolLM2 and 11 on-device models. Frontier API models were not measured this way",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "The Constraint Tax: Measuring Validity-Correctness Tradeoffs in Structured Outputs for Small Language Models",
                    "url": "https://consensus.app/papers/details/ee17c0bc7af550088964b69ccf332aad/?utm_source=claude_desktop",
                    "authors": "Jaideep Ray",
                    "year": 2026
                },
                {
                    "n": 67,
                    "title": "Constrained Decoding Eliminates Structural Failures in Small LLMs but Reveals a Scale-Dependent Semantic Gap",
                    "url": "https://consensus.app/papers/details/bc93cf25ad62511abd46c208f4032e88/?utm_source=claude_desktop",
                    "authors": "Akash Chavan",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "StructureBench: A Unified Benchmark Suite for Multi-Scenario Structured Generation Tasks with On-Device Models",
                    "url": "https://consensus.app/papers/details/9bcc0308f2cf5b5290786eb6b6c65cfa/?utm_source=claude_desktop",
                    "authors": "Xiao-Kun Xiong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How does the real cost of the opening compare with the budget?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-37",
            "claim": "Query-aware prompt compression changes the prompt prefix on every call and so defeats prefix caching: on a public agent benchmark it cost 40.1 percent more than no optimization",
            "grade": "moderate",
            "boundary": "One 2026 study on the Claude Sonnet 4.6 API, which also measured a cache hit rate near 0.83 below about 3,500 tokens",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Cache-Aware Prompt Compression:A Two-Tier Cost Model for LLM API Caching",
                    "url": "https://consensus.app/papers/details/54da3359afc5564795e187c4134f44a9/?utm_source=claude_desktop",
                    "authors": "Yangfan Song",
                    "year": 2026
                }
            ]
        }
    ],
    "How long does someone with an unusual question wait?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-85",
            "claim": "A semantic cache hit returned 4 to 12 times faster than calling the model, and in one grading workload 45.1 percent of GPT-4 requests could be served from the cache",
            "grade": "moderate",
            "boundary": "A 2025 EdTech deployment of 94,913 student answers graded by GPT-4, and a 2025 multi-turn cache that measured about 10 times lower latency",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Evaluating Semantic Caching in Practice: A Study on a LLM-Driven Distributed Application in a Brazilian EdTech",
                    "url": "https://consensus.app/papers/details/df97655d5ad85d6485a746c8df87f261/?utm_source=claude_desktop",
                    "authors": "Henrique Lopes Nóbrega et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "ContextCache: Context-Aware Semantic Cache for Multi-Turn Queries in Large Language Models",
                    "url": "https://consensus.app/papers/details/bd970311d30653c1b3168d64133095c2/?utm_source=claude_desktop",
                    "authors": "Jianxin Yan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How long does the model write for each question with the new setting?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-108",
            "claim": "The time of a call is driven by the number of tokens generated rather than the number read, and longer reasoning chains raise latency linearly",
            "grade": "moderate",
            "boundary": "A 2022 study of nine public models, a 2025 study on Qwen2.5-14B and a 2026 analysis of vision-language decoders",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "LLMEffiChecker: Understanding and Testing Efficiency Degradation of Large Language Models",
                    "url": "https://consensus.app/papers/details/a293367543a95b71a8d3db2755d90db8/?utm_source=claude_desktop",
                    "authors": "Xiao-Ning Feng et al.",
                    "year": 2022
                },
                {
                    "n": 114,
                    "title": "TokenSkip: Controllable Chain-of-Thought Compression in LLMs",
                    "url": "https://consensus.app/papers/details/019024f618ec516ea0a3bee995e85d1f/?utm_source=claude_desktop",
                    "authors": "He-Ming Xia et al.",
                    "year": 2025
                },
                {
                    "n": 115,
                    "title": "Rethinking Model Efficiency: Multi-Agent Inference with Large Models",
                    "url": "https://consensus.app/papers/details/8e105216345e56c294a411193312478e/?utm_source=claude_desktop",
                    "authors": "Si-Xun Dong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How long would the three trip lookups take if they all started at once?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-124",
            "claim": "Running independent function calls in parallel rather than one after another cut latency by up to 3.7 times and cost by up to 6.7 times, with accuracy up by about 9 percent",
            "grade": "moderate",
            "boundary": "One 2023 study against ReAct on open and closed models",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "An LLM Compiler for Parallel Function Calling",
                    "url": "https://consensus.app/papers/details/39d56657a5b65859927dc608b78b989b/?utm_source=claude_desktop",
                    "authors": "Sehoon Kim et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many of the failed refunds could constrained decoding fix?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-52",
            "claim": "Constrained decoding rescues type-coercion failures but not instruction-semantic failures such as a wrong multi-step function call",
            "grade": "moderate",
            "boundary": "Five 0.6B to 4B models from three families, 14 tasks, Outlines and XGrammar, in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Constrained Decoding Eliminates Structural Failures in Small LLMs but Reveals a Scale-Dependent Semantic Gap",
                    "url": "https://consensus.app/papers/details/bc93cf25ad62511abd46c208f4032e88/?utm_source=claude_desktop",
                    "authors": "Akash Chavan",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of the ten questions still need a call to the model?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-86",
            "claim": "About 31 percent of the queries sent to LLM web services repeat an earlier query",
            "grade": "moderate",
            "boundary": "One 2024 user-centric caching study on ChatGPT-era services. The share depends on the workload",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "MeanCache: User-Centric Semantic Cache for Large Language Model Based Web Services",
                    "url": "https://consensus.app/papers/details/9f22d1b3895f5d068af2614ef00e4f7b/?utm_source=claude_desktop",
                    "authors": "authors not returned"
                }
            ]
        }
    ],
    "How many wrong answers does the cache send each day?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-39",
            "claim": "On repetitive customer-service queries, a semantic cache cut API calls by up to 68.8 percent with more than 97 percent of hits correct",
            "grade": "moderate",
            "boundary": "2023 and 2024 deployments in front of GPT models. The savings depend on how repetitive the traffic is",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "GPT Semantic Cache: Reducing LLM Costs and Latency via Semantic Embedding Caching",
                    "url": "https://consensus.app/papers/details/af944924602656cab72aad7183eb769b/?utm_source=claude_desktop",
                    "authors": "S. Regmi et al.",
                    "year": 2024
                },
                {
                    "n": 51,
                    "title": "GPTCache: An Open-Source Semantic Cache for LLM Applications Enabling Faster Answers and Cost Savings",
                    "url": "https://consensus.app/papers/details/f2650a9c92935cffb3d250886a2385c2/?utm_source=claude_desktop",
                    "authors": "Bang Fu",
                    "year": 2023
                }
            ]
        }
    ],
    "How much can overlapping the two look-ups save for this customer?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-125",
            "claim": "Letting the model keep generating while function calls run, rather than blocking on each call, cut task completion latency by 1.6 to 5.4 times",
            "grade": "moderate",
            "boundary": "One 2024 study on the Berkeley Function Calling Leaderboard tasks",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Asynchronous LLM Function Calling",
                    "url": "https://consensus.app/papers/details/34aa7658d97f5bda94193b44fdb08269/?utm_source=claude_desktop",
                    "authors": "In Gim et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much do the 100 travel questions cost?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-30",
            "claim": "Routing or cascading queries between a cheap and an expensive model can match the expensive model's quality at a fraction of its cost",
            "grade": "strong",
            "boundary": "GPT-4-era studies from 2023 and 2024 report up to 98 percent savings, 40 percent of GPT-4 cost, and over 2 times. In production, an 8-week 2026 pilot cut cost 58 percent, and a proxy on Claude Code traffic cut it 45.8 percent",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance",
                    "url": "https://consensus.app/papers/details/724bf395d6a95d449b6ac241f2a115d4/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 36,
                    "title": "Hybrid LLM: Cost-Efficient and Quality-Aware Query Routing",
                    "url": "https://consensus.app/papers/details/9123c513bf805feda0288b7d0170a592/?utm_source=claude_desktop",
                    "authors": "Dujian Ding et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "RouteLLM: Learning to Route LLMs with Preference Data",
                    "url": "https://consensus.app/papers/details/c8c2662d3c8a5019b041765c7ffe873a/?utm_source=claude_desktop",
                    "authors": "Isaac Ong et al.",
                    "year": 2024
                },
                {
                    "n": 38,
                    "title": "Large Language Model Cascades with Mixture of Thoughts Representations for Cost-efficient Reasoning",
                    "url": "https://consensus.app/papers/details/8c3c6384ae0f5b76ae62b62820e26738/?utm_source=claude_desktop",
                    "authors": "Murong Yue et al.",
                    "year": 2023
                },
                {
                    "n": 40,
                    "title": "RouteNLP: Closed-Loop LLM Routing with Conformal Cascading and Distillation Co-Optimization",
                    "url": "https://consensus.app/papers/details/2405acd6f29c59c8a2a8ff723d19bf4d/?utm_source=claude_desktop",
                    "authors": "Dong Guo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much of the lost bill accuracy would that win back?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-58",
            "claim": "Most recent closed-weight API models show little or no format tax, and in open-weight models most of the loss comes from the format instruction in the prompt rather than from the decoder",
            "grade": "moderate",
            "boundary": "Six open-weight and four API models in 2026. Decoupling reasoning from formatting recovered most of the loss",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much of the second help desk request is reused?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-119",
            "claim": "Exact-prefix caching misses content that repeats after a different prefix: on a retrieval-style workload it reached a 3.3 percent token hit rate where segment reuse reached 63.9 percent, and reusing such chunks with selective recomputation cut time to first token 2.2 to 3.3 times",
            "grade": "moderate",
            "boundary": "A 2026 vLLM testbed and a 2024 study on six open models. Cross-document reasoning suffered under naive segment reuse",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "KV-Repurpose: A Testbed for Evaluating Non-Prefix KV-Cache Reuse",
                    "url": "https://consensus.app/papers/details/e4c8ee7fb5da57e9a28a085f01de1ef1/?utm_source=claude_desktop",
                    "authors": "Taiga Ikeda et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "CacheBlend: Fast Large Language Model Serving for RAG with Cached Knowledge Fusion",
                    "url": "https://consensus.app/papers/details/1ee2e7f16d0b50e7b8d4b212863fcb30/?utm_source=claude_desktop",
                    "authors": "Jia-Yi Yao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often does an agent in the loop find its prompt still stored?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-120",
            "claim": "Least-recently-used eviction often discards an agent's cached prompt shortly before that agent runs again, and workflow-aware eviction gave up to 2.19 times speedup",
            "grade": "moderate",
            "boundary": "One 2025 study of multi-agent workflows on SGLang",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "KVFlow: Efficient Prefix Caching for Accelerating LLM-Based Multi-Agent Workflows",
                    "url": "https://consensus.app/papers/details/651c62cc66385b6f8a557260e5abcd6f/?utm_source=claude_desktop",
                    "authors": "Zai-Feng Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How should the bank decide which replies count as too slow?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-27",
            "claim": "Waiting-time satisfaction with an LLM depends on end-to-end latency and response length in non-linear ways",
            "grade": "moderate",
            "boundary": "2,189 ratings from 178 crowd workers in an emulated 2025 interface",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Assessing the Influence of End-to-End Request Latency and Response Length on Waiting Time Satisfaction of LLM Users",
                    "url": "https://consensus.app/papers/details/b7be780b6a0a5aeeab47f9b3e8467073/?utm_source=claude_desktop",
                    "authors": "Florian Schlechte et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How should the photo app set the schema option?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-17",
            "claim": "The effect of structured output is model-specific and can reverse between models on one task: it raised Gemini 2.5 Pro from 53 to 66 percent all-correct and cut GPT-5-Thinking from 76 to 53 percent",
            "grade": "moderate",
            "boundary": "100 radiology cases, plus a 22,140-run factorial study where o3-mini improved under structure and the GPT-4o family degraded",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Influence of structured output constraints on GPT-5-Thinking, Gemini 2.5 Pro, and open-weight LLMs for radiology protocol selection",
                    "url": "https://consensus.app/papers/details/1da01904be6a5215aec90f9531cfcbb8/?utm_source=claude_desktop",
                    "authors": "M. Bahaaeldin et al.",
                    "year": 2026
                },
                {
                    "n": 26,
                    "title": "Compound Prompt Constraints in LLM Code Generation: A Factorial Study of Format, Persona, and Urgency",
                    "url": "https://consensus.app/papers/details/5aca4483b99f56609cc0a06c02011244/?utm_source=claude_desktop",
                    "authors": "Shrenik Jadhav et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How should you release the property assistant this year?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-04",
            "claim": "Multi-hop tool use, where each call needs the result of the one before, is unsolved: the best of 14 models, GPT-4o, reached 49.04 percent",
            "grade": "moderate",
            "boundary": "995 queries, five 2024 and 2025 families: LLaMA3.1, Qwen2.5, Gemini1.5, Claude3.5 and GPT",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "ToolHop: A Query-Driven Benchmark for Evaluating Large Language Models in Multi-Hop Tool Use",
                    "url": "https://consensus.app/papers/details/a9faef6b492d5f2da269e77a72a8e7f2/?utm_source=claude_desktop",
                    "authors": "Junjie Ye et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How soon can the delivery plan be ready if nothing waits without a reason?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-125",
            "claim": "Letting the model keep generating while function calls run, rather than blocking on each call, cut task completion latency by 1.6 to 5.4 times",
            "grade": "moderate",
            "boundary": "One 2024 study on the Berkeley Function Calling Leaderboard tasks",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Asynchronous LLM Function Calling",
                    "url": "https://consensus.app/papers/details/34aa7658d97f5bda94193b44fdb08269/?utm_source=claude_desktop",
                    "authors": "In Gim et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How well does the guideline work for Model A and Model B?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-17",
            "claim": "The effect of structured output is model-specific and can reverse between models on one task: it raised Gemini 2.5 Pro from 53 to 66 percent all-correct and cut GPT-5-Thinking from 76 to 53 percent",
            "grade": "moderate",
            "boundary": "100 radiology cases, plus a 22,140-run factorial study where o3-mini improved under structure and the GPT-4o family degraded",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Influence of structured output constraints on GPT-5-Thinking, Gemini 2.5 Pro, and open-weight LLMs for radiology protocol selection",
                    "url": "https://consensus.app/papers/details/1da01904be6a5215aec90f9531cfcbb8/?utm_source=claude_desktop",
                    "authors": "M. Bahaaeldin et al.",
                    "year": 2026
                },
                {
                    "n": 26,
                    "title": "Compound Prompt Constraints in LLM Code Generation: A Factorial Study of Format, Persona, and Urgency",
                    "url": "https://consensus.app/papers/details/5aca4483b99f56609cc0a06c02011244/?utm_source=claude_desktop",
                    "authors": "Shrenik Jadhav et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How will the wait for the first word compare for users?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-68",
            "claim": "Time to first token on a public serving system was often driven by queuing rather than prompt processing, and 8B and 70B models showed nearly the same user-perceived latency",
            "grade": "moderate",
            "boundary": "A five-month trace of 337,000 requests to Apertus models, 2025 to 2026. One open model family on one public deployment",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Where the Time Goes: Analysis of a Public LLM Serving System",
                    "url": "https://consensus.app/papers/details/ecd8977d4aa25c07bf72532a4f0df1ac/?utm_source=claude_desktop",
                    "authors": "Ehsan Yousefzadeh-Asl-Miandoab et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-81",
            "claim": "A smaller model always gives the user a faster response",
            "grade": "folklore",
            "boundary": "Named as a common assumption in a 2026 serving-trace study and contradicted there: 8B and 70B models showed nearly the same user-perceived latency, and queuing drove time to first token. Serves Latency & Streaming",
            "role": "distractor",
            "sources": [
                {
                    "n": 82,
                    "title": "Where the Time Goes: Analysis of a Public LLM Serving System",
                    "url": "https://consensus.app/papers/details/ecd8977d4aa25c07bf72532a4f0df1ac/?utm_source=claude_desktop",
                    "authors": "Ehsan Yousefzadeh-Asl-Miandoab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How will your team probably find out about the shutdown?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-101",
            "claim": "An estimated 82 percent of migrations away from a retired model were committed after its shutdown date, after the application had started failing, and model identifiers were hard-coded in 94 percent of migrating applications",
            "grade": "moderate",
            "boundary": "5,139 commits matched to OpenAI, Anthropic and Google retirements, 2024 to 2026. A provider-abstraction layer did not lower the share, and longer notice did: 13 percent late under a one-year notice against 89 percent under 60 to 114 days",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/e8d480b294f15b65a9f41ef1447ceb24/?utm_source=claude_desktop",
                    "authors": "Hyung-Ryeol Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "If steps pass on text as they write it, how much longer will the first word take after 4 more steps?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-73",
            "claim": "In a pipeline of several models, streaming each stage's partial output into the next cut time to first token by up to 93 percent with quality kept",
            "grade": "moderate",
            "boundary": "One 2025 study on Mixture-of-Agents style inference",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Staircase Streaming for Low-Latency Multi-Agent Inference",
                    "url": "https://consensus.app/papers/details/e2a85cf1225f554ab30f9d9f4f57fa3c/?utm_source=claude_desktop",
                    "authors": "Junlin Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "In which app does the large model earn back its extra cost?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-77",
            "claim": "Model efficiency forms a Pareto frontier: the first increases in energy buy large gains, and the last few points of performance cost orders of magnitude more",
            "grade": "moderate",
            "boundary": "70 or more small models from 2023 to 2025 against two popular LLMs, on five task benchmarks, in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Mapping the Efficiency Landscape of Small Language Models",
                    "url": "https://consensus.app/papers/details/b8aa42dd72e252dfb3b9e2d276046695/?utm_source=claude_desktop",
                    "authors": "Fabian Reichwald et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Is the two-year deal cheaper than choosing a model for each feature?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-79",
            "claim": "Within one model family, the next larger model sometimes gave no gain or did worse on a task, so the size step must be tested rather than assumed",
            "grade": "moderate",
            "boundary": "26 open models on knowledge-graph engineering tasks in 2025. The effects were local, and size scaling held in general",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "How do Scaling Laws Apply to Knowledge Graph Engineering Tasks? The Impact of Model Size on Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/df663a765f135d0680d550776ce1caca/?utm_source=claude_desktop",
                    "authors": "Desiree Heim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What are these quarterly switches mostly following?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-18",
            "claim": "On GPT-4o, causal analysis found no causal effect of structured output in 43 of 48 scenarios, where coarse metrics had reported positive, negative or neutral effects",
            "grade": "moderate",
            "boundary": "One 2025 study across eight reasoning tasks. OpenAI o3 was more resilient to output format than GPT-4o and GPT-4.1",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Quantifying the Impact of Structured Output Format on Large Language Models through Causal Inference",
                    "url": "https://consensus.app/papers/details/2b93f53aaf3251d8b00bc976754392fc/?utm_source=claude_desktop",
                    "authors": "Han Yuan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can happen to the list of safe questions?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-65",
            "claim": "Whether a query can go safely to a cheaper model depends jointly on the model pair and the task",
            "grade": "moderate",
            "boundary": "One 2026 study routing between Mixtral-8x7B and GPT-4 at a 24.5 times cost gap, plus all ten Router-Bench models",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Conformal LLM Routing with Distribution-Free Safety Guarantees",
                    "url": "https://consensus.app/papers/details/11b88673388f539db2c5f762f9a00a66/?utm_source=claude_desktop",
                    "authors": "I. Uddin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can it reuse from the Rome request?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-87",
            "claim": "Exact prompt matching misses prompts that reuse a structure with small variations, and a cache built for that case raised the hit rate by about 20 percent and cut end-to-end latency by about 34 percent in agent workflows",
            "grade": "moderate",
            "boundary": "One 2025 study on repeatable and agentic workflows",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Generative Caching for Structurally Similar Prompts and Responses",
                    "url": "https://consensus.app/papers/details/4e58558a36df5a999389bbcbb62f886a/?utm_source=claude_desktop",
                    "authors": "Sarthak Chakraborty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can you count on when a customer now writes in French?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-105",
            "claim": "Only 21.9 percent of prompt changes in LLM-integrated repositories were documented in their commit messages, and changes could introduce logical inconsistencies",
            "grade": "moderate",
            "boundary": "1,262 prompt changes across 243 GitHub repositories, 2024. The prompt wording itself belongs to `prompting`; this row is the change record",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Prompting in the Wild: An Empirical Study of Prompt Evolution in Software Repositories",
                    "url": "https://consensus.app/papers/details/8c6f173e8c345deea3b9b812a76c974f/?utm_source=claude_desktop",
                    "authors": "Mahan Tafreshipour et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can you say about the 820 questions the old model got right?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-103",
            "claim": "A model upgrade with a better aggregate score still regresses individual items: upgrades with up to 7.3 points of gain held up to 8.3 percent of items that reliably got worse",
            "grade": "moderate",
            "boundary": "Three GPT-5.4 to GPT-5.6 upgrades on 900 items queried 50 times each in 2026, and negative flips between Llama 1 and Llama 2 base models in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "What Aggregate Scores Miss: Measuring Item-Level Regressions in Commercial LLM API Migrations",
                    "url": "https://consensus.app/papers/details/961d2490743f57faa109b2e431aeb650/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "MUSCLE: A Model Update Strategy for Compatible LLM Evolution",
                    "url": "https://consensus.app/papers/details/12d0be6faae756958d8fb0050a030f96/?utm_source=claude_desktop",
                    "authors": "J. Echterhoff et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can you take along from your trained model to its replacement?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-102",
            "claim": "Migrating off a retired model took a median of 6 added lines in prompt-only applications and nearly 700 in fine-tuned ones, and only 8 percent of migrations switched provider",
            "grade": "moderate",
            "boundary": "The same 2024 to 2026 GitHub study of OpenAI, Anthropic and Google retirements",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/e8d480b294f15b65a9f41ef1447ceb24/?utm_source=claude_desktop",
                    "authors": "Hyung-Ryeol Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "What can't you carry over from the reviews to the contracts?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-122",
            "claim": "Answering several samples in one call cut token and time cost by up to five times with comparable or better accuracy",
            "grade": "moderate",
            "boundary": "2023, on Codex across ten datasets, with the benefit holding for GPT-3.5 and GPT-4. The number of samples in a batch and the task complexity change the result",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Batch Prompting: Efficient Inference with Large Language Model APIs",
                    "url": "https://consensus.app/papers/details/cf670a7108fd5935b352c448a018866f/?utm_source=claude_desktop",
                    "authors": "Zhou-Jun Cheng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What can't you do to find the cause of the worse replies about returns?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-105",
            "claim": "Only 21.9 percent of prompt changes in LLM-integrated repositories were documented in their commit messages, and changes could introduce logical inconsistencies",
            "grade": "moderate",
            "boundary": "1,262 prompt changes across 243 GitHub repositories, 2024. The prompt wording itself belongs to `prompting`; this row is the change record",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Prompting in the Wild: An Empirical Study of Prompt Evolution in Software Repositories",
                    "url": "https://consensus.app/papers/details/8c6f173e8c345deea3b9b812a76c974f/?utm_source=claude_desktop",
                    "authors": "Mahan Tafreshipour et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can't your manager know from these two forum counts?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-47",
            "claim": "LLM questions go unresolved far more often than questions in established fields: 79.03 percent of LLM questions on Stack Overflow had no accepted resolution",
            "grade": "moderate",
            "boundary": "Stack Overflow and the OpenAI forum in 2024. A second study of 29,057 forum questions also rated LLM API questions as hard",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Developer Challenges on Large Language Models: A Study of Stack Overflow and OpenAI Developer Forum Posts",
                    "url": "https://consensus.app/papers/details/2bb2ae32e329515eaa889cec320c6556/?utm_source=claude_desktop",
                    "authors": "Khairul Alam et al.",
                    "year": 2024
                },
                {
                    "n": 62,
                    "title": "An Empirical Study on Challenges for LLM Application Developers",
                    "url": "https://consensus.app/papers/details/08bb8e858f1a5f63aa013b2feb7ea6e3/?utm_source=claude_desktop",
                    "authors": "Xiang Chen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What could explain why only the second app shows an error?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-107",
            "claim": "Behind an enterprise API gateway, identity and SDK choices changed runtime behavior and private deployments made faults harder to localize",
            "grade": "moderate",
            "boundary": "One 2026 study of production LLM services behind an enterprise API management layer",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Large Language Models as a Stress Test for Enterprise API Gateways",
                    "url": "https://consensus.app/papers/details/27bda4bd5882568f9dfbbea761f3f5e1/?utm_source=claude_desktop",
                    "authors": "Zi-Xin Wang",
                    "year": 2026
                }
            ]
        }
    ],
    "What could make those 7 seconds feel shorter?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-28",
            "claim": "Visible feedback during the wait, such as a typing indicator or conversational fillers, reduces perceived latency and its harm to satisfaction",
            "grade": "strong",
            "boundary": "Three 2024 and 2025 studies of LLM-powered chatbots and agents. In one, latency above 4 seconds degraded the experience without fillers",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "From Seconds to Sentiments: Differential Effects of Chatbot Response Latency on Customer Evaluations",
                    "url": "https://consensus.app/papers/details/18cdbe87ea2a5f3b8ba82abbb9c11f2c/?utm_source=claude_desktop",
                    "authors": "Kaeun Kim et al.",
                    "year": 2025
                },
                {
                    "n": 32,
                    "title": "Mitigating Response Delays in Free-Form Conversations with LLM-powered Intelligent Virtual Agents",
                    "url": "https://consensus.app/papers/details/b43d7ecde43d59b79778c4bfb14e834d/?utm_source=claude_desktop",
                    "authors": "Mykola Maslych et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "Investigating the Impact of Multimodal Feedback on User-Perceived Latency and Immersion with LLM-Powered Embodied Conversational Agents in Virtual Reality",
                    "url": "https://consensus.app/papers/details/ca7cc3226f2956f8b4f01898a44fc582/?utm_source=claude_desktop",
                    "authors": "Morad Elfleet et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What could shorten those 3,000-word replies?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-111",
            "claim": "Ordinary prompts can trigger excessively long outputs across open and closed models, and a fixed conciseness reminder shortened the long tail for most models",
            "grade": "moderate",
            "boundary": "Nine open and closed models in 2026 with a 5,000-token cap",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "BenchOverflow: Measuring Overflow in Large Language Models via Plain-Text Prompts",
                    "url": "https://consensus.app/papers/details/f205619c57a5541bbe1dcda810be4a62/?utm_source=claude_desktop",
                    "authors": "Erin Feiglin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What could you change about the long cooking chats to win back correct calls?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-03",
            "claim": "Function-calling accuracy degrades as tool responses grow, by 7 to 91 percent, and as the multi-turn conversation grows, by 13 to 40 percent",
            "grade": "moderate",
            "boundary": "One study of 2025 long-context models with modified benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "LongFuncEval: Measuring the effectiveness of long context models for function calling",
                    "url": "https://consensus.app/papers/details/7065b46d479953eeb85434b51a014c27/?utm_source=claude_desktop",
                    "authors": "K. Kate et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What could your tool tell the server to break this pattern?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-120",
            "claim": "Least-recently-used eviction often discards an agent's cached prompt shortly before that agent runs again, and workflow-aware eviction gave up to 2.19 times speedup",
            "grade": "moderate",
            "boundary": "One 2025 study of multi-agent workflows on SGLang",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "KVFlow: Efficient Prefix Caching for Accelerating LLM-Based Multi-Agent Workflows",
                    "url": "https://consensus.app/papers/details/651c62cc66385b6f8a557260e5abcd6f/?utm_source=claude_desktop",
                    "authors": "Zai-Feng Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did readers pay for the better score on gaps?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-70",
            "claim": "Standard serving metrics can improve while the user experience gets worse: delaying some tokens can raise SLO attainment, and abandoning requests can raise system throughput figures",
            "grade": "moderate",
            "boundary": "One 2024 analysis across several open LLM serving systems and workloads",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Revisiting Service Level Objectives and System Level Metrics in Large Language Model Serving",
                    "url": "https://consensus.app/papers/details/836adbd7216a5301b45e50941027ed43/?utm_source=claude_desktop",
                    "authors": "Zhi-Bin Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did switching to JSON mostly improve?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-18",
            "claim": "On GPT-4o, causal analysis found no causal effect of structured output in 43 of 48 scenarios, where coarse metrics had reported positive, negative or neutral effects",
            "grade": "moderate",
            "boundary": "One 2025 study across eight reasoning tasks. OpenAI o3 was more resilient to output format than GPT-4o and GPT-4.1",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Quantifying the Impact of Structured Output Format on Large Language Models through Causal Inference",
                    "url": "https://consensus.app/papers/details/2b93f53aaf3251d8b00bc976754392fc/?utm_source=claude_desktop",
                    "authors": "Han Yuan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the \"Checking your policy\" message change?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-28",
            "claim": "Visible feedback during the wait, such as a typing indicator or conversational fillers, reduces perceived latency and its harm to satisfaction",
            "grade": "strong",
            "boundary": "Three 2024 and 2025 studies of LLM-powered chatbots and agents. In one, latency above 4 seconds degraded the experience without fillers",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "From Seconds to Sentiments: Differential Effects of Chatbot Response Latency on Customer Evaluations",
                    "url": "https://consensus.app/papers/details/18cdbe87ea2a5f3b8ba82abbb9c11f2c/?utm_source=claude_desktop",
                    "authors": "Kaeun Kim et al.",
                    "year": 2025
                },
                {
                    "n": 32,
                    "title": "Mitigating Response Delays in Free-Form Conversations with LLM-powered Intelligent Virtual Agents",
                    "url": "https://consensus.app/papers/details/b43d7ecde43d59b79778c4bfb14e834d/?utm_source=claude_desktop",
                    "authors": "Mykola Maslych et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "Investigating the Impact of Multimodal Feedback on User-Perceived Latency and Immersion with LLM-Powered Embodied Conversational Agents in Virtual Reality",
                    "url": "https://consensus.app/papers/details/ca7cc3226f2956f8b4f01898a44fc582/?utm_source=claude_desktop",
                    "authors": "Morad Elfleet et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the assistant know when its first booking request ran out of time?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-43",
            "claim": "Tool calls are not atomic: a timeout after dispatch leads to duplicate actions when the call is retried, and verify-before-retry with idempotency keys reduces duplicates",
            "grade": "moderate",
            "boundary": "A 2026 simulated environment with injected failures, plus a 2026 gateway failure catalog that found a streaming index collision corrupting tool-call payloads",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Verified Tool Calls Improve LLM Agent Reliability Under Non-Atomic Failures",
                    "url": "https://consensus.app/papers/details/89b0d4f8583458f4827663cce73bc63b/?utm_source=claude_desktop",
                    "authors": "Isham Kalappurackal Mansoor et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "FailureAtlas: A Taxonomy of Failure Modes in Multi-Provider LLM Serving Infrastructure",
                    "url": "https://consensus.app/papers/details/6832d4876f7656519b29128fce9f5bfc/?utm_source=claude_desktop",
                    "authors": "Vishal Pandey et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-44",
            "claim": "A timed-out tool call failed, so retrying it is safe",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The source names atomic success-or-failure as the assumption of existing agent frameworks, and measures the duplicate actions it causes",
            "role": "distractor",
            "sources": [
                {
                    "n": 57,
                    "title": "Verified Tool Calls Improve LLM Agent Reliability Under Non-Atomic Failures",
                    "url": "https://consensus.app/papers/details/89b0d4f8583458f4827663cce73bc63b/?utm_source=claude_desktop",
                    "authors": "Isham Kalappurackal Mansoor et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the gate test fail to notice?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-22",
            "claim": "As nested output grows more complex, models put correct values in the wrong place before they get values wrong: DeepSeek-V4-Flash misplaced 35 percent of recalled values at the highest complexity",
            "grade": "moderate",
            "boundary": "Six 2026 models from 7B to frontier. Qwen2.5-7B misplaced 74 percent",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Where vs What: Decomposing Structural and Content Failures in LLM-Generated Structured Outputs",
                    "url": "https://consensus.app/papers/details/1c6a755e3e7e51e9a0f94e652a4926e2/?utm_source=claude_desktop",
                    "authors": "Yiwen Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the hotel assistant get rid of?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-125",
            "claim": "Letting the model keep generating while function calls run, rather than blocking on each call, cut task completion latency by 1.6 to 5.4 times",
            "grade": "moderate",
            "boundary": "One 2024 study on the Berkeley Function Calling Leaderboard tasks",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Asynchronous LLM Function Calling",
                    "url": "https://consensus.app/papers/details/34aa7658d97f5bda94193b44fdb08269/?utm_source=claude_desktop",
                    "authors": "In Gim et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the search for the best key names find?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-56",
            "claim": "Changing only the wording of schema keys changed accuracy under constrained decoding, upward for some models and downward for others",
            "grade": "moderate",
            "boundary": "Seven models on GSM8K and Math500 in 2026, stronger on GSM8K. Agrees with `-21` on field descriptions",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Schema Key Wording as an Instruction Channel in Structured Generation under Constrained Decoding",
                    "url": "https://consensus.app/papers/details/b2abf9fd18275f3ab25b5ee9de214f65/?utm_source=claude_desktop",
                    "authors": "Yi-Fan Le",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Your Prompt Is Not the Only Prompt: How Much Do LLMs Weight Structured-Output Schema Descriptions?",
                    "url": "https://consensus.app/papers/details/b886fe4c6ef55bc5920690179216b883/?utm_source=claude_desktop",
                    "authors": "Sin-Ying Lin",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the stored contracts lose?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-119",
            "claim": "Exact-prefix caching misses content that repeats after a different prefix: on a retrieval-style workload it reached a 3.3 percent token hit rate where segment reuse reached 63.9 percent, and reusing such chunks with selective recomputation cut time to first token 2.2 to 3.3 times",
            "grade": "moderate",
            "boundary": "A 2026 vLLM testbed and a 2024 study on six open models. Cross-document reasoning suffered under naive segment reuse",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "KV-Repurpose: A Testbed for Evaluating Non-Prefix KV-Cache Reuse",
                    "url": "https://consensus.app/papers/details/e4c8ee7fb5da57e9a28a085f01de1ef1/?utm_source=claude_desktop",
                    "authors": "Taiga Ikeda et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "CacheBlend: Fast Large Language Model Serving for RAG with Cached Knowledge Fusion",
                    "url": "https://consensus.app/papers/details/1ee2e7f16d0b50e7b8d4b212863fcb30/?utm_source=claude_desktop",
                    "authors": "Jia-Yi Yao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did you carry over that belonged to the old scoring model?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-89",
            "claim": "The embedding model with the best offline ranking score often makes the worst semantic cache at a fixed threshold",
            "grade": "moderate",
            "boundary": "One 2026 study. The gap followed the training objective rather than the data scale",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Closing the Operational Gap in Semantic Caching",
                    "url": "https://consensus.app/papers/details/610327e26688506188294897751bbcb7/?utm_source=claude_desktop",
                    "authors": "Aditeya Baral et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did you misread in the first numbers?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-34",
            "claim": "Accuracy generally declines as reasoning chains grow, even when problem difficulty is controlled, and newer generations decline less",
            "grade": "moderate",
            "boundary": "o1-mini and o3-mini on Omni-MATH in 2025, and a 2026 budget sweep. This is correlation over chains, not proof that cutting a chain helps",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "The relationship between reasoning and performance in large language models—o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                },
                {
                    "n": 46,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did your app get wrong when it switched to the backup provider?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-42",
            "claim": "Stateless failover between providers keeps the service up but preserves almost none of the conversation history, while forwarding history preserved 99.2 percent, and retries against a fallback need backoff with jitter",
            "grade": "moderate",
            "boundary": "750 failover events in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "ContinuityBench: A Benchmark and Systems Study of Stateful Failover in Multi-Provider LLM Routing",
                    "url": "https://consensus.app/papers/details/8548b7d2ab0f5e2092c1c3f46a8228ea/?utm_source=claude_desktop",
                    "authors": "Vishal Pandey et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did your colleague's review of the ferry calls leave out?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-09",
            "claim": "Frontier models frequently break format rules written into a tool parameter description, such as an ISO date format, even when the argument is otherwise right",
            "grade": "moderate",
            "boundary": "One 2025 benchmark of 750 cases, on models including GPT-5 and Claude 4.1 Opus",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Instruction-Following Evaluation in Function Calling for Large Language Models",
                    "url": "https://consensus.app/papers/details/07cbef01cd2c5fc49b0916a083a4eba4/?utm_source=claude_desktop",
                    "authors": "Nikolai Skripko",
                    "year": 2025
                }
            ]
        }
    ],
    "What do the 12 threads about this error tell you?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-47",
            "claim": "LLM questions go unresolved far more often than questions in established fields: 79.03 percent of LLM questions on Stack Overflow had no accepted resolution",
            "grade": "moderate",
            "boundary": "Stack Overflow and the OpenAI forum in 2024. A second study of 29,057 forum questions also rated LLM API questions as hard",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Developer Challenges on Large Language Models: A Study of Stack Overflow and OpenAI Developer Forum Posts",
                    "url": "https://consensus.app/papers/details/2bb2ae32e329515eaa889cec320c6556/?utm_source=claude_desktop",
                    "authors": "Khairul Alam et al.",
                    "year": 2024
                },
                {
                    "n": 62,
                    "title": "An Empirical Study on Challenges for LLM Application Developers",
                    "url": "https://consensus.app/papers/details/08bb8e858f1a5f63aa013b2feb7ea6e3/?utm_source=claude_desktop",
                    "authors": "Xiang Chen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do the comment counts say about moving to provider B?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-48",
            "claim": "OpenAI integrations account for 54.49 percent of LLM-specific self-admitted technical debt in 93,142 Python files, with prompt configuration the leading source",
            "grade": "moderate",
            "boundary": "One 2025 repository study. LangChain use accounted for 12.35 percent",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "PromptDebt: A Comprehensive Study of Technical Debt Across LLM Projects",
                    "url": "https://consensus.app/papers/details/a07373a327b856719e01cfc792a08165/?utm_source=claude_desktop",
                    "authors": "Ahmed Aljohani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do the early guesses do to the average wait?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-126",
            "claim": "Invoking a tool while the user's instruction is still arriving saves time but risks missing arguments and the wrong tool, and committing only when the tool state is complete improved accuracy",
            "grade": "moderate",
            "boundary": "One 2026 study on Glaive Function Calling v2 with incrementally arriving instructions",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Think-Commit Decoupling for Accelerated and Reliable Tool Invocation in LLM Agents",
                    "url": "https://consensus.app/papers/details/26e8fdab653c5ea386cd519dec20f0c1/?utm_source=claude_desktop",
                    "authors": "Xun Lu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the extra tries bring in that same minute?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-99",
            "claim": "When independent clients share one quota, plain exponential backoff causes excessive retries, and adaptive client-side retry scheduling cut HTTP 429 errors by up to 97.3 percent",
            "grade": "moderate",
            "boundary": "One 2025 emulation with real-world traces and up to 100 clients, on HTTP APIs in general rather than one LLM provider",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Rethinking HTTP API Rate Limiting: A Client-Side Approach",
                    "url": "https://consensus.app/papers/details/8968d29ffd265924ab5e52314e0ba9dd/?utm_source=claude_desktop",
                    "authors": "Behrooz Farkiani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do the four teams need to agree on?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-36",
            "claim": "Where the cache boundary sits matters: putting dynamic content at the end of the system prompt and excluding dynamic tool results gave more consistent savings than caching the full context, which could increase latency",
            "grade": "moderate",
            "boundary": "One 2026 study across three providers, with provider-specific differences",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Don't Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks",
                    "url": "https://consensus.app/papers/details/29aa5eb8e4a551bfbd9ea97da62ae385/?utm_source=claude_desktop",
                    "authors": "Elias Lumer et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the last 58 invoices tell you to look at?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-130",
            "claim": "Rewriting a JSON schema so that a model can read it raised extraction accuracy by up to 64.7 percent and cut extraction errors by 92 percent within the first retry",
            "grade": "moderate",
            "boundary": "One 2025 industry study on SGD, SWDE and internal retail data across several models",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "PARSE: LLM Driven Schema Optimization for Reliable Entity Extraction",
                    "url": "https://consensus.app/papers/details/9571092d423359d180c1d4642d59ec7b/?utm_source=claude_desktop",
                    "authors": "Anubhav Shrimal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do the logs say about the plan's figure for both being down?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-46",
            "claim": "Public LLM service failures show weekly and monthly periodicity, with Claude failing more often and ChatGPT taking longer to recover",
            "grade": "moderate",
            "boundary": "Eight services from three providers, incident data up to 2024. Provider behavior will have changed since",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "An Empirical Characterization of Outages and Incidents in Public Services for Large Language Models",
                    "url": "https://consensus.app/papers/details/2388cb41c10557668316d5691ace1188/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Chu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do the passing tests leave open about the new key?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-56",
            "claim": "Changing only the wording of schema keys changed accuracy under constrained decoding, upward for some models and downward for others",
            "grade": "moderate",
            "boundary": "Seven models on GSM8K and Math500 in 2026, stronger on GSM8K. Agrees with `-21` on field descriptions",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Schema Key Wording as an Instruction Channel in Structured Generation under Constrained Decoding",
                    "url": "https://consensus.app/papers/details/b2abf9fd18275f3ab25b5ee9de214f65/?utm_source=claude_desktop",
                    "authors": "Yi-Fan Le",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Your Prompt Is Not the Only Prompt: How Much Do LLMs Weight Structured-Output Schema Descriptions?",
                    "url": "https://consensus.app/papers/details/b886fe4c6ef55bc5920690179216b883/?utm_source=claude_desktop",
                    "authors": "Sin-Ying Lin",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the two usefulness ratings tell you?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-25",
            "claim": "Users who waited 2 seconds for the first token rated outputs as less thoughtful and useful than users who waited 9 or 20 seconds, and their interaction behavior did not change",
            "grade": "moderate",
            "boundary": "One controlled 2026 experiment on knowledge tasks. Long waits sometimes turned into frustration or doubts about reliability",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "The Impact of Response Latency and Task Type on Human-LLM Interaction and Perception",
                    "url": "https://consensus.app/papers/details/cd6bf56294c05192805dc43d6d5e71d7/?utm_source=claude_desktop",
                    "authors": "Felicia Fang-Yi Tan et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-26",
            "claim": "The faster an LLM response arrives, the better users judge it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The 2026 experiment opens by naming this as the common assumption, and found the reverse for answer quality. Earlier chatbot work from 2022, before LLMs, already found opposing effects of delay",
            "role": "distractor",
            "sources": [
                {
                    "n": 28,
                    "title": "The Impact of Response Latency and Task Type on Human-LLM Interaction and Perception",
                    "url": "https://consensus.app/papers/details/cd6bf56294c05192805dc43d6d5e71d7/?utm_source=claude_desktop",
                    "authors": "Felicia Fang-Yi Tan et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Opposing Effects of Response Time in Human-Chatbot Interaction",
                    "url": "https://consensus.app/papers/details/25a934351eb25a6fb564c455486118f9/?utm_source=claude_desktop",
                    "authors": "Ulrich Gnewuch et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do you need now that you didn't need with the 12 fixed tools?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-131",
            "claim": "Letting a model act through executable code rather than JSON or text tool calls raised success by up to 20 percent",
            "grade": "moderate",
            "boundary": "17 LLMs on API-Bank and a new benchmark in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Executable Code Actions Elicit Better LLM Agents",
                    "url": "https://consensus.app/papers/details/0e0d58afcb985d3cafbe86f4ba6fbef6/?utm_source=claude_desktop",
                    "authors": "Xingyao Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do you tell a manager who wants the cache replaced?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-83",
            "claim": "Semantic cache hit rates vary by query category: high-repetition categories such as code reached 40 to 60 percent, while volatile or low-repetition categories reached 5 to 15 percent",
            "grade": "moderate",
            "boundary": "One 2025 analysis of heterogeneous LLM serving workloads. It also found one fixed threshold gave false hits in dense embedding regions and missed paraphrases in sparse ones",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Category-Aware Semantic Caching for Heterogeneous LLM Workloads",
                    "url": "https://consensus.app/papers/details/032752b7f2b6583a9d8c440cbf2b55c0/?utm_source=claude_desktop",
                    "authors": "Chen Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does checking the steps protect the new customer from?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-121",
            "claim": "Reusing verified steps of a cached answer and regenerating only the failing parts cut mean latency from 2.13 to 0.67 seconds and raised checked correctness from 72.5 to 100 percent",
            "grade": "moderate",
            "boundary": "One 2026 CPU-only micro-benchmark on math and JSON variants, three seeds",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "StepCache: Step-Level Reuse with Lightweight Verification and Selective Patching for LLM Serving",
                    "url": "https://consensus.app/papers/details/8bf5391fc3aa5097b8cca27eaa57bbdb/?utm_source=claude_desktop",
                    "authors": "Azam Nouri",
                    "year": 2026
                }
            ]
        }
    ],
    "What does choosing by group leave unsolved for billing?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-67",
            "claim": "A cluster-then-escalate cascade kept 97 to 99 percent of the strongest model's accuracy while cutting time per output token",
            "grade": "moderate",
            "boundary": "One 2026 study. The cascade needs only correctness labels and adapts when the model pool changes",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Cluster, Route, Escalate: Cascaded Framework for Cost-Aware LLM Serving",
                    "url": "https://consensus.app/papers/details/dec219bf885a531ebee7102d709683c8/?utm_source=claude_desktop",
                    "authors": "Yasmin Moslem et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does each entry in the shared list need to name?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-65",
            "claim": "Whether a query can go safely to a cheaper model depends jointly on the model pair and the task",
            "grade": "moderate",
            "boundary": "One 2026 study routing between Mixtral-8x7B and GPT-4 at a 24.5 times cost gap, plus all ten Router-Bench models",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Conformal LLM Routing with Distribution-Free Safety Guarantees",
                    "url": "https://consensus.app/papers/details/11b88673388f539db2c5f762f9a00a66/?utm_source=claude_desktop",
                    "authors": "I. Uddin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does marking the treatment as required do?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-06",
            "claim": "When an instruction omits a required argument, models tend to invent a value and call the tool rather than ask the user",
            "grade": "moderate",
            "boundary": "2024 models on a benchmark built from real user instructions. Prompting the model to ask when needed improved the result",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Learning to Ask: When LLM Agents Meet Unclear Instruction",
                    "url": "https://consensus.app/papers/details/1eabd136edba5e72a22c51a0ac39abdb/?utm_source=claude_desktop",
                    "authors": "Wenxuan Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does removing the oldest message do to the provider's reuse?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-116",
            "claim": "Truncating the context, a technique widely used in industry, can cut the prefix cache hit ratio by half",
            "grade": "moderate",
            "boundary": "Enterprise-scale use of an open KV cache layer with vLLM and SGLang, reported in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "LMCache: An Efficient KV Cache Layer for Enterprise-Scale LLM Inference",
                    "url": "https://consensus.app/papers/details/65b7eca34ea6591cb1acd95c7c7741cd/?utm_source=claude_desktop",
                    "authors": "Yuhan Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does Sam's commit leave you unable to find in the history?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-105",
            "claim": "Only 21.9 percent of prompt changes in LLM-integrated repositories were documented in their commit messages, and changes could introduce logical inconsistencies",
            "grade": "moderate",
            "boundary": "1,262 prompt changes across 243 GitHub repositories, 2024. The prompt wording itself belongs to `prompting`; this row is the change record",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Prompting in the Wild: An Empirical Study of Prompt Evolution in Software Repositories",
                    "url": "https://consensus.app/papers/details/8c6f173e8c345deea3b9b812a76c974f/?utm_source=claude_desktop",
                    "authors": "Mahan Tafreshipour et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does sorting do for the pages of the second request?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-119",
            "claim": "Exact-prefix caching misses content that repeats after a different prefix: on a retrieval-style workload it reached a 3.3 percent token hit rate where segment reuse reached 63.9 percent, and reusing such chunks with selective recomputation cut time to first token 2.2 to 3.3 times",
            "grade": "moderate",
            "boundary": "A 2026 vLLM testbed and a 2024 study on six open models. Cross-document reasoning suffered under naive segment reuse",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "KV-Repurpose: A Testbed for Evaluating Non-Prefix KV-Cache Reuse",
                    "url": "https://consensus.app/papers/details/e4c8ee7fb5da57e9a28a085f01de1ef1/?utm_source=claude_desktop",
                    "authors": "Taiga Ikeda et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "CacheBlend: Fast Large Language Model Serving for RAG with Cached Knowledge Fusion",
                    "url": "https://consensus.app/papers/details/1ee2e7f16d0b50e7b8d4b212863fcb30/?utm_source=claude_desktop",
                    "authors": "Jia-Yi Yao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does staying with the same provider save you?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-102",
            "claim": "Migrating off a retired model took a median of 6 added lines in prompt-only applications and nearly 700 in fine-tuned ones, and only 8 percent of migrations switched provider",
            "grade": "moderate",
            "boundary": "The same 2024 to 2026 GitHub study of OpenAI, Anthropic and Google retirements",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/e8d480b294f15b65a9f41ef1447ceb24/?utm_source=claude_desktop",
                    "authors": "Hyung-Ryeol Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "What does storing the prices as well change?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-36",
            "claim": "Where the cache boundary sits matters: putting dynamic content at the end of the system prompt and excluding dynamic tool results gave more consistent savings than caching the full context, which could increase latency",
            "grade": "moderate",
            "boundary": "One 2026 study across three providers, with provider-specific differences",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Don't Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks",
                    "url": "https://consensus.app/papers/details/29aa5eb8e4a551bfbd9ea97da62ae385/?utm_source=claude_desktop",
                    "authors": "Elias Lumer et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does Team B need to fix first?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-74",
            "claim": "Under a matched compute budget, sampling a 13B code model five times and keeping the output that passes the unit tests beat one output from a 70B model by up to 15 percent",
            "grade": "moderate",
            "boundary": "2024 code models of several sizes on five tasks. Without unit tests to select the winner, ranking the small model's outputs fell short of the large model",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "The Larger the Better? Improved LLM Code-Generation via Budget Reallocation",
                    "url": "https://consensus.app/papers/details/59a1358baa36595e85a2b3cb1ff157aa/?utm_source=claude_desktop",
                    "authors": "Michael Hassid et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the 1-second reserve do when a packet is lost on the train?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-29",
            "claim": "Streamed chat responses stall under unstable networks because one lost packet blocks the rendering of later tokens that already arrived",
            "grade": "moderate",
            "boundary": "A 2024 measurement of ChatGPT, Claude and Bard, with the fix tested in simulation",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Chatterbox: Robust Transport for LLM Token Streaming under Unstable Network",
                    "url": "https://consensus.app/papers/details/cecc2b9dc13b594a9beedd7ced7d3ecb/?utm_source=claude_desktop",
                    "authors": "Hanchen Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the 70 percent tell you about the chat history?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-117",
            "claim": "Parts of a prompt differ by up to 756 times in how often they are reused from a prefix cache: system prompts, user queries, tool outputs, responses and reasoning each behave differently. Eviction policies with fixed parameters can degrade by up to 2.7 times when the workload does not match them",
            "grade": "moderate",
            "boundary": "One 2026 study across heterogeneous serving workloads with open models. The abstract gives no metric for the 2.7 times",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Not All Tokens Are Worth Caching: Learning Semantic-Aware Eviction for LLM Prefix Caches",
                    "url": "https://consensus.app/papers/details/9ce3c2426c0356119745c72f01d0380b/?utm_source=claude_desktop",
                    "authors": "Shao-Ke Fang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the backup provider get two seconds later?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-42",
            "claim": "Stateless failover between providers keeps the service up but preserves almost none of the conversation history, while forwarding history preserved 99.2 percent, and retries against a fallback need backoff with jitter",
            "grade": "moderate",
            "boundary": "750 failover events in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "ContinuityBench: A Benchmark and Systems Study of Stateful Failover in Multi-Provider LLM Routing",
                    "url": "https://consensus.app/papers/details/8548b7d2ab0f5e2092c1c3f46a8228ea/?utm_source=claude_desktop",
                    "authors": "Vishal Pandey et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the checking model need to catch the Friday booking?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-96",
            "claim": "A separate critic model that flags tool-call errors raised tool-calling accuracy by up to 13 percent over zero-shot prompting and self-correction",
            "grade": "moderate",
            "boundary": "One 2025 study on the Schema-Guided Dialogue dataset, with eight error types",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "ToolCritic: Detecting and Correcting Tool-Use Errors in Dialogue Systems",
                    "url": "https://consensus.app/papers/details/24d1415f1bd05e2b806205a8bd8aaa74/?utm_source=claude_desktop",
                    "authors": "Hassan Hamad et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the coin flip tell you about the router?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-60",
            "claim": "Six commercial LLM routers across 14 settings did no better than a router that picks at random between two well-chosen models at matched cost, and some did more than 10 points worse",
            "grade": "moderate",
            "boundary": "One 2026 study on a benchmark of eight task categories. The authors trace the gap to routers that ignore difficulty and prefer short queries",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Dynamic LLM Routers are Often Misguided",
                    "url": "https://consensus.app/papers/details/cc8e4e1ff5695a20924f856deeaf60f1/?utm_source=claude_desktop",
                    "authors": "Sam Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the company get once all six teams try again faster?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-99",
            "claim": "When independent clients share one quota, plain exponential backoff causes excessive retries, and adaptive client-side retry scheduling cut HTTP 429 errors by up to 97.3 percent",
            "grade": "moderate",
            "boundary": "One 2025 emulation with real-world traces and up to 100 clients, on HTTP APIs in general rather than one LLM provider",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Rethinking HTTP API Rate Limiting: A Client-Side Approach",
                    "url": "https://consensus.app/papers/details/8968d29ffd265924ab5e52314e0ba9dd/?utm_source=claude_desktop",
                    "authors": "Behrooz Farkiani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the concert customer see?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-38",
            "claim": "Semantic caches with one static similarity threshold give no correctness guarantee, and they return wrong answers when similar queries differ in a critical detail or in conversational context",
            "grade": "moderate",
            "boundary": "Three 2025 studies on embedding caches in front of 2024 and 2025 models",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "vCache: Verified Semantic Prompt Caching",
                    "url": "https://consensus.app/papers/details/d2d619ac3d7b5d17b8277a06455b1390/?utm_source=claude_desktop",
                    "authors": "L. G. Schroeder et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "ContextCache: Context-Aware Semantic Cache for Multi-Turn Queries in Large Language Models",
                    "url": "https://consensus.app/papers/details/bd970311d30653c1b3168d64133095c2/?utm_source=claude_desktop",
                    "authors": "Jianxin Yan et al.",
                    "year": 2025
                },
                {
                    "n": 54,
                    "title": "Generative Caching for Structurally Similar Prompts and Responses",
                    "url": "https://consensus.app/papers/details/4e58558a36df5a999389bbcbb62f886a/?utm_source=claude_desktop",
                    "authors": "Sarthak Chakraborty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the customer with the guide dog get?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-38",
            "claim": "Semantic caches with one static similarity threshold give no correctness guarantee, and they return wrong answers when similar queries differ in a critical detail or in conversational context",
            "grade": "moderate",
            "boundary": "Three 2025 studies on embedding caches in front of 2024 and 2025 models",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "vCache: Verified Semantic Prompt Caching",
                    "url": "https://consensus.app/papers/details/d2d619ac3d7b5d17b8277a06455b1390/?utm_source=claude_desktop",
                    "authors": "L. G. Schroeder et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "ContextCache: Context-Aware Semantic Cache for Multi-Turn Queries in Large Language Models",
                    "url": "https://consensus.app/papers/details/bd970311d30653c1b3168d64133095c2/?utm_source=claude_desktop",
                    "authors": "Jianxin Yan et al.",
                    "year": 2025
                },
                {
                    "n": 54,
                    "title": "Generative Caching for Structurally Similar Prompts and Responses",
                    "url": "https://consensus.app/papers/details/4e58558a36df5a999389bbcbb62f886a/?utm_source=claude_desktop",
                    "authors": "Sarthak Chakraborty et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-40",
            "claim": "A semantic cache is safe because similar questions deserve the same answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Static thresholds give unexpected error rates, and multi-turn context makes similar wording mean different things",
            "role": "distractor",
            "sources": [
                {
                    "n": 52,
                    "title": "vCache: Verified Semantic Prompt Caching",
                    "url": "https://consensus.app/papers/details/d2d619ac3d7b5d17b8277a06455b1390/?utm_source=claude_desktop",
                    "authors": "L. G. Schroeder et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "ContextCache: Context-Aware Semantic Cache for Multi-Turn Queries in Large Language Models",
                    "url": "https://consensus.app/papers/details/bd970311d30653c1b3168d64133095c2/?utm_source=claude_desktop",
                    "authors": "Jianxin Yan et al.",
                    "year": 2025
                },
                {
                    "n": 54,
                    "title": "Generative Caching for Structurally Similar Prompts and Responses",
                    "url": "https://consensus.app/papers/details/4e58558a36df5a999389bbcbb62f886a/?utm_source=claude_desktop",
                    "authors": "Sarthak Chakraborty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the drop from 38 to 4 show about the shortcuts in the prompts?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-48",
            "claim": "OpenAI integrations account for 54.49 percent of LLM-specific self-admitted technical debt in 93,142 Python files, with prompt configuration the leading source",
            "grade": "moderate",
            "boundary": "One 2025 repository study. LangChain use accounted for 12.35 percent",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "PromptDebt: A Comprehensive Study of Technical Debt Across LLM Projects",
                    "url": "https://consensus.app/papers/details/a07373a327b856719e01cfc792a08165/?utm_source=claude_desktop",
                    "authors": "Ahmed Aljohani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the higher cut-off do to the answers that get passed on?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-31",
            "claim": "A router or cascade is only as good as the quality estimate that decides when to escalate, and raw model confidence is miscalibrated for that purpose",
            "grade": "moderate",
            "boundary": "One 2024 theoretical and empirical analysis names the estimator as the critical factor. Two 2026 studies replace raw confidence with calibrated scores on open models",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "UCCI: Calibrated Uncertainty for Cost-Optimal LLM Cascade Routing",
                    "url": "https://consensus.app/papers/details/4225293604605788bcc5bfcb57a31e95/?utm_source=claude_desktop",
                    "authors": "Varun Kotte",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "A Unified Approach to Routing and Cascading for LLMs",
                    "url": "https://consensus.app/papers/details/a2db570f3cce5fedb139a619a780512a/?utm_source=claude_desktop",
                    "authors": "Jasper Dekoninck et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Conformal Cascade: Distribution-Free Accuracy Guarantees for Multi-Tier LLM Inference",
                    "url": "https://consensus.app/papers/details/f4d15b76e7b653fb81e9950478af1e8e/?utm_source=claude_desktop",
                    "authors": "Yi-Fan Dou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the higher score mostly show?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-62",
            "claim": "Sampling several answers from a small model and keeping the best one lets a router cut cost by up to 60 percent with under a 1 percent quality drop",
            "grade": "moderate",
            "boundary": "One 2025 study on real-world datasets, small open models against a large one",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "BEST-Route: Adaptive LLM Routing with Test-Time Optimal Compute",
                    "url": "https://consensus.app/papers/details/73d082688c81538f99d1268283b4d715/?utm_source=claude_desktop",
                    "authors": "Dujian Ding et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the limit do to the server's work for one contract?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-110",
            "claim": "Capping the output length of a very small fraction of requests significantly reduced queueing delay for all of them",
            "grade": "moderate",
            "boundary": "One 2024 queueing model checked against event-driven simulation",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "A Queueing Theoretic Perspective on Low-Latency LLM Inference with Variable Token Length",
                    "url": "https://consensus.app/papers/details/7573e87a9ce651f6b692a2e3474be877/?utm_source=claude_desktop",
                    "authors": "Yu-Qing Yang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the load test leave out?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-113",
            "claim": "LLM output length follows a heavy-tailed distribution, so a few long responses dominate the wait for everyone else",
            "grade": "moderate",
            "boundary": "A 2026 analysis of empirical serving data and a 2024 queueing study",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Scheduling LLM Inference with Uncertainty-Aware Output Length Predictions",
                    "url": "https://consensus.app/papers/details/329c8ae4a9365c41bacfc04d256e96a5/?utm_source=claude_desktop",
                    "authors": "Hao Zheng et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "A Queueing Theoretic Perspective on Low-Latency LLM Inference with Variable Token Length",
                    "url": "https://consensus.app/papers/details/7573e87a9ce651f6b692a2e3474be877/?utm_source=claude_desktop",
                    "authors": "Yu-Qing Yang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the move do to your risk of failures?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-106",
            "claim": "In self-hosted open models, most reliability failures came from the deployment stack rather than from the model",
            "grade": "moderate",
            "boundary": "705 user-reported failures in the DeepSeek, Llama and Qwen ecosystems in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Why Does the LLM Stop Computing: An Empirical Study of User-Reported Failures in Open-Source LLMs",
                    "url": "https://consensus.app/papers/details/cf75c4b4ba3d51c4bc83b240d5523542/?utm_source=claude_desktop",
                    "authors": "Guang-Ba Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the next customer who asks about returns read?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-84",
            "claim": "A semantic cache that ignores how fresh its source is serves stale answers when the underlying knowledge changes, and freshness-aware invalidation cut stale hits by over 92 percent",
            "grade": "moderate",
            "boundary": "Two 2026 studies of caches in front of retrieval-augmented systems, one on real web snapshots and one on a simulated enterprise FAQ",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Risk-Constrained Freshness-Aware Semantic Caching for Open-Web Retrieval-Augmented LLMs",
                    "url": "https://consensus.app/papers/details/1fcca3621c21550f8f05a693a6762339/?utm_source=claude_desktop",
                    "authors": "Muhammad Mansoor et al.",
                    "year": 2026
                },
                {
                    "n": 93,
                    "title": "CacheSense: Freshness-Aware Semantic Caching with Selective Invalidation for LLM-Serving Backends",
                    "url": "https://consensus.app/papers/details/bb7becbb06bb546abbc7d82d62ed9773/?utm_source=claude_desktop",
                    "authors": "Si-Yuan Dang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the number 60 really tell you about the new model?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-104",
            "claim": "A regression-testing tool built for model migration let developers find twice as many errors as manual evaluation in the same time",
            "grade": "moderate",
            "boundary": "One 2024 study with automatic evaluation and user studies",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "RETAIN: Interactive Tool for Regression Testing Guided LLM Migration",
                    "url": "https://consensus.app/papers/details/98fdea3a22945f1ebcdeae7769a6880c/?utm_source=claude_desktop",
                    "authors": "Tanay Dixit et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the outage log suggest about when to run the recipe job?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-46",
            "claim": "Public LLM service failures show weekly and monthly periodicity, with Claude failing more often and ChatGPT taking longer to recover",
            "grade": "moderate",
            "boundary": "Eight services from three providers, incident data up to 2024. Provider behavior will have changed since",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "An Empirical Characterization of Outages and Incidents in Public Services for Large Language Models",
                    "url": "https://consensus.app/papers/details/2388cb41c10557668316d5691ace1188/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Chu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the raised budget mostly pay for?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-61",
            "claim": "As the cost budget grows, learned routers default to the most expensive model even when a cheaper one already suffices",
            "grade": "moderate",
            "boundary": "One 2026 study on RouterBench, unimodal and multimodal. A ranking-based router cut cost about 17 percent at GPT-4-level quality",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "When Routing Collapses: On the Degenerate Convergence of LLM Routers",
                    "url": "https://consensus.app/papers/details/da6fa589e0af5c5790074b8ecf2b53a8/?utm_source=claude_desktop",
                    "authors": "Guannan Lai et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the reader notice during the 2-second pause?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-70",
            "claim": "Standard serving metrics can improve while the user experience gets worse: delaying some tokens can raise SLO attainment, and abandoning requests can raise system throughput figures",
            "grade": "moderate",
            "boundary": "One 2024 analysis across several open LLM serving systems and workloads",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Revisiting Service Level Objectives and System Level Metrics in Large Language Model Serving",
                    "url": "https://consensus.app/papers/details/836adbd7216a5301b45e50941027ed43/?utm_source=claude_desktop",
                    "authors": "Zhi-Bin Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the research agent notice when a call gets refused now?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-98",
            "claim": "When many agents share one rate-limited API endpoint without coordination, 72 to 100 percent of them failed under contention, and a coordinating proxy cut failures to 0 to 18 percent, with transparent retry the most important single part",
            "grade": "moderate",
            "boundary": "One 2026 study with 5 to 50 concurrent coding agents on Anthropic, OpenAI and local APIs. A motivating incident lost 3 of 11 agents with enough total capacity for all",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "HiveMind: OS-Inspired Scheduling for Concurrent LLM Agent Workloads",
                    "url": "https://consensus.app/papers/details/12cd2cb2ca255e31bc9671c2c4fa4b3d/?utm_source=claude_desktop",
                    "authors": "J. O. Agyemang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the returning customer notice?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-118",
            "claim": "Prefix reuse gives large first-token latency savings in one regime and loses them under cache memory pressure, while its effectiveness barely changes with concurrency or output length",
            "grade": "moderate",
            "boundary": "One 2026 benchmark on an NVIDIA H100 with vLLM and TensorRT-LLM, on chat and retrieval workloads",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "PrefixBench-H100: Characterizing Prefix Reuse and Time-to-First-Token in H100 LLM Serving",
                    "url": "https://consensus.app/papers/details/6ef288113b6f5590ad8c9ee953afed24/?utm_source=claude_desktop",
                    "authors": "Omkar Shewale et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the router get wrong in both of these requests?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-64",
            "claim": "A model's own notion of difficulty differs from human difficulty, and routers that read the model's internal activations beat routers that read surface features such as query length",
            "grade": "moderate",
            "boundary": "Two 2026 studies with open-weight encoders, one predicting closed-model success. Cost cut up to 70 percent on MATH and 74 percent in the other",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "LLMs Encode Their Failures: Predicting Success from Pre-Generation Activations",
                    "url": "https://consensus.app/papers/details/373e7f7191ab504cab5962ba051fa9ca/?utm_source=claude_desktop",
                    "authors": "William Lugoloobi et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "LLM Router: Rethinking Routing with Prefill Activations",
                    "url": "https://consensus.app/papers/details/f61a71b8813e54aea5372cf046c91da5/?utm_source=claude_desktop",
                    "authors": "Tanay Varshney et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the router need when a new model comes out?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-67",
            "claim": "A cluster-then-escalate cascade kept 97 to 99 percent of the strongest model's accuracy while cutting time per output token",
            "grade": "moderate",
            "boundary": "One 2026 study. The cascade needs only correctness labels and adapts when the model pool changes",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Cluster, Route, Escalate: Cascaded Framework for Cost-Aware LLM Serving",
                    "url": "https://consensus.app/papers/details/dec219bf885a531ebee7102d709683c8/?utm_source=claude_desktop",
                    "authors": "Yasmin Moslem et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the schema check do with the 84.20?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-19",
            "claim": "Hard schema decoding on sub-3B models raised schema validity from 61.5 to 100 percent while answer accuracy fell from 19.7 to 11.0 percent",
            "grade": "moderate",
            "boundary": "Qwen2.5-0.5B, Qwen2.5-1.5B and SmolLM2-1.7B in 2026, and a 1B model in a second study. Frontier models were not measured this way",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "The Constraint Tax: Measuring Validity-Correctness Tradeoffs in Structured Outputs for Small Language Models",
                    "url": "https://consensus.app/papers/details/ee17c0bc7af550088964b69ccf332aad/?utm_source=claude_desktop",
                    "authors": "Jaideep Ray",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "The Hidden Cost of Structured Generation in LLMs: Draft-Conditioned Constrained Decoding",
                    "url": "https://consensus.app/papers/details/6c80301daed95497bbf043c43ee9555f/?utm_source=claude_desktop",
                    "authors": "A. Reddy et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-20",
            "claim": "An output that validates against its schema is a correct output",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The source names this as the usual engineering assumption: wrong but schema-valid outputs rose from 49.5 to 88.9 percent under hard decoding, and models misplace correct values inside valid structures",
            "role": "distractor",
            "sources": [
                {
                    "n": 19,
                    "title": "The Constraint Tax: Measuring Validity-Correctness Tradeoffs in Structured Outputs for Small Language Models",
                    "url": "https://consensus.app/papers/details/ee17c0bc7af550088964b69ccf332aad/?utm_source=claude_desktop",
                    "authors": "Jaideep Ray",
                    "year": 2026
                },
                {
                    "n": 27,
                    "title": "Where vs What: Decomposing Structural and Content Failures in LLM-Generated Structured Outputs",
                    "url": "https://consensus.app/papers/details/1c6a755e3e7e51e9a0f94e652a4926e2/?utm_source=claude_desktop",
                    "authors": "Yiwen Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the second run tell you about the 50 differences?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-104",
            "claim": "A regression-testing tool built for model migration let developers find twice as many errors as manual evaluation in the same time",
            "grade": "moderate",
            "boundary": "One 2024 study with automatic evaluation and user studies",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "RETAIN: Interactive Tool for Regression Testing Guided LLM Migration",
                    "url": "https://consensus.app/papers/details/98fdea3a22945f1ebcdeae7769a6880c/?utm_source=claude_desktop",
                    "authors": "Tanay Dixit et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the shared module leave open?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-101",
            "claim": "An estimated 82 percent of migrations away from a retired model were committed after its shutdown date, after the application had started failing, and model identifiers were hard-coded in 94 percent of migrating applications",
            "grade": "moderate",
            "boundary": "5,139 commits matched to OpenAI, Anthropic and Google retirements, 2024 to 2026. A provider-abstraction layer did not lower the share, and longer notice did: 13 percent late under a one-year notice against 89 percent under 60 to 114 days",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/e8d480b294f15b65a9f41ef1447ceb24/?utm_source=claude_desktop",
                    "authors": "Hyung-Ryeol Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the teammate's plan do to the cost of an answer?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-62",
            "claim": "Sampling several answers from a small model and keeping the best one lets a router cut cost by up to 60 percent with under a 1 percent quality drop",
            "grade": "moderate",
            "boundary": "One 2025 study on real-world datasets, small open models against a large one",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "BEST-Route: Adaptive LLM Routing with Test-Time Optimal Compute",
                    "url": "https://consensus.app/papers/details/73d082688c81538f99d1268283b4d715/?utm_source=claude_desktop",
                    "authors": "Dujian Ding et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does this rule do when memory is short?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-117",
            "claim": "Parts of a prompt differ by up to 756 times in how often they are reused from a prefix cache: system prompts, user queries, tool outputs, responses and reasoning each behave differently. Eviction policies with fixed parameters can degrade by up to 2.7 times when the workload does not match them",
            "grade": "moderate",
            "boundary": "One 2026 study across heterogeneous serving workloads with open models. The abstract gives no metric for the 2.7 times",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Not All Tokens Are Worth Caching: Learning Semantic-Aware Eviction for LLM Prefix Caches",
                    "url": "https://consensus.app/papers/details/9ce3c2426c0356119745c72f01d0380b/?utm_source=claude_desktop",
                    "authors": "Shao-Ke Fang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does your app need to know about each request?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-114",
            "claim": "Client-side scheduling against a black-box LLM API needs only a coarse estimate of each request's output size, and removing it inflated short-request p95 latency by up to 5.8 times",
            "grade": "moderate",
            "boundary": "One 2026 controlled evaluation of a client-side scheduler",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Scheduling the Unschedulable: Taming Black-Box LLM Inference at Scale",
                    "url": "https://consensus.app/papers/details/90af4159a04d52929eba0ee20818b994/?utm_source=claude_desktop",
                    "authors": "Ren-Zhong Yuan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does your code need before it can pick a model?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-115",
            "claim": "Choosing the model per request by predicted quality and trimming input tokens cut LLM costs by 40 to 90 percent while raising quality by 4 to 7 percent",
            "grade": "moderate",
            "boundary": "One 2024 study on enterprise and open document-processing datasets",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Towards Optimizing the Costs of LLM Usage",
                    "url": "https://consensus.app/papers/details/fa0d6f38608a5d56a79329a91ec04afa/?utm_source=claude_desktop",
                    "authors": "Shivanshu Shekhar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does your forum post lack for others to repeat the empty reply?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-47",
            "claim": "LLM questions go unresolved far more often than questions in established fields: 79.03 percent of LLM questions on Stack Overflow had no accepted resolution",
            "grade": "moderate",
            "boundary": "Stack Overflow and the OpenAI forum in 2024. A second study of 29,057 forum questions also rated LLM API questions as hard",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Developer Challenges on Large Language Models: A Study of Stack Overflow and OpenAI Developer Forum Posts",
                    "url": "https://consensus.app/papers/details/2bb2ae32e329515eaa889cec320c6556/?utm_source=claude_desktop",
                    "authors": "Khairul Alam et al.",
                    "year": 2024
                },
                {
                    "n": 62,
                    "title": "An Empirical Study on Challenges for LLM Application Developers",
                    "url": "https://consensus.app/papers/details/08bb8e858f1a5f63aa013b2feb7ea6e3/?utm_source=claude_desktop",
                    "authors": "Xiang Chen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does your rule for the answer tests get wrong?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-106",
            "claim": "In self-hosted open models, most reliability failures came from the deployment stack rather than from the model",
            "grade": "moderate",
            "boundary": "705 user-reported failures in the DeepSeek, Llama and Qwen ecosystems in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Why Does the LLM Stop Computing: An Empirical Study of User-Reported Failures in Open-Source LLMs",
                    "url": "https://consensus.app/papers/details/cf75c4b4ba3d51c4bc83b240d5523542/?utm_source=claude_desktop",
                    "authors": "Guang-Ba Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does your rule get wrong with these two prompts?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-69",
            "claim": "The observable features of a request predict its output length poorly, so scheduling by expected size at arrival is hard",
            "grade": "moderate",
            "boundary": "The same 2025 to 2026 Apertus trace",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Where the Time Goes: Analysis of a Public LLM Serving System",
                    "url": "https://consensus.app/papers/details/ecd8977d4aa25c07bf72532a4f0df1ac/?utm_source=claude_desktop",
                    "authors": "Ehsan Yousefzadeh-Asl-Miandoab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What else does this router need to learn from them?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-67",
            "claim": "A cluster-then-escalate cascade kept 97 to 99 percent of the strongest model's accuracy while cutting time per output token",
            "grade": "moderate",
            "boundary": "One 2026 study. The cascade needs only correctness labels and adapts when the model pool changes",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Cluster, Route, Escalate: Cascaded Framework for Cost-Aware LLM Serving",
                    "url": "https://consensus.app/papers/details/dec219bf885a531ebee7102d709683c8/?utm_source=claude_desktop",
                    "authors": "Yasmin Moslem et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What else should the router choose for each request?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-63",
            "claim": "Routing on the reasoning strategy as well as the model matched or beat the best single model while cutting tokens and API cost by up to 60 percent",
            "grade": "moderate",
            "boundary": "One 2025 study on reasoning benchmarks, published at the Web Conference 2026",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Adaptive Model and Strategy Routing for Cost-Efficient LLM Services",
                    "url": "https://consensus.app/papers/details/23c8cfd6347757c39a5156aa9d8e81d6/?utm_source=claude_desktop",
                    "authors": "Zhi-Hong Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What explains most of the newly failed tax puzzles?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-16",
            "claim": "The accuracy cost of structured output depends on model capacity: models with headroom absorb it, and models near their limits lose up to 36 points",
            "grade": "moderate",
            "boundary": "2026. Claude Haiku lost 36.2 points, mostly to truncation, GPT-4o-mini lost 28 points, and Opus 4.7 still lost 5.3 points on competition math",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Capacity, Not Format: Rethinking Structured Reasoning Failures",
                    "url": "https://consensus.app/papers/details/3a59e70beb1c5d29863e3a0f860e3005/?utm_source=claude_desktop",
                    "authors": "Heng Fan",
                    "year": 2026
                }
            ]
        }
    ],
    "What explains the 24 tasks the coding helper lost?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-23",
            "claim": "Prompt constraints that are harmless alone can combine: JSON output, an expert persona and urgency wording together cut pass@1 by up to 12.2 points beyond the additive prediction on GPT-4o-mini",
            "grade": "moderate",
            "boundary": "2026, HumanEval+. The GPT-4.1 family was largely resistant, so the effect depends on the model family",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Compound Prompt Constraints in LLM Code Generation: A Factorial Study of Format, Persona, and Urgency",
                    "url": "https://consensus.app/papers/details/5aca4483b99f56609cc0a06c02011244/?utm_source=claude_desktop",
                    "authors": "Shrenik Jadhav et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What explains the refused calls at noon?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-41",
            "claim": "Rate limiting was the most damaging injected fault for tool-using agents, and LLM workloads make retries and rate limiting more disruptive at the API gateway than conventional workloads do",
            "grade": "moderate",
            "boundary": "Gemini 2.0 Flash and GPT-4o over 1,280 episodes in 2026, plus one 2026 enterprise gateway study",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions",
                    "url": "https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop",
                    "authors": "Aayush Gupta",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "Large Language Models as a Stress Test for Enterprise API Gateways",
                    "url": "https://consensus.app/papers/details/27bda4bd5882568f9dfbbea761f3f5e1/?utm_source=claude_desktop",
                    "authors": "Zi-Xin Wang",
                    "year": 2026
                }
            ]
        }
    ],
    "What fixes the legal summaries and leaves the news app alone?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-21",
            "claim": "Schema field descriptions act as a second instruction channel: when they conflicted with the prompt, accuracy fell by 5 to 45 points, Claude Haiku 4.5 from 52.5 to 7 percent",
            "grade": "moderate",
            "boundary": "One 2026 study, ten configurations from two vendors including GPT-4.1, GPT-5.4 and GPT-5.5",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Your Prompt Is Not the Only Prompt: How Much Do LLMs Weight Structured-Output Schema Descriptions?",
                    "url": "https://consensus.app/papers/details/b886fe4c6ef55bc5920690179216b883/?utm_source=claude_desktop",
                    "authors": "Sin-Ying Lin",
                    "year": 2026
                }
            ]
        }
    ],
    "What goes wrong with the address job as the rows grow?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-12",
            "claim": "LLM function calling on local 7B and 8B models added 200 to 800 ms per request, 100 to 1,600 times the latency of deterministic code, while keeping 100 percent schema adherence at temperature 0",
            "grade": "moderate",
            "boundary": "One controlled 2026 study on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B. The codebase shrank by about a third, so the cost is latency, not correctness",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "An Empirical Evaluation of LLM Function Calling in Enterprise Backend Systems: Latency, Reliability, and Development Trade-offs",
                    "url": "https://consensus.app/papers/details/6832571fe69954498d55cdb26ac78854/?utm_source=claude_desktop",
                    "authors": "M. A. Ala'anzy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to the wrong readings your app saves?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-19",
            "claim": "Hard schema decoding on sub-3B models raised schema validity from 61.5 to 100 percent while answer accuracy fell from 19.7 to 11.0 percent",
            "grade": "moderate",
            "boundary": "Qwen2.5-0.5B, Qwen2.5-1.5B and SmolLM2-1.7B in 2026, and a 1B model in a second study. Frontier models were not measured this way",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "The Constraint Tax: Measuring Validity-Correctness Tradeoffs in Structured Outputs for Small Language Models",
                    "url": "https://consensus.app/papers/details/ee17c0bc7af550088964b69ccf332aad/?utm_source=claude_desktop",
                    "authors": "Jaideep Ray",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "The Hidden Cost of Structured Generation in LLMs: Draft-Conditioned Constrained Decoding",
                    "url": "https://consensus.app/papers/details/6c80301daed95497bbf043c43ee9555f/?utm_source=claude_desktop",
                    "authors": "A. Reddy et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-20",
            "claim": "An output that validates against its schema is a correct output",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The source names this as the usual engineering assumption: wrong but schema-valid outputs rose from 49.5 to 88.9 percent under hard decoding, and models misplace correct values inside valid structures",
            "role": "distractor",
            "sources": [
                {
                    "n": 19,
                    "title": "The Constraint Tax: Measuring Validity-Correctness Tradeoffs in Structured Outputs for Small Language Models",
                    "url": "https://consensus.app/papers/details/ee17c0bc7af550088964b69ccf332aad/?utm_source=claude_desktop",
                    "authors": "Jaideep Ray",
                    "year": 2026
                },
                {
                    "n": 27,
                    "title": "Where vs What: Decomposing Structural and Content Failures in LLM-Generated Structured Outputs",
                    "url": "https://consensus.app/papers/details/1c6a755e3e7e51e9a0f94e652a4926e2/?utm_source=claude_desktop",
                    "authors": "Yiwen Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens once both services run on the company account?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-98",
            "claim": "When many agents share one rate-limited API endpoint without coordination, 72 to 100 percent of them failed under contention, and a coordinating proxy cut failures to 0 to 18 percent, with transparent retry the most important single part",
            "grade": "moderate",
            "boundary": "One 2026 study with 5 to 50 concurrent coding agents on Anthropic, OpenAI and local APIs. A motivating incident lost 3 of 11 agents with enough total capacity for all",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "HiveMind: OS-Inspired Scheduling for Concurrent LLM Agent Workloads",
                    "url": "https://consensus.app/papers/details/12cd2cb2ca255e31bc9671c2c4fa4b3d/?utm_source=claude_desktop",
                    "authors": "J. O. Agyemang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the average cost of a question in the chat?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-66",
            "claim": "In a production customer-service workload, over 70 percent of queries were routine and within reach of smaller models, and routing cut p99 latency from 1,847 to 387 ms",
            "grade": "moderate",
            "boundary": "One 8-week 2026 enterprise pilot, about 5,000 queries a day",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "RouteNLP: Closed-Loop LLM Routing with Conformal Cascading and Distillation Co-Optimization",
                    "url": "https://consensus.app/papers/details/2405acd6f29c59c8a2a8ff723d19bf4d/?utm_source=claude_desktop",
                    "authors": "Dong Guo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the booking agent's processed prompt?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-120",
            "claim": "Least-recently-used eviction often discards an agent's cached prompt shortly before that agent runs again, and workflow-aware eviction gave up to 2.19 times speedup",
            "grade": "moderate",
            "boundary": "One 2025 study of multi-agent workflows on SGLang",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "KVFlow: Efficient Prefix Caching for Accelerating LLM-Based Multi-Agent Workflows",
                    "url": "https://consensus.app/papers/details/651c62cc66385b6f8a557260e5abcd6f/?utm_source=claude_desktop",
                    "authors": "Zai-Feng Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to the cost of a report?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-35",
            "claim": "Provider prompt caching cut agent API costs by 41 to 80 percent and time to first token by 13 to 31 percent",
            "grade": "strong",
            "boundary": "OpenAI, Anthropic and Google in 2026, over 500 sessions with 10,000-token system prompts. Research systems from 2023 and a 2026 Sonnet 4.6 study agree on direction. Savings start only above the provider cache minimum",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Don't Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks",
                    "url": "https://consensus.app/papers/details/29aa5eb8e4a551bfbd9ea97da62ae385/?utm_source=claude_desktop",
                    "authors": "Elias Lumer et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "Prompt Cache: Modular Attention Reuse for Low-Latency Inference",
                    "url": "https://consensus.app/papers/details/ba84ba1143da5ec88312c69e58f78fb8/?utm_source=claude_desktop",
                    "authors": "In Gim et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Cache-Aware Prompt Compression:A Two-Tier Cost Model for LLM API Caching",
                    "url": "https://consensus.app/papers/details/54da3359afc5564795e187c4134f44a9/?utm_source=claude_desktop",
                    "authors": "Yangfan Song",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the discount on the manual?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-37",
            "claim": "Query-aware prompt compression changes the prompt prefix on every call and so defeats prefix caching: on a public agent benchmark it cost 40.1 percent more than no optimization",
            "grade": "moderate",
            "boundary": "One 2026 study on the Claude Sonnet 4.6 API, which also measured a cache hit rate near 0.83 below about 3,500 tokens",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Cache-Aware Prompt Compression:A Two-Tier Cost Model for LLM API Caching",
                    "url": "https://consensus.app/papers/details/54da3359afc5564795e187c4134f44a9/?utm_source=claude_desktop",
                    "authors": "Yangfan Song",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the news app's input bill for five articles?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-122",
            "claim": "Answering several samples in one call cut token and time cost by up to five times with comparable or better accuracy",
            "grade": "moderate",
            "boundary": "2023, on Codex across ten datasets, with the benefit holding for GPT-3.5 and GPT-4. The number of samples in a batch and the task complexity change the result",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Batch Prompting: Efficient Inference with Large Language Model APIs",
                    "url": "https://consensus.app/papers/details/cf670a7108fd5935b352c448a018866f/?utm_source=claude_desktop",
                    "authors": "Zhou-Jun Cheng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What happens to the notes the model can't work out?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-19",
            "claim": "Hard schema decoding on sub-3B models raised schema validity from 61.5 to 100 percent while answer accuracy fell from 19.7 to 11.0 percent",
            "grade": "moderate",
            "boundary": "Qwen2.5-0.5B, Qwen2.5-1.5B and SmolLM2-1.7B in 2026, and a 1B model in a second study. Frontier models were not measured this way",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "The Constraint Tax: Measuring Validity-Correctness Tradeoffs in Structured Outputs for Small Language Models",
                    "url": "https://consensus.app/papers/details/ee17c0bc7af550088964b69ccf332aad/?utm_source=claude_desktop",
                    "authors": "Jaideep Ray",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "The Hidden Cost of Structured Generation in LLMs: Draft-Conditioned Constrained Decoding",
                    "url": "https://consensus.app/papers/details/6c80301daed95497bbf043c43ee9555f/?utm_source=claude_desktop",
                    "authors": "A. Reddy et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-20",
            "claim": "An output that validates against its schema is a correct output",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The source names this as the usual engineering assumption: wrong but schema-valid outputs rose from 49.5 to 88.9 percent under hard decoding, and models misplace correct values inside valid structures",
            "role": "distractor",
            "sources": [
                {
                    "n": 19,
                    "title": "The Constraint Tax: Measuring Validity-Correctness Tradeoffs in Structured Outputs for Small Language Models",
                    "url": "https://consensus.app/papers/details/ee17c0bc7af550088964b69ccf332aad/?utm_source=claude_desktop",
                    "authors": "Jaideep Ray",
                    "year": 2026
                },
                {
                    "n": 27,
                    "title": "Where vs What: Decomposing Structural and Content Failures in LLM-Generated Structured Outputs",
                    "url": "https://consensus.app/papers/details/1c6a755e3e7e51e9a0f94e652a4926e2/?utm_source=claude_desktop",
                    "authors": "Yiwen Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the refund for the June mug?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-43",
            "claim": "Tool calls are not atomic: a timeout after dispatch leads to duplicate actions when the call is retried, and verify-before-retry with idempotency keys reduces duplicates",
            "grade": "moderate",
            "boundary": "A 2026 simulated environment with injected failures, plus a 2026 gateway failure catalog that found a streaming index collision corrupting tool-call payloads",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Verified Tool Calls Improve LLM Agent Reliability Under Non-Atomic Failures",
                    "url": "https://consensus.app/papers/details/89b0d4f8583458f4827663cce73bc63b/?utm_source=claude_desktop",
                    "authors": "Isham Kalappurackal Mansoor et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "FailureAtlas: A Taxonomy of Failure Modes in Multi-Provider LLM Serving Infrastructure",
                    "url": "https://consensus.app/papers/details/6832d4876f7656519b29128fce9f5bfc/?utm_source=claude_desktop",
                    "authors": "Vishal Pandey et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the saved answer about student delivery?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-84",
            "claim": "A semantic cache that ignores how fresh its source is serves stale answers when the underlying knowledge changes, and freshness-aware invalidation cut stale hits by over 92 percent",
            "grade": "moderate",
            "boundary": "Two 2026 studies of caches in front of retrieval-augmented systems, one on real web snapshots and one on a simulated enterprise FAQ",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Risk-Constrained Freshness-Aware Semantic Caching for Open-Web Retrieval-Augmented LLMs",
                    "url": "https://consensus.app/papers/details/1fcca3621c21550f8f05a693a6762339/?utm_source=claude_desktop",
                    "authors": "Muhammad Mansoor et al.",
                    "year": 2026
                },
                {
                    "n": 93,
                    "title": "CacheSense: Freshness-Aware Semantic Caching with Selective Invalidation for LLM-Serving Backends",
                    "url": "https://consensus.app/papers/details/bb7becbb06bb546abbc7d82d62ed9773/?utm_source=claude_desktop",
                    "authors": "Si-Yuan Dang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the server at noon after the switch?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-54",
            "claim": "Constrained decoding added 3.6 to 8.2 times the latency of unconstrained generation on 7B to 9B models",
            "grade": "moderate",
            "boundary": "One 2026 study with local serving. Provider-hosted structured output was not timed",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "When Correct Isn't Usable: Improving Structured Output Reliability in Small Language Models",
                    "url": "https://consensus.app/papers/details/c681b96f67fe5162ae4119ac060f025a/?utm_source=claude_desktop",
                    "authors": "C. Galeone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the share of legal questions that goes to the large model?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-64",
            "claim": "A model's own notion of difficulty differs from human difficulty, and routers that read the model's internal activations beat routers that read surface features such as query length",
            "grade": "moderate",
            "boundary": "Two 2026 studies with open-weight encoders, one predicting closed-model success. Cost cut up to 70 percent on MATH and 74 percent in the other",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "LLMs Encode Their Failures: Predicting Success from Pre-Generation Activations",
                    "url": "https://consensus.app/papers/details/373e7f7191ab504cab5962ba051fa9ca/?utm_source=claude_desktop",
                    "authors": "William Lugoloobi et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "LLM Router: Rethinking Routing with Prefill Activations",
                    "url": "https://consensus.app/papers/details/f61a71b8813e54aea5372cf046c91da5/?utm_source=claude_desktop",
                    "authors": "Tanay Varshney et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the waiting jobs during the day?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-99",
            "claim": "When independent clients share one quota, plain exponential backoff causes excessive retries, and adaptive client-side retry scheduling cut HTTP 429 errors by up to 97.3 percent",
            "grade": "moderate",
            "boundary": "One 2025 emulation with real-world traces and up to 100 clients, on HTTP APIs in general rather than one LLM provider",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Rethinking HTTP API Rate Limiting: A Client-Side Approach",
                    "url": "https://consensus.app/papers/details/8968d29ffd265924ab5e52314e0ba9dd/?utm_source=claude_desktop",
                    "authors": "Behrooz Farkiani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to your profit per message as you sign more small firms?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-35",
            "claim": "Provider prompt caching cut agent API costs by 41 to 80 percent and time to first token by 13 to 31 percent",
            "grade": "strong",
            "boundary": "OpenAI, Anthropic and Google in 2026, over 500 sessions with 10,000-token system prompts. Research systems from 2023 and a 2026 Sonnet 4.6 study agree on direction. Savings start only above the provider cache minimum",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Don't Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks",
                    "url": "https://consensus.app/papers/details/29aa5eb8e4a551bfbd9ea97da62ae385/?utm_source=claude_desktop",
                    "authors": "Elias Lumer et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "Prompt Cache: Modular Attention Reuse for Low-Latency Inference",
                    "url": "https://consensus.app/papers/details/ba84ba1143da5ec88312c69e58f78fb8/?utm_source=claude_desktop",
                    "authors": "In Gim et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Cache-Aware Prompt Compression:A Two-Tier Cost Model for LLM API Caching",
                    "url": "https://consensus.app/papers/details/54da3359afc5564795e187c4134f44a9/?utm_source=claude_desktop",
                    "authors": "Yangfan Song",
                    "year": 2026
                }
            ]
        }
    ],
    "What has changed that makes CSV a poor fit for the products?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-55",
            "claim": "JSON is not always the most efficient output format: CSV and TSV did well on flat tabular extraction, while validated or constrained JSON suited tasks that need schema compliance",
            "grade": "moderate",
            "boundary": "One 2026 study on local open models and commercial lightweight models, measuring correctness, latency and tokens",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Research on Structured Output of Large Language Models Based on Dual-Dimensional Testing",
                    "url": "https://consensus.app/papers/details/53a4c56247b45c69bae682b35d66b5d9/?utm_source=claude_desktop",
                    "authors": "Chao Zhang",
                    "year": 2026
                }
            ]
        }
    ],
    "What has changed that makes wrong reuse more common?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-38",
            "claim": "Semantic caches with one static similarity threshold give no correctness guarantee, and they return wrong answers when similar queries differ in a critical detail or in conversational context",
            "grade": "moderate",
            "boundary": "Three 2025 studies on embedding caches in front of 2024 and 2025 models",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "vCache: Verified Semantic Prompt Caching",
                    "url": "https://consensus.app/papers/details/d2d619ac3d7b5d17b8277a06455b1390/?utm_source=claude_desktop",
                    "authors": "L. G. Schroeder et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "ContextCache: Context-Aware Semantic Cache for Multi-Turn Queries in Large Language Models",
                    "url": "https://consensus.app/papers/details/bd970311d30653c1b3168d64133095c2/?utm_source=claude_desktop",
                    "authors": "Jianxin Yan et al.",
                    "year": 2025
                },
                {
                    "n": 54,
                    "title": "Generative Caching for Structurally Similar Prompts and Responses",
                    "url": "https://consensus.app/papers/details/4e58558a36df5a999389bbcbb62f886a/?utm_source=claude_desktop",
                    "authors": "Sarthak Chakraborty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What has the \"API error\" label hidden from the support desk all year?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-49",
            "claim": "37.3 percent of 3.8K reported bugs in Claude Code, Codex CLI and Gemini CLI stem from API, integration or configuration errors",
            "grade": "moderate",
            "boundary": "One 2026 study of public GitHub issues. API errors were the most common symptom at 18.3 percent",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Engineering Pitfalls in AI Coding Tools: An Empirical Study of Bugs in Claude Code, Codex, and Gemini CLI",
                    "url": "https://consensus.app/papers/details/0020add312c5549c935ef34b758b66a9/?utm_source=claude_desktop",
                    "authors": "Ruixin Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What have the 300 recipe tests not shown?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-10",
            "claim": "Perturbed or unreliable tool output is the dominant failure point for tool-calling agents, and good performance with clean tools does not predict recovery from recoverable tool failures",
            "grade": "moderate",
            "boundary": "Two 2026 benchmarks, seven models in one. Recovery hints helped more than extra inference budget",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "ToolRobustBench: Stage-Wise Perturbation Evaluation and Failure Diagnosis for Tool-Calling Agents",
                    "url": "https://consensus.app/papers/details/821d89ab7f8d5af2a99fbfc27d409852/?utm_source=claude_desktop",
                    "authors": "YiShan Zheng et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "Beyond Function Calling: Benchmarking Tool-Using Agents under Tool-Environment Unreliability",
                    "url": "https://consensus.app/papers/details/d402536b68e0515a806f242d223cb40f/?utm_source=claude_desktop",
                    "authors": "Yang Tian et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What in the logs tells you how many model calls the cache could save?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-39",
            "claim": "On repetitive customer-service queries, a semantic cache cut API calls by up to 68.8 percent with more than 97 percent of hits correct",
            "grade": "moderate",
            "boundary": "2023 and 2024 deployments in front of GPT models. The savings depend on how repetitive the traffic is",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "GPT Semantic Cache: Reducing LLM Costs and Latency via Semantic Embedding Caching",
                    "url": "https://consensus.app/papers/details/af944924602656cab72aad7183eb769b/?utm_source=claude_desktop",
                    "authors": "S. Regmi et al.",
                    "year": 2024
                },
                {
                    "n": 51,
                    "title": "GPTCache: An Open-Source Semantic Cache for LLM Applications Enabling Faster Answers and Cost Savings",
                    "url": "https://consensus.app/papers/details/f2650a9c92935cffb3d250886a2385c2/?utm_source=claude_desktop",
                    "authors": "Bang Fu",
                    "year": 2023
                }
            ]
        }
    ],
    "What is holding the eight-model router back?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-60",
            "claim": "Six commercial LLM routers across 14 settings did no better than a router that picks at random between two well-chosen models at matched cost, and some did more than 10 points worse",
            "grade": "moderate",
            "boundary": "One 2026 study on a benchmark of eight task categories. The authors trace the gap to routers that ignore difficulty and prefer short queries",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Dynamic LLM Routers are Often Misguided",
                    "url": "https://consensus.app/papers/details/cc8e4e1ff5695a20924f856deeaf60f1/?utm_source=claude_desktop",
                    "authors": "Sam Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is now the cheapest way to keep the same quality?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-30",
            "claim": "Routing or cascading queries between a cheap and an expensive model can match the expensive model's quality at a fraction of its cost",
            "grade": "strong",
            "boundary": "GPT-4-era studies from 2023 and 2024 report up to 98 percent savings, 40 percent of GPT-4 cost, and over 2 times. In production, an 8-week 2026 pilot cut cost 58 percent, and a proxy on Claude Code traffic cut it 45.8 percent",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance",
                    "url": "https://consensus.app/papers/details/724bf395d6a95d449b6ac241f2a115d4/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 36,
                    "title": "Hybrid LLM: Cost-Efficient and Quality-Aware Query Routing",
                    "url": "https://consensus.app/papers/details/9123c513bf805feda0288b7d0170a592/?utm_source=claude_desktop",
                    "authors": "Dujian Ding et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "RouteLLM: Learning to Route LLMs with Preference Data",
                    "url": "https://consensus.app/papers/details/c8c2662d3c8a5019b041765c7ffe873a/?utm_source=claude_desktop",
                    "authors": "Isaac Ong et al.",
                    "year": 2024
                },
                {
                    "n": 38,
                    "title": "Large Language Model Cascades with Mixture of Thoughts Representations for Cost-efficient Reasoning",
                    "url": "https://consensus.app/papers/details/8c3c6384ae0f5b76ae62b62820e26738/?utm_source=claude_desktop",
                    "authors": "Murong Yue et al.",
                    "year": 2023
                },
                {
                    "n": 40,
                    "title": "RouteNLP: Closed-Loop LLM Routing with Conformal Cascading and Distillation Co-Optimization",
                    "url": "https://consensus.app/papers/details/2405acd6f29c59c8a2a8ff723d19bf4d/?utm_source=claude_desktop",
                    "authors": "Dong Guo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the badge telling the tax app's users?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-34",
            "claim": "Accuracy generally declines as reasoning chains grow, even when problem difficulty is controlled, and newer generations decline less",
            "grade": "moderate",
            "boundary": "o1-mini and o3-mini on Omni-MATH in 2025, and a 2026 budget sweep. This is correlation over chains, not proof that cutting a chain helps",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "The relationship between reasoning and performance in large language models—o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                },
                {
                    "n": 46,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What keeps the live chat from saving the same way?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-122",
            "claim": "Answering several samples in one call cut token and time cost by up to five times with comparable or better accuracy",
            "grade": "moderate",
            "boundary": "2023, on Codex across ten datasets, with the benefit holding for GPT-3.5 and GPT-4. The number of samples in a batch and the task complexity change the result",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Batch Prompting: Efficient Inference with Large Language Model APIs",
                    "url": "https://consensus.app/papers/details/cf670a7108fd5935b352c448a018866f/?utm_source=claude_desktop",
                    "authors": "Zhou-Jun Cheng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What keeps this shop bot from calling the stock tool?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-92",
            "claim": "With tool calling and a JSON Schema constraint enabled together, several open-weight models stopped calling tools while staying schema-compliant, because the schema mask made the tool-call tokens unreachable",
            "grade": "moderate",
            "boundary": "One 2026 study reproduced in a production agent across several open model families. Each feature worked when tested alone",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Constraint Tax in Open-Weight LLMs: An Empirical Study of Tool Calling Suppression Under Structured Output Constraints",
                    "url": "https://consensus.app/papers/details/7f4eed2f741d5d72a07b358cfd318574/?utm_source=claude_desktop",
                    "authors": "Fang-Zheng Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What kept the server busiest in that minute?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-113",
            "claim": "LLM output length follows a heavy-tailed distribution, so a few long responses dominate the wait for everyone else",
            "grade": "moderate",
            "boundary": "A 2026 analysis of empirical serving data and a 2024 queueing study",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Scheduling LLM Inference with Uncertainty-Aware Output Length Predictions",
                    "url": "https://consensus.app/papers/details/329c8ae4a9365c41bacfc04d256e96a5/?utm_source=claude_desktop",
                    "authors": "Hao Zheng et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "A Queueing Theoretic Perspective on Low-Latency LLM Inference with Variable Token Length",
                    "url": "https://consensus.app/papers/details/7573e87a9ce651f6b692a2e3474be877/?utm_source=claude_desktop",
                    "authors": "Yu-Qing Yang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What lets the cache handle a large part of the grading?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-85",
            "claim": "A semantic cache hit returned 4 to 12 times faster than calling the model, and in one grading workload 45.1 percent of GPT-4 requests could be served from the cache",
            "grade": "moderate",
            "boundary": "A 2025 EdTech deployment of 94,913 student answers graded by GPT-4, and a 2025 multi-turn cache that measured about 10 times lower latency",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Evaluating Semantic Caching in Practice: A Study on a LLM-Driven Distributed Application in a Brazilian EdTech",
                    "url": "https://consensus.app/papers/details/df97655d5ad85d6485a746c8df87f261/?utm_source=claude_desktop",
                    "authors": "Henrique Lopes Nóbrega et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "ContextCache: Context-Aware Semantic Cache for Multi-Turn Queries in Large Language Models",
                    "url": "https://consensus.app/papers/details/bd970311d30653c1b3168d64133095c2/?utm_source=claude_desktop",
                    "authors": "Jianxin Yan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What lowered the overall format rate?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-57",
            "claim": "Format-following success varies widely by output shape: lists and composite objects failed most, with success from 0 to 100 percent across tasks",
            "grade": "moderate",
            "boundary": "Gemini 1.5 Pro and a 4-bit Llama 3 8B in 2024, 82.55 percent on average over 24 experiments",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "StructuredRAG: JSON Response Formatting with Large Language Models",
                    "url": "https://consensus.app/papers/details/249b875153365e7581af57cf9cac82a3/?utm_source=claude_desktop",
                    "authors": "C. Shorten et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What made the load test look so much faster than real use?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-118",
            "claim": "Prefix reuse gives large first-token latency savings in one regime and loses them under cache memory pressure, while its effectiveness barely changes with concurrency or output length",
            "grade": "moderate",
            "boundary": "One 2026 benchmark on an NVIDIA H100 with vLLM and TensorRT-LLM, on chat and retrieval workloads",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "PrefixBench-H100: Characterizing Prefix Reuse and Time-to-First-Token in H100 LLM Serving",
                    "url": "https://consensus.app/papers/details/6ef288113b6f5590ad8c9ee953afed24/?utm_source=claude_desktop",
                    "authors": "Omkar Shewale et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What makes the question about Ana's weather harder for the assistant?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-04",
            "claim": "Multi-hop tool use, where each call needs the result of the one before, is unsolved: the best of 14 models, GPT-4o, reached 49.04 percent",
            "grade": "moderate",
            "boundary": "995 queries, five 2024 and 2025 families: LLaMA3.1, Qwen2.5, Gemini1.5, Claude3.5 and GPT",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "ToolHop: A Query-Driven Benchmark for Evaluating Large Language Models in Multi-Hop Tool Use",
                    "url": "https://consensus.app/papers/details/a9faef6b492d5f2da269e77a72a8e7f2/?utm_source=claude_desktop",
                    "authors": "Junjie Ye et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What makes the reasoning model's bill for the sums so high?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-32",
            "claim": "Reasoning models spend far more tokens on easy problems without an accuracy gain: about 18 times the tokens on basic math, and GPT-5 and o-series models gained nothing from low to high reasoning effort",
            "grade": "strong",
            "boundary": "53 models in one 2025 study, 33 in another, and o1-mini against o3-mini in a third. Hard problems still benefit, so the claim is about easy tasks",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Do LLMs Overthink Basic Math Reasoning? Benchmarking the Accuracy-Efficiency Tradeoff in Language Models",
                    "url": "https://consensus.app/papers/details/234cab4a4f82528c97e5ef1a730cc3a3/?utm_source=claude_desktop",
                    "authors": "Gaurav Srivastava et al.",
                    "year": 2025
                },
                {
                    "n": 44,
                    "title": "OptimalThinkingBench: Evaluating Over and Underthinking in LLMs",
                    "url": "https://consensus.app/papers/details/95498c1dfb835f3a9516c7b4360f267a/?utm_source=claude_desktop",
                    "authors": "Pranjal Aggarwal et al.",
                    "year": 2025
                },
                {
                    "n": 45,
                    "title": "The relationship between reasoning and performance in large language models—o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What makes the reused reply so much faster?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-85",
            "claim": "A semantic cache hit returned 4 to 12 times faster than calling the model, and in one grading workload 45.1 percent of GPT-4 requests could be served from the cache",
            "grade": "moderate",
            "boundary": "A 2025 EdTech deployment of 94,913 student answers graded by GPT-4, and a 2025 multi-turn cache that measured about 10 times lower latency",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Evaluating Semantic Caching in Practice: A Study on a LLM-Driven Distributed Application in a Brazilian EdTech",
                    "url": "https://consensus.app/papers/details/df97655d5ad85d6485a746c8df87f261/?utm_source=claude_desktop",
                    "authors": "Henrique Lopes Nóbrega et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "ContextCache: Context-Aware Semantic Cache for Multi-Turn Queries in Large Language Models",
                    "url": "https://consensus.app/papers/details/bd970311d30653c1b3168d64133095c2/?utm_source=claude_desktop",
                    "authors": "Jianxin Yan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What may be building up in the clinic's database?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-127",
            "claim": "A generation that stops early often leaves incomplete JSON, and simple deterministic repair rules reached 100 percent parse success at sub-millisecond cost",
            "grade": "moderate",
            "boundary": "One 2026 study of early-exit decoding in an educational feedback service",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Reliable Structured Feedback Generation for Educational LLM Systems Under Early Exit",
                    "url": "https://consensus.app/papers/details/20cd4f84559158fe89240636d2e09b2f/?utm_source=claude_desktop",
                    "authors": "August Chao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What most likely adds the 7 seconds in the afternoon?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-68",
            "claim": "Time to first token on a public serving system was often driven by queuing rather than prompt processing, and 8B and 70B models showed nearly the same user-perceived latency",
            "grade": "moderate",
            "boundary": "A five-month trace of 337,000 requests to Apertus models, 2025 to 2026. One open model family on one public deployment",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Where the Time Goes: Analysis of a Public LLM Serving System",
                    "url": "https://consensus.app/papers/details/ecd8977d4aa25c07bf72532a4f0df1ac/?utm_source=claude_desktop",
                    "authors": "Ehsan Yousefzadeh-Asl-Miandoab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What most likely cost you those 20 right answers?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-14",
            "claim": "Requiring JSON or XML output lowered reasoning accuracy, and stricter format constraints lowered it more",
            "grade": "moderate",
            "boundary": "2024 models of the GPT-3.5, Claude 3 and Gemini 1.5 generation, and open-weight models in 2026. Later work traces most of the cost to schema design and model capacity, see `-15` and `-16`",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Let Me Speak Freely? A Study On The Impact Of Format Restrictions On Large Language Model Performance.",
                    "url": "https://consensus.app/papers/details/cbd57e5c99845024b43f2ab0dfd3439a/?utm_source=claude_desktop",
                    "authors": "Zhi Rui Tam et al.",
                    "year": 2024
                },
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What must every tool's owner tell the platform team before a timed-out call is repeated?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-43",
            "claim": "Tool calls are not atomic: a timeout after dispatch leads to duplicate actions when the call is retried, and verify-before-retry with idempotency keys reduces duplicates",
            "grade": "moderate",
            "boundary": "A 2026 simulated environment with injected failures, plus a 2026 gateway failure catalog that found a streaming index collision corrupting tool-call payloads",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Verified Tool Calls Improve LLM Agent Reliability Under Non-Atomic Failures",
                    "url": "https://consensus.app/papers/details/89b0d4f8583458f4827663cce73bc63b/?utm_source=claude_desktop",
                    "authors": "Isham Kalappurackal Mansoor et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "FailureAtlas: A Taxonomy of Failure Modes in Multi-Provider LLM Serving Infrastructure",
                    "url": "https://consensus.app/papers/details/6832d4876f7656519b29128fce9f5bfc/?utm_source=claude_desktop",
                    "authors": "Vishal Pandey et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What pattern of waits gives you those two numbers?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-113",
            "claim": "LLM output length follows a heavy-tailed distribution, so a few long responses dominate the wait for everyone else",
            "grade": "moderate",
            "boundary": "A 2026 analysis of empirical serving data and a 2024 queueing study",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Scheduling LLM Inference with Uncertainty-Aware Output Length Predictions",
                    "url": "https://consensus.app/papers/details/329c8ae4a9365c41bacfc04d256e96a5/?utm_source=claude_desktop",
                    "authors": "Hao Zheng et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "A Queueing Theoretic Perspective on Low-Latency LLM Inference with Variable Token Length",
                    "url": "https://consensus.app/papers/details/7573e87a9ce651f6b692a2e3474be877/?utm_source=claude_desktop",
                    "authors": "Yu-Qing Yang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What reply limit should you use when you compare models for the kiosk?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-112",
            "claim": "Under a strict output-length budget, the best model size and prompt style differ from the best choice without a budget",
            "grade": "moderate",
            "boundary": "About 30 LLMs on common reasoning datasets in 2025, with token budgets mapped to device latency",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "An Empirical Study of LLM Reasoning Ability Under Strict Output Length Constraint",
                    "url": "https://consensus.app/papers/details/7b4a5db59b21537c814b828cf9ef4b8f/?utm_source=claude_desktop",
                    "authors": "Yi Sun et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of questions can safely get a saved answer?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-86",
            "claim": "About 31 percent of the queries sent to LLM web services repeat an earlier query",
            "grade": "moderate",
            "boundary": "One 2024 user-centric caching study on ChatGPT-era services. The share depends on the workload",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "MeanCache: User-Centric Semantic Cache for Large Language Model Based Web Services",
                    "url": "https://consensus.app/papers/details/9f22d1b3895f5d068af2614ef00e4f7b/?utm_source=claude_desktop",
                    "authors": "authors not returned"
                }
            ]
        }
    ],
    "What should change in the home assistant's release tests?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-08",
            "claim": "The number of calls needed in one response lowers tool-call accuracy most, by a factor of 1.59, ahead of optional parameters at 1.37 and parameter count at 1.22",
            "grade": "moderate",
            "boundary": "Ten 2026 models including GPT-5 Mini and Grok 4.1 Fast. Recall lagged precision, so models miss calls more than they make wrong ones",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "MultiCAT-Bench: A Multi-Categorical Agent Tool Use Benchmark",
                    "url": "https://consensus.app/papers/details/8a38d4401e8255528b2184187868ebb1/?utm_source=claude_desktop",
                    "authors": "A. Vyatkin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should change so that the shorter input saves more?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-115",
            "claim": "Choosing the model per request by predicted quality and trimming input tokens cut LLM costs by 40 to 90 percent while raising quality by 4 to 7 percent",
            "grade": "moderate",
            "boundary": "One 2024 study on enterprise and open document-processing datasets",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Towards Optimizing the Costs of LLM Usage",
                    "url": "https://consensus.app/papers/details/fa0d6f38608a5d56a79329a91ec04afa/?utm_source=claude_desktop",
                    "authors": "Shivanshu Shekhar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should change so that this Rome plan costs only one new day?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-121",
            "claim": "Reusing verified steps of a cached answer and regenerating only the failing parts cut mean latency from 2.13 to 0.67 seconds and raised checked correctness from 72.5 to 100 percent",
            "grade": "moderate",
            "boundary": "One 2026 CPU-only micro-benchmark on math and JSON variants, three seeds",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "StepCache: Step-Level Reuse with Lightweight Verification and Selective Patching for LLM Serving",
                    "url": "https://consensus.app/papers/details/8bf5391fc3aa5097b8cca27eaa57bbdb/?utm_source=claude_desktop",
                    "authors": "Azam Nouri",
                    "year": 2026
                }
            ]
        }
    ],
    "What should decide whether the second call stays?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-58",
            "claim": "Most recent closed-weight API models show little or no format tax, and in open-weight models most of the loss comes from the format instruction in the prompt rather than from the decoder",
            "grade": "moderate",
            "boundary": "Six open-weight and four API models in 2026. Decoupling reasoning from formatting recovered most of the loss",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should each upgrade have been checked against to notice the pension users' problem?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-103",
            "claim": "A model upgrade with a better aggregate score still regresses individual items: upgrades with up to 7.3 points of gain held up to 8.3 percent of items that reliably got worse",
            "grade": "moderate",
            "boundary": "Three GPT-5.4 to GPT-5.6 upgrades on 900 items queried 50 times each in 2026, and negative flips between Llama 1 and Llama 2 base models in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "What Aggregate Scores Miss: Measuring Item-Level Regressions in Commercial LLM API Migrations",
                    "url": "https://consensus.app/papers/details/961d2490743f57faa109b2e431aeb650/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "MUSCLE: A Model Update Strategy for Compatible LLM Evolution",
                    "url": "https://consensus.app/papers/details/12d0be6faae756958d8fb0050a030f96/?utm_source=claude_desktop",
                    "authors": "J. Echterhoff et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should happen to last year's choice of Model B?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-112",
            "claim": "Under a strict output-length budget, the best model size and prompt style differ from the best choice without a budget",
            "grade": "moderate",
            "boundary": "About 30 LLMs on common reasoning datasets in 2025, with token budgets mapped to device latency",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "An Empirical Study of LLM Reasoning Ability Under Strict Output Length Constraint",
                    "url": "https://consensus.app/papers/details/7b4a5db59b21537c814b828cf9ef4b8f/?utm_source=claude_desktop",
                    "authors": "Yi Sun et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should have been stored with each list of steps?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-87",
            "claim": "Exact prompt matching misses prompts that reuse a structure with small variations, and a cache built for that case raised the hit rate by about 20 percent and cut end-to-end latency by about 34 percent in agent workflows",
            "grade": "moderate",
            "boundary": "One 2025 study on repeatable and agentic workflows",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Generative Caching for Structurally Similar Prompts and Responses",
                    "url": "https://consensus.app/papers/details/4e58558a36df5a999389bbcbb62f886a/?utm_source=claude_desktop",
                    "authors": "Sarthak Chakraborty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should the airline model be able to send back, so that your code knows when to search again?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-97",
            "claim": "Giving a model explicit actions to defer a tool call or ask for clarification reduced tool hallucinations and raised task reliability",
            "grade": "moderate",
            "boundary": "One 2024 study on open models with a dedicated benchmark. Agrees with `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Reducing Tool Hallucination via Reliability Alignment",
                    "url": "https://consensus.app/papers/details/fea634fc5cb15dc790bc72020a19201a/?utm_source=claude_desktop",
                    "authors": "Hong-Shen Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should the capacity plan count from now on?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-113",
            "claim": "LLM output length follows a heavy-tailed distribution, so a few long responses dominate the wait for everyone else",
            "grade": "moderate",
            "boundary": "A 2026 analysis of empirical serving data and a 2024 queueing study",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Scheduling LLM Inference with Uncertainty-Aware Output Length Predictions",
                    "url": "https://consensus.app/papers/details/329c8ae4a9365c41bacfc04d256e96a5/?utm_source=claude_desktop",
                    "authors": "Hao Zheng et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "A Queueing Theoretic Perspective on Low-Latency LLM Inference with Variable Token Length",
                    "url": "https://consensus.app/papers/details/7573e87a9ce651f6b692a2e3474be877/?utm_source=claude_desktop",
                    "authors": "Yu-Qing Yang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should the dashboard also track after each switch?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-42",
            "claim": "Stateless failover between providers keeps the service up but preserves almost none of the conversation history, while forwarding history preserved 99.2 percent, and retries against a fallback need backoff with jitter",
            "grade": "moderate",
            "boundary": "750 failover events in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "ContinuityBench: A Benchmark and Systems Study of Stateful Failover in Multi-Provider LLM Routing",
                    "url": "https://consensus.app/papers/details/8548b7d2ab0f5e2092c1c3f46a8228ea/?utm_source=claude_desktop",
                    "authors": "Vishal Pandey et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the dashboard have measured since the switch?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-72",
            "claim": "For a reasoning model, the reasoning that runs before the answer is the main delay before the user sees usable content",
            "grade": "moderate",
            "boundary": "One 2026 study of chain-of-thought streaming under varied network bandwidth",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "DRLLMS: Network-Adaptive Reasoning Control for Interactive LLM Streaming",
                    "url": "https://consensus.app/papers/details/3368074200395859b005c8ebe001303a/?utm_source=claude_desktop",
                    "authors": "Tao Lyu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the manager expect for the points from 90 to 97?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-77",
            "claim": "Model efficiency forms a Pareto frontier: the first increases in energy buy large gains, and the last few points of performance cost orders of magnitude more",
            "grade": "moderate",
            "boundary": "70 or more small models from 2023 to 2025 against two popular LLMs, on five task benchmarks, in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Mapping the Efficiency Landscape of Small Language Models",
                    "url": "https://consensus.app/papers/details/b8aa42dd72e252dfb3b9e2d276046695/?utm_source=claude_desktop",
                    "authors": "Fabian Reichwald et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the marks on past questions show instead?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-64",
            "claim": "A model's own notion of difficulty differs from human difficulty, and routers that read the model's internal activations beat routers that read surface features such as query length",
            "grade": "moderate",
            "boundary": "Two 2026 studies with open-weight encoders, one predicting closed-model success. Cost cut up to 70 percent on MATH and 74 percent in the other",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "LLMs Encode Their Failures: Predicting Success from Pre-Generation Activations",
                    "url": "https://consensus.app/papers/details/373e7f7191ab504cab5962ba051fa9ca/?utm_source=claude_desktop",
                    "authors": "William Lugoloobi et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "LLM Router: Rethinking Routing with Prefill Activations",
                    "url": "https://consensus.app/papers/details/f61a71b8813e54aea5372cf046c91da5/?utm_source=claude_desktop",
                    "authors": "Tanay Varshney et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the ranking of new models count?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-53",
            "claim": "A correct answer can be unusable: with no format prompt, 7B to 9B models scored 0 percent on a strict JSON contract while solving up to 85 percent of the math, and GPT-4o failed by wrapping the JSON in a markdown fence",
            "grade": "moderate",
            "boundary": "One 2026 study on GSM8K and MATH. An optimized system prompt reached 84 to 87 percent output accuracy",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "When Correct Isn't Usable: Improving Structured Output Reliability in Small Language Models",
                    "url": "https://consensus.app/papers/details/c681b96f67fe5162ae4119ac060f025a/?utm_source=claude_desktop",
                    "authors": "C. Galeone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the team have tuned the cache for?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-91",
            "claim": "On real-world human-to-LLM chat data, caches that ignore semantic connections leave hits and tokens unused, and a semantic design raised the hit ratio by 63 percent and token savings by 77 percent relative to GPTCache",
            "grade": "moderate",
            "boundary": "One 2024 study on real chat-service interaction data",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "SCALM: Towards Semantic Caching for Automated Chat Services with Large Language Models",
                    "url": "https://consensus.app/papers/details/bce4ca3e48db5ec49b14ba2e99ff7430/?utm_source=claude_desktop",
                    "authors": "Jiaxing Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should you change before you call Model B's answers better?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-25",
            "claim": "Users who waited 2 seconds for the first token rated outputs as less thoughtful and useful than users who waited 9 or 20 seconds, and their interaction behavior did not change",
            "grade": "moderate",
            "boundary": "One controlled 2026 experiment on knowledge tasks. Long waits sometimes turned into frustration or doubts about reliability",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "The Impact of Response Latency and Task Type on Human-LLM Interaction and Perception",
                    "url": "https://consensus.app/papers/details/cd6bf56294c05192805dc43d6d5e71d7/?utm_source=claude_desktop",
                    "authors": "Felicia Fang-Yi Tan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you compare first between the laptop and the server?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-107",
            "claim": "Behind an enterprise API gateway, identity and SDK choices changed runtime behavior and private deployments made faults harder to localize",
            "grade": "moderate",
            "boundary": "One 2026 study of production LLM services behind an enterprise API management layer",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Large Language Models as a Stress Test for Enterprise API Gateways",
                    "url": "https://consensus.app/papers/details/27bda4bd5882568f9dfbbea761f3f5e1/?utm_source=claude_desktop",
                    "authors": "Zi-Xin Wang",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you compare first with the other team's setup?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-129",
            "claim": "The overhead of constrained decoding depends on the engine: optimized grammar engines brought it near zero in end-to-end serving",
            "grade": "moderate",
            "boundary": "Two 2024 and 2025 engine studies, up to 100 times faster grammar execution and 40 percent lower time per output token. Contrast `-54`, measured with unoptimized local serving",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "XGrammar: Flexible and Efficient Structured Generation Engine for Large Language Models",
                    "url": "https://consensus.app/papers/details/c263e3a3232659dca7c519595dfa3bf0/?utm_source=claude_desktop",
                    "authors": "Yi-Xin Dong et al.",
                    "year": 2024
                },
                {
                    "n": 137,
                    "title": "Pre3: Enabling Deterministic Pushdown Automata for Faster Structured LLM Generation",
                    "url": "https://consensus.app/papers/details/c41eb05aa9db54e9b2c25e6483b39d82/?utm_source=claude_desktop",
                    "authors": "Jun-Yi Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you decide about the check on tool names?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-93",
            "claim": "Calls to tools that do not exist concentrate on the raw-JSON invocation surface rather than native tool calling, and model scale does not prevent them: a 675B model matched a 7B to 8B one",
            "grade": "moderate",
            "boundary": "Ten hosted models in 2026, 322 hallucinated calls. Merging several MCP servers into one namespace caused new ones, even in frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Closed-World Resolution Against Tool Hallucination in LLM Agents",
                    "url": "https://consensus.app/papers/details/d70e9768f8005db896c00672784a8657/?utm_source=claude_desktop",
                    "authors": "Lax Iyer",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you do about the part numbers job?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-79",
            "claim": "Within one model family, the next larger model sometimes gave no gain or did worse on a task, so the size step must be tested rather than assumed",
            "grade": "moderate",
            "boundary": "26 open models on knowledge-graph engineering tasks in 2025. The effects were local, and size scaling held in general",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "How do Scaling Laws Apply to Knowledge Graph Engineering Tasks? The Impact of Model Size on Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/df663a765f135d0680d550776ce1caca/?utm_source=claude_desktop",
                    "authors": "Desiree Heim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you do with the 0.90 limit?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-83",
            "claim": "Semantic cache hit rates vary by query category: high-repetition categories such as code reached 40 to 60 percent, while volatile or low-repetition categories reached 5 to 15 percent",
            "grade": "moderate",
            "boundary": "One 2025 analysis of heterogeneous LLM serving workloads. It also found one fixed threshold gave false hits in dense embedding regions and missed paraphrases in sparse ones",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Category-Aware Semantic Caching for Heterogeneous LLM Workloads",
                    "url": "https://consensus.app/papers/details/032752b7f2b6583a9d8c440cbf2b55c0/?utm_source=claude_desktop",
                    "authors": "Chen Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you expect for the wait before the first word?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-118",
            "claim": "Prefix reuse gives large first-token latency savings in one regime and loses them under cache memory pressure, while its effectiveness barely changes with concurrency or output length",
            "grade": "moderate",
            "boundary": "One 2026 benchmark on an NVIDIA H100 with vLLM and TensorRT-LLM, on chat and retrieval workloads",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "PrefixBench-H100: Characterizing Prefix Reuse and Time-to-First-Token in H100 LLM Serving",
                    "url": "https://consensus.app/papers/details/6ef288113b6f5590ad8c9ee953afed24/?utm_source=claude_desktop",
                    "authors": "Omkar Shewale et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you expect from Models A and B in your app?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-112",
            "claim": "Under a strict output-length budget, the best model size and prompt style differ from the best choice without a budget",
            "grade": "moderate",
            "boundary": "About 30 LLMs on common reasoning datasets in 2025, with token budgets mapped to device latency",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "An Empirical Study of LLM Reasoning Ability Under Strict Output Length Constraint",
                    "url": "https://consensus.app/papers/details/7b4a5db59b21537c814b828cf9ef4b8f/?utm_source=claude_desktop",
                    "authors": "Yi Sun et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you expect if you get replies down to 2 seconds?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-27",
            "claim": "Waiting-time satisfaction with an LLM depends on end-to-end latency and response length in non-linear ways",
            "grade": "moderate",
            "boundary": "2,189 ratings from 178 crowd workers in an emulated 2025 interface",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Assessing the Influence of End-to-End Request Latency and Response Length on Waiting Time Satisfaction of LLM Users",
                    "url": "https://consensus.app/papers/details/b7be780b6a0a5aeeab47f9b3e8467073/?utm_source=claude_desktop",
                    "authors": "Florian Schlechte et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you expect when you run the same 200 travel requests again?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-01",
            "claim": "Tool-calling accuracy falls as more tools are offered at once: by 7 to 85 percent in long-context models, and tool selection fell to 13.62 percent when every MCP tool was shown against 43.13 percent with a retrieved shortlist",
            "grade": "strong",
            "boundary": "2025 and 2026 models. On Claude Sonnet 4.6 an adaptive short list gave 93.1 percent against 87.1 percent with a fixed list of five, so the length of the list matters as well as its content",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "LongFuncEval: Measuring the effectiveness of long context models for function calling",
                    "url": "https://consensus.app/papers/details/7065b46d479953eeb85434b51a014c27/?utm_source=claude_desktop",
                    "authors": "K. Kate et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "RAG-MCP: Mitigating Prompt Bloat in LLM Tool Selection via Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/4b802b3e07195fddbea8438a18d45a47/?utm_source=claude_desktop",
                    "authors": "Tiantian Gan et al.",
                    "year": 2025
                },
                {
                    "n": 3,
                    "title": "How Many Tools Should an LLM Agent See? A Chance-Corrected Answer",
                    "url": "https://consensus.app/papers/details/a44b9a4e92fe5aaea752e564e036d225/?utm_source=claude_desktop",
                    "authors": "Vyzantinos Repantis et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-13",
            "claim": "Giving the model every available tool lets it pick the right one",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Accuracy falls as the tool list grows, and a shorter retrieved list beats the full catalog on accuracy and on tokens",
            "role": "distractor",
            "sources": [
                {
                    "n": 1,
                    "title": "LongFuncEval: Measuring the effectiveness of long context models for function calling",
                    "url": "https://consensus.app/papers/details/7065b46d479953eeb85434b51a014c27/?utm_source=claude_desktop",
                    "authors": "K. Kate et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "RAG-MCP: Mitigating Prompt Bloat in LLM Tool Selection via Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/4b802b3e07195fddbea8438a18d45a47/?utm_source=claude_desktop",
                    "authors": "Tiantian Gan et al.",
                    "year": 2025
                },
                {
                    "n": 3,
                    "title": "How Many Tools Should an LLM Agent See? A Chance-Corrected Answer",
                    "url": "https://consensus.app/papers/details/a44b9a4e92fe5aaea752e564e036d225/?utm_source=claude_desktop",
                    "authors": "Vyzantinos Repantis et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you find out from last month's chat questions?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-66",
            "claim": "In a production customer-service workload, over 70 percent of queries were routine and within reach of smaller models, and routing cut p99 latency from 1,847 to 387 ms",
            "grade": "moderate",
            "boundary": "One 8-week 2026 enterprise pilot, about 5,000 queries a day",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "RouteNLP: Closed-Loop LLM Routing with Conformal Cascading and Distillation Co-Optimization",
                    "url": "https://consensus.app/papers/details/2405acd6f29c59c8a2a8ff723d19bf4d/?utm_source=claude_desktop",
                    "authors": "Dong Guo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you fix first to get exercises accepted?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-53",
            "claim": "A correct answer can be unusable: with no format prompt, 7B to 9B models scored 0 percent on a strict JSON contract while solving up to 85 percent of the math, and GPT-4o failed by wrapping the JSON in a markdown fence",
            "grade": "moderate",
            "boundary": "One 2026 study on GSM8K and MATH. An optimized system prompt reached 84 to 87 percent output accuracy",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "When Correct Isn't Usable: Improving Structured Output Reliability in Small Language Models",
                    "url": "https://consensus.app/papers/details/c681b96f67fe5162ae4119ac060f025a/?utm_source=claude_desktop",
                    "authors": "C. Galeone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you have compared before you swapped the two models?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-07",
            "claim": "Models with similar aggregate tool-use scores fail in different ways: skipping a needed tool, ignoring its result, inventing output, or calling a tool when none is needed",
            "grade": "moderate",
            "boundary": "19 models in 2026. The best reached 86.33 percent clean tool use, and Llama-3.1 models called tools on control tasks that needed none",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "ToolFailBench: Diagnosing Tool-Use Failures in LLM Agents",
                    "url": "https://consensus.app/papers/details/4f49d767fb1755a392df6dcbdb8832f9/?utm_source=claude_desktop",
                    "authors": "Harsh Soni",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you look for in the fourth scoring model?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-89",
            "claim": "The embedding model with the best offline ranking score often makes the worst semantic cache at a fixed threshold",
            "grade": "moderate",
            "boundary": "One 2026 study. The gap followed the training objective rather than the data scale",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Closing the Operational Gap in Semantic Caching",
                    "url": "https://consensus.app/papers/details/610327e26688506188294897751bbcb7/?utm_source=claude_desktop",
                    "authors": "Aditeya Baral et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-90",
            "claim": "The similarity model with the best offline ranking metric will make the best semantic cache",
            "grade": "folklore",
            "boundary": "Named as standard practice in a 2026 study and contradicted there: models with the highest PR-AUC were often the worst in operation. Serves Caching & Reuse",
            "role": "distractor",
            "sources": [
                {
                    "n": 97,
                    "title": "Closing the Operational Gap in Semantic Caching",
                    "url": "https://consensus.app/papers/details/610327e26688506188294897751bbcb7/?utm_source=claude_desktop",
                    "authors": "Aditeya Baral et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you tell the manager about the plan to end the project with the form?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-11",
            "claim": "Free-form chain of thought is insufficient and sometimes counterproductive for function calling, while structured reasoning templates cut tool-use errors by 3 to 12 percent relative",
            "grade": "moderate",
            "boundary": "One 2025 study across several open and closed model series",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Improving Large Language Models Function Calling and Interpretability via Guided-Structured Templates",
                    "url": "https://consensus.app/papers/details/ba719efcecdc5a15a256fb436ccc7229/?utm_source=claude_desktop",
                    "authors": "Hy Dang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should your code do to the order record before the model reads it?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-03",
            "claim": "Function-calling accuracy degrades as tool responses grow, by 7 to 91 percent, and as the multi-turn conversation grows, by 13 to 40 percent",
            "grade": "moderate",
            "boundary": "One study of 2025 long-context models with modified benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "LongFuncEval: Measuring the effectiveness of long context models for function calling",
                    "url": "https://consensus.app/papers/details/7065b46d479953eeb85434b51a014c27/?utm_source=claude_desktop",
                    "authors": "K. Kate et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should your code do with each date before the hotel search runs?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-09",
            "claim": "Frontier models frequently break format rules written into a tool parameter description, such as an ISO date format, even when the argument is otherwise right",
            "grade": "moderate",
            "boundary": "One 2025 benchmark of 750 cases, on models including GPT-5 and Claude 4.1 Opus",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Instruction-Following Evaluation in Function Calling for Large Language Models",
                    "url": "https://consensus.app/papers/details/07cbef01cd2c5fc49b0916a083a4eba4/?utm_source=claude_desktop",
                    "authors": "Nikolai Skripko",
                    "year": 2025
                }
            ]
        }
    ],
    "What stops an oversized refund whatever the model writes?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-52",
            "claim": "Constrained decoding rescues type-coercion failures but not instruction-semantic failures such as a wrong multi-step function call",
            "grade": "moderate",
            "boundary": "Five 0.6B to 4B models from three families, 14 tasks, Outlines and XGrammar, in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Constrained Decoding Eliminates Structural Failures in Small LLMs but Reveals a Scale-Dependent Semantic Gap",
                    "url": "https://consensus.app/papers/details/bc93cf25ad62511abd46c208f4032e88/?utm_source=claude_desktop",
                    "authors": "Akash Chavan",
                    "year": 2026
                }
            ]
        }
    ],
    "What uses the extra 9 seconds on your server?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-54",
            "claim": "Constrained decoding added 3.6 to 8.2 times the latency of unconstrained generation on 7B to 9B models",
            "grade": "moderate",
            "boundary": "One 2026 study with local serving. Provider-hosted structured output was not timed",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "When Correct Isn't Usable: Improving Structured Output Reliability in Small Language Models",
                    "url": "https://consensus.app/papers/details/c681b96f67fe5162ae4119ac060f025a/?utm_source=claude_desktop",
                    "authors": "C. Galeone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will happen in the shop if all flagged calls are blocked?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-96",
            "claim": "A separate critic model that flags tool-call errors raised tool-calling accuracy by up to 13 percent over zero-shot prompting and self-correction",
            "grade": "moderate",
            "boundary": "One 2025 study on the Schema-Guided Dialogue dataset, with eight error types",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "ToolCritic: Detecting and Correcting Tool-Use Errors in Dialogue Systems",
                    "url": "https://consensus.app/papers/details/24d1415f1bd05e2b806205a8bd8aaa74/?utm_source=claude_desktop",
                    "authors": "Hassan Hamad et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will happen to the server group for short replies?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-69",
            "claim": "The observable features of a request predict its output length poorly, so scheduling by expected size at arrival is hard",
            "grade": "moderate",
            "boundary": "The same 2025 to 2026 Apertus trace",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Where the Time Goes: Analysis of a Public LLM Serving System",
                    "url": "https://consensus.app/papers/details/ecd8977d4aa25c07bf72532a4f0df1ac/?utm_source=claude_desktop",
                    "authors": "Ehsan Yousefzadeh-Asl-Miandoab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will most likely change for the receipts job?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-32",
            "claim": "Reasoning models spend far more tokens on easy problems without an accuracy gain: about 18 times the tokens on basic math, and GPT-5 and o-series models gained nothing from low to high reasoning effort",
            "grade": "strong",
            "boundary": "53 models in one 2025 study, 33 in another, and o1-mini against o3-mini in a third. Hard problems still benefit, so the claim is about easy tasks",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Do LLMs Overthink Basic Math Reasoning? Benchmarking the Accuracy-Efficiency Tradeoff in Language Models",
                    "url": "https://consensus.app/papers/details/234cab4a4f82528c97e5ef1a730cc3a3/?utm_source=claude_desktop",
                    "authors": "Gaurav Srivastava et al.",
                    "year": 2025
                },
                {
                    "n": 44,
                    "title": "OptimalThinkingBench: Evaluating Over and Underthinking in LLMs",
                    "url": "https://consensus.app/papers/details/95498c1dfb835f3a9516c7b4360f267a/?utm_source=claude_desktop",
                    "authors": "Pranjal Aggarwal et al.",
                    "year": 2025
                },
                {
                    "n": 45,
                    "title": "The relationship between reasoning and performance in large language models—o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-33",
            "claim": "A higher reasoning effort or a longer thinking budget buys a better answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. One 2026 study names it as the implicit assumption of the field, and finds diminishing returns and correct answers abandoned under extended reasoning",
            "role": "distractor",
            "sources": [
                {
                    "n": 43,
                    "title": "Do LLMs Overthink Basic Math Reasoning? Benchmarking the Accuracy-Efficiency Tradeoff in Language Models",
                    "url": "https://consensus.app/papers/details/234cab4a4f82528c97e5ef1a730cc3a3/?utm_source=claude_desktop",
                    "authors": "Gaurav Srivastava et al.",
                    "year": 2025
                },
                {
                    "n": 45,
                    "title": "The relationship between reasoning and performance in large language models—o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                },
                {
                    "n": 46,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will most of these ten bookings run into?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-41",
            "claim": "Rate limiting was the most damaging injected fault for tool-using agents, and LLM workloads make retries and rate limiting more disruptive at the API gateway than conventional workloads do",
            "grade": "moderate",
            "boundary": "Gemini 2.0 Flash and GPT-4o over 1,280 episodes in 2026, plus one 2026 enterprise gateway study",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions",
                    "url": "https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop",
                    "authors": "Aayush Gupta",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "Large Language Models as a Stress Test for Enterprise API Gateways",
                    "url": "https://consensus.app/papers/details/27bda4bd5882568f9dfbbea761f3f5e1/?utm_source=claude_desktop",
                    "authors": "Zi-Xin Wang",
                    "year": 2026
                }
            ]
        }
    ],
    "What will tell the scheduler that one of those requests is a long one?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-69",
            "claim": "The observable features of a request predict its output length poorly, so scheduling by expected size at arrival is hard",
            "grade": "moderate",
            "boundary": "The same 2025 to 2026 Apertus trace",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Where the Time Goes: Analysis of a Public LLM Serving System",
                    "url": "https://consensus.app/papers/details/ecd8977d4aa25c07bf72532a4f0df1ac/?utm_source=claude_desktop",
                    "authors": "Ehsan Yousefzadeh-Asl-Miandoab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will ten tries do for those 400 questions?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-62",
            "claim": "Sampling several answers from a small model and keeping the best one lets a router cut cost by up to 60 percent with under a 1 percent quality drop",
            "grade": "moderate",
            "boundary": "One 2025 study on real-world datasets, small open models against a large one",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "BEST-Route: Adaptive LLM Routing with Test-Time Optimal Compute",
                    "url": "https://consensus.app/papers/details/73d082688c81538f99d1268283b4d715/?utm_source=claude_desktop",
                    "authors": "Dujian Ding et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will the 10-second rule do to the report writer?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-41",
            "claim": "Rate limiting was the most damaging injected fault for tool-using agents, and LLM workloads make retries and rate limiting more disruptive at the API gateway than conventional workloads do",
            "grade": "moderate",
            "boundary": "Gemini 2.0 Flash and GPT-4o over 1,280 episodes in 2026, plus one 2026 enterprise gateway study",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions",
                    "url": "https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop",
                    "authors": "Aayush Gupta",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "Large Language Models as a Stress Test for Enterprise API Gateways",
                    "url": "https://consensus.app/papers/details/27bda4bd5882568f9dfbbea761f3f5e1/?utm_source=claude_desktop",
                    "authors": "Zi-Xin Wang",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the commit titles make Ana believe about the bot?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-105",
            "claim": "Only 21.9 percent of prompt changes in LLM-integrated repositories were documented in their commit messages, and changes could introduce logical inconsistencies",
            "grade": "moderate",
            "boundary": "1,262 prompt changes across 243 GitHub repositories, 2024. The prompt wording itself belongs to `prompting`; this row is the change record",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Prompting in the Wild: An Empirical Study of Prompt Evolution in Software Repositories",
                    "url": "https://consensus.app/papers/details/8c6f173e8c345deea3b9b812a76c974f/?utm_source=claude_desktop",
                    "authors": "Mahan Tafreshipour et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What will the company get if the other teams copy the winners?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-25",
            "claim": "Users who waited 2 seconds for the first token rated outputs as less thoughtful and useful than users who waited 9 or 20 seconds, and their interaction behavior did not change",
            "grade": "moderate",
            "boundary": "One controlled 2026 experiment on knowledge tasks. Long waits sometimes turned into frustration or doubts about reliability",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "The Impact of Response Latency and Task Type on Human-LLM Interaction and Perception",
                    "url": "https://consensus.app/papers/details/cd6bf56294c05192805dc43d6d5e71d7/?utm_source=claude_desktop",
                    "authors": "Felicia Fang-Yi Tan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the limit of 5 words a second do for this reader?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-71",
            "claim": "Pacing streamed text to the reader's rhythm reduced frustration against standard streaming on programming tasks",
            "grade": "moderate",
            "boundary": "One controlled 2026 study with 24 participants, after a 12-person pilot",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Just-in-Time Tokens: Adaptive Token Pacing for Cognitive-Friendly LLM Streaming",
                    "url": "https://consensus.app/papers/details/a5aae834ac455221a1c384b6309d5053/?utm_source=claude_desktop",
                    "authors": "Hailiang Zhu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the smarter model do about the crashes?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-106",
            "claim": "In self-hosted open models, most reliability failures came from the deployment stack rather than from the model",
            "grade": "moderate",
            "boundary": "705 user-reported failures in the DeepSeek, Llama and Qwen ecosystems in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Why Does the LLM Stop Computing: An Empirical Study of User-Reported Failures in Open-Source LLMs",
                    "url": "https://consensus.app/papers/details/cf75c4b4ba3d51c4bc83b240d5523542/?utm_source=claude_desktop",
                    "authors": "Guang-Ba Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will this rule probably do to model upgrades over the next two years?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-103",
            "claim": "A model upgrade with a better aggregate score still regresses individual items: upgrades with up to 7.3 points of gain held up to 8.3 percent of items that reliably got worse",
            "grade": "moderate",
            "boundary": "Three GPT-5.4 to GPT-5.6 upgrades on 900 items queried 50 times each in 2026, and negative flips between Llama 1 and Llama 2 base models in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "What Aggregate Scores Miss: Measuring Item-Level Regressions in Commercial LLM API Migrations",
                    "url": "https://consensus.app/papers/details/961d2490743f57faa109b2e431aeb650/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "MUSCLE: A Model Update Strategy for Compatible LLM Evolution",
                    "url": "https://consensus.app/papers/details/12d0be6faae756958d8fb0050a030f96/?utm_source=claude_desktop",
                    "authors": "J. Echterhoff et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What will this shared number get wrong in the long run?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-27",
            "claim": "Waiting-time satisfaction with an LLM depends on end-to-end latency and response length in non-linear ways",
            "grade": "moderate",
            "boundary": "2,189 ratings from 178 crowd workers in an emulated 2025 interface",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Assessing the Influence of End-to-End Request Latency and Response Length on Waiting Time Satisfaction of LLM Users",
                    "url": "https://consensus.app/papers/details/b7be780b6a0a5aeeab47f9b3e8467073/?utm_source=claude_desktop",
                    "authors": "Florian Schlechte et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will train passengers get from the 1-second rule?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-29",
            "claim": "Streamed chat responses stall under unstable networks because one lost packet blocks the rendering of later tokens that already arrived",
            "grade": "moderate",
            "boundary": "A 2024 measurement of ChatGPT, Claude and Bard, with the fix tested in simulation",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Chatterbox: Robust Transport for LLM Token Streaming under Unstable Network",
                    "url": "https://consensus.app/papers/details/cecc2b9dc13b594a9beedd7ced7d3ecb/?utm_source=claude_desktop",
                    "authors": "Hanchen Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What will users notice after the engine switch?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-129",
            "claim": "The overhead of constrained decoding depends on the engine: optimized grammar engines brought it near zero in end-to-end serving",
            "grade": "moderate",
            "boundary": "Two 2024 and 2025 engine studies, up to 100 times faster grammar execution and 40 percent lower time per output token. Contrast `-54`, measured with unoptimized local serving",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "XGrammar: Flexible and Efficient Structured Generation Engine for Large Language Models",
                    "url": "https://consensus.app/papers/details/c263e3a3232659dca7c519595dfa3bf0/?utm_source=claude_desktop",
                    "authors": "Yi-Xin Dong et al.",
                    "year": 2024
                },
                {
                    "n": 137,
                    "title": "Pre3: Enabling Deterministic Pushdown Automata for Faster Structured LLM Generation",
                    "url": "https://consensus.app/papers/details/c41eb05aa9db54e9b2c25e6483b39d82/?utm_source=claude_desktop",
                    "authors": "Jun-Yi Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would change if the button called getBalance directly?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-12",
            "claim": "LLM function calling on local 7B and 8B models added 200 to 800 ms per request, 100 to 1,600 times the latency of deterministic code, while keeping 100 percent schema adherence at temperature 0",
            "grade": "moderate",
            "boundary": "One controlled 2026 study on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B. The codebase shrank by about a third, so the cost is latency, not correctness",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "An Empirical Evaluation of LLM Function Calling in Enterprise Backend Systems: Latency, Reliability, and Development Trade-offs",
                    "url": "https://consensus.app/papers/details/6832571fe69954498d55cdb26ac78854/?utm_source=claude_desktop",
                    "authors": "M. A. Ala'anzy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would get the next shutdown handled in time across the 30 apps?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-101",
            "claim": "An estimated 82 percent of migrations away from a retired model were committed after its shutdown date, after the application had started failing, and model identifiers were hard-coded in 94 percent of migrating applications",
            "grade": "moderate",
            "boundary": "5,139 commits matched to OpenAI, Anthropic and Google retirements, 2024 to 2026. A provider-abstraction layer did not lower the share, and longer notice did: 13 percent late under a one-year notice against 89 percent under 60 to 114 days",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/e8d480b294f15b65a9f41ef1447ceb24/?utm_source=claude_desktop",
                    "authors": "Hyung-Ryeol Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "What would give the gym owner a correct total?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-128",
            "claim": "Processing a complex JSON tool response remains hard even for frontier models, and the processing strategy changed results by 3 to 50 percent",
            "grade": "moderate",
            "boundary": "15 open and closed models in 2025. The best strategy depended on the size of the output and the reasoning it needed",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "How Good Are LLMs at Processing Tool Outputs?",
                    "url": "https://consensus.app/papers/details/e2e692ff4e5356c78b43562ea85e859e/?utm_source=claude_desktop",
                    "authors": "K. Kate et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would give the library app both a real lookup and the fixed format?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-92",
            "claim": "With tool calling and a JSON Schema constraint enabled together, several open-weight models stopped calling tools while staying schema-compliant, because the schema mask made the tool-call tokens unreachable",
            "grade": "moderate",
            "boundary": "One 2026 study reproduced in a production agent across several open model families. Each feature worked when tested alone",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Constraint Tax in Open-Weight LLMs: An Empirical Study of Tool Calling Suppression Under Structured Output Constraints",
                    "url": "https://consensus.app/papers/details/7f4eed2f741d5d72a07b358cfd318574/?utm_source=claude_desktop",
                    "authors": "Fang-Zheng Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would have kept the text comfortable for all these learners?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-71",
            "claim": "Pacing streamed text to the reader's rhythm reduced frustration against standard streaming on programming tasks",
            "grade": "moderate",
            "boundary": "One controlled 2026 study with 24 participants, after a 12-person pilot",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Just-in-Time Tokens: Adaptive Token Pacing for Cognitive-Friendly LLM Streaming",
                    "url": "https://consensus.app/papers/details/a5aae834ac455221a1c384b6309d5053/?utm_source=claude_desktop",
                    "authors": "Hailiang Zhu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would have spared the third developer the two days?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-47",
            "claim": "LLM questions go unresolved far more often than questions in established fields: 79.03 percent of LLM questions on Stack Overflow had no accepted resolution",
            "grade": "moderate",
            "boundary": "Stack Overflow and the OpenAI forum in 2024. A second study of 29,057 forum questions also rated LLM API questions as hard",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Developer Challenges on Large Language Models: A Study of Stack Overflow and OpenAI Developer Forum Posts",
                    "url": "https://consensus.app/papers/details/2bb2ae32e329515eaa889cec320c6556/?utm_source=claude_desktop",
                    "authors": "Khairul Alam et al.",
                    "year": 2024
                },
                {
                    "n": 62,
                    "title": "An Empirical Study on Challenges for LLM Application Developers",
                    "url": "https://consensus.app/papers/details/08bb8e858f1a5f63aa013b2feb7ea6e3/?utm_source=claude_desktop",
                    "authors": "Xiang Chen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What would have to be true of the other products for that goal to make sense?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-66",
            "claim": "In a production customer-service workload, over 70 percent of queries were routine and within reach of smaller models, and routing cut p99 latency from 1,847 to 387 ms",
            "grade": "moderate",
            "boundary": "One 8-week 2026 enterprise pilot, about 5,000 queries a day",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "RouteNLP: Closed-Loop LLM Routing with Conformal Cascading and Distillation Co-Optimization",
                    "url": "https://consensus.app/papers/details/2405acd6f29c59c8a2a8ff723d19bf4d/?utm_source=claude_desktop",
                    "authors": "Dong Guo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would help the model pick the right return code?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-130",
            "claim": "Rewriting a JSON schema so that a model can read it raised extraction accuracy by up to 64.7 percent and cut extraction errors by 92 percent within the first retry",
            "grade": "moderate",
            "boundary": "One 2025 industry study on SGD, SWDE and internal retail data across several models",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "PARSE: LLM Driven Schema Optimization for Reliable Entity Extraction",
                    "url": "https://consensus.app/papers/details/9571092d423359d180c1d4642d59ec7b/?utm_source=claude_desktop",
                    "authors": "Anubhav Shrimal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would help the shipping assistant recover from this error?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-10",
            "claim": "Perturbed or unreliable tool output is the dominant failure point for tool-calling agents, and good performance with clean tools does not predict recovery from recoverable tool failures",
            "grade": "moderate",
            "boundary": "Two 2026 benchmarks, seven models in one. Recovery hints helped more than extra inference budget",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "ToolRobustBench: Stage-Wise Perturbation Evaluation and Failure Diagnosis for Tool-Calling Agents",
                    "url": "https://consensus.app/papers/details/821d89ab7f8d5af2a99fbfc27d409852/?utm_source=claude_desktop",
                    "authors": "YiShan Zheng et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "Beyond Function Calling: Benchmarking Tool-Using Agents under Tool-Environment Unreliability",
                    "url": "https://consensus.app/papers/details/d402536b68e0515a806f242d223cb40f/?utm_source=claude_desktop",
                    "authors": "Yang Tian et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would let the airline bot handle the refund?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-02",
            "claim": "Retrieving a short list of relevant tools before the call cuts tool-description tokens by half or more and raises selection accuracy",
            "grade": "strong",
            "boundary": "Four 2025 and 2026 studies on MCP-style tool catalogs of 100 tools or more. The retriever becomes the new bottleneck when it misses the right tool",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "RAG-MCP: Mitigating Prompt Bloat in LLM Tool Selection via Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/4b802b3e07195fddbea8438a18d45a47/?utm_source=claude_desktop",
                    "authors": "Tiantian Gan et al.",
                    "year": 2025
                },
                {
                    "n": 4,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Semantic Tool Discovery for Large Language Models: A Vector-Based Approach to MCP Tool Selection",
                    "url": "https://consensus.app/papers/details/d80040b8d7e053138e7f0388e14c638d/?utm_source=claude_desktop",
                    "authors": "Sarat Mudunuri et al.",
                    "year": 2026
                },
                {
                    "n": 6,
                    "title": "Hi‐RAG: A Hierarchical Retrieval‐Augmented Generation Framework for Scalable and Generalisable Tool Selection in Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/56b66b5334105705b0a7da10baf239d8/?utm_source=claude_desktop",
                    "authors": "Wei Tian et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would protect the model from the next table change?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-130",
            "claim": "Rewriting a JSON schema so that a model can read it raised extraction accuracy by up to 64.7 percent and cut extraction errors by 92 percent within the first retry",
            "grade": "moderate",
            "boundary": "One 2025 industry study on SGD, SWDE and internal retail data across several models",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "PARSE: LLM Driven Schema Optimization for Reliable Entity Extraction",
                    "url": "https://consensus.app/papers/details/9571092d423359d180c1d4642d59ec7b/?utm_source=claude_desktop",
                    "authors": "Anubhav Shrimal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would show the assistant whether it's safe to send the refund again?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-43",
            "claim": "Tool calls are not atomic: a timeout after dispatch leads to duplicate actions when the call is retried, and verify-before-retry with idempotency keys reduces duplicates",
            "grade": "moderate",
            "boundary": "A 2026 simulated environment with injected failures, plus a 2026 gateway failure catalog that found a streaming index collision corrupting tool-call payloads",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Verified Tool Calls Improve LLM Agent Reliability Under Non-Atomic Failures",
                    "url": "https://consensus.app/papers/details/89b0d4f8583458f4827663cce73bc63b/?utm_source=claude_desktop",
                    "authors": "Isham Kalappurackal Mansoor et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "FailureAtlas: A Taxonomy of Failure Modes in Multi-Provider LLM Serving Infrastructure",
                    "url": "https://consensus.app/papers/details/6832d4876f7656519b29128fce9f5bfc/?utm_source=claude_desktop",
                    "authors": "Vishal Pandey et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-44",
            "claim": "A timed-out tool call failed, so retrying it is safe",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The source names atomic success-or-failure as the assumption of existing agent frameworks, and measures the duplicate actions it causes",
            "role": "distractor",
            "sources": [
                {
                    "n": 57,
                    "title": "Verified Tool Calls Improve LLM Agent Reliability Under Non-Atomic Failures",
                    "url": "https://consensus.app/papers/details/89b0d4f8583458f4827663cce73bc63b/?utm_source=claude_desktop",
                    "authors": "Isham Kalappurackal Mansoor et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would show the four teams where the slow replies lose their time?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-107",
            "claim": "Behind an enterprise API gateway, identity and SDK choices changed runtime behavior and private deployments made faults harder to localize",
            "grade": "moderate",
            "boundary": "One 2026 study of production LLM services behind an enterprise API management layer",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Large Language Models as a Stress Test for Enterprise API Gateways",
                    "url": "https://consensus.app/papers/details/27bda4bd5882568f9dfbbea761f3f5e1/?utm_source=claude_desktop",
                    "authors": "Zi-Xin Wang",
                    "year": 2026
                }
            ]
        }
    ],
    "What would show whether the line helps the expense bot?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-11",
            "claim": "Free-form chain of thought is insufficient and sometimes counterproductive for function calling, while structured reasoning templates cut tool-use errors by 3 to 12 percent relative",
            "grade": "moderate",
            "boundary": "One 2025 study across several open and closed model series",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Improving Large Language Models Function Calling and Interpretability via Guided-Structured Templates",
                    "url": "https://consensus.app/papers/details/ba719efcecdc5a15a256fb436ccc7229/?utm_source=claude_desktop",
                    "authors": "Hy Dang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would show whether the small model is good enough for these emails?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-76",
            "claim": "Smaller open models such as Gemma-3 and Phi-4 gave strong, reliable results on most everyday occupational tasks, while GPT-4o led at a much higher cost",
            "grade": "moderate",
            "boundary": "Eleven proprietary and open-weight models on ten tasks in 2025, judged by an LLM-based evaluation. Conceptual tasks challenged most models",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Sustainability via LLM Right-sizing",
                    "url": "https://consensus.app/papers/details/8662a804147755ebb123801ca625a21d/?utm_source=claude_desktop",
                    "authors": "Jennifer Haase et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would the assistant gain from writing a script for the 40 invoices?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-131",
            "claim": "Letting a model act through executable code rather than JSON or text tool calls raised success by up to 20 percent",
            "grade": "moderate",
            "boundary": "17 LLMs on API-Bank and a new benchmark in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Executable Code Actions Elicit Better LLM Agents",
                    "url": "https://consensus.app/papers/details/0e0d58afcb985d3cafbe86f4ba6fbef6/?utm_source=claude_desktop",
                    "authors": "Xingyao Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What would you spend the extra request on to catch more wrong bookings?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-96",
            "claim": "A separate critic model that flags tool-call errors raised tool-calling accuracy by up to 13 percent over zero-shot prompting and self-correction",
            "grade": "moderate",
            "boundary": "One 2025 study on the Schema-Guided Dialogue dataset, with eight error types",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "ToolCritic: Detecting and Correcting Tool-Use Errors in Dialogue Systems",
                    "url": "https://consensus.app/papers/details/24d1415f1bd05e2b806205a8bd8aaa74/?utm_source=claude_desktop",
                    "authors": "Hassan Hamad et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would you try before the bigger model to stop the invented tool names?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-93",
            "claim": "Calls to tools that do not exist concentrate on the raw-JSON invocation surface rather than native tool calling, and model scale does not prevent them: a 675B model matched a 7B to 8B one",
            "grade": "moderate",
            "boundary": "Ten hosted models in 2026, 322 hallucinated calls. Merging several MCP servers into one namespace caused new ones, even in frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Closed-World Resolution Against Tool Hallucination in LLM Agents",
                    "url": "https://consensus.app/papers/details/d70e9768f8005db896c00672784a8657/?utm_source=claude_desktop",
                    "authors": "Lax Iyer",
                    "year": 2026
                }
            ]
        }
    ],
    "What's different about the grading mistakes now?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-85",
            "claim": "A semantic cache hit returned 4 to 12 times faster than calling the model, and in one grading workload 45.1 percent of GPT-4 requests could be served from the cache",
            "grade": "moderate",
            "boundary": "A 2025 EdTech deployment of 94,913 student answers graded by GPT-4, and a 2025 multi-turn cache that measured about 10 times lower latency",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Evaluating Semantic Caching in Practice: A Study on a LLM-Driven Distributed Application in a Brazilian EdTech",
                    "url": "https://consensus.app/papers/details/df97655d5ad85d6485a746c8df87f261/?utm_source=claude_desktop",
                    "authors": "Henrique Lopes Nóbrega et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "ContextCache: Context-Aware Semantic Cache for Multi-Turn Queries in Large Language Models",
                    "url": "https://consensus.app/papers/details/bd970311d30653c1b3168d64133095c2/?utm_source=claude_desktop",
                    "authors": "Jianxin Yan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What's likely to go wrong with the retry budget?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-57",
            "claim": "Format-following success varies widely by output shape: lists and composite objects failed most, with success from 0 to 100 percent across tasks",
            "grade": "moderate",
            "boundary": "Gemini 1.5 Pro and a 4-bit Llama 3 8B in 2024, 82.55 percent on average over 24 experiments",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "StructuredRAG: JSON Response Formatting with Large Language Models",
                    "url": "https://consensus.app/papers/details/249b875153365e7581af57cf9cac82a3/?utm_source=claude_desktop",
                    "authors": "C. Shorten et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What's the main risk of the shorter keys?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-56",
            "claim": "Changing only the wording of schema keys changed accuracy under constrained decoding, upward for some models and downward for others",
            "grade": "moderate",
            "boundary": "Seven models on GSM8K and Math500 in 2026, stronger on GSM8K. Agrees with `-21` on field descriptions",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Schema Key Wording as an Instruction Channel in Structured Generation under Constrained Decoding",
                    "url": "https://consensus.app/papers/details/b2abf9fd18275f3ab25b5ee9de214f65/?utm_source=claude_desktop",
                    "authors": "Yi-Fan Le",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Your Prompt Is Not the Only Prompt: How Much Do LLMs Weight Structured-Output Schema Descriptions?",
                    "url": "https://consensus.app/papers/details/b886fe4c6ef55bc5920690179216b883/?utm_source=claude_desktop",
                    "authors": "Sin-Ying Lin",
                    "year": 2026
                }
            ]
        }
    ],
    "What's the mistake in the teammate's reasoning about the marks?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-114",
            "claim": "Client-side scheduling against a black-box LLM API needs only a coarse estimate of each request's output size, and removing it inflated short-request p95 latency by up to 5.8 times",
            "grade": "moderate",
            "boundary": "One 2026 controlled evaluation of a client-side scheduler",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Scheduling the Unschedulable: Taming Black-Box LLM Inference at Scale",
                    "url": "https://consensus.app/papers/details/90af4159a04d52929eba0ee20818b994/?utm_source=claude_desktop",
                    "authors": "Ren-Zhong Yuan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What's the quickest reliable way to make this feedback parse?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-127",
            "claim": "A generation that stops early often leaves incomplete JSON, and simple deterministic repair rules reached 100 percent parse success at sub-millisecond cost",
            "grade": "moderate",
            "boundary": "One 2026 study of early-exit decoding in an educational feedback service",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Reliable Structured Feedback Generation for Educational LLM Systems Under Early Exit",
                    "url": "https://consensus.app/papers/details/20cd4f84559158fe89240636d2e09b2f/?utm_source=claude_desktop",
                    "authors": "August Chao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What's the shortest time you can hope for from this change?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-87",
            "claim": "Exact prompt matching misses prompts that reuse a structure with small variations, and a cache built for that case raised the hit rate by about 20 percent and cut end-to-end latency by about 34 percent in agent workflows",
            "grade": "moderate",
            "boundary": "One 2025 study on repeatable and agentic workflows",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Generative Caching for Structurally Similar Prompts and Responses",
                    "url": "https://consensus.app/papers/details/4e58558a36df5a999389bbcbb62f886a/?utm_source=claude_desktop",
                    "authors": "Sarthak Chakraborty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What's the smallest prompt change that wins back most of the code fixes?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-23",
            "claim": "Prompt constraints that are harmless alone can combine: JSON output, an expert persona and urgency wording together cut pass@1 by up to 12.2 points beyond the additive prediction on GPT-4o-mini",
            "grade": "moderate",
            "boundary": "2026, HumanEval+. The GPT-4.1 family was largely resistant, so the effect depends on the model family",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Compound Prompt Constraints in LLM Code Generation: A Factorial Study of Format, Persona, and Urgency",
                    "url": "https://consensus.app/papers/details/5aca4483b99f56609cc0a06c02011244/?utm_source=claude_desktop",
                    "authors": "Shrenik Jadhav et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What's the weak point in your colleague's 88?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-16",
            "claim": "The accuracy cost of structured output depends on model capacity: models with headroom absorb it, and models near their limits lose up to 36 points",
            "grade": "moderate",
            "boundary": "2026. Claude Haiku lost 36.2 points, mostly to truncation, GPT-4o-mini lost 28 points, and Opus 4.7 still lost 5.3 points on competition math",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Capacity, Not Format: Rethinking Structured Reasoning Failures",
                    "url": "https://consensus.app/papers/details/3a59e70beb1c5d29863e3a0f860e3005/?utm_source=claude_desktop",
                    "authors": "Heng Fan",
                    "year": 2026
                }
            ]
        }
    ],
    "When should the app start the train look-up?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-126",
            "claim": "Invoking a tool while the user's instruction is still arriving saves time but risks missing arguments and the wrong tool, and committing only when the tool state is complete improved accuracy",
            "grade": "moderate",
            "boundary": "One 2026 study on Glaive Function Calling v2 with incrementally arriving instructions",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Think-Commit Decoupling for Accelerated and Reliable Tool Invocation in LLM Agents",
                    "url": "https://consensus.app/papers/details/26e8fdab653c5ea386cd519dec20f0c1/?utm_source=claude_desktop",
                    "authors": "Xun Lu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When should the judge look at a near miss, if no customer may wait longer?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-88",
            "claim": "Verifying near-miss cache candidates with an LLM judge off the critical path served curated answers to 2.4 to 3.9 times more requests with no added latency",
            "grade": "moderate",
            "boundary": "One 2026 trace-driven simulation on conversational and search traffic",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Asynchronous Verified Semantic Caching for Tiered LLM Architectures",
                    "url": "https://consensus.app/papers/details/94479ad684eb574dbf3ae38e43cf88bb/?utm_source=claude_desktop",
                    "authors": "Asmita Singh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When will people see the first word of the answer now?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-72",
            "claim": "For a reasoning model, the reasoning that runs before the answer is the main delay before the user sees usable content",
            "grade": "moderate",
            "boundary": "One 2026 study of chain-of-thought streaming under varied network bandwidth",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "DRLLMS: Network-Adaptive Reasoning Control for Interactive LLM Streaming",
                    "url": "https://consensus.app/papers/details/3368074200395859b005c8ebe001303a/?utm_source=claude_desktop",
                    "authors": "Tao Lyu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When will the provider refuse some of the agents' calls?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-98",
            "claim": "When many agents share one rate-limited API endpoint without coordination, 72 to 100 percent of them failed under contention, and a coordinating proxy cut failures to 0 to 18 percent, with transparent retry the most important single part",
            "grade": "moderate",
            "boundary": "One 2026 study with 5 to 50 concurrent coding agents on Anthropic, OpenAI and local APIs. A motivating incident lost 3 of 11 agents with enough total capacity for all",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "HiveMind: OS-Inspired Scheduling for Concurrent LLM Agent Workloads",
                    "url": "https://consensus.app/papers/details/12cd2cb2ca255e31bc9671c2c4fa4b3d/?utm_source=claude_desktop",
                    "authors": "J. O. Agyemang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When would the small model finish a chart answer later?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-109",
            "claim": "A large model that answers in few tokens can finish sooner than a small model that answers at length, with comparable accuracy",
            "grade": "moderate",
            "boundary": "One 2026 study of vision-language models on simulated and real benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Rethinking Model Efficiency: Multi-Agent Inference with Large Models",
                    "url": "https://consensus.app/papers/details/8e105216345e56c294a411193312478e/?utm_source=claude_desktop",
                    "authors": "Si-Xun Dong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where can you still put the shoppers' questions first?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-114",
            "claim": "Client-side scheduling against a black-box LLM API needs only a coarse estimate of each request's output size, and removing it inflated short-request p95 latency by up to 5.8 times",
            "grade": "moderate",
            "boundary": "One 2026 controlled evaluation of a client-side scheduler",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Scheduling the Unschedulable: Taming Black-Box LLM Inference at Scale",
                    "url": "https://consensus.app/papers/details/90af4159a04d52929eba0ee20818b994/?utm_source=claude_desktop",
                    "authors": "Ren-Zhong Yuan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did the number 2 in the booking come from?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-06",
            "claim": "When an instruction omits a required argument, models tend to invent a value and call the tool rather than ask the user",
            "grade": "moderate",
            "boundary": "2024 models on a benchmark built from real user instructions. Prompting the model to ask when needed improved the result",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Learning to Ask: When LLM Agents Meet Unclear Instruction",
                    "url": "https://consensus.app/papers/details/1eabd136edba5e72a22c51a0ac39abdb/?utm_source=claude_desktop",
                    "authors": "Wenxuan Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where does most of the saving on the ten reviews come from?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-122",
            "claim": "Answering several samples in one call cut token and time cost by up to five times with comparable or better accuracy",
            "grade": "moderate",
            "boundary": "2023, on Codex across ten datasets, with the benefit holding for GPT-3.5 and GPT-4. The number of samples in a batch and the task complexity change the result",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Batch Prompting: Efficient Inference with Large Language Model APIs",
                    "url": "https://consensus.app/papers/details/cf670a7108fd5935b352c448a018866f/?utm_source=claude_desktop",
                    "authors": "Zhou-Jun Cheng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where does the name 'calendar_create_contact' most plausibly come from?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-93",
            "claim": "Calls to tools that do not exist concentrate on the raw-JSON invocation surface rather than native tool calling, and model scale does not prevent them: a 675B model matched a 7B to 8B one",
            "grade": "moderate",
            "boundary": "Ten hosted models in 2026, 322 hallucinated calls. Merging several MCP servers into one namespace caused new ones, even in frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Closed-World Resolution Against Tool Hallucination in LLM Agents",
                    "url": "https://consensus.app/papers/details/d70e9768f8005db896c00672784a8657/?utm_source=claude_desktop",
                    "authors": "Lax Iyer",
                    "year": 2026
                }
            ]
        }
    ],
    "Where does this setup fall short of the bank's wish?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-88",
            "claim": "Verifying near-miss cache candidates with an LLM judge off the critical path served curated answers to 2.4 to 3.9 times more requests with no added latency",
            "grade": "moderate",
            "boundary": "One 2026 trace-driven simulation on conversational and search traffic",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Asynchronous Verified Semantic Caching for Tiered LLM Architectures",
                    "url": "https://consensus.app/papers/details/94479ad684eb574dbf3ae38e43cf88bb/?utm_source=claude_desktop",
                    "authors": "Asmita Singh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where should the limit on reply length go?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-110",
            "claim": "Capping the output length of a very small fraction of requests significantly reduced queueing delay for all of them",
            "grade": "moderate",
            "boundary": "One 2024 queueing model checked against event-driven simulation",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "A Queueing Theoretic Perspective on Low-Latency LLM Inference with Variable Token Length",
                    "url": "https://consensus.app/papers/details/7573e87a9ce651f6b692a2e3474be877/?utm_source=claude_desktop",
                    "authors": "Yu-Qing Yang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where should the mark go so that customers share as much stored text as possible?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-36",
            "claim": "Where the cache boundary sits matters: putting dynamic content at the end of the system prompt and excluding dynamic tool results gave more consistent savings than caching the full context, which could increase latency",
            "grade": "moderate",
            "boundary": "One 2026 study across three providers, with provider-specific differences",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Don't Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks",
                    "url": "https://consensus.app/papers/details/29aa5eb8e4a551bfbd9ea97da62ae385/?utm_source=claude_desktop",
                    "authors": "Elias Lumer et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where should the team look for its next gain at the same cost?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-60",
            "claim": "Six commercial LLM routers across 14 settings did no better than a router that picks at random between two well-chosen models at matched cost, and some did more than 10 points worse",
            "grade": "moderate",
            "boundary": "One 2026 study on a benchmark of eight task categories. The authors trace the gap to routers that ignore difficulty and prefer short queries",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Dynamic LLM Routers are Often Misguided",
                    "url": "https://consensus.app/papers/details/cc8e4e1ff5695a20924f856deeaf60f1/?utm_source=claude_desktop",
                    "authors": "Sam Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where should you expect the bigger loss of right answers?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-16",
            "claim": "The accuracy cost of structured output depends on model capacity: models with headroom absorb it, and models near their limits lose up to 36 points",
            "grade": "moderate",
            "boundary": "2026. Claude Haiku lost 36.2 points, mostly to truncation, GPT-4o-mini lost 28 points, and Opus 4.7 still lost 5.3 points on competition math",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Capacity, Not Format: Rethinking Structured Reasoning Failures",
                    "url": "https://consensus.app/papers/details/3a59e70beb1c5d29863e3a0f860e3005/?utm_source=claude_desktop",
                    "authors": "Heng Fan",
                    "year": 2026
                }
            ]
        }
    ],
    "Where should you look first for the cause of the half sentences?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-49",
            "claim": "37.3 percent of 3.8K reported bugs in Claude Code, Codex CLI and Gemini CLI stem from API, integration or configuration errors",
            "grade": "moderate",
            "boundary": "One 2026 study of public GitHub issues. API errors were the most common symptom at 18.3 percent",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Engineering Pitfalls in AI Coding Tools: An Empirical Study of Bugs in Claude Code, Codex, and Gemini CLI",
                    "url": "https://consensus.app/papers/details/0020add312c5549c935ef34b758b66a9/?utm_source=claude_desktop",
                    "authors": "Ruixin Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where should you look for the cause of the repeated line?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-106",
            "claim": "In self-hosted open models, most reliability failures came from the deployment stack rather than from the model",
            "grade": "moderate",
            "boundary": "705 user-reported failures in the DeepSeek, Llama and Qwen ecosystems in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Why Does the LLM Stop Computing: An Empirical Study of User-Reported Failures in Open-Source LLMs",
                    "url": "https://consensus.app/papers/details/cf75c4b4ba3d51c4bc83b240d5523542/?utm_source=claude_desktop",
                    "authors": "Guang-Ba Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where would you have to record the words to see the frozen text?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-29",
            "claim": "Streamed chat responses stall under unstable networks because one lost packet blocks the rendering of later tokens that already arrived",
            "grade": "moderate",
            "boundary": "A 2024 measurement of ChatGPT, Claude and Bard, with the fix tested in simulation",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Chatterbox: Robust Transport for LLM Token Streaming under Unstable Network",
                    "url": "https://consensus.app/papers/details/cecc2b9dc13b594a9beedd7ced7d3ecb/?utm_source=claude_desktop",
                    "authors": "Hanchen Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which addition could help the product descriptions recover?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-50",
            "claim": "Constrained decoding helped base models and degraded instruction-tuned models on generation tasks, while classification tasks stayed stable",
            "grade": "moderate",
            "boundary": "11 models across several benchmarks in 2025. Constrained models gained more from added few-shot examples than unconstrained ones",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "The Hidden Cost of Structure: How Constrained Decoding Affects Language Model Performance",
                    "url": "https://consensus.app/papers/details/35a57311c4e65b379c95c6f320e1b862/?utm_source=claude_desktop",
                    "authors": "Maximilian Schall et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which app is more work to move to a new model?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-102",
            "claim": "Migrating off a retired model took a median of 6 added lines in prompt-only applications and nearly 700 in fine-tuned ones, and only 8 percent of migrations switched provider",
            "grade": "moderate",
            "boundary": "The same 2024 to 2026 GitHub study of OpenAI, Anthropic and Google retirements",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/e8d480b294f15b65a9f41ef1447ceb24/?utm_source=claude_desktop",
                    "authors": "Hyung-Ryeol Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "Which app is the right choice for the second gateway trial?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-107",
            "claim": "Behind an enterprise API gateway, identity and SDK choices changed runtime behavior and private deployments made faults harder to localize",
            "grade": "moderate",
            "boundary": "One 2026 study of production LLM services behind an enterprise API management layer",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Large Language Models as a Stress Test for Enterprise API Gateways",
                    "url": "https://consensus.app/papers/details/27bda4bd5882568f9dfbbea761f3f5e1/?utm_source=claude_desktop",
                    "authors": "Zi-Xin Wang",
                    "year": 2026
                }
            ]
        }
    ],
    "Which assumption in the company rule is now the shakiest?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-50",
            "claim": "Constrained decoding helped base models and degraded instruction-tuned models on generation tasks, while classification tasks stayed stable",
            "grade": "moderate",
            "boundary": "11 models across several benchmarks in 2025. Constrained models gained more from added few-shot examples than unconstrained ones",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "The Hidden Cost of Structure: How Constrained Decoding Affects Language Model Performance",
                    "url": "https://consensus.app/papers/details/35a57311c4e65b379c95c6f320e1b862/?utm_source=claude_desktop",
                    "authors": "Maximilian Schall et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which assumption made the forecast for the moving jobs too low?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-05",
            "claim": "Success falls as dependent API calls chain, from 93 percent on single subtasks to 74 percent on clean 20-call chains, and repeated-run reliability separates models by 44 points where best-of-five separates them by 7",
            "grade": "moderate",
            "boundary": "19 frontier and open-weight models in 2026. Chain success sat 33 points above the product of subtask rates, so errors are not independent",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "APIFlow-Bench: Measuring Whether Agents Survive Long, Dependent API Workflows",
                    "url": "https://consensus.app/papers/details/9fe4c35dd8705992869be157eff85649/?utm_source=claude_desktop",
                    "authors": "Zelin Wan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which booking mistake should now stop?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-52",
            "claim": "Constrained decoding rescues type-coercion failures but not instruction-semantic failures such as a wrong multi-step function call",
            "grade": "moderate",
            "boundary": "Five 0.6B to 4B models from three families, 14 tasks, Outlines and XGrammar, in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Constrained Decoding Eliminates Structural Failures in Small LLMs but Reveals a Scale-Dependent Semantic Gap",
                    "url": "https://consensus.app/papers/details/bc93cf25ad62511abd46c208f4032e88/?utm_source=claude_desktop",
                    "authors": "Akash Chavan",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change cuts the chat's bill and keeps the answers as good?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-30",
            "claim": "Routing or cascading queries between a cheap and an expensive model can match the expensive model's quality at a fraction of its cost",
            "grade": "strong",
            "boundary": "GPT-4-era studies from 2023 and 2024 report up to 98 percent savings, 40 percent of GPT-4 cost, and over 2 times. In production, an 8-week 2026 pilot cut cost 58 percent, and a proxy on Claude Code traffic cut it 45.8 percent",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance",
                    "url": "https://consensus.app/papers/details/724bf395d6a95d449b6ac241f2a115d4/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 36,
                    "title": "Hybrid LLM: Cost-Efficient and Quality-Aware Query Routing",
                    "url": "https://consensus.app/papers/details/9123c513bf805feda0288b7d0170a592/?utm_source=claude_desktop",
                    "authors": "Dujian Ding et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "RouteLLM: Learning to Route LLMs with Preference Data",
                    "url": "https://consensus.app/papers/details/c8c2662d3c8a5019b041765c7ffe873a/?utm_source=claude_desktop",
                    "authors": "Isaac Ong et al.",
                    "year": 2024
                },
                {
                    "n": 38,
                    "title": "Large Language Model Cascades with Mixture of Thoughts Representations for Cost-efficient Reasoning",
                    "url": "https://consensus.app/papers/details/8c3c6384ae0f5b76ae62b62820e26738/?utm_source=claude_desktop",
                    "authors": "Murong Yue et al.",
                    "year": 2023
                },
                {
                    "n": 40,
                    "title": "RouteNLP: Closed-Loop LLM Routing with Conformal Cascading and Distillation Co-Optimization",
                    "url": "https://consensus.app/papers/details/2405acd6f29c59c8a2a8ff723d19bf4d/?utm_source=claude_desktop",
                    "authors": "Dong Guo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change cuts the cost of reading an invoice most?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-115",
            "claim": "Choosing the model per request by predicted quality and trimming input tokens cut LLM costs by 40 to 90 percent while raising quality by 4 to 7 percent",
            "grade": "moderate",
            "boundary": "One 2024 study on enterprise and open document-processing datasets",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Towards Optimizing the Costs of LLM Usage",
                    "url": "https://consensus.app/papers/details/fa0d6f38608a5d56a79329a91ec04afa/?utm_source=claude_desktop",
                    "authors": "Shivanshu Shekhar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which change gets the switch done within the 90 days?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-101",
            "claim": "An estimated 82 percent of migrations away from a retired model were committed after its shutdown date, after the application had started failing, and model identifiers were hard-coded in 94 percent of migrating applications",
            "grade": "moderate",
            "boundary": "5,139 commits matched to OpenAI, Anthropic and Google retirements, 2024 to 2026. A provider-abstraction layer did not lower the share, and longer notice did: 13 percent late under a one-year notice against 89 percent under 60 to 114 days",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/e8d480b294f15b65a9f41ef1447ceb24/?utm_source=claude_desktop",
                    "authors": "Hyung-Ryeol Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change goes after the cause of the misplaced prices?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-22",
            "claim": "As nested output grows more complex, models put correct values in the wrong place before they get values wrong: DeepSeek-V4-Flash misplaced 35 percent of recalled values at the highest complexity",
            "grade": "moderate",
            "boundary": "Six 2026 models from 7B to frontier. Qwen2.5-7B misplaced 74 percent",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Where vs What: Decomposing Structural and Content Failures in LLM-Generated Structured Outputs",
                    "url": "https://consensus.app/papers/details/1c6a755e3e7e51e9a0f94e652a4926e2/?utm_source=claude_desktop",
                    "authors": "Yiwen Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change stops the wrong reuse and keeps the right one?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-38",
            "claim": "Semantic caches with one static similarity threshold give no correctness guarantee, and they return wrong answers when similar queries differ in a critical detail or in conversational context",
            "grade": "moderate",
            "boundary": "Three 2025 studies on embedding caches in front of 2024 and 2025 models",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "vCache: Verified Semantic Prompt Caching",
                    "url": "https://consensus.app/papers/details/d2d619ac3d7b5d17b8277a06455b1390/?utm_source=claude_desktop",
                    "authors": "L. G. Schroeder et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "ContextCache: Context-Aware Semantic Cache for Multi-Turn Queries in Large Language Models",
                    "url": "https://consensus.app/papers/details/bd970311d30653c1b3168d64133095c2/?utm_source=claude_desktop",
                    "authors": "Jianxin Yan et al.",
                    "year": 2025
                },
                {
                    "n": 54,
                    "title": "Generative Caching for Structurally Similar Prompts and Responses",
                    "url": "https://consensus.app/papers/details/4e58558a36df5a999389bbcbb62f886a/?utm_source=claude_desktop",
                    "authors": "Sarthak Chakraborty et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-40",
            "claim": "A semantic cache is safe because similar questions deserve the same answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Static thresholds give unexpected error rates, and multi-turn context makes similar wording mean different things",
            "role": "distractor",
            "sources": [
                {
                    "n": 52,
                    "title": "vCache: Verified Semantic Prompt Caching",
                    "url": "https://consensus.app/papers/details/d2d619ac3d7b5d17b8277a06455b1390/?utm_source=claude_desktop",
                    "authors": "L. G. Schroeder et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "ContextCache: Context-Aware Semantic Cache for Multi-Turn Queries in Large Language Models",
                    "url": "https://consensus.app/papers/details/bd970311d30653c1b3168d64133095c2/?utm_source=claude_desktop",
                    "authors": "Jianxin Yan et al.",
                    "year": 2025
                },
                {
                    "n": 54,
                    "title": "Generative Caching for Structurally Similar Prompts and Responses",
                    "url": "https://consensus.app/papers/details/4e58558a36df5a999389bbcbb62f886a/?utm_source=claude_desktop",
                    "authors": "Sarthak Chakraborty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change to the hotel bot's reasoning deals with this gap?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-11",
            "claim": "Free-form chain of thought is insufficient and sometimes counterproductive for function calling, while structured reasoning templates cut tool-use errors by 3 to 12 percent relative",
            "grade": "moderate",
            "boundary": "One 2025 study across several open and closed model series",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Improving Large Language Models Function Calling and Interpretability via Guided-Structured Templates",
                    "url": "https://consensus.app/papers/details/ba719efcecdc5a15a256fb436ccc7229/?utm_source=claude_desktop",
                    "authors": "Hy Dang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change to the move tool goes at the cause of the missing items?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-08",
            "claim": "The number of calls needed in one response lowers tool-call accuracy most, by a factor of 1.59, ahead of optional parameters at 1.37 and parameter count at 1.22",
            "grade": "moderate",
            "boundary": "Ten 2026 models including GPT-5 Mini and Grok 4.1 Fast. Recall lagged precision, so models miss calls more than they make wrong ones",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "MultiCAT-Bench: A Multi-Categorical Agent Tool Use Benchmark",
                    "url": "https://consensus.app/papers/details/8a38d4401e8255528b2184187868ebb1/?utm_source=claude_desktop",
                    "authors": "A. Vyatkin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would cut the tokens you send the most?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-02",
            "claim": "Retrieving a short list of relevant tools before the call cuts tool-description tokens by half or more and raises selection accuracy",
            "grade": "strong",
            "boundary": "Four 2025 and 2026 studies on MCP-style tool catalogs of 100 tools or more. The retriever becomes the new bottleneck when it misses the right tool",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "RAG-MCP: Mitigating Prompt Bloat in LLM Tool Selection via Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/4b802b3e07195fddbea8438a18d45a47/?utm_source=claude_desktop",
                    "authors": "Tiantian Gan et al.",
                    "year": 2025
                },
                {
                    "n": 4,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Semantic Tool Discovery for Large Language Models: A Vector-Based Approach to MCP Tool Selection",
                    "url": "https://consensus.app/papers/details/d80040b8d7e053138e7f0388e14c638d/?utm_source=claude_desktop",
                    "authors": "Sarat Mudunuri et al.",
                    "year": 2026
                },
                {
                    "n": 6,
                    "title": "Hi‐RAG: A Hierarchical Retrieval‐Augmented Generation Framework for Scalable and Generalisable Tool Selection in Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/56b66b5334105705b0a7da10baf239d8/?utm_source=claude_desktop",
                    "authors": "Wei Tian et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would deal with learners losing their place?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-71",
            "claim": "Pacing streamed text to the reader's rhythm reduced frustration against standard streaming on programming tasks",
            "grade": "moderate",
            "boundary": "One controlled 2026 study with 24 participants, after a 12-person pilot",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Just-in-Time Tokens: Adaptive Token Pacing for Cognitive-Friendly LLM Streaming",
                    "url": "https://consensus.app/papers/details/a5aae834ac455221a1c384b6309d5053/?utm_source=claude_desktop",
                    "authors": "Hailiang Zhu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would let the model give these twelve users the right answer?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-115",
            "claim": "Choosing the model per request by predicted quality and trimming input tokens cut LLM costs by 40 to 90 percent while raising quality by 4 to 7 percent",
            "grade": "moderate",
            "boundary": "One 2024 study on enterprise and open document-processing datasets",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Towards Optimizing the Costs of LLM Usage",
                    "url": "https://consensus.app/papers/details/fa0d6f38608a5d56a79329a91ec04afa/?utm_source=claude_desktop",
                    "authors": "Shivanshu Shekhar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which change would remove this kind of failure from the refund bot?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-04",
            "claim": "Multi-hop tool use, where each call needs the result of the one before, is unsolved: the best of 14 models, GPT-4o, reached 49.04 percent",
            "grade": "moderate",
            "boundary": "995 queries, five 2024 and 2025 families: LLaMA3.1, Qwen2.5, Gemini1.5, Claude3.5 and GPT",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "ToolHop: A Query-Driven Benchmark for Evaluating Large Language Models in Multi-Hop Tool Use",
                    "url": "https://consensus.app/papers/details/a9faef6b492d5f2da269e77a72a8e7f2/?utm_source=claude_desktop",
                    "authors": "Junjie Ye et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change would shorten the midday wait in the support chat the most?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-68",
            "claim": "Time to first token on a public serving system was often driven by queuing rather than prompt processing, and 8B and 70B models showed nearly the same user-perceived latency",
            "grade": "moderate",
            "boundary": "A five-month trace of 337,000 requests to Apertus models, 2025 to 2026. One open model family on one public deployment",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Where the Time Goes: Analysis of a Public LLM Serving System",
                    "url": "https://consensus.app/papers/details/ecd8977d4aa25c07bf72532a4f0df1ac/?utm_source=claude_desktop",
                    "authors": "Ehsan Yousefzadeh-Asl-Miandoab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would spare the parcel customers those 10 seconds?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-72",
            "claim": "For a reasoning model, the reasoning that runs before the answer is the main delay before the user sees usable content",
            "grade": "moderate",
            "boundary": "One 2026 study of chain-of-thought streaming under varied network bandwidth",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "DRLLMS: Network-Adaptive Reasoning Control for Interactive LLM Streaming",
                    "url": "https://consensus.app/papers/details/3368074200395859b005c8ebe001303a/?utm_source=claude_desktop",
                    "authors": "Tao Lyu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which chats still break when the main provider goes down?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-42",
            "claim": "Stateless failover between providers keeps the service up but preserves almost none of the conversation history, while forwarding history preserved 99.2 percent, and retries against a fallback need backoff with jitter",
            "grade": "moderate",
            "boundary": "750 failover events in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "ContinuityBench: A Benchmark and Systems Study of Stateful Failover in Multi-Provider LLM Routing",
                    "url": "https://consensus.app/papers/details/8548b7d2ab0f5e2092c1c3f46a8228ea/?utm_source=claude_desktop",
                    "authors": "Vishal Pandey et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which check at each model change would have caught the 5,000-word replies?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-111",
            "claim": "Ordinary prompts can trigger excessively long outputs across open and closed models, and a fixed conciseness reminder shortened the long tail for most models",
            "grade": "moderate",
            "boundary": "Nine open and closed models in 2026 with a 5,000-token cap",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "BenchOverflow: Measuring Overflow in Large Language Models via Plain-Text Prompts",
                    "url": "https://consensus.app/papers/details/f205619c57a5541bbe1dcda810be4a62/?utm_source=claude_desktop",
                    "authors": "Erin Feiglin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which check could show that a smaller model is answering?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-45",
            "claim": "Commercial LLM API gateways silently substituted models, truncated output and deviated from announced pricing, and the most severe gateway failures return HTTP 200",
            "grade": "moderate",
            "boundary": "Ten commercial gateways measured in 2026, plus a five-entry failure catalog",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "FailureAtlas: A Taxonomy of Failure Modes in Multi-Provider LLM Serving Infrastructure",
                    "url": "https://consensus.app/papers/details/6832d4876f7656519b29128fce9f5bfc/?utm_source=claude_desktop",
                    "authors": "Vishal Pandey et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Behavioral Consistency and Transparency Analysis on Large Language Model API Gateways",
                    "url": "https://consensus.app/papers/details/0318ae6bafcf56d1b45def4c697f1a7c/?utm_source=claude_desktop",
                    "authors": "Guan-Jie Lin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which check on Model B would have warned you before the move?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-23",
            "claim": "Prompt constraints that are harmless alone can combine: JSON output, an expert persona and urgency wording together cut pass@1 by up to 12.2 points beyond the additive prediction on GPT-4o-mini",
            "grade": "moderate",
            "boundary": "2026, HumanEval+. The GPT-4.1 family was largely resistant, so the effect depends on the model family",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Compound Prompt Constraints in LLM Code Generation: A Factorial Study of Format, Persona, and Urgency",
                    "url": "https://consensus.app/papers/details/5aca4483b99f56609cc0a06c02011244/?utm_source=claude_desktop",
                    "authors": "Shrenik Jadhav et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which check would find these replies across the 50,000 currency chats?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-94",
            "claim": "A parameter-level error in a tool call led to a wrong final answer about 62 percent of the time, and some agents reported tool results they never obtained",
            "grade": "moderate",
            "boundary": "14,750 traces from nine proprietary and four open-weight models in 2026, under human-validated judging",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Auditing Automated Evaluation, Error Propagation, and Runtime Mitigation in Tool-Using Language Agents",
                    "url": "https://consensus.app/papers/details/acf787dc0f7a5339bc846685d7c7e9e2/?utm_source=claude_desktop",
                    "authors": "Bhaskar Gurram",
                    "year": 2026
                }
            ]
        }
    ],
    "Which check would have caught the problem with her meetings?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-08",
            "claim": "The number of calls needed in one response lowers tool-call accuracy most, by a factor of 1.59, ahead of optional parameters at 1.37 and parameter count at 1.22",
            "grade": "moderate",
            "boundary": "Ten 2026 models including GPT-5 Mini and Grok 4.1 Fast. Recall lagged precision, so models miss calls more than they make wrong ones",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "MultiCAT-Bench: A Multi-Categorical Agent Tool Use Benchmark",
                    "url": "https://consensus.app/papers/details/8a38d4401e8255528b2184187868ebb1/?utm_source=claude_desktop",
                    "authors": "A. Vyatkin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which choice can come out ahead here, and why?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-74",
            "claim": "Under a matched compute budget, sampling a 13B code model five times and keeping the output that passes the unit tests beat one output from a 70B model by up to 15 percent",
            "grade": "moderate",
            "boundary": "2024 code models of several sizes on five tasks. Without unit tests to select the winner, ranking the small model's outputs fell short of the large model",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "The Larger the Better? Improved LLM Code-Generation via Budget Reallocation",
                    "url": "https://consensus.app/papers/details/59a1358baa36595e85a2b3cb1ff157aa/?utm_source=claude_desktop",
                    "authors": "Michael Hassid et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-75",
            "claim": "A larger model is always the better choice for a task",
            "grade": "folklore",
            "boundary": "Named as a common belief in a 2024 study and contradicted there: repeated small-model calls with test selection beat one large-model call. Two 2025 and 2026 studies found smaller models good enough on most everyday tasks. Serves Cost & Model Selection",
            "role": "distractor",
            "sources": [
                {
                    "n": 87,
                    "title": "The Larger the Better? Improved LLM Code-Generation via Budget Reallocation",
                    "url": "https://consensus.app/papers/details/59a1358baa36595e85a2b3cb1ff157aa/?utm_source=claude_desktop",
                    "authors": "Michael Hassid et al.",
                    "year": 2024
                },
                {
                    "n": 88,
                    "title": "Sustainability via LLM Right-sizing",
                    "url": "https://consensus.app/papers/details/8662a804147755ebb123801ca625a21d/?utm_source=claude_desktop",
                    "authors": "Jennifer Haase et al.",
                    "year": 2025
                },
                {
                    "n": 90,
                    "title": "How do Scaling Laws Apply to Knowledge Graph Engineering Tasks? The Impact of Model Size on Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/df663a765f135d0680d550776ce1caca/?utm_source=claude_desktop",
                    "authors": "Desiree Heim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which comparison of the two providers would be fair?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-46",
            "claim": "Public LLM service failures show weekly and monthly periodicity, with Claude failing more often and ChatGPT taking longer to recover",
            "grade": "moderate",
            "boundary": "Eight services from three providers, incident data up to 2024. Provider behavior will have changed since",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "An Empirical Characterization of Outages and Incidents in Public Services for Large Language Models",
                    "url": "https://consensus.app/papers/details/2388cb41c10557668316d5691ace1188/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Chu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which comparison would show that the router's choices are worth paying for?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-60",
            "claim": "Six commercial LLM routers across 14 settings did no better than a router that picks at random between two well-chosen models at matched cost, and some did more than 10 points worse",
            "grade": "moderate",
            "boundary": "One 2026 study on a benchmark of eight task categories. The authors trace the gap to routers that ignore difficulty and prefer short queries",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Dynamic LLM Routers are Often Misguided",
                    "url": "https://consensus.app/papers/details/cc8e4e1ff5695a20924f856deeaf60f1/?utm_source=claude_desktop",
                    "authors": "Sam Wang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-80",
            "claim": "A dynamic router beats sending everything to one well-chosen model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names the promise of routers and finds six commercial routers no better than a random pick between two well-chosen models at matched cost. Serves Cost & Model Selection",
            "role": "distractor",
            "sources": [
                {
                    "n": 74,
                    "title": "Dynamic LLM Routers are Often Misguided",
                    "url": "https://consensus.app/papers/details/cc8e4e1ff5695a20924f856deeaf60f1/?utm_source=claude_desktop",
                    "authors": "Sam Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which count would show which booking model a customer can rely on?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-05",
            "claim": "Success falls as dependent API calls chain, from 93 percent on single subtasks to 74 percent on clean 20-call chains, and repeated-run reliability separates models by 44 points where best-of-five separates them by 7",
            "grade": "moderate",
            "boundary": "19 frontier and open-weight models in 2026. Chain success sat 33 points above the product of subtask rates, so errors are not independent",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "APIFlow-Bench: Measuring Whether Agents Survive Long, Dependent API Workflows",
                    "url": "https://consensus.app/papers/details/9fe4c35dd8705992869be157eff85649/?utm_source=claude_desktop",
                    "authors": "Zelin Wan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which count would tell you whether drivers get the right parking rules?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-51",
            "claim": "Constrained decoding takes schema validity to 100 percent on small models but does not reliably raise semantic accuracy, and it can lower it for smaller models and complex grammars",
            "grade": "strong",
            "boundary": "Three 2026 studies on 0.5B to 8B open models, including Qwen2.5, SmolLM2 and 11 on-device models. Frontier API models were not measured this way",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "The Constraint Tax: Measuring Validity-Correctness Tradeoffs in Structured Outputs for Small Language Models",
                    "url": "https://consensus.app/papers/details/ee17c0bc7af550088964b69ccf332aad/?utm_source=claude_desktop",
                    "authors": "Jaideep Ray",
                    "year": 2026
                },
                {
                    "n": 67,
                    "title": "Constrained Decoding Eliminates Structural Failures in Small LLMs but Reveals a Scale-Dependent Semantic Gap",
                    "url": "https://consensus.app/papers/details/bc93cf25ad62511abd46c208f4032e88/?utm_source=claude_desktop",
                    "authors": "Akash Chavan",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "StructureBench: A Unified Benchmark Suite for Multi-Scenario Structured Generation Tasks with On-Device Models",
                    "url": "https://consensus.app/papers/details/9bcc0308f2cf5b5290786eb6b6c65cfa/?utm_source=claude_desktop",
                    "authors": "Xiao-Kun Xiong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which edit to the recipe chat keeps all the stored work usable?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-116",
            "claim": "Truncating the context, a technique widely used in industry, can cut the prefix cache hit ratio by half",
            "grade": "moderate",
            "boundary": "Enterprise-scale use of an open KV cache layer with vLLM and SGLang, reported in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "LMCache: An Efficient KV Cache Layer for Enterprise-Scale LLM Inference",
                    "url": "https://consensus.app/papers/details/65b7eca34ea6591cb1acd95c7c7741cd/?utm_source=claude_desktop",
                    "authors": "Yuhan Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which extra check would catch the invented expense amounts?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-06",
            "claim": "When an instruction omits a required argument, models tend to invent a value and call the tool rather than ask the user",
            "grade": "moderate",
            "boundary": "2024 models on a benchmark built from real user instructions. Prompting the model to ask when needed improved the result",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Learning to Ask: When LLM Agents Meet Unclear Instruction",
                    "url": "https://consensus.app/papers/details/1eabd136edba5e72a22c51a0ac39abdb/?utm_source=claude_desktop",
                    "authors": "Wenxuan Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which extra run on the same claims would separate the two?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-58",
            "claim": "Most recent closed-weight API models show little or no format tax, and in open-weight models most of the loss comes from the format instruction in the prompt rather than from the decoder",
            "grade": "moderate",
            "boundary": "Six open-weight and four API models in 2026. Decoupling reasoning from formatting recovered most of the loss",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which extra tool would give the travel assistant an alternative to guessing a city?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-97",
            "claim": "Giving a model explicit actions to defer a tool call or ask for clarification reduced tool hallucinations and raised task reliability",
            "grade": "moderate",
            "boundary": "One 2024 study on open models with a dedicated benchmark. Agrees with `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Reducing Tool Hallucination via Reliability Alignment",
                    "url": "https://consensus.app/papers/details/fea634fc5cb15dc790bc72020a19201a/?utm_source=claude_desktop",
                    "authors": "Hong-Shen Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which feature of the app should get scripts first?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-131",
            "claim": "Letting a model act through executable code rather than JSON or text tool calls raised success by up to 20 percent",
            "grade": "moderate",
            "boundary": "17 LLMs on API-Bank and a new benchmark in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Executable Code Actions Elicit Better LLM Agents",
                    "url": "https://consensus.app/papers/details/0e0d58afcb985d3cafbe86f4ba6fbef6/?utm_source=claude_desktop",
                    "authors": "Xingyao Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which feature should gain most from a reasoning field before the answer?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-15",
            "claim": "Letting the model reason before it formats recovers most of the accuracy that structured output costs: a reasoning field before the answer field, a free draft before constrained decoding, or a second formatting pass",
            "grade": "strong",
            "boundary": "Five 2026 studies on open-weight and API models, including Claude Sonnet 4.6 and Opus 4.7. A required reasoning field raised schema-only accuracy by 15 to 24 points where there was headroom",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Structure Tax: How Structured Output affects LLMs Performance",
                    "url": "https://consensus.app/papers/details/23f9ab5cd0435092972186d797d2b9b5/?utm_source=claude_desktop",
                    "authors": "Vineet Kumar et al.",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Your Prompt Is Not the Only Prompt: How Much Do LLMs Weight Structured-Output Schema Descriptions?",
                    "url": "https://consensus.app/papers/details/b886fe4c6ef55bc5920690179216b883/?utm_source=claude_desktop",
                    "authors": "Sin-Ying Lin",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Capacity, Not Format: Rethinking Structured Reasoning Failures",
                    "url": "https://consensus.app/papers/details/3a59e70beb1c5d29863e3a0f860e3005/?utm_source=claude_desktop",
                    "authors": "Heng Fan",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "The Hidden Cost of Structured Generation in LLMs: Draft-Conditioned Constrained Decoding",
                    "url": "https://consensus.app/papers/details/6c80301daed95497bbf043c43ee9555f/?utm_source=claude_desktop",
                    "authors": "A. Reddy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which figure should the company compare instead, so that its choice stays right with new versions?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-109",
            "claim": "A large model that answers in few tokens can finish sooner than a small model that answers at length, with comparable accuracy",
            "grade": "moderate",
            "boundary": "One 2026 study of vision-language models on simulated and real benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Rethinking Model Efficiency: Multi-Agent Inference with Large Models",
                    "url": "https://consensus.app/papers/details/8e105216345e56c294a411193312478e/?utm_source=claude_desktop",
                    "authors": "Si-Xun Dong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which figure should you ask both hosting companies for next?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-68",
            "claim": "Time to first token on a public serving system was often driven by queuing rather than prompt processing, and 8B and 70B models showed nearly the same user-perceived latency",
            "grade": "moderate",
            "boundary": "A five-month trace of 337,000 requests to Apertus models, 2025 to 2026. One open model family on one public deployment",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Where the Time Goes: Analysis of a Public LLM Serving System",
                    "url": "https://consensus.app/papers/details/ecd8977d4aa25c07bf72532a4f0df1ac/?utm_source=claude_desktop",
                    "authors": "Ehsan Yousefzadeh-Asl-Miandoab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which flight searches should still go through the model?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-12",
            "claim": "LLM function calling on local 7B and 8B models added 200 to 800 ms per request, 100 to 1,600 times the latency of deterministic code, while keeping 100 percent schema adherence at temperature 0",
            "grade": "moderate",
            "boundary": "One controlled 2026 study on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B. The codebase shrank by about a third, so the cost is latency, not correctness",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "An Empirical Evaluation of LLM Function Calling in Enterprise Backend Systems: Latency, Reliability, and Development Trade-offs",
                    "url": "https://consensus.app/papers/details/6832571fe69954498d55cdb26ac78854/?utm_source=claude_desktop",
                    "authors": "M. A. Ala'anzy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which format rule keeps price lists cheap and orders accepted?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-55",
            "claim": "JSON is not always the most efficient output format: CSV and TSV did well on flat tabular extraction, while validated or constrained JSON suited tasks that need schema compliance",
            "grade": "moderate",
            "boundary": "One 2026 study on local open models and commercial lightweight models, measuring correctness, latency and tokens",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Research on Structured Output of Large Language Models Based on Dual-Dimensional Testing",
                    "url": "https://consensus.app/papers/details/53a4c56247b45c69bae682b35d66b5d9/?utm_source=claude_desktop",
                    "authors": "Chao Zhang",
                    "year": 2026
                }
            ]
        }
    ],
    "Which format rules should go first?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-14",
            "claim": "Requiring JSON or XML output lowered reasoning accuracy, and stricter format constraints lowered it more",
            "grade": "moderate",
            "boundary": "2024 models of the GPT-3.5, Claude 3 and Gemini 1.5 generation, and open-weight models in 2026. Later work traces most of the cost to schema design and model capacity, see `-15` and `-16`",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Let Me Speak Freely? A Study On The Impact Of Format Restrictions On Large Language Model Performance.",
                    "url": "https://consensus.app/papers/details/cbd57e5c99845024b43f2ab0dfd3439a/?utm_source=claude_desktop",
                    "authors": "Zhi Rui Tam et al.",
                    "year": 2024
                },
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which format uses fewer tokens for each correct meal plan?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-59",
            "claim": "Plain JSON generation was more accurate than constrained-decoding JSON, which used the fewest tokens",
            "grade": "moderate",
            "boundary": "One 2026 benchmark on several open models, with significant degradation for some models under constraint",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Token-Oriented Object Notation vs JSON: A Benchmark of Plain and Constrained Decoding Generation",
                    "url": "https://consensus.app/papers/details/b6fd8cd92abc5701baed61ebbbfd1e96/?utm_source=claude_desktop",
                    "authors": "I. Matveev",
                    "year": 2026
                }
            ]
        }
    ],
    "Which idea of yours turned out to be wrong?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-63",
            "claim": "Routing on the reasoning strategy as well as the model matched or beat the best single model while cutting tokens and API cost by up to 60 percent",
            "grade": "moderate",
            "boundary": "One 2025 study on reasoning benchmarks, published at the Web Conference 2026",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Adaptive Model and Strategy Routing for Cost-Efficient LLM Services",
                    "url": "https://consensus.app/papers/details/23c8cfd6347757c39a5156aa9d8e81d6/?utm_source=claude_desktop",
                    "authors": "Zhi-Hong Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which job fits batch requests?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-123",
            "claim": "Offline LLM work such as log summarization and bulk translation used up to 30 percent of production GPUs, and serving it as throughput-oriented batch work gave up to 3.9 times better output cost-efficiency",
            "grade": "moderate",
            "boundary": "1.5 million production tasks and 23 billion requests across text and multimodal models, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Batched in Back: Characterizing and Optimizing Offline LLM Inference in Production with ACDC",
                    "url": "https://consensus.app/papers/details/f6c1bfe89a2254af8e052ed7301247ab/?utm_source=claude_desktop",
                    "authors": "Le-Ping Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which job is the safest one to move first?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-32",
            "claim": "Reasoning models spend far more tokens on easy problems without an accuracy gain: about 18 times the tokens on basic math, and GPT-5 and o-series models gained nothing from low to high reasoning effort",
            "grade": "strong",
            "boundary": "53 models in one 2025 study, 33 in another, and o1-mini against o3-mini in a third. Hard problems still benefit, so the claim is about easy tasks",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Do LLMs Overthink Basic Math Reasoning? Benchmarking the Accuracy-Efficiency Tradeoff in Language Models",
                    "url": "https://consensus.app/papers/details/234cab4a4f82528c97e5ef1a730cc3a3/?utm_source=claude_desktop",
                    "authors": "Gaurav Srivastava et al.",
                    "year": 2025
                },
                {
                    "n": 44,
                    "title": "OptimalThinkingBench: Evaluating Over and Underthinking in LLMs",
                    "url": "https://consensus.app/papers/details/95498c1dfb835f3a9516c7b4360f267a/?utm_source=claude_desktop",
                    "authors": "Pranjal Aggarwal et al.",
                    "year": 2025
                },
                {
                    "n": 45,
                    "title": "The relationship between reasoning and performance in large language models—o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which job's quality needs the closer watch after this change?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-50",
            "claim": "Constrained decoding helped base models and degraded instruction-tuned models on generation tasks, while classification tasks stayed stable",
            "grade": "moderate",
            "boundary": "11 models across several benchmarks in 2025. Constrained models gained more from added few-shot examples than unconstrained ones",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "The Hidden Cost of Structure: How Constrained Decoding Affects Language Model Performance",
                    "url": "https://consensus.app/papers/details/35a57311c4e65b379c95c6f320e1b862/?utm_source=claude_desktop",
                    "authors": "Maximilian Schall et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which kind of stored text will never match anything in a later request?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-117",
            "claim": "Parts of a prompt differ by up to 756 times in how often they are reused from a prefix cache: system prompts, user queries, tool outputs, responses and reasoning each behave differently. Eviction policies with fixed parameters can degrade by up to 2.7 times when the workload does not match them",
            "grade": "moderate",
            "boundary": "One 2026 study across heterogeneous serving workloads with open models. The abstract gives no metric for the 2.7 times",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Not All Tokens Are Worth Caching: Learning Semantic-Aware Eviction for LLM Prefix Caches",
                    "url": "https://consensus.app/papers/details/9ce3c2426c0356119745c72f01d0380b/?utm_source=claude_desktop",
                    "authors": "Shao-Ke Fang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which languages should the order assistant use?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-95",
            "claim": "In non-English conversations, tool calls fail even after the right intent and tool are chosen, mostly because the model writes parameter values in the user's language",
            "grade": "moderate",
            "boundary": "One 2026 benchmark in Chinese, Hindi and Igbo. Inference-time fixes reduced the errors and none reached English-level results",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Lost in Execution: On the Multilingual Robustness of Tool Calling in Large Language Models",
                    "url": "https://consensus.app/papers/details/b454a757c7225545a8095ea578b14c34/?utm_source=claude_desktop",
                    "authors": "Zheng Luo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which limit does the invoice reader hit?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-41",
            "claim": "Rate limiting was the most damaging injected fault for tool-using agents, and LLM workloads make retries and rate limiting more disruptive at the API gateway than conventional workloads do",
            "grade": "moderate",
            "boundary": "Gemini 2.0 Flash and GPT-4o over 1,280 episodes in 2026, plus one 2026 enterprise gateway study",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions",
                    "url": "https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop",
                    "authors": "Aayush Gupta",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "Large Language Models as a Stress Test for Enterprise API Gateways",
                    "url": "https://consensus.app/papers/details/27bda4bd5882568f9dfbbea761f3f5e1/?utm_source=claude_desktop",
                    "authors": "Zi-Xin Wang",
                    "year": 2026
                }
            ]
        }
    ],
    "Which line would you add to the courier assistant's instructions to stop this habit?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-06",
            "claim": "When an instruction omits a required argument, models tend to invent a value and call the tool rather than ask the user",
            "grade": "moderate",
            "boundary": "2024 models on a benchmark built from real user instructions. Prompting the model to ask when needed improved the result",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Learning to Ask: When LLM Agents Meet Unclear Instruction",
                    "url": "https://consensus.app/papers/details/1eabd136edba5e72a22c51a0ac39abdb/?utm_source=claude_desktop",
                    "authors": "Wenxuan Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which lookup can't start until another one has finished?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-124",
            "claim": "Running independent function calls in parallel rather than one after another cut latency by up to 3.7 times and cost by up to 6.7 times, with accuracy up by about 9 percent",
            "grade": "moderate",
            "boundary": "One 2023 study against ReAct on open and closed models",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "An LLM Compiler for Parallel Function Calling",
                    "url": "https://consensus.app/papers/details/39d56657a5b65859927dc608b78b989b/?utm_source=claude_desktop",
                    "authors": "Sehoon Kim et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which measure counts both a dropped request and a late last word against the host?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-70",
            "claim": "Standard serving metrics can improve while the user experience gets worse: delaying some tokens can raise SLO attainment, and abandoning requests can raise system throughput figures",
            "grade": "moderate",
            "boundary": "One 2024 analysis across several open LLM serving systems and workloads",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Revisiting Service Level Objectives and System Level Metrics in Large Language Model Serving",
                    "url": "https://consensus.app/papers/details/836adbd7216a5301b45e50941027ed43/?utm_source=claude_desktop",
                    "authors": "Zhi-Bin Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which mistake did the support bot make?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-07",
            "claim": "Models with similar aggregate tool-use scores fail in different ways: skipping a needed tool, ignoring its result, inventing output, or calling a tool when none is needed",
            "grade": "moderate",
            "boundary": "19 models in 2026. The best reached 86.33 percent clean tool use, and Llama-3.1 models called tools on control tasks that needed none",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "ToolFailBench: Diagnosing Tool-Use Failures in LLM Agents",
                    "url": "https://consensus.app/papers/details/4f49d767fb1755a392df6dcbdb8832f9/?utm_source=claude_desktop",
                    "authors": "Harsh Soni",
                    "year": 2026
                }
            ]
        }
    ],
    "Which mistake will the puzzle app's team make?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-63",
            "claim": "Routing on the reasoning strategy as well as the model matched or beat the best single model while cutting tokens and API cost by up to 60 percent",
            "grade": "moderate",
            "boundary": "One 2025 study on reasoning benchmarks, published at the Web Conference 2026",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Adaptive Model and Strategy Routing for Cost-Efficient LLM Services",
                    "url": "https://consensus.app/papers/details/23c8cfd6347757c39a5156aa9d8e81d6/?utm_source=claude_desktop",
                    "authors": "Zhi-Hong Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which model could turn out to read the most names correctly?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-79",
            "claim": "Within one model family, the next larger model sometimes gave no gain or did worse on a task, so the size step must be tested rather than assumed",
            "grade": "moderate",
            "boundary": "26 open models on knowledge-graph engineering tasks in 2025. The effects were local, and size scaling held in general",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "How do Scaling Laws Apply to Knowledge Graph Engineering Tasks? The Impact of Model Size on Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/df663a765f135d0680d550776ce1caca/?utm_source=claude_desktop",
                    "authors": "Desiree Heim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which model does the library need for its letters?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-76",
            "claim": "Smaller open models such as Gemma-3 and Phi-4 gave strong, reliable results on most everyday occupational tasks, while GPT-4o led at a much higher cost",
            "grade": "moderate",
            "boundary": "Eleven proprietary and open-weight models on ten tasks in 2025, judged by an LLM-based evaluation. Conceptual tasks challenged most models",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Sustainability via LLM Right-sizing",
                    "url": "https://consensus.app/papers/details/8662a804147755ebb123801ca625a21d/?utm_source=claude_desktop",
                    "authors": "Jennifer Haase et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which model finishes the photo answer first?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-109",
            "claim": "A large model that answers in few tokens can finish sooner than a small model that answers at length, with comparable accuracy",
            "grade": "moderate",
            "boundary": "One 2026 study of vision-language models on simulated and real benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Rethinking Model Efficiency: Multi-Agent Inference with Large Models",
                    "url": "https://consensus.app/papers/details/8e105216345e56c294a411193312478e/?utm_source=claude_desktop",
                    "authors": "Si-Xun Dong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which model fits the travel product with these partner feeds, and why?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-10",
            "claim": "Perturbed or unreliable tool output is the dominant failure point for tool-calling agents, and good performance with clean tools does not predict recovery from recoverable tool failures",
            "grade": "moderate",
            "boundary": "Two 2026 benchmarks, seven models in one. Recovery hints helped more than extra inference budget",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "ToolRobustBench: Stage-Wise Perturbation Evaluation and Failure Diagnosis for Tool-Calling Agents",
                    "url": "https://consensus.app/papers/details/821d89ab7f8d5af2a99fbfc27d409852/?utm_source=claude_desktop",
                    "authors": "YiShan Zheng et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "Beyond Function Calling: Benchmarking Tool-Using Agents under Tool-Environment Unreliability",
                    "url": "https://consensus.app/papers/details/d402536b68e0515a806f242d223cb40f/?utm_source=claude_desktop",
                    "authors": "Yang Tian et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which model should finish the spam check first?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-109",
            "claim": "A large model that answers in few tokens can finish sooner than a small model that answers at length, with comparable accuracy",
            "grade": "moderate",
            "boundary": "One 2026 study of vision-language models on simulated and real benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Rethinking Model Efficiency: Multi-Agent Inference with Large Models",
                    "url": "https://consensus.app/papers/details/8e105216345e56c294a411193312478e/?utm_source=claude_desktop",
                    "authors": "Si-Xun Dong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which model should read the lab reports?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-17",
            "claim": "The effect of structured output is model-specific and can reverse between models on one task: it raised Gemini 2.5 Pro from 53 to 66 percent all-correct and cut GPT-5-Thinking from 76 to 53 percent",
            "grade": "moderate",
            "boundary": "100 radiology cases, plus a 22,140-run factorial study where o3-mini improved under structure and the GPT-4o family degraded",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Influence of structured output constraints on GPT-5-Thinking, Gemini 2.5 Pro, and open-weight LLMs for radiology protocol selection",
                    "url": "https://consensus.app/papers/details/1da01904be6a5215aec90f9531cfcbb8/?utm_source=claude_desktop",
                    "authors": "M. Bahaaeldin et al.",
                    "year": 2026
                },
                {
                    "n": 26,
                    "title": "Compound Prompt Constraints in LLM Code Generation: A Factorial Study of Format, Persona, and Urgency",
                    "url": "https://consensus.app/papers/details/5aca4483b99f56609cc0a06c02011244/?utm_source=claude_desktop",
                    "authors": "Shrenik Jadhav et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which model would you choose for the taxi app, and why?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-07",
            "claim": "Models with similar aggregate tool-use scores fail in different ways: skipping a needed tool, ignoring its result, inventing output, or calling a tool when none is needed",
            "grade": "moderate",
            "boundary": "19 models in 2026. The best reached 86.33 percent clean tool use, and Llama-3.1 models called tools on control tasks that needed none",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "ToolFailBench: Diagnosing Tool-Use Failures in LLM Agents",
                    "url": "https://consensus.app/papers/details/4f49d767fb1755a392df6dcbdb8832f9/?utm_source=claude_desktop",
                    "authors": "Harsh Soni",
                    "year": 2026
                }
            ]
        }
    ],
    "Which Monday change could have shifted the severity ratings?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-21",
            "claim": "Schema field descriptions act as a second instruction channel: when they conflicted with the prompt, accuracy fell by 5 to 45 points, Claude Haiku 4.5 from 52.5 to 7 percent",
            "grade": "moderate",
            "boundary": "One 2026 study, ten configurations from two vendors including GPT-4.1, GPT-5.4 and GPT-5.5",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Your Prompt Is Not the Only Prompt: How Much Do LLMs Weight Structured-Output Schema Descriptions?",
                    "url": "https://consensus.app/papers/details/b886fe4c6ef55bc5920690179216b883/?utm_source=claude_desktop",
                    "authors": "Sin-Ying Lin",
                    "year": 2026
                }
            ]
        }
    ],
    "Which new feature makes that 99 percent the riskiest guess?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-57",
            "claim": "Format-following success varies widely by output shape: lists and composite objects failed most, with success from 0 to 100 percent across tasks",
            "grade": "moderate",
            "boundary": "Gemini 1.5 Pro and a 4-bit Llama 3 8B in 2024, 82.55 percent on average over 24 experiments",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "StructuredRAG: JSON Response Formatting with Large Language Models",
                    "url": "https://consensus.app/papers/details/249b875153365e7581af57cf9cac82a3/?utm_source=claude_desktop",
                    "authors": "C. Shorten et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which new instruction stops the router's bill from following the budget?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-61",
            "claim": "As the cost budget grows, learned routers default to the most expensive model even when a cheaper one already suffices",
            "grade": "moderate",
            "boundary": "One 2026 study on RouterBench, unimodal and multimodal. A ranking-based router cut cost about 17 percent at GPT-4-level quality",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "When Routing Collapses: On the Degenerate Convergence of LLM Routers",
                    "url": "https://consensus.app/papers/details/da6fa589e0af5c5790074b8ecf2b53a8/?utm_source=claude_desktop",
                    "authors": "Guannan Lai et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which new order gets you the lower price on the instructions?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-36",
            "claim": "Where the cache boundary sits matters: putting dynamic content at the end of the system prompt and excluding dynamic tool results gave more consistent savings than caching the full context, which could increase latency",
            "grade": "moderate",
            "boundary": "One 2026 study across three providers, with provider-specific differences",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Don't Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks",
                    "url": "https://consensus.app/papers/details/29aa5eb8e4a551bfbd9ea97da62ae385/?utm_source=claude_desktop",
                    "authors": "Elias Lumer et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which new problem will this change bring to the market reports?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-73",
            "claim": "In a pipeline of several models, streaming each stage's partial output into the next cut time to first token by up to 93 percent with quality kept",
            "grade": "moderate",
            "boundary": "One 2025 study on Mixture-of-Agents style inference",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Staircase Streaming for Low-Latency Multi-Agent Inference",
                    "url": "https://consensus.app/papers/details/e2a85cf1225f554ab30f9d9f4f57fa3c/?utm_source=claude_desktop",
                    "authors": "Junlin Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which new tests would cover the most of last year's bugs?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-49",
            "claim": "37.3 percent of 3.8K reported bugs in Claude Code, Codex CLI and Gemini CLI stem from API, integration or configuration errors",
            "grade": "moderate",
            "boundary": "One 2026 study of public GitHub issues. API errors were the most common symptom at 18.3 percent",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Engineering Pitfalls in AI Coding Tools: An Empirical Study of Bugs in Claude Code, Codex, and Gemini CLI",
                    "url": "https://consensus.app/papers/details/0020add312c5549c935ef34b758b66a9/?utm_source=claude_desktop",
                    "authors": "Ruixin Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number is missing before other teams copy the invoice switch?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-59",
            "claim": "Plain JSON generation was more accurate than constrained-decoding JSON, which used the fewest tokens",
            "grade": "moderate",
            "boundary": "One 2026 benchmark on several open models, with significant degradation for some models under constraint",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Token-Oriented Object Notation vs JSON: A Benchmark of Plain and Constrained Decoding Generation",
                    "url": "https://consensus.app/papers/details/b6fd8cd92abc5701baed61ebbbfd1e96/?utm_source=claude_desktop",
                    "authors": "I. Matveev",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number on the wedding planner's dashboard would have shown this decline as it happened?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-05",
            "claim": "Success falls as dependent API calls chain, from 93 percent on single subtasks to 74 percent on clean 20-call chains, and repeated-run reliability separates models by 44 points where best-of-five separates them by 7",
            "grade": "moderate",
            "boundary": "19 frontier and open-weight models in 2026. Chain success sat 33 points above the product of subtask rates, so errors are not independent",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "APIFlow-Bench: Measuring Whether Agents Survive Long, Dependent API Workflows",
                    "url": "https://consensus.app/papers/details/9fe4c35dd8705992869be157eff85649/?utm_source=claude_desktop",
                    "authors": "Zelin Wan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number shows that the car rental bot asks too often?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-97",
            "claim": "Giving a model explicit actions to defer a tool call or ask for clarification reduced tool hallucinations and raised task reliability",
            "grade": "moderate",
            "boundary": "One 2024 study on open models with a dedicated benchmark. Agrees with `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Reducing Tool Hallucination via Reliability Alignment",
                    "url": "https://consensus.app/papers/details/fea634fc5cb15dc790bc72020a19201a/?utm_source=claude_desktop",
                    "authors": "Hong-Shen Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which of these dates should your code send back to the customer as a question?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-09",
            "claim": "Frontier models frequently break format rules written into a tool parameter description, such as an ISO date format, even when the argument is otherwise right",
            "grade": "moderate",
            "boundary": "One 2025 benchmark of 750 cases, on models including GPT-5 and Claude 4.1 Opus",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Instruction-Following Evaluation in Function Calling for Large Language Models",
                    "url": "https://consensus.app/papers/details/07cbef01cd2c5fc49b0916a083a4eba4/?utm_source=claude_desktop",
                    "authors": "Nikolai Skripko",
                    "year": 2025
                }
            ]
        }
    ],
    "Which of these two requests probably takes longer?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-108",
            "claim": "The time of a call is driven by the number of tokens generated rather than the number read, and longer reasoning chains raise latency linearly",
            "grade": "moderate",
            "boundary": "A 2022 study of nine public models, a 2025 study on Qwen2.5-14B and a 2026 analysis of vision-language decoders",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "LLMEffiChecker: Understanding and Testing Efficiency Degradation of Large Language Models",
                    "url": "https://consensus.app/papers/details/a293367543a95b71a8d3db2755d90db8/?utm_source=claude_desktop",
                    "authors": "Xiao-Ning Feng et al.",
                    "year": 2022
                },
                {
                    "n": 114,
                    "title": "TokenSkip: Controllable Chain-of-Thought Compression in LLMs",
                    "url": "https://consensus.app/papers/details/019024f618ec516ea0a3bee995e85d1f/?utm_source=claude_desktop",
                    "authors": "He-Ming Xia et al.",
                    "year": 2025
                },
                {
                    "n": 115,
                    "title": "Rethinking Model Efficiency: Multi-Agent Inference with Large Models",
                    "url": "https://consensus.app/papers/details/8e105216345e56c294a411193312478e/?utm_source=claude_desktop",
                    "authors": "Si-Xun Dong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which output repeats the least text for the 500 products?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-55",
            "claim": "JSON is not always the most efficient output format: CSV and TSV did well on flat tabular extraction, while validated or constrained JSON suited tasks that need schema compliance",
            "grade": "moderate",
            "boundary": "One 2026 study on local open models and commercial lightweight models, measuring correctness, latency and tokens",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Research on Structured Output of Large Language Models Based on Dual-Dimensional Testing",
                    "url": "https://consensus.app/papers/details/53a4c56247b45c69bae682b35d66b5d9/?utm_source=claude_desktop",
                    "authors": "Chao Zhang",
                    "year": 2026
                }
            ]
        }
    ],
    "Which page order gets the most reuse for the travel bot?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-119",
            "claim": "Exact-prefix caching misses content that repeats after a different prefix: on a retrieval-style workload it reached a 3.3 percent token hit rate where segment reuse reached 63.9 percent, and reusing such chunks with selective recomputation cut time to first token 2.2 to 3.3 times",
            "grade": "moderate",
            "boundary": "A 2026 vLLM testbed and a 2024 study on six open models. Cross-document reasoning suffered under naive segment reuse",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "KV-Repurpose: A Testbed for Evaluating Non-Prefix KV-Cache Reuse",
                    "url": "https://consensus.app/papers/details/e4c8ee7fb5da57e9a28a085f01de1ef1/?utm_source=claude_desktop",
                    "authors": "Taiga Ikeda et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "CacheBlend: Fast Large Language Model Serving for RAG with Cached Knowledge Fusion",
                    "url": "https://consensus.app/papers/details/1ee2e7f16d0b50e7b8d4b212863fcb30/?utm_source=claude_desktop",
                    "authors": "Jia-Yi Yao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which part of this setup let the wrong answers through?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-31",
            "claim": "A router or cascade is only as good as the quality estimate that decides when to escalate, and raw model confidence is miscalibrated for that purpose",
            "grade": "moderate",
            "boundary": "One 2024 theoretical and empirical analysis names the estimator as the critical factor. Two 2026 studies replace raw confidence with calibrated scores on open models",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "UCCI: Calibrated Uncertainty for Cost-Optimal LLM Cascade Routing",
                    "url": "https://consensus.app/papers/details/4225293604605788bcc5bfcb57a31e95/?utm_source=claude_desktop",
                    "authors": "Varun Kotte",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "A Unified Approach to Routing and Cascading for LLMs",
                    "url": "https://consensus.app/papers/details/a2db570f3cce5fedb139a619a780512a/?utm_source=claude_desktop",
                    "authors": "Jasper Dekoninck et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Conformal Cascade: Distribution-Free Accuracy Guarantees for Multi-Tier LLM Inference",
                    "url": "https://consensus.app/papers/details/f4d15b76e7b653fb81e9950478af1e8e/?utm_source=claude_desktop",
                    "authors": "Yi-Fan Dou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which part of this weather call needs fixing?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-95",
            "claim": "In non-English conversations, tool calls fail even after the right intent and tool are chosen, mostly because the model writes parameter values in the user's language",
            "grade": "moderate",
            "boundary": "One 2026 benchmark in Chinese, Hindi and Igbo. Inference-time fixes reduced the errors and none reached English-level results",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Lost in Execution: On the Multilingual Robustness of Tool Calling in Large Language Models",
                    "url": "https://consensus.app/papers/details/b454a757c7225545a8095ea578b14c34/?utm_source=claude_desktop",
                    "authors": "Zheng Luo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which part should you improve first to fix those wrong calls?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-02",
            "claim": "Retrieving a short list of relevant tools before the call cuts tool-description tokens by half or more and raises selection accuracy",
            "grade": "strong",
            "boundary": "Four 2025 and 2026 studies on MCP-style tool catalogs of 100 tools or more. The retriever becomes the new bottleneck when it misses the right tool",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "RAG-MCP: Mitigating Prompt Bloat in LLM Tool Selection via Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/4b802b3e07195fddbea8438a18d45a47/?utm_source=claude_desktop",
                    "authors": "Tiantian Gan et al.",
                    "year": 2025
                },
                {
                    "n": 4,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Semantic Tool Discovery for Large Language Models: A Vector-Based Approach to MCP Tool Selection",
                    "url": "https://consensus.app/papers/details/d80040b8d7e053138e7f0388e14c638d/?utm_source=claude_desktop",
                    "authors": "Sarat Mudunuri et al.",
                    "year": 2026
                },
                {
                    "n": 6,
                    "title": "Hi‐RAG: A Hierarchical Retrieval‐Augmented Generation Framework for Scalable and Generalisable Tool Selection in Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/56b66b5334105705b0a7da10baf239d8/?utm_source=claude_desktop",
                    "authors": "Wei Tian et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which payroll assistant can the team plan its weekly work around, and why?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-05",
            "claim": "Success falls as dependent API calls chain, from 93 percent on single subtasks to 74 percent on clean 20-call chains, and repeated-run reliability separates models by 44 points where best-of-five separates them by 7",
            "grade": "moderate",
            "boundary": "19 frontier and open-weight models in 2026. Chain success sat 33 points above the product of subtask rates, so errors are not independent",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "APIFlow-Bench: Measuring Whether Agents Survive Long, Dependent API Workflows",
                    "url": "https://consensus.app/papers/details/9fe4c35dd8705992869be157eff85649/?utm_source=claude_desktop",
                    "authors": "Zelin Wan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which plan finds the right replacement for each feature?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-79",
            "claim": "Within one model family, the next larger model sometimes gave no gain or did worse on a task, so the size step must be tested rather than assumed",
            "grade": "moderate",
            "boundary": "26 open models on knowledge-graph engineering tasks in 2025. The effects were local, and size scaling held in general",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "How do Scaling Laws Apply to Knowledge Graph Engineering Tasks? The Impact of Model Size on Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/df663a765f135d0680d550776ce1caca/?utm_source=claude_desktop",
                    "authors": "Desiree Heim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which plan for the two prompts gets the most right answers?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-112",
            "claim": "Under a strict output-length budget, the best model size and prompt style differ from the best choice without a budget",
            "grade": "moderate",
            "boundary": "About 30 LLMs on common reasoning datasets in 2025, with token budgets mapped to device latency",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "An Empirical Study of LLM Reasoning Ability Under Strict Output Length Constraint",
                    "url": "https://consensus.app/papers/details/7b4a5db59b21537c814b828cf9ef4b8f/?utm_source=claude_desktop",
                    "authors": "Yi Sun et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which plan gets more reuse from the provider?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-116",
            "claim": "Truncating the context, a technique widely used in industry, can cut the prefix cache hit ratio by half",
            "grade": "moderate",
            "boundary": "Enterprise-scale use of an open KV cache layer with vLLM and SGLang, reported in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "LMCache: An Efficient KV Cache Layer for Enterprise-Scale LLM Inference",
                    "url": "https://consensus.app/papers/details/65b7eca34ea6591cb1acd95c7c7741cd/?utm_source=claude_desktop",
                    "authors": "Yuhan Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which plan gets the approved answers to more customers?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-88",
            "claim": "Verifying near-miss cache candidates with an LLM judge off the critical path served curated answers to 2.4 to 3.9 times more requests with no added latency",
            "grade": "moderate",
            "boundary": "One 2026 trace-driven simulation on conversational and search traffic",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Asynchronous Verified Semantic Caching for Tiered LLM Architectures",
                    "url": "https://consensus.app/papers/details/94479ad684eb574dbf3ae38e43cf88bb/?utm_source=claude_desktop",
                    "authors": "Asmita Singh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which price instructions does the model get?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-21",
            "claim": "Schema field descriptions act as a second instruction channel: when they conflicted with the prompt, accuracy fell by 5 to 45 points, Claude Haiku 4.5 from 52.5 to 7 percent",
            "grade": "moderate",
            "boundary": "One 2026 study, ten configurations from two vendors including GPT-4.1, GPT-5.4 and GPT-5.5",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Your Prompt Is Not the Only Prompt: How Much Do LLMs Weight Structured-Output Schema Descriptions?",
                    "url": "https://consensus.app/papers/details/b886fe4c6ef55bc5920690179216b883/?utm_source=claude_desktop",
                    "authors": "Sin-Ying Lin",
                    "year": 2026
                }
            ]
        }
    ],
    "Which problem could grow without showing on this dashboard?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-31",
            "claim": "A router or cascade is only as good as the quality estimate that decides when to escalate, and raw model confidence is miscalibrated for that purpose",
            "grade": "moderate",
            "boundary": "One 2024 theoretical and empirical analysis names the estimator as the critical factor. Two 2026 studies replace raw confidence with calibrated scores on open models",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "UCCI: Calibrated Uncertainty for Cost-Optimal LLM Cascade Routing",
                    "url": "https://consensus.app/papers/details/4225293604605788bcc5bfcb57a31e95/?utm_source=claude_desktop",
                    "authors": "Varun Kotte",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "A Unified Approach to Routing and Cascading for LLMs",
                    "url": "https://consensus.app/papers/details/a2db570f3cce5fedb139a619a780512a/?utm_source=claude_desktop",
                    "authors": "Jasper Dekoninck et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Conformal Cascade: Distribution-Free Accuracy Guarantees for Multi-Tier LLM Inference",
                    "url": "https://consensus.app/papers/details/f4d15b76e7b653fb81e9950478af1e8e/?utm_source=claude_desktop",
                    "authors": "Yi-Fan Dou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which problem could still be hidden behind these two averages?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-76",
            "claim": "Smaller open models such as Gemma-3 and Phi-4 gave strong, reliable results on most everyday occupational tasks, while GPT-4o led at a much higher cost",
            "grade": "moderate",
            "boundary": "Eleven proprietary and open-weight models on ten tasks in 2025, judged by an LLM-based evaluation. Conceptual tasks challenged most models",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Sustainability via LLM Right-sizing",
                    "url": "https://consensus.app/papers/details/8662a804147755ebb123801ca625a21d/?utm_source=claude_desktop",
                    "authors": "Jennifer Haase et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which problem did the \"Checking your dates\" message leave in place?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-28",
            "claim": "Visible feedback during the wait, such as a typing indicator or conversational fillers, reduces perceived latency and its harm to satisfaction",
            "grade": "strong",
            "boundary": "Three 2024 and 2025 studies of LLM-powered chatbots and agents. In one, latency above 4 seconds degraded the experience without fillers",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "From Seconds to Sentiments: Differential Effects of Chatbot Response Latency on Customer Evaluations",
                    "url": "https://consensus.app/papers/details/18cdbe87ea2a5f3b8ba82abbb9c11f2c/?utm_source=claude_desktop",
                    "authors": "Kaeun Kim et al.",
                    "year": 2025
                },
                {
                    "n": 32,
                    "title": "Mitigating Response Delays in Free-Form Conversations with LLM-powered Intelligent Virtual Agents",
                    "url": "https://consensus.app/papers/details/b43d7ecde43d59b79778c4bfb14e834d/?utm_source=claude_desktop",
                    "authors": "Mykola Maslych et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "Investigating the Impact of Multimodal Feedback on User-Perceived Latency and Immersion with LLM-Powered Embodied Conversational Agents in Virtual Reality",
                    "url": "https://consensus.app/papers/details/ca7cc3226f2956f8b4f01898a44fc582/?utm_source=claude_desktop",
                    "authors": "Morad Elfleet et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which problem would reusing answers leave in place?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-86",
            "claim": "About 31 percent of the queries sent to LLM web services repeat an earlier query",
            "grade": "moderate",
            "boundary": "One 2024 user-centric caching study on ChatGPT-era services. The share depends on the workload",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "MeanCache: User-Centric Semantic Cache for Large Language Model Based Web Services",
                    "url": "https://consensus.app/papers/details/9f22d1b3895f5d068af2614ef00e4f7b/?utm_source=claude_desktop",
                    "authors": "authors not returned"
                }
            ]
        }
    ],
    "Which provider's outages can make your nightly job give up?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-46",
            "claim": "Public LLM service failures show weekly and monthly periodicity, with Claude failing more often and ChatGPT taking longer to recover",
            "grade": "moderate",
            "boundary": "Eight services from three providers, incident data up to 2024. Provider behavior will have changed since",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "An Empirical Characterization of Outages and Incidents in Public Services for Large Language Models",
                    "url": "https://consensus.app/papers/details/2388cb41c10557668316d5691ace1188/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Chu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which question gets more from a cache of saved answers?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-83",
            "claim": "Semantic cache hit rates vary by query category: high-repetition categories such as code reached 40 to 60 percent, while volatile or low-repetition categories reached 5 to 15 percent",
            "grade": "moderate",
            "boundary": "One 2025 analysis of heterogeneous LLM serving workloads. It also found one fixed threshold gave false hits in dense embedding regions and missed paraphrases in sparse ones",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Category-Aware Semantic Caching for Heterogeneous LLM Workloads",
                    "url": "https://consensus.app/papers/details/032752b7f2b6583a9d8c440cbf2b55c0/?utm_source=claude_desktop",
                    "authors": "Chen Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which reason behind the old decision should you check again first?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-129",
            "claim": "The overhead of constrained decoding depends on the engine: optimized grammar engines brought it near zero in end-to-end serving",
            "grade": "moderate",
            "boundary": "Two 2024 and 2025 engine studies, up to 100 times faster grammar execution and 40 percent lower time per output token. Contrast `-54`, measured with unoptimized local serving",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "XGrammar: Flexible and Efficient Structured Generation Engine for Large Language Models",
                    "url": "https://consensus.app/papers/details/c263e3a3232659dca7c519595dfa3bf0/?utm_source=claude_desktop",
                    "authors": "Yi-Xin Dong et al.",
                    "year": 2024
                },
                {
                    "n": 137,
                    "title": "Pre3: Enabling Deterministic Pushdown Automata for Faster Structured LLM Generation",
                    "url": "https://consensus.app/papers/details/c41eb05aa9db54e9b2c25e6483b39d82/?utm_source=claude_desktop",
                    "authors": "Jun-Yi Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which regular check would tell you if the router is overspending?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-61",
            "claim": "As the cost budget grows, learned routers default to the most expensive model even when a cheaper one already suffices",
            "grade": "moderate",
            "boundary": "One 2026 study on RouterBench, unimodal and multimodal. A ranking-based router cut cost about 17 percent at GPT-4-level quality",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "When Routing Collapses: On the Degenerate Convergence of LLM Routers",
                    "url": "https://consensus.app/papers/details/da6fa589e0af5c5790074b8ecf2b53a8/?utm_source=claude_desktop",
                    "authors": "Guannan Lai et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which reply format is likely to cost the least marking accuracy?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-14",
            "claim": "Requiring JSON or XML output lowered reasoning accuracy, and stricter format constraints lowered it more",
            "grade": "moderate",
            "boundary": "2024 models of the GPT-3.5, Claude 3 and Gemini 1.5 generation, and open-weight models in 2026. Later work traces most of the cost to schema design and model capacity, see `-15` and `-16`",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Let Me Speak Freely? A Study On The Impact Of Format Restrictions On Large Language Model Performance.",
                    "url": "https://consensus.app/papers/details/cbd57e5c99845024b43f2ab0dfd3439a/?utm_source=claude_desktop",
                    "authors": "Zhi Rui Tam et al.",
                    "year": 2024
                },
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which risk does the small size of his change hide?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-102",
            "claim": "Migrating off a retired model took a median of 6 added lines in prompt-only applications and nearly 700 in fine-tuned ones, and only 8 percent of migrations switched provider",
            "grade": "moderate",
            "boundary": "The same 2024 to 2026 GitHub study of OpenAI, Anthropic and Google retirements",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/e8d480b294f15b65a9f41ef1447ceb24/?utm_source=claude_desktop",
                    "authors": "Hyung-Ryeol Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "Which rule cuts the waste and protects the ten hard features?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-32",
            "claim": "Reasoning models spend far more tokens on easy problems without an accuracy gain: about 18 times the tokens on basic math, and GPT-5 and o-series models gained nothing from low to high reasoning effort",
            "grade": "strong",
            "boundary": "53 models in one 2025 study, 33 in another, and o1-mini against o3-mini in a third. Hard problems still benefit, so the claim is about easy tasks",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Do LLMs Overthink Basic Math Reasoning? Benchmarking the Accuracy-Efficiency Tradeoff in Language Models",
                    "url": "https://consensus.app/papers/details/234cab4a4f82528c97e5ef1a730cc3a3/?utm_source=claude_desktop",
                    "authors": "Gaurav Srivastava et al.",
                    "year": 2025
                },
                {
                    "n": 44,
                    "title": "OptimalThinkingBench: Evaluating Over and Underthinking in LLMs",
                    "url": "https://consensus.app/papers/details/95498c1dfb835f3a9516c7b4360f267a/?utm_source=claude_desktop",
                    "authors": "Pranjal Aggarwal et al.",
                    "year": 2025
                },
                {
                    "n": 45,
                    "title": "The relationship between reasoning and performance in large language models—o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-33",
            "claim": "A higher reasoning effort or a longer thinking budget buys a better answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. One 2026 study names it as the implicit assumption of the field, and finds diminishing returns and correct answers abandoned under extended reasoning",
            "role": "distractor",
            "sources": [
                {
                    "n": 43,
                    "title": "Do LLMs Overthink Basic Math Reasoning? Benchmarking the Accuracy-Efficiency Tradeoff in Language Models",
                    "url": "https://consensus.app/papers/details/234cab4a4f82528c97e5ef1a730cc3a3/?utm_source=claude_desktop",
                    "authors": "Gaurav Srivastava et al.",
                    "year": 2025
                },
                {
                    "n": 45,
                    "title": "The relationship between reasoning and performance in large language models—o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                },
                {
                    "n": 46,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which rule for new tools would have caught this fall before it reached users?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-01",
            "claim": "Tool-calling accuracy falls as more tools are offered at once: by 7 to 85 percent in long-context models, and tool selection fell to 13.62 percent when every MCP tool was shown against 43.13 percent with a retrieved shortlist",
            "grade": "strong",
            "boundary": "2025 and 2026 models. On Claude Sonnet 4.6 an adaptive short list gave 93.1 percent against 87.1 percent with a fixed list of five, so the length of the list matters as well as its content",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "LongFuncEval: Measuring the effectiveness of long context models for function calling",
                    "url": "https://consensus.app/papers/details/7065b46d479953eeb85434b51a014c27/?utm_source=claude_desktop",
                    "authors": "K. Kate et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "RAG-MCP: Mitigating Prompt Bloat in LLM Tool Selection via Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/4b802b3e07195fddbea8438a18d45a47/?utm_source=claude_desktop",
                    "authors": "Tiantian Gan et al.",
                    "year": 2025
                },
                {
                    "n": 3,
                    "title": "How Many Tools Should an LLM Agent See? A Chance-Corrected Answer",
                    "url": "https://consensus.app/papers/details/a44b9a4e92fe5aaea752e564e036d225/?utm_source=claude_desktop",
                    "authors": "Vyzantinos Repantis et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which rule keeps saving money as new jobs appear?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-123",
            "claim": "Offline LLM work such as log summarization and bulk translation used up to 30 percent of production GPUs, and serving it as throughput-oriented batch work gave up to 3.9 times better output cost-efficiency",
            "grade": "moderate",
            "boundary": "1.5 million production tasks and 23 billion requests across text and multimodal models, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Batched in Back: Characterizing and Optimizing Offline LLM Inference in Production with ACDC",
                    "url": "https://consensus.app/papers/details/f6c1bfe89a2254af8e052ed7301247ab/?utm_source=claude_desktop",
                    "authors": "Le-Ping Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which rule stops the old prices and keeps the other answers in use?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-84",
            "claim": "A semantic cache that ignores how fresh its source is serves stale answers when the underlying knowledge changes, and freshness-aware invalidation cut stale hits by over 92 percent",
            "grade": "moderate",
            "boundary": "Two 2026 studies of caches in front of retrieval-augmented systems, one on real web snapshots and one on a simulated enterprise FAQ",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Risk-Constrained Freshness-Aware Semantic Caching for Open-Web Retrieval-Augmented LLMs",
                    "url": "https://consensus.app/papers/details/1fcca3621c21550f8f05a693a6762339/?utm_source=claude_desktop",
                    "authors": "Muhammad Mansoor et al.",
                    "year": 2026
                },
                {
                    "n": 93,
                    "title": "CacheSense: Freshness-Aware Semantic Caching with Selective Invalidation for LLM-Serving Backends",
                    "url": "https://consensus.app/papers/details/bb7becbb06bb546abbc7d82d62ed9773/?utm_source=claude_desktop",
                    "authors": "Si-Yuan Dang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which rule would have stopped the home page from getting this slow?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-12",
            "claim": "LLM function calling on local 7B and 8B models added 200 to 800 ms per request, 100 to 1,600 times the latency of deterministic code, while keeping 100 percent schema adherence at temperature 0",
            "grade": "moderate",
            "boundary": "One controlled 2026 study on Mistral 7B, Llama 3.1 8B and Qwen 2.5 7B. The codebase shrank by about a third, so the cost is latency, not correctness",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "An Empirical Evaluation of LLM Function Calling in Enterprise Backend Systems: Latency, Reliability, and Development Trade-offs",
                    "url": "https://consensus.app/papers/details/6832571fe69954498d55cdb26ac78854/?utm_source=claude_desktop",
                    "authors": "M. A. Ala'anzy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which saved steps can you keep for the new house?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-121",
            "claim": "Reusing verified steps of a cached answer and regenerating only the failing parts cut mean latency from 2.13 to 0.67 seconds and raised checked correctness from 72.5 to 100 percent",
            "grade": "moderate",
            "boundary": "One 2026 CPU-only micro-benchmark on math and JSON variants, three seeds",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "StepCache: Step-Level Reuse with Lightweight Verification and Selective Patching for LLM Serving",
                    "url": "https://consensus.app/papers/details/8bf5391fc3aa5097b8cca27eaa57bbdb/?utm_source=claude_desktop",
                    "authors": "Azam Nouri",
                    "year": 2026
                }
            ]
        }
    ],
    "Which schema change gives the refund decisions the best chance to improve?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-15",
            "claim": "Letting the model reason before it formats recovers most of the accuracy that structured output costs: a reasoning field before the answer field, a free draft before constrained decoding, or a second formatting pass",
            "grade": "strong",
            "boundary": "Five 2026 studies on open-weight and API models, including Claude Sonnet 4.6 and Opus 4.7. A required reasoning field raised schema-only accuracy by 15 to 24 points where there was headroom",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Structure Tax: How Structured Output affects LLMs Performance",
                    "url": "https://consensus.app/papers/details/23f9ab5cd0435092972186d797d2b9b5/?utm_source=claude_desktop",
                    "authors": "Vineet Kumar et al.",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Your Prompt Is Not the Only Prompt: How Much Do LLMs Weight Structured-Output Schema Descriptions?",
                    "url": "https://consensus.app/papers/details/b886fe4c6ef55bc5920690179216b883/?utm_source=claude_desktop",
                    "authors": "Sin-Ying Lin",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Capacity, Not Format: Rethinking Structured Reasoning Failures",
                    "url": "https://consensus.app/papers/details/3a59e70beb1c5d29863e3a0f860e3005/?utm_source=claude_desktop",
                    "authors": "Heng Fan",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "The Hidden Cost of Structured Generation in LLMs: Draft-Conditioned Constrained Decoding",
                    "url": "https://consensus.app/papers/details/6c80301daed95497bbf043c43ee9555f/?utm_source=claude_desktop",
                    "authors": "A. Reddy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which scored answers should go on to the large model?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-31",
            "claim": "A router or cascade is only as good as the quality estimate that decides when to escalate, and raw model confidence is miscalibrated for that purpose",
            "grade": "moderate",
            "boundary": "One 2024 theoretical and empirical analysis names the estimator as the critical factor. Two 2026 studies replace raw confidence with calibrated scores on open models",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "UCCI: Calibrated Uncertainty for Cost-Optimal LLM Cascade Routing",
                    "url": "https://consensus.app/papers/details/4225293604605788bcc5bfcb57a31e95/?utm_source=claude_desktop",
                    "authors": "Varun Kotte",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "A Unified Approach to Routing and Cascading for LLMs",
                    "url": "https://consensus.app/papers/details/a2db570f3cce5fedb139a619a780512a/?utm_source=claude_desktop",
                    "authors": "Jasper Dekoninck et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Conformal Cascade: Distribution-Free Accuracy Guarantees for Multi-Tier LLM Inference",
                    "url": "https://consensus.app/papers/details/f4d15b76e7b653fb81e9950478af1e8e/?utm_source=claude_desktop",
                    "authors": "Yi-Fan Dou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which setup gives you readable JSON sooner on average?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-54",
            "claim": "Constrained decoding added 3.6 to 8.2 times the latency of unconstrained generation on 7B to 9B models",
            "grade": "moderate",
            "boundary": "One 2026 study with local serving. Provider-hosted structured output was not timed",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "When Correct Isn't Usable: Improving Structured Output Reliability in Small Language Models",
                    "url": "https://consensus.app/papers/details/c681b96f67fe5162ae4119ac060f025a/?utm_source=claude_desktop",
                    "authors": "C. Galeone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which setup reuses the most answers with the least added waiting?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-91",
            "claim": "On real-world human-to-LLM chat data, caches that ignore semantic connections leave hits and tokens unused, and a semantic design raised the hit ratio by 63 percent and token savings by 77 percent relative to GPTCache",
            "grade": "moderate",
            "boundary": "One 2024 study on real chat-service interaction data",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "SCALM: Towards Semantic Caching for Automated Chat Services with Large Language Models",
                    "url": "https://consensus.app/papers/details/bce4ca3e48db5ec49b14ba2e99ff7430/?utm_source=claude_desktop",
                    "authors": "Jiaxing Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which setup should get the most orders right?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-59",
            "claim": "Plain JSON generation was more accurate than constrained-decoding JSON, which used the fewest tokens",
            "grade": "moderate",
            "boundary": "One 2026 benchmark on several open models, with significant degradation for some models under constraint",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Token-Oriented Object Notation vs JSON: A Benchmark of Plain and Constrained Decoding Generation",
                    "url": "https://consensus.app/papers/details/b6fd8cd92abc5701baed61ebbbfd1e96/?utm_source=claude_desktop",
                    "authors": "I. Matveev",
                    "year": 2026
                }
            ]
        }
    ],
    "Which setup would get the most of the 1,000 cooking questions right?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-103",
            "claim": "A model upgrade with a better aggregate score still regresses individual items: upgrades with up to 7.3 points of gain held up to 8.3 percent of items that reliably got worse",
            "grade": "moderate",
            "boundary": "Three GPT-5.4 to GPT-5.6 upgrades on 900 items queried 50 times each in 2026, and negative flips between Llama 1 and Llama 2 base models in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "What Aggregate Scores Miss: Measuring Item-Level Regressions in Commercial LLM API Migrations",
                    "url": "https://consensus.app/papers/details/961d2490743f57faa109b2e431aeb650/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "MUSCLE: A Model Update Strategy for Compatible LLM Evolution",
                    "url": "https://consensus.app/papers/details/12d0be6faae756958d8fb0050a030f96/?utm_source=claude_desktop",
                    "authors": "J. Echterhoff et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which shortcut should you clean up first to save the most work?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-48",
            "claim": "OpenAI integrations account for 54.49 percent of LLM-specific self-admitted technical debt in 93,142 Python files, with prompt configuration the leading source",
            "grade": "moderate",
            "boundary": "One 2025 repository study. LangChain use accounted for 12.35 percent",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "PromptDebt: A Comprehensive Study of Technical Debt Across LLM Projects",
                    "url": "https://consensus.app/papers/details/a07373a327b856719e01cfc792a08165/?utm_source=claude_desktop",
                    "authors": "Ahmed Aljohani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which step still can't show anything final until the end?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-73",
            "claim": "In a pipeline of several models, streaming each stage's partial output into the next cut time to first token by up to 93 percent with quality kept",
            "grade": "moderate",
            "boundary": "One 2025 study on Mixture-of-Agents style inference",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Staircase Streaming for Low-Latency Multi-Agent Inference",
                    "url": "https://consensus.app/papers/details/e2a85cf1225f554ab30f9d9f4f57fa3c/?utm_source=claude_desktop",
                    "authors": "Junlin Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which surprise should you prepare for after launch?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-111",
            "claim": "Ordinary prompts can trigger excessively long outputs across open and closed models, and a fixed conciseness reminder shortened the long tail for most models",
            "grade": "moderate",
            "boundary": "Nine open and closed models in 2026 with a 5,000-token cap",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "BenchOverflow: Measuring Overflow in Large Language Models via Plain-Text Prompts",
                    "url": "https://consensus.app/papers/details/f205619c57a5541bbe1dcda810be4a62/?utm_source=claude_desktop",
                    "authors": "Erin Feiglin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which team can bring the wrong calendar calls down again?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-03",
            "claim": "Function-calling accuracy degrades as tool responses grow, by 7 to 91 percent, and as the multi-turn conversation grows, by 13 to 40 percent",
            "grade": "moderate",
            "boundary": "One study of 2025 long-context models with modified benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "LongFuncEval: Measuring the effectiveness of long context models for function calling",
                    "url": "https://consensus.app/papers/details/7065b46d479953eeb85434b51a014c27/?utm_source=claude_desktop",
                    "authors": "K. Kate et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which test result is the least safe to rely on for family letters?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-22",
            "claim": "As nested output grows more complex, models put correct values in the wrong place before they get values wrong: DeepSeek-V4-Flash misplaced 35 percent of recalled values at the highest complexity",
            "grade": "moderate",
            "boundary": "Six 2026 models from 7B to frontier. Qwen2.5-7B misplaced 74 percent",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Where vs What: Decomposing Structural and Content Failures in LLM-Generated Structured Outputs",
                    "url": "https://consensus.app/papers/details/1c6a755e3e7e51e9a0f94e652a4926e2/?utm_source=claude_desktop",
                    "authors": "Yiwen Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test shows how many customers it would send a wrong answer?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-89",
            "claim": "The embedding model with the best offline ranking score often makes the worst semantic cache at a fixed threshold",
            "grade": "moderate",
            "boundary": "One 2026 study. The gap followed the training objective rather than the data scale",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Closing the Operational Gap in Semantic Caching",
                    "url": "https://consensus.app/papers/details/610327e26688506188294897751bbcb7/?utm_source=claude_desktop",
                    "authors": "Aditeya Baral et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test shows whether the switch is safe for database queries?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-65",
            "claim": "Whether a query can go safely to a cheaper model depends jointly on the model pair and the task",
            "grade": "moderate",
            "boundary": "One 2026 study routing between Mixtral-8x7B and GPT-4 at a 24.5 times cost gap, plus all ten Router-Bench models",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Conformal LLM Routing with Distribution-Free Safety Guarantees",
                    "url": "https://consensus.app/papers/details/11b88673388f539db2c5f762f9a00a66/?utm_source=claude_desktop",
                    "authors": "I. Uddin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test shows whether the thinking limit still helps?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-34",
            "claim": "Accuracy generally declines as reasoning chains grow, even when problem difficulty is controlled, and newer generations decline less",
            "grade": "moderate",
            "boundary": "o1-mini and o3-mini on Omni-MATH in 2025, and a 2026 budget sweep. This is correlation over chains, not proof that cutting a chain helps",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "The relationship between reasoning and performance in large language models—o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                },
                {
                    "n": 46,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test would have caught the made-up stock numbers before release?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-92",
            "claim": "With tool calling and a JSON Schema constraint enabled together, several open-weight models stopped calling tools while staying schema-compliant, because the schema mask made the tool-call tokens unreachable",
            "grade": "moderate",
            "boundary": "One 2026 study reproduced in a production agent across several open model families. Each feature worked when tested alone",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Constraint Tax in Open-Weight LLMs: An Empirical Study of Tool Calling Suppression Under Structured Output Constraints",
                    "url": "https://consensus.app/papers/details/7f4eed2f741d5d72a07b358cfd318574/?utm_source=claude_desktop",
                    "authors": "Fang-Zheng Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test would have revealed the backup's problem?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-16",
            "claim": "The accuracy cost of structured output depends on model capacity: models with headroom absorb it, and models near their limits lose up to 36 points",
            "grade": "moderate",
            "boundary": "2026. Claude Haiku lost 36.2 points, mostly to truncation, GPT-4o-mini lost 28 points, and Opus 4.7 still lost 5.3 points on competition math",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "The Format Tax",
                    "url": "https://consensus.app/papers/details/67e576c34d7b5ec9b21906a6b5307ca4/?utm_source=claude_desktop",
                    "authors": "Ivan Lee et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Capacity, Not Format: Rethinking Structured Reasoning Failures",
                    "url": "https://consensus.app/papers/details/3a59e70beb1c5d29863e3a0f860e3005/?utm_source=claude_desktop",
                    "authors": "Heng Fan",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test would show what JSON did to the claims tool?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-18",
            "claim": "On GPT-4o, causal analysis found no causal effect of structured output in 43 of 48 scenarios, where coarse metrics had reported positive, negative or neutral effects",
            "grade": "moderate",
            "boundary": "One 2025 study across eight reasoning tasks. OpenAI o3 was more resilient to output format than GPT-4o and GPT-4.1",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Quantifying the Impact of Structured Output Format on Large Language Models through Causal Inference",
                    "url": "https://consensus.app/papers/details/2b93f53aaf3251d8b00bc976754392fc/?utm_source=claude_desktop",
                    "authors": "Han Yuan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which test would show whether the delivery tools work for the new customers?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-95",
            "claim": "In non-English conversations, tool calls fail even after the right intent and tool are chosen, mostly because the model writes parameter values in the user's language",
            "grade": "moderate",
            "boundary": "One 2026 benchmark in Chinese, Hindi and Igbo. Inference-time fixes reduced the errors and none reached English-level results",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Lost in Execution: On the Multilingual Robustness of Tool Calling in Large Language Models",
                    "url": "https://consensus.app/papers/details/b454a757c7225545a8095ea578b14c34/?utm_source=claude_desktop",
                    "authors": "Zheng Luo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which tool can safely run on such an early guess?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-126",
            "claim": "Invoking a tool while the user's instruction is still arriving saves time but risks missing arguments and the wrong tool, and committing only when the tool state is complete improved accuracy",
            "grade": "moderate",
            "boundary": "One 2026 study on Glaive Function Calling v2 with incrementally arriving instructions",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Think-Commit Decoupling for Accelerated and Reliable Tool Invocation in LLM Agents",
                    "url": "https://consensus.app/papers/details/26e8fdab653c5ea386cd519dec20f0c1/?utm_source=claude_desktop",
                    "authors": "Xun Lu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which tools should a request from the billing chat offer the model?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-01",
            "claim": "Tool-calling accuracy falls as more tools are offered at once: by 7 to 85 percent in long-context models, and tool selection fell to 13.62 percent when every MCP tool was shown against 43.13 percent with a retrieved shortlist",
            "grade": "strong",
            "boundary": "2025 and 2026 models. On Claude Sonnet 4.6 an adaptive short list gave 93.1 percent against 87.1 percent with a fixed list of five, so the length of the list matters as well as its content",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "LongFuncEval: Measuring the effectiveness of long context models for function calling",
                    "url": "https://consensus.app/papers/details/7065b46d479953eeb85434b51a014c27/?utm_source=claude_desktop",
                    "authors": "K. Kate et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "RAG-MCP: Mitigating Prompt Bloat in LLM Tool Selection via Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/4b802b3e07195fddbea8438a18d45a47/?utm_source=claude_desktop",
                    "authors": "Tiantian Gan et al.",
                    "year": 2025
                },
                {
                    "n": 3,
                    "title": "How Many Tools Should an LLM Agent See? A Chance-Corrected Answer",
                    "url": "https://consensus.app/papers/details/a44b9a4e92fe5aaea752e564e036d225/?utm_source=claude_desktop",
                    "authors": "Vyzantinos Repantis et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-13",
            "claim": "Giving the model every available tool lets it pick the right one",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Accuracy falls as the tool list grows, and a shorter retrieved list beats the full catalog on accuracy and on tokens",
            "role": "distractor",
            "sources": [
                {
                    "n": 1,
                    "title": "LongFuncEval: Measuring the effectiveness of long context models for function calling",
                    "url": "https://consensus.app/papers/details/7065b46d479953eeb85434b51a014c27/?utm_source=claude_desktop",
                    "authors": "K. Kate et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "RAG-MCP: Mitigating Prompt Bloat in LLM Tool Selection via Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/4b802b3e07195fddbea8438a18d45a47/?utm_source=claude_desktop",
                    "authors": "Tiantian Gan et al.",
                    "year": 2025
                },
                {
                    "n": 3,
                    "title": "How Many Tools Should an LLM Agent See? A Chance-Corrected Answer",
                    "url": "https://consensus.app/papers/details/a44b9a4e92fe5aaea752e564e036d225/?utm_source=claude_desktop",
                    "authors": "Vyzantinos Repantis et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which two numbers should you compare for the receipt reader?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-45",
            "claim": "Commercial LLM API gateways silently substituted models, truncated output and deviated from announced pricing, and the most severe gateway failures return HTTP 200",
            "grade": "moderate",
            "boundary": "Ten commercial gateways measured in 2026, plus a five-entry failure catalog",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "FailureAtlas: A Taxonomy of Failure Modes in Multi-Provider LLM Serving Infrastructure",
                    "url": "https://consensus.app/papers/details/6832d4876f7656519b29128fce9f5bfc/?utm_source=claude_desktop",
                    "authors": "Vishal Pandey et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Behavioral Consistency and Transparency Analysis on Large Language Model API Gateways",
                    "url": "https://consensus.app/papers/details/0318ae6bafcf56d1b45def4c697f1a7c/?utm_source=claude_desktop",
                    "authors": "Guan-Jie Lin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which use of next year's $6,000 a month adds the most points in total?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-77",
            "claim": "Model efficiency forms a Pareto frontier: the first increases in energy buy large gains, and the last few points of performance cost orders of magnitude more",
            "grade": "moderate",
            "boundary": "70 or more small models from 2023 to 2025 against two popular LLMs, on five task benchmarks, in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Mapping the Efficiency Landscape of Small Language Models",
                    "url": "https://consensus.app/papers/details/b8aa42dd72e252dfb3b9e2d276046695/?utm_source=claude_desktop",
                    "authors": "Fabian Reichwald et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which way of shortening the manual gives you both?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-37",
            "claim": "Query-aware prompt compression changes the prompt prefix on every call and so defeats prefix caching: on a public agent benchmark it cost 40.1 percent more than no optimization",
            "grade": "moderate",
            "boundary": "One 2026 study on the Claude Sonnet 4.6 API, which also measured a cache hit rate near 0.83 below about 3,500 tokens",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Cache-Aware Prompt Compression:A Two-Tier Cost Model for LLM API Caching",
                    "url": "https://consensus.app/papers/details/54da3359afc5564795e187c4134f44a9/?utm_source=claude_desktop",
                    "authors": "Yangfan Song",
                    "year": 2026
                }
            ]
        }
    ],
    "Which work does the provider skip when the instructions come round again?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-35",
            "claim": "Provider prompt caching cut agent API costs by 41 to 80 percent and time to first token by 13 to 31 percent",
            "grade": "strong",
            "boundary": "OpenAI, Anthropic and Google in 2026, over 500 sessions with 10,000-token system prompts. Research systems from 2023 and a 2026 Sonnet 4.6 study agree on direction. Savings start only above the provider cache minimum",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Don't Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks",
                    "url": "https://consensus.app/papers/details/29aa5eb8e4a551bfbd9ea97da62ae385/?utm_source=claude_desktop",
                    "authors": "Elias Lumer et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "Prompt Cache: Modular Attention Reuse for Low-Latency Inference",
                    "url": "https://consensus.app/papers/details/ba84ba1143da5ec88312c69e58f78fb8/?utm_source=claude_desktop",
                    "authors": "In Gim et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Cache-Aware Prompt Compression:A Two-Tier Cost Model for LLM API Caching",
                    "url": "https://consensus.app/papers/details/54da3359afc5564795e187c4134f44a9/?utm_source=claude_desktop",
                    "authors": "Yangfan Song",
                    "year": 2026
                }
            ]
        }
    ],
    "Who gets answers sooner after this limit?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-110",
            "claim": "Capping the output length of a very small fraction of requests significantly reduced queueing delay for all of them",
            "grade": "moderate",
            "boundary": "One 2024 queueing model checked against event-driven simulation",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "A Queueing Theoretic Perspective on Low-Latency LLM Inference with Variable Token Length",
                    "url": "https://consensus.app/papers/details/7573e87a9ce651f6b692a2e3474be877/?utm_source=claude_desktop",
                    "authors": "Yu-Qing Yang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why are the 12 requests done sooner although the model reads the instructions 12 times?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-108",
            "claim": "The time of a call is driven by the number of tokens generated rather than the number read, and longer reasoning chains raise latency linearly",
            "grade": "moderate",
            "boundary": "A 2022 study of nine public models, a 2025 study on Qwen2.5-14B and a 2026 analysis of vision-language decoders",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "LLMEffiChecker: Understanding and Testing Efficiency Degradation of Large Language Models",
                    "url": "https://consensus.app/papers/details/a293367543a95b71a8d3db2755d90db8/?utm_source=claude_desktop",
                    "authors": "Xiao-Ning Feng et al.",
                    "year": 2022
                },
                {
                    "n": 114,
                    "title": "TokenSkip: Controllable Chain-of-Thought Compression in LLMs",
                    "url": "https://consensus.app/papers/details/019024f618ec516ea0a3bee995e85d1f/?utm_source=claude_desktop",
                    "authors": "He-Ming Xia et al.",
                    "year": 2025
                },
                {
                    "n": 115,
                    "title": "Rethinking Model Efficiency: Multi-Agent Inference with Large Models",
                    "url": "https://consensus.app/papers/details/8e105216345e56c294a411193312478e/?utm_source=claude_desktop",
                    "authors": "Si-Xun Dong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why can't the gateway's reports settle this dispute?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-45",
            "claim": "Commercial LLM API gateways silently substituted models, truncated output and deviated from announced pricing, and the most severe gateway failures return HTTP 200",
            "grade": "moderate",
            "boundary": "Ten commercial gateways measured in 2026, plus a five-entry failure catalog",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "FailureAtlas: A Taxonomy of Failure Modes in Multi-Provider LLM Serving Infrastructure",
                    "url": "https://consensus.app/papers/details/6832d4876f7656519b29128fce9f5bfc/?utm_source=claude_desktop",
                    "authors": "Vishal Pandey et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Behavioral Consistency and Transparency Analysis on Large Language Model API Gateways",
                    "url": "https://consensus.app/papers/details/0318ae6bafcf56d1b45def4c697f1a7c/?utm_source=claude_desktop",
                    "authors": "Guan-Jie Lin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did refunds fall down the team's list?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-39",
            "claim": "On repetitive customer-service queries, a semantic cache cut API calls by up to 68.8 percent with more than 97 percent of hits correct",
            "grade": "moderate",
            "boundary": "2023 and 2024 deployments in front of GPT models. The savings depend on how repetitive the traffic is",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "GPT Semantic Cache: Reducing LLM Costs and Latency via Semantic Embedding Caching",
                    "url": "https://consensus.app/papers/details/af944924602656cab72aad7183eb769b/?utm_source=claude_desktop",
                    "authors": "S. Regmi et al.",
                    "year": 2024
                },
                {
                    "n": 51,
                    "title": "GPTCache: An Open-Source Semantic Cache for LLM Applications Enabling Faster Answers and Cost Savings",
                    "url": "https://consensus.app/papers/details/f2650a9c92935cffb3d250886a2385c2/?utm_source=claude_desktop",
                    "authors": "Bang Fu",
                    "year": 2023
                }
            ]
        }
    ],
    "Why did reuse fall although nobody touched the server?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-117",
            "claim": "Parts of a prompt differ by up to 756 times in how often they are reused from a prefix cache: system prompts, user queries, tool outputs, responses and reasoning each behave differently. Eviction policies with fixed parameters can degrade by up to 2.7 times when the workload does not match them",
            "grade": "moderate",
            "boundary": "One 2026 study across heterogeneous serving workloads with open models. The abstract gives no metric for the 2.7 times",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Not All Tokens Are Worth Caching: Learning Semantic-Aware Eviction for LLM Prefix Caches",
                    "url": "https://consensus.app/papers/details/9ce3c2426c0356119745c72f01d0380b/?utm_source=claude_desktop",
                    "authors": "Shao-Ke Fang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the alert stay quiet about the wrong Paris?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-94",
            "claim": "A parameter-level error in a tool call led to a wrong final answer about 62 percent of the time, and some agents reported tool results they never obtained",
            "grade": "moderate",
            "boundary": "14,750 traces from nine proprietary and four open-weight models in 2026, under human-validated judging",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Auditing Automated Evaluation, Error Propagation, and Runtime Mitigation in Tool-Using Language Agents",
                    "url": "https://consensus.app/papers/details/acf787dc0f7a5339bc846685d7c7e9e2/?utm_source=claude_desktop",
                    "authors": "Bhaskar Gurram",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the paragraph appear all at once on the train?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-29",
            "claim": "Streamed chat responses stall under unstable networks because one lost packet blocks the rendering of later tokens that already arrived",
            "grade": "moderate",
            "boundary": "A 2024 measurement of ChatGPT, Claude and Bard, with the fix tested in simulation",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Chatterbox: Robust Transport for LLM Token Streaming under Unstable Network",
                    "url": "https://consensus.app/papers/details/cecc2b9dc13b594a9beedd7ced7d3ecb/?utm_source=claude_desktop",
                    "authors": "Hanchen Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why did the plain tickets get worse over these two years?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-08",
            "claim": "The number of calls needed in one response lowers tool-call accuracy most, by a factor of 1.59, ahead of optional parameters at 1.37 and parameter count at 1.22",
            "grade": "moderate",
            "boundary": "Ten 2026 models including GPT-5 Mini and Grok 4.1 Fast. Recall lagged precision, so models miss calls more than they make wrong ones",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "MultiCAT-Bench: A Multi-Categorical Agent Tool Use Benchmark",
                    "url": "https://consensus.app/papers/details/8a38d4401e8255528b2184187868ebb1/?utm_source=claude_desktop",
                    "authors": "A. Vyatkin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the quality chart never warn you?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-51",
            "claim": "Constrained decoding takes schema validity to 100 percent on small models but does not reliably raise semantic accuracy, and it can lower it for smaller models and complex grammars",
            "grade": "strong",
            "boundary": "Three 2026 studies on 0.5B to 8B open models, including Qwen2.5, SmolLM2 and 11 on-device models. Frontier API models were not measured this way",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "The Constraint Tax: Measuring Validity-Correctness Tradeoffs in Structured Outputs for Small Language Models",
                    "url": "https://consensus.app/papers/details/ee17c0bc7af550088964b69ccf332aad/?utm_source=claude_desktop",
                    "authors": "Jaideep Ray",
                    "year": 2026
                },
                {
                    "n": 67,
                    "title": "Constrained Decoding Eliminates Structural Failures in Small LLMs but Reveals a Scale-Dependent Semantic Gap",
                    "url": "https://consensus.app/papers/details/bc93cf25ad62511abd46c208f4032e88/?utm_source=claude_desktop",
                    "authors": "Akash Chavan",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "StructureBench: A Unified Benchmark Suite for Multi-Scenario Structured Generation Tasks with On-Device Models",
                    "url": "https://consensus.app/papers/details/9bcc0308f2cf5b5290786eb6b6c65cfa/?utm_source=claude_desktop",
                    "authors": "Xiao-Kun Xiong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the script miss the rudeness?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-104",
            "claim": "A regression-testing tool built for model migration let developers find twice as many errors as manual evaluation in the same time",
            "grade": "moderate",
            "boundary": "One 2024 study with automatic evaluation and user studies",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "RETAIN: Interactive Tool for Regression Testing Guided LLM Migration",
                    "url": "https://consensus.app/papers/details/98fdea3a22945f1ebcdeae7769a6880c/?utm_source=claude_desktop",
                    "authors": "Tanay Dixit et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why do both caches fail on these stock prompts?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-87",
            "claim": "Exact prompt matching misses prompts that reuse a structure with small variations, and a cache built for that case raised the hit rate by about 20 percent and cut end-to-end latency by about 34 percent in agent workflows",
            "grade": "moderate",
            "boundary": "One 2025 study on repeatable and agentic workflows",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Generative Caching for Structurally Similar Prompts and Responses",
                    "url": "https://consensus.app/papers/details/4e58558a36df5a999389bbcbb62f886a/?utm_source=claude_desktop",
                    "authors": "Sarthak Chakraborty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does Mia's hour turn up more of what the switch would break?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-104",
            "claim": "A regression-testing tool built for model migration let developers find twice as many errors as manual evaluation in the same time",
            "grade": "moderate",
            "boundary": "One 2024 study with automatic evaluation and user studies",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "RETAIN: Interactive Tool for Regression Testing Guided LLM Migration",
                    "url": "https://consensus.app/papers/details/98fdea3a22945f1ebcdeae7769a6880c/?utm_source=claude_desktop",
                    "authors": "Tanay Dixit et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why does the copied prompt still cost you something?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-48",
            "claim": "OpenAI integrations account for 54.49 percent of LLM-specific self-admitted technical debt in 93,142 Python files, with prompt configuration the leading source",
            "grade": "moderate",
            "boundary": "One 2025 repository study. LangChain use accounted for 12.35 percent",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "PromptDebt: A Comprehensive Study of Technical Debt Across LLM Projects",
                    "url": "https://consensus.app/papers/details/a07373a327b856719e01cfc792a08165/?utm_source=claude_desktop",
                    "authors": "Ahmed Aljohani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does the count make breakfast look like a rare subject?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-91",
            "claim": "On real-world human-to-LLM chat data, caches that ignore semantic connections leave hits and tokens unused, and a semantic design raised the hit ratio by 63 percent and token savings by 77 percent relative to GPTCache",
            "grade": "moderate",
            "boundary": "One 2024 study on real chat-service interaction data",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "SCALM: Towards Semantic Caching for Automated Chat Services with Large Language Models",
                    "url": "https://consensus.app/papers/details/bce4ca3e48db5ec49b14ba2e99ff7430/?utm_source=claude_desktop",
                    "authors": "Jiaxing Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why does the dashboard show no failures for the half summaries?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-45",
            "claim": "Commercial LLM API gateways silently substituted models, truncated output and deviated from announced pricing, and the most severe gateway failures return HTTP 200",
            "grade": "moderate",
            "boundary": "Ten commercial gateways measured in 2026, plus a five-entry failure catalog",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "FailureAtlas: A Taxonomy of Failure Modes in Multi-Provider LLM Serving Infrastructure",
                    "url": "https://consensus.app/papers/details/6832d4876f7656519b29128fce9f5bfc/?utm_source=claude_desktop",
                    "authors": "Vishal Pandey et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Behavioral Consistency and Transparency Analysis on Large Language Model API Gateways",
                    "url": "https://consensus.app/papers/details/0318ae6bafcf56d1b45def4c697f1a7c/?utm_source=claude_desktop",
                    "authors": "Guan-Jie Lin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why does the list of wordings never get finished?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-91",
            "claim": "On real-world human-to-LLM chat data, caches that ignore semantic connections leave hits and tokens unused, and a semantic design raised the hit ratio by 63 percent and token savings by 77 percent relative to GPTCache",
            "grade": "moderate",
            "boundary": "One 2024 study on real chat-service interaction data",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "SCALM: Towards Semantic Caching for Automated Chat Services with Large Language Models",
                    "url": "https://consensus.app/papers/details/bce4ca3e48db5ec49b14ba2e99ff7430/?utm_source=claude_desktop",
                    "authors": "Jiaxing Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why does the parser fail on this reply?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-53",
            "claim": "A correct answer can be unusable: with no format prompt, 7B to 9B models scored 0 percent on a strict JSON contract while solving up to 85 percent of the math, and GPT-4o failed by wrapping the JSON in a markdown fence",
            "grade": "moderate",
            "boundary": "One 2026 study on GSM8K and MATH. An optimized system prompt reached 84 to 87 percent output accuracy",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "When Correct Isn't Usable: Improving Structured Output Reliability in Small Language Models",
                    "url": "https://consensus.app/papers/details/c681b96f67fe5162ae4119ac060f025a/?utm_source=claude_desktop",
                    "authors": "C. Galeone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why does the recipe card fail completely?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-127",
            "claim": "A generation that stops early often leaves incomplete JSON, and simple deterministic repair rules reached 100 percent parse success at sub-millisecond cost",
            "grade": "moderate",
            "boundary": "One 2026 study of early-exit decoding in an educational feedback service",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Reliable Structured Feedback Generation for Educational LLM Systems Under Early Exit",
                    "url": "https://consensus.app/papers/details/20cd4f84559158fe89240636d2e09b2f/?utm_source=claude_desktop",
                    "authors": "August Chao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why does the router now pick the large model for these requests?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-61",
            "claim": "As the cost budget grows, learned routers default to the most expensive model even when a cheaper one already suffices",
            "grade": "moderate",
            "boundary": "One 2026 study on RouterBench, unimodal and multimodal. A ranking-based router cut cost about 17 percent at GPT-4-level quality",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "When Routing Collapses: On the Degenerate Convergence of LLM Routers",
                    "url": "https://consensus.app/papers/details/da6fa589e0af5c5790074b8ecf2b53a8/?utm_source=claude_desktop",
                    "authors": "Guannan Lai et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why doesn't doubling the wait solve it for the eighty workers?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-99",
            "claim": "When independent clients share one quota, plain exponential backoff causes excessive retries, and adaptive client-side retry scheduling cut HTTP 429 errors by up to 97.3 percent",
            "grade": "moderate",
            "boundary": "One 2025 emulation with real-world traces and up to 100 clients, on HTTP APIs in general rather than one LLM provider",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Rethinking HTTP API Rate Limiting: A Client-Side Approach",
                    "url": "https://consensus.app/papers/details/8968d29ffd265924ab5e52314e0ba9dd/?utm_source=claude_desktop",
                    "authors": "Behrooz Farkiani et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_apis",
            "claimId": "llm_apis-100",
            "claim": "Plain exponential backoff is enough to handle a rate limit that many clients share",
            "grade": "folklore",
            "boundary": "Named as the widely adopted client strategy in a 2025 study and contradicted there: it caused excessive retries and costs. A 2026 agent study found uncoordinated retry failed under contention. Serves Failures & Maintenance",
            "role": "distractor",
            "sources": [
                {
                    "n": 105,
                    "title": "HiveMind: OS-Inspired Scheduling for Concurrent LLM Agent Workloads",
                    "url": "https://consensus.app/papers/details/12cd2cb2ca255e31bc9671c2c4fa4b3d/?utm_source=claude_desktop",
                    "authors": "J. O. Agyemang et al.",
                    "year": 2026
                },
                {
                    "n": 106,
                    "title": "Rethinking HTTP API Rate Limiting: A Client-Side Approach",
                    "url": "https://consensus.app/papers/details/8968d29ffd265924ab5e52314e0ba9dd/?utm_source=claude_desktop",
                    "authors": "Behrooz Farkiani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why don't the five summaries help the way the five functions do?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-74",
            "claim": "Under a matched compute budget, sampling a 13B code model five times and keeping the output that passes the unit tests beat one output from a 70B model by up to 15 percent",
            "grade": "moderate",
            "boundary": "2024 code models of several sizes on five tasks. Without unit tests to select the winner, ranking the small model's outputs fell short of the large model",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "The Larger the Better? Improved LLM Code-Generation via Budget Reallocation",
                    "url": "https://consensus.app/papers/details/59a1358baa36595e85a2b3cb1ff157aa/?utm_source=claude_desktop",
                    "authors": "Michael Hassid et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why don't the message counts prove that?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-25",
            "claim": "Users who waited 2 seconds for the first token rated outputs as less thoughtful and useful than users who waited 9 or 20 seconds, and their interaction behavior did not change",
            "grade": "moderate",
            "boundary": "One controlled 2026 experiment on knowledge tasks. Long waits sometimes turned into frustration or doubts about reliability",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "The Impact of Response Latency and Task Type on Human-LLM Interaction and Perception",
                    "url": "https://consensus.app/papers/details/cd6bf56294c05192805dc43d6d5e71d7/?utm_source=claude_desktop",
                    "authors": "Felicia Fang-Yi Tan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why should the team also care about the 38 chats with right answers?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-94",
            "claim": "A parameter-level error in a tool call led to a wrong final answer about 62 percent of the time, and some agents reported tool results they never obtained",
            "grade": "moderate",
            "boundary": "14,750 traces from nine proprietary and four open-weight models in 2026, under human-validated judging",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Auditing Automated Evaluation, Error Propagation, and Runtime Mitigation in Tool-Using Language Agents",
                    "url": "https://consensus.app/papers/details/acf787dc0f7a5339bc846685d7c7e9e2/?utm_source=claude_desktop",
                    "authors": "Bhaskar Gurram",
                    "year": 2026
                }
            ]
        }
    ],
    "Why would asking for all five lookups in one request save more now than a year ago?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-124",
            "claim": "Running independent function calls in parallel rather than one after another cut latency by up to 3.7 times and cost by up to 6.7 times, with accuracy up by about 9 percent",
            "grade": "moderate",
            "boundary": "One 2023 study against ReAct on open and closed models",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "An LLM Compiler for Parallel Function Calling",
                    "url": "https://consensus.app/papers/details/39d56657a5b65859927dc608b78b989b/?utm_source=claude_desktop",
                    "authors": "Sehoon Kim et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Why would this report give the wrong picture of the rush?": [
        {
            "area": "llm_apis",
            "claimId": "llm_apis-70",
            "claim": "Standard serving metrics can improve while the user experience gets worse: delaying some tokens can raise SLO attainment, and abandoning requests can raise system throughput figures",
            "grade": "moderate",
            "boundary": "One 2024 analysis across several open LLM serving systems and workloads",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Revisiting Service Level Objectives and System Level Metrics in Large Language Model Serving",
                    "url": "https://consensus.app/papers/details/836adbd7216a5301b45e50941027ed43/?utm_source=claude_desktop",
                    "authors": "Zhi-Bin Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
};
