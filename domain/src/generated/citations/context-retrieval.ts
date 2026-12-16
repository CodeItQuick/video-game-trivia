// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: context_retrieval

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "Can adding retrieval then make answers worse than none?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-06",
            "claim": "Adding retrieval can lower accuracy below the no-retrieval baseline when most retrieved passages are irrelevant",
            "grade": "strong",
            "boundary": "Five open-domain QA benchmarks on 2023 models. An expert evaluation on GPT-4o and Llama-3.1-8B found only 22 percent of top-16 passages relevant and factuality down by up to 6 percent. A clinical preprint on GPT-4o-mini found unsupported claims rise from 5 to 43.6 percent",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Making Retrieval-Augmented Language Models Robust to Irrelevant Context",
                    "url": "https://consensus.app/papers/details/c4d276608a9f598e94956c78b029a5f8/?utm_source=claude_desktop",
                    "authors": "Ori Yoran et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "Rethinking Retrieval-Augmented Generation for Medicine: A Large-Scale, Systematic Expert Evaluation and Practical Insights",
                    "url": "https://consensus.app/papers/details/827e8b3e9304511593e918d03bcff310/?utm_source=claude_desktop",
                    "authors": "Hyunjae Kim et al.",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Representation Before Retrieval: Structured Patient Artifacts Reduce Hallucination in Clinical AI Systems",
                    "url": "https://consensus.app/papers/details/beb2834c705154cdb54c6a276b86fe16/?utm_source=claude_desktop",
                    "authors": "J. Scanlin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Can it beat much larger models without that context?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-103",
            "claim": "A small code model trained to use repository context can outperform a far larger model that lacks it",
            "grade": "moderate",
            "boundary": "A 2023 study where a model trained with repository context beat the 73 times larger CodeGen-16B on single-line completion, and a 2023 study where a 1.1B model with static-analysis guidance beat text-davinci-003 on compilation",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "RepoFusion: Training Code Models to Understand Your Repository",
                    "url": "https://consensus.app/papers/details/5a89ddf1ddaa5b7bb25d3663a9f824d9/?utm_source=claude_desktop",
                    "authors": "Disha Shrivastava et al.",
                    "year": 2023
                },
                {
                    "n": 102,
                    "title": "Monitor-Guided Decoding of Code LMs with Static Analysis of Repository Context",
                    "url": "https://consensus.app/papers/details/8e8dd9ea085d5aeda36210cfa9e3868d/?utm_source=claude_desktop",
                    "authors": "Lakshya A Agrawal et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Can it still use cross-file context in production?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-91",
            "claim": "In production for over 10,000 developers, combining dependency context with similar-code context raised completion acceptance by 18 percent within a 200 ms budget and with a quarter of the baseline tokens",
            "grade": "moderate",
            "boundary": "One 2026 industrial report at Ant Group with a one-week A/B test of 80,000 requests",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "RepoFuse: A Dual-Context Approach to Repository-Level Code Completion at Industrial Scale",
                    "url": "https://consensus.app/papers/details/946d855305835133a2f079b05a13ca2b/?utm_source=claude_desktop",
                    "authors": "Ming Liang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Can length alone lower the model's accuracy?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-19",
            "claim": "Input length alone degrades performance by 13.9 to 85 percent even when the model retrieves every relevant fact, and even when the extra tokens are whitespace",
            "grade": "moderate",
            "boundary": "One 2025 study across five open and closed models, including GPT-4o, on math, QA and code, all within the claimed window. Reciting the evidence before answering recovered up to 4 percent",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Context Length Alone Hurts LLM Performance Despite Perfect Retrieval",
                    "url": "https://consensus.app/papers/details/1aecfc3c99265aeab55fa1d25acf1135/?utm_source=claude_desktop",
                    "authors": "Yu-Feng Du et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-49",
            "claim": "Once retrieval puts the right passage in the context, the model will use it correctly",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: performance falls with length even under perfect retrieval, and up to 12.6 percent of samples failed with perfect documents. See `-19` and `-07`",
            "role": "distractor",
            "sources": [
                {
                    "n": 36,
                    "title": "Context Length Alone Hurts LLM Performance Despite Perfect Retrieval",
                    "url": "https://consensus.app/papers/details/1aecfc3c99265aeab55fa1d25acf1135/?utm_source=claude_desktop",
                    "authors": "Yu-Feng Du et al.",
                    "year": 2025
                },
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Can people reliably judge what will retrieve better?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-65",
            "claim": "Neither engineers nor LLMs can tell by reading which version of a document will retrieve better: majority judgments fell at or below chance",
            "grade": "moderate",
            "boundary": "One 2026 study, 100 manufacturing cases, five engineers and five 2025-era LLMs, with one chunk a case",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Evaluating Data Suitability for RAG Systems in Manufacturing: A Comparison Between Human and LLM Judgments",
                    "url": "https://consensus.app/papers/details/5e62ec9915d05984a8ed86f86b4c60bd/?utm_source=claude_desktop",
                    "authors": "T. Keller et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Can that alone change which neighbors are found?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-99",
            "claim": "HNSW recall against exact search depends on the data's intrinsic dimensionality and on insertion order, shifting by up to 12 points and reordering model rankings by up to three places",
            "grade": "moderate",
            "boundary": "One 2024 study using the default parameters of popular vector databases, with retrieval benchmarks, popular embedding models and CLIP image data",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The Impacts of Data, Ordering, and Intrinsic Dimensionality on Recall in Hierarchical Navigable Small Worlds",
                    "url": "https://consensus.app/papers/details/144db78cf3b45b0eb68708372b8430cb/?utm_source=claude_desktop",
                    "authors": "Owen Pendrigh Elliott et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Can the file order alone change completion quality?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-92",
            "claim": "For code completion, the order of files in the context and the granularity of what is retrieved change quality, not only the amount",
            "grade": "moderate",
            "boundary": "One 2025 study in the ASE Context Collection Challenge on Python: static-analysis chunks beat whole files by 6 percent and no context by 16 percent",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Beyond More Context: How Granularity and Order Drive Code Completion Quality",
                    "url": "https://consensus.app/papers/details/2769ccda54c75953b5dbc3608236c3f8/?utm_source=claude_desktop",
                    "authors": "Uswat Yusuf et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Can trimming it to the key parts help answers?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-22",
            "claim": "Selecting or compressing the context to fewer tokens can raise accuracy as well as cutting cost",
            "grade": "moderate",
            "boundary": "Up to 21.4 percent better with about four times fewer tokens on GPT-3.5-Turbo in 2023. Order-preserving retrieval in 2024 beat full long context with far fewer tokens",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "LongLLMLingua: Accelerating and Enhancing LLMs in Long Context Scenarios via Prompt Compression",
                    "url": "https://consensus.app/papers/details/2f9c0ff2b7515a63b11ab6112f453cdb/?utm_source=claude_desktop",
                    "authors": "Huiqiang Jiang et al.",
                    "year": 2023
                },
                {
                    "n": 26,
                    "title": "In Defense of RAG in the Era of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/8aa63075acb55bb9928a43e9e3aba7d0/?utm_source=claude_desktop",
                    "authors": "Tan Yu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Did that rewrite step beat plain retrieval in one study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-74",
            "claim": "Query rewriting by the same small model that answers did not beat plain retrieve-then-answer, and it added latency and failure points",
            "grade": "moderate",
            "boundary": "One 2026 study of 12 quantized local generators on a reduced KILT-NQ set with one rewrite prompt",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Resource-Constrained Evaluation of Quantized Local LLMs for Retrieval-Augmented Generation on a Reduced-Corpus Setting",
                    "url": "https://consensus.app/papers/details/ec674c163e805d3c83e945bac14dcdee/?utm_source=claude_desktop",
                    "authors": "Márcio L. Lima de Oliveira et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Did the extra relevant context confuse Gemini 1.5 Pro?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-118",
            "claim": "For text-to-SQL, a long-context model did not get lost in extra schema, examples and hints, and the added context raised accuracy",
            "grade": "moderate",
            "boundary": "One 2025 study on Gemini 1.5 Pro across several benchmarks, with a latency cost. A task where the extra context is all relevant, unlike `-19`",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Is Long Context All You Need? Leveraging LLM's Extended Context for NL2SQL",
                    "url": "https://consensus.app/papers/details/3929ff1469df585cb7937cab602c077c/?utm_source=claude_desktop",
                    "authors": "Yeounoh Chung et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Did their high agreement mean they were right?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-65",
            "claim": "Neither engineers nor LLMs can tell by reading which version of a document will retrieve better: majority judgments fell at or below chance",
            "grade": "moderate",
            "boundary": "One 2026 study, 100 manufacturing cases, five engineers and five 2025-era LLMs, with one chunk a case",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Evaluating Data Suitability for RAG Systems in Manufacturing: A Comparison Between Human and LLM Judgments",
                    "url": "https://consensus.app/papers/details/5e62ec9915d05984a8ed86f86b4c60bd/?utm_source=claude_desktop",
                    "authors": "T. Keller et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Did those paraphrases improve answer correctness?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-125",
            "claim": "Duplicate or paraphrased retrieved documents do not improve answers, while documents of diverse genres improved correctness by 17 to 47 percent",
            "grade": "moderate",
            "boundary": "One 2026 controlled study on a fictional QA set that the generator cannot answer from memory",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "How retriever redundancy and diversity impact RAG effectiveness",
                    "url": "https://consensus.app/papers/details/78ebbcef7ef254019a789a4ea62f01b1/?utm_source=claude_desktop",
                    "authors": "Jonathan J. Ross et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Do LLM-guided chunkers beat simple structure-based splitting there?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-55",
            "claim": "The best chunking method depends on the retrieval setting: simple structure-based splitting matches or beats LLM-guided chunking for search across a corpus, while an LLM-guided chunker did best for search inside one long document",
            "grade": "moderate",
            "boundary": "One 2026 reproduction study of published chunkers over 2024 to 2026 embedding models. Contextualized chunking helped corpus search and hurt in-document search",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Beyond Chunk-Then-Embed: A Comprehensive Taxonomy and Evaluation of Document Chunking Strategies for Information Retrieval",
                    "url": "https://consensus.app/papers/details/6399cf228dac538c8639c501cd5dd9bc/?utm_source=claude_desktop",
                    "authors": "Yong Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Do those duplicate copies help the model answer?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-125",
            "claim": "Duplicate or paraphrased retrieved documents do not improve answers, while documents of diverse genres improved correctness by 17 to 47 percent",
            "grade": "moderate",
            "boundary": "One 2026 controlled study on a fictional QA set that the generator cannot answer from memory",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "How retriever redundancy and diversity impact RAG effectiveness",
                    "url": "https://consensus.app/papers/details/78ebbcef7ef254019a789a4ea62f01b1/?utm_source=claude_desktop",
                    "authors": "Jonathan J. Ross et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Does answer quality keep rising along with it?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-13",
            "claim": "As more passages are retrieved, answer quality first rises and then falls, even while recall keeps rising",
            "grade": "strong",
            "boundary": "Four independent studies on 2024 to 2026 models, including long-context models. Hard negatives, passages that look relevant and are not, drive the decline",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Long-Context LLMs Meet RAG: Overcoming Challenges for Long Inputs in RAG",
                    "url": "https://consensus.app/papers/details/bfbf9699a5295604bfc487e3fa891b9f/?utm_source=claude_desktop",
                    "authors": "Bowen Jin et al.",
                    "year": 2024
                },
                {
                    "n": 26,
                    "title": "In Defense of RAG in the Era of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/8aa63075acb55bb9928a43e9e3aba7d0/?utm_source=claude_desktop",
                    "authors": "Tan Yu et al.",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "On the Influence of Context Size and Model Choice in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/8d9089c696a258bdaffe6bc5bb01acd3/?utm_source=claude_desktop",
                    "authors": "Juraj Vladika et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-46",
            "claim": "Retrieving more passages always improves the answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. One source states the assumption directly and then measures quality rising and falling as passages are added. See `-13`",
            "role": "distractor",
            "sources": [
                {
                    "n": 25,
                    "title": "Long-Context LLMs Meet RAG: Overcoming Challenges for Long Inputs in RAG",
                    "url": "https://consensus.app/papers/details/bfbf9699a5295604bfc487e3fa891b9f/?utm_source=claude_desktop",
                    "authors": "Bowen Jin et al.",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "On the Influence of Context Size and Model Choice in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/8d9089c696a258bdaffe6bc5bb01acd3/?utm_source=claude_desktop",
                    "authors": "Juraj Vladika et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Does embedding search need a separate vector database?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-94",
            "claim": "An existing search library's HNSW index served OpenAI embeddings adequately, and flat brute-force indexes are a viable option for smaller corpora",
            "grade": "moderate",
            "boundary": "A 2023 end-to-end demonstration on MS MARCO with OpenAI ada-era embeddings in Lucene, and 2024 operational results on BEIR comparing HNSW, flat and quantized indexes",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Vector Search with OpenAI Embeddings: Lucene Is All You Need",
                    "url": "https://consensus.app/papers/details/2589b6ebec2a5448b8ac8a56aaebddbc/?utm_source=claude_desktop",
                    "authors": "Jasper Xian et al.",
                    "year": 2023
                },
                {
                    "n": 115,
                    "title": "Operational Advice for Dense and Sparse Retrievers: HNSW, Flat, or Inverted Indexes?",
                    "url": "https://consensus.app/papers/details/d60a0eb943995249a402e60ee7d5986a/?utm_source=claude_desktop",
                    "authors": "Jimmy Lin",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-93",
            "claim": "Vector search for retrieval needs a dedicated vector database",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2023 study names the belief as the prevailing narrative and serves OpenAI embeddings from an existing search library. Serves Search & Ranking. See `-94`",
            "role": "distractor",
            "sources": [
                {
                    "n": 114,
                    "title": "Vector Search with OpenAI Embeddings: Lucene Is All You Need",
                    "url": "https://consensus.app/papers/details/2589b6ebec2a5448b8ac8a56aaebddbc/?utm_source=claude_desktop",
                    "authors": "Jasper Xian et al.",
                    "year": 2023
                },
                {
                    "n": 115,
                    "title": "Operational Advice for Dense and Sparse Retrievers: HNSW, Flat, or Inverted Indexes?",
                    "url": "https://consensus.app/papers/details/d60a0eb943995249a402e60ee7d5986a/?utm_source=claude_desktop",
                    "authors": "Jimmy Lin",
                    "year": 2024
                }
            ]
        }
    ],
    "Does majority voting help on long-context tasks?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-21",
            "claim": "Self-consistency, sampling several answers and taking the most common, degrades performance on long-context tasks instead of improving it",
            "grade": "moderate",
            "boundary": "One 2024 study across several models. The degradation grew with context length and with smaller models, and did not depend on prompt format",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Self-Consistency Falls Short! The Adverse Effects of Positional Bias on Long-Context Problems",
                    "url": "https://consensus.app/papers/details/f3a287b068ed50a9bf00b5cf74e0815a/?utm_source=claude_desktop",
                    "authors": "Adam Byerly et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Does retrieval still improve its results at 32K?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-25",
            "claim": "Retrieval improves a model's results regardless of its context window size",
            "grade": "moderate",
            "boundary": "Llama2-70B at 4K and 32K in 2023, and Llama3-70B-based models at 32K and 128K in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-47",
            "claim": "Long-context models make retrieval augmentation unnecessary",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The belief is the stated motivation of several 2024 and 2025 comparisons, and none found long context winning in general. See `-24`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs - No Silver Bullet for LC or RAG Routing",
                    "url": "https://consensus.app/papers/details/0f15b878f12e59118a10a068e1aa2e71/?utm_source=claude_desktop",
                    "authors": "Kuan Li et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did a 2026 study explain such results?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-77",
            "claim": "Retrieval relevance scores such as nDCG correlate weakly with end-to-end answer quality, and the correlation can turn negative when many passages are injected",
            "grade": "moderate",
            "boundary": "One 2026 study over five open-domain QA benchmarks with several retrievers and generators. A generator-aligned pruning step gained 12 to 20 percent relative F1 with 76 to 79 percent fewer input tokens",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Less is More for RAG: Information Gain Pruning for Generator-Aligned Reranking and Evidence Selection",
                    "url": "https://consensus.app/papers/details/bef51fe8fba559e090b58588cf53c2a6/?utm_source=claude_desktop",
                    "authors": "Zhi-Peng Song et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-109",
            "claim": "A higher retrieval relevance score means a better final answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: relevance metrics correlated weakly, and sometimes negatively, with answer quality, and judged retrievability fell to chance. Serves Context Selection. See `-77`",
            "role": "distractor",
            "sources": [
                {
                    "n": 86,
                    "title": "Less is More for RAG: Information Gain Pruning for Generator-Aligned Reranking and Evidence Selection",
                    "url": "https://consensus.app/papers/details/bef51fe8fba559e090b58588cf53c2a6/?utm_source=claude_desktop",
                    "authors": "Zhi-Peng Song et al.",
                    "year": 2026
                },
                {
                    "n": 95,
                    "title": "Evaluating Data Suitability for RAG Systems in Manufacturing: A Comparison Between Human and LLM Judgments",
                    "url": "https://consensus.app/papers/details/5e62ec9915d05984a8ed86f86b4c60bd/?utm_source=claude_desktop",
                    "authors": "T. Keller et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did adding search change its language?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-142",
            "claim": "Adding web search to a model cut hedging language by up to 60 percent while keeping its confident language",
            "grade": "moderate",
            "boundary": "One 2026 study of 11,000 real queries over five systems including Search GPT, Perplexity and Google AI Overviews",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Answer Bubbles: Information Exposure in AI-Mediated Search",
                    "url": "https://consensus.app/papers/details/d9e4140b2ce95257be87142babf6134b/?utm_source=claude_desktop",
                    "authors": "Michelle Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did answer quality compare with exact search?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-72",
            "claim": "Approximate nearest-neighbor indexing such as HNSW matched exact search quality while cutting query latency",
            "grade": "moderate",
            "boundary": "2026 studies of question-answering pipelines with open embedding models. Agrees with `-09`: the index decides latency, not quality",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Comparative evaluation of embedding and generative model combinations in retrieval-augmented generation pipelines",
                    "url": "https://consensus.app/papers/details/cc7309c40355570e8826977b7942e7b5/?utm_source=claude_desktop",
                    "authors": "Mateo Hitl et al.",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "An Empirical Evaluation of Retrieval, Reranking, and Similarity for a Q&A-Based Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/7a0393178d7e5451ae02d0e57b8d12f6/?utm_source=claude_desktop",
                    "authors": "Harun Elkiran et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did function chunks do in a controlled study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-37",
            "claim": "For retrieval-augmented code completion, splitting code by function underperforms other chunking by 3.57 to 5.64 points, and the amount of cross-file context matters more than chunk size",
            "grade": "moderate",
            "boundary": "One controlled 2026 study, 864 settings over four retrievers and five generators. Raising cross-file context fourfold, from 2,048 to 8,192 tokens, added up to 4.2 points",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "How Does Chunking Affect Retrieval-Augmented Code Completion? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/395dfe5b79dd5086ae144c2d01e24818/?utm_source=claude_desktop",
                    "authors": "Xin-Jian Wu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-52",
            "claim": "Functions are the best unit to chunk code into for retrieval",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by one controlled study that calls its result contrary to intuition and notes that practitioner recommendations are inconsistent. See `-37`",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "How Does Chunking Affect Retrieval-Augmented Code Completion? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/395dfe5b79dd5086ae144c2d01e24818/?utm_source=claude_desktop",
                    "authors": "Xin-Jian Wu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did function-level chunking do in a controlled comparison?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-37",
            "claim": "For retrieval-augmented code completion, splitting code by function underperforms other chunking by 3.57 to 5.64 points, and the amount of cross-file context matters more than chunk size",
            "grade": "moderate",
            "boundary": "One controlled 2026 study, 864 settings over four retrievers and five generators. Raising cross-file context fourfold, from 2,048 to 8,192 tokens, added up to 4.2 points",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "How Does Chunking Affect Retrieval-Augmented Code Completion? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/395dfe5b79dd5086ae144c2d01e24818/?utm_source=claude_desktop",
                    "authors": "Xin-Jian Wu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-52",
            "claim": "Functions are the best unit to chunk code into for retrieval",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by one controlled study that calls its result contrary to intuition and notes that practitioner recommendations are inconsistent. See `-37`",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "How Does Chunking Affect Retrieval-Augmented Code Completion? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/395dfe5b79dd5086ae144c2d01e24818/?utm_source=claude_desktop",
                    "authors": "Xin-Jian Wu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did it compare with always reranking?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-75",
            "claim": "Reranking every query is suboptimal: when first-stage retrieval is already strong, reranking can make results worse",
            "grade": "moderate",
            "boundary": "A 2026 benchmark with open cross-encoder rerankers, where deciding per query raised Recall@1 by about 6 percent, and a 2024 study where selection added little for a strong generator",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "When to Rerank? Adaptive Reranking Decisions for Efficient Information Retrieval",
                    "url": "https://consensus.app/papers/details/f14179d1f30859f88f7319b9c7ee1a1b/?utm_source=claude_desktop",
                    "authors": "Carlos Gonzalez-Gamella et al.",
                    "year": 2026
                },
                {
                    "n": 87,
                    "title": "How Does Knowledge Selection Help Retrieval Augmented Generation?",
                    "url": "https://consensus.app/papers/details/22e07433034956fab0bd2ab2c6f9b3c5/?utm_source=claude_desktop",
                    "authors": "Xiangci Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did it compare with compressing natively?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-83",
            "claim": "Compressors trained on English supervision strip the useful content out of non-English contexts at keep rates where English text survives",
            "grade": "moderate",
            "boundary": "One 2026 audit, ten languages, eleven target models from ten vendors and over 250,000 calls",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Lost in Compression: A Controlled Cross-Lingual Audit of Extractive Prompt Compressors",
                    "url": "https://consensus.app/papers/details/237e9856eb85522dae1214a716d0b8b4/?utm_source=claude_desktop",
                    "authors": "Mantas Lukauskas",
                    "year": 2026
                }
            ]
        }
    ],
    "How did it compare with the best cosine retriever?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-34",
            "claim": "Cosine similarity of embeddings tracks broad topic rather than the finer relevance a task needs: four 2025-era models put only 15 to 21 percent of top-10 neighbors in the query's research agenda",
            "grade": "moderate",
            "boundary": "Scientific literature with Gemini and Qwen3 embeddings. An analytical result shows cosine similarity can be arbitrary for some learned embeddings, and a third study names relevance misalignment",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Topic Is Not Agenda: A Citation-Community Audit of Text Embeddings",
                    "url": "https://consensus.app/papers/details/6e1cda8292a95e88a018d85b2d436128/?utm_source=claude_desktop",
                    "authors": "J. Yoo",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "On Strengths and Limitations of Single-Vector Embeddings",
                    "url": "https://consensus.app/papers/details/cf16bf18ca555c0ba0ca0505417f09e8/?utm_source=claude_desktop",
                    "authors": "S. Archish et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "Is Cosine-Similarity of Embeddings Really About Similarity?",
                    "url": "https://consensus.app/papers/details/15ff7aee6b045da5a1a18a5b49e3a49b/?utm_source=claude_desktop",
                    "authors": "Harald Steck et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did its answers compare with human clinicians?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-71",
            "claim": "With a curated guideline corpus, GPT-4 with retrieval answered pre-operative assessment questions more accurately than human clinicians, 96.4 against 86.6 percent",
            "grade": "moderate",
            "boundary": "One 2025 study of ten LLMs including GPT-4o, Gemini, Llama 3 and Claude, 14 scenarios and 3,234 responses. The 96.4 percent is GPT-4 with retrieval over international guidelines, not GPT-4o. A narrow task with a curated source, as in `-05`",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Retrieval augmented generation for 10 large language models and its generalizability in assessing medical fitness",
                    "url": "https://consensus.app/papers/details/48c20515a8b95107a2b5d1cd124bf963/?utm_source=claude_desktop",
                    "authors": "Yu-He Ke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did larger models compare on staying faithful to it?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-70",
            "claim": "Models often fail to stay faithful to retrieved context that is unanswerable, inconsistent or counterfactual, and larger models were not more faithful",
            "grade": "moderate",
            "boundary": "FaithEval, 4.9K problems over open and proprietary models of 2024. Agrees with `-11`",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "FaithEval: Can Your Language Model Stay Faithful to Context, Even If \"The Moon is Made of Marshmallows\"",
                    "url": "https://consensus.app/papers/details/bfb487991943551d887b50bf549e7147/?utm_source=claude_desktop",
                    "authors": "Yifei Ming et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did long-context models using the whole repository do?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-101",
            "claim": "Even with the whole repository in context, frontier models struggle on repository-level tasks, and longer contexts did not consistently help",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 benchmarks. GPT-5 passed 37.57 percent of masked-file reconstructions in the full-context setting, and the best of seven models reached 69.1 percent even with oracle context",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "RepoReasoner: Evaluating Repository-Level Code Reasoning Ability of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/087da46c93e85bd5975e017bb4a89638/?utm_source=claude_desktop",
                    "authors": "Yan-Lin Wang et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "ReCUBE: Evaluating Repository-Level Context Utilization in Code Generation",
                    "url": "https://consensus.app/papers/details/2b50d7dfeb7d5dd493e51b4f1a5617bc/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "CoReQA: Uncovering Potentials of Language Models in Code Repository Question Answering",
                    "url": "https://consensus.app/papers/details/56da47842e8a5a2ba0a5f001a899d418/?utm_source=claude_desktop",
                    "authors": "Jialiang Chen et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-100",
            "claim": "More repository context, up to the whole repository, makes a code model better at repository tasks",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer contexts did not consistently help, and long-context models given the entire repository struggled. Serves Code & Repository Context. See `-101`",
            "role": "distractor",
            "sources": [
                {
                    "n": 119,
                    "title": "RepoReasoner: Evaluating Repository-Level Code Reasoning Ability of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/087da46c93e85bd5975e017bb4a89638/?utm_source=claude_desktop",
                    "authors": "Yan-Lin Wang et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "ReCUBE: Evaluating Repository-Level Context Utilization in Code Generation",
                    "url": "https://consensus.app/papers/details/2b50d7dfeb7d5dd493e51b4f1a5617bc/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "CoReQA: Uncovering Potentials of Language Models in Code Repository Question Answering",
                    "url": "https://consensus.app/papers/details/56da47842e8a5a2ba0a5f001a899d418/?utm_source=claude_desktop",
                    "authors": "Jialiang Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did quality scale when the compute was well spent?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-117",
            "claim": "Scaling inference compute for retrieval, through more retrieved documents and more generation steps, gives near-linear gains when the budget is allocated well",
            "grade": "moderate",
            "boundary": "One 2024 study on long-context models, with gains of up to 58.9 percent over standard retrieval at the optimal allocation",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Inference Scaling for Long-Context Retrieval Augmented Generation",
                    "url": "https://consensus.app/papers/details/77649cddb6125322ab692738072ef6e7/?utm_source=claude_desktop",
                    "authors": "Zhenrui Yue et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did small dense models compare with BM25?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-29",
            "claim": "Newer general-purpose embedding models can beat BM25 zero-shot, but in a 2024 Dutch benchmark only the larger dense models did",
            "grade": "moderate",
            "boundary": "E5 in 2022 was the first unsupervised model to beat BM25 on BEIR. Smaller multilingual models in 2024 still did not",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Text Embeddings by Weakly-Supervised Contrastive Pre-training",
                    "url": "https://consensus.app/papers/details/deeba8f4a0e651f48b8283eff2aa44eb/?utm_source=claude_desktop",
                    "authors": "Liang Wang et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did state-of-the-art embedding models do on it?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-32",
            "claim": "Single-vector embeddings have a hard limit on which sets of documents a query can return, and 2025 state-of-the-art embedding models fail a simple dataset built to reach that limit",
            "grade": "moderate",
            "boundary": "A 2025 theoretical and empirical result, and a 2026 follow-up that found domain shift and relevance misalignment contribute too. Multi-vector models were markedly stronger",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "On Strengths and Limitations of Single-Vector Embeddings",
                    "url": "https://consensus.app/papers/details/cf16bf18ca555c0ba0ca0505417f09e8/?utm_source=claude_desktop",
                    "authors": "S. Archish et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-95",
            "claim": "Single-vector embedding failures come only from unrealistic queries, and better training data and larger models remove them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2025 paper names this as the common assumption and shows state-of-the-art models failing simple realistic queries. Serves Search & Ranking. See `-96`",
            "role": "distractor",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "Retrieval Needs Multivectors: An Exponential Separation",
                    "url": "https://consensus.app/papers/details/6417523f5644593aa58e87dcfb350962/?utm_source=claude_desktop",
                    "authors": "Mihir Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did such judgments do against real retrieval?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-65",
            "claim": "Neither engineers nor LLMs can tell by reading which version of a document will retrieve better: majority judgments fell at or below chance",
            "grade": "moderate",
            "boundary": "One 2026 study, 100 manufacturing cases, five engineers and five 2025-era LLMs, with one chunk a case",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Evaluating Data Suitability for RAG Systems in Manufacturing: A Comparison Between Human and LLM Judgments",
                    "url": "https://consensus.app/papers/details/5e62ec9915d05984a8ed86f86b4c60bd/?utm_source=claude_desktop",
                    "authors": "T. Keller et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did such models hold up as noise rose?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-12",
            "claim": "Every model tested loses accuracy as the share of noisy retrieved documents rises, but 2025-era frontier models lose little",
            "grade": "moderate",
            "boundary": "Claude-4 Sonnet lost 4.67 points at 80 percent noise on an Arabic benchmark. A second study across 11 LLMs found generally high robustness that varied by task",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Benchmarking retrieval augmented generation LLMs for Arabic noise robustness",
                    "url": "https://consensus.app/papers/details/ef8d555dbb4557d99b6367a126b7bd04/?utm_source=claude_desktop",
                    "authors": "Saleh Almohaimeed et al.",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Evaluating the Retrieval Robustness of Large Language Models",
                    "url": "https://consensus.app/papers/details/06981a2e11be5631b4fb372f3e8599b7/?utm_source=claude_desktop",
                    "authors": "Shuyang Cao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did such pipelines fare against a simple baseline?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-26",
            "claim": "A simple retrieve-then-read pipeline that keeps passages in document order matches or beats more elaborate multi-stage pipelines",
            "grade": "moderate",
            "boundary": "2024 and 2025 comparisons under matched token budgets, on long-context QA benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Stronger Baselines for Retrieval-Augmented Generation with Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/13111c6ed7f55ec287bfb1558ef3378f/?utm_source=claude_desktop",
                    "authors": "Alex Laitenberger et al.",
                    "year": 2025
                },
                {
                    "n": 26,
                    "title": "In Defense of RAG in the Era of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/8aa63075acb55bb9928a43e9e3aba7d0/?utm_source=claude_desktop",
                    "authors": "Tan Yu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did text-only chunking do on those diagrams?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-58",
            "claim": "Layout-aware chunking helps table-heavy documents far more than text-heavy ones, and every text-only method did poorly on engineering diagrams",
            "grade": "moderate",
            "boundary": "Two 2026 studies: Turkish documents with two LLMs and 9,000 graded answers, and oil and gas enterprise documents",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Comparing Chunking and Embedding Strategies for Turkish RAG Systems",
                    "url": "https://consensus.app/papers/details/943b33e99ded5a02bce68238c23bb8d1/?utm_source=claude_desktop",
                    "authors": "Mustafa Sertac Turkel et al.",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "Evaluating Chunking Strategies For Retrieval-Augmented Generation in Oil and Gas Enterprise Documents",
                    "url": "https://consensus.app/papers/details/13549d64e1ca555bb4f9316a2850cb47/?utm_source=claude_desktop",
                    "authors": "Samuel Taiwo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did text-only chunking methods do on them?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-58",
            "claim": "Layout-aware chunking helps table-heavy documents far more than text-heavy ones, and every text-only method did poorly on engineering diagrams",
            "grade": "moderate",
            "boundary": "Two 2026 studies: Turkish documents with two LLMs and 9,000 graded answers, and oil and gas enterprise documents",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Comparing Chunking and Embedding Strategies for Turkish RAG Systems",
                    "url": "https://consensus.app/papers/details/943b33e99ded5a02bce68238c23bb8d1/?utm_source=claude_desktop",
                    "authors": "Mustafa Sertac Turkel et al.",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "Evaluating Chunking Strategies For Retrieval-Augmented Generation in Oil and Gas Enterprise Documents",
                    "url": "https://consensus.app/papers/details/13549d64e1ca555bb4f9316a2850cb47/?utm_source=claude_desktop",
                    "authors": "Samuel Taiwo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did that compare with retrieval in 2024 QA tests?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-23",
            "claim": "Given enough resources, a long-context model outperforms retrieval augmentation on average for question answering, while retrieval costs far less",
            "grade": "moderate",
            "boundary": "2024 comparisons on Gemini-1.5 and GPT-4. The advantage was largest on Wikipedia-based questions, and retrieval did better on dialogue queries",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach",
                    "url": "https://consensus.app/papers/details/b8d545669596590b87b82b2e910f53f1/?utm_source=claude_desktop",
                    "authors": "Zhuowan Li et al.",
                    "year": 2024
                },
                {
                    "n": 40,
                    "title": "Long Context vs. RAG for LLMs: An Evaluation and Revisits",
                    "url": "https://consensus.app/papers/details/2e18baa1ab4a59a79ca507f90561b5bb/?utm_source=claude_desktop",
                    "authors": "Xinze Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did the best content-aware method compare on nDCG@5?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-56",
            "claim": "Changing only the chunking, with the model and retriever held fixed, moves retrieval and answer quality by large margins",
            "grade": "strong",
            "boundary": "2025 and 2026 studies. Gemini 1.0 Pro clinical answers rose from 50 to 87 percent accurate with topic-aligned chunks on 30 questions, nDCG@5 roughly doubled across five embedding models, and structure-aware chunking won on enterprise documents",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Comparative Evaluation of Advanced Chunking for Retrieval-Augmented Generation in Large Language Models for Clinical Decision Support",
                    "url": "https://consensus.app/papers/details/77c9cb7a24e359448537da4266cf4607/?utm_source=claude_desktop",
                    "authors": "C. A. Gomez-Cabello et al.",
                    "year": 2025
                },
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "Evaluating Chunking Strategies For Retrieval-Augmented Generation in Oil and Gas Enterprise Documents",
                    "url": "https://consensus.app/papers/details/13549d64e1ca555bb4f9316a2850cb47/?utm_source=claude_desktop",
                    "authors": "Samuel Taiwo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the frontier models hold up?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-12",
            "claim": "Every model tested loses accuracy as the share of noisy retrieved documents rises, but 2025-era frontier models lose little",
            "grade": "moderate",
            "boundary": "Claude-4 Sonnet lost 4.67 points at 80 percent noise on an Arabic benchmark. A second study across 11 LLMs found generally high robustness that varied by task",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Benchmarking retrieval augmented generation LLMs for Arabic noise robustness",
                    "url": "https://consensus.app/papers/details/ef8d555dbb4557d99b6367a126b7bd04/?utm_source=claude_desktop",
                    "authors": "Saleh Almohaimeed et al.",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Evaluating the Retrieval Robustness of Large Language Models",
                    "url": "https://consensus.app/papers/details/06981a2e11be5631b4fb372f3e8599b7/?utm_source=claude_desktop",
                    "authors": "Shuyang Cao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did the retrieval baseline do on cost?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-115",
            "claim": "Long-context inference costs more on every call as the context grows, even with prompt caching, while a retrieval store's read cost stays roughly fixed",
            "grade": "moderate",
            "boundary": "A 2026 cost model with GPT-5-mini, where retrieval-based memory became cheaper after about ten turns at 100K tokens, and a 2026 testbed where a retrieval baseline matched the top accuracy cluster at 8.4 times lower total cost",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Beyond the Context Window: A Cost-Performance Analysis of Fact-Based Memory vs. Long-Context LLMs for Persistent Agents",
                    "url": "https://consensus.app/papers/details/042c9b30709554caa06c059c1ddbea95/?utm_source=claude_desktop",
                    "authors": "Natchanon Pollertlam et al.",
                    "year": 2026
                },
                {
                    "n": 129,
                    "title": "Cost and Accuracy of Long-Term Memory in Distributed Multi-Agent Systems Based on Large Language Models",
                    "url": "https://consensus.app/papers/details/dbc2b7511c8f548385f6dc60994dff51/?utm_source=claude_desktop",
                    "authors": "Benedict Wolff et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the two compare in a 2024 study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-40",
            "claim": "Putting file-level dependencies from static analysis into the prompt improved repository-level completion and was more cost-effective than retrieval augmentation",
            "grade": "moderate",
            "boundary": "One 2024 study on several code LLMs over CrossCodeEval. The two methods were complementary, not alternatives",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "STALL+: Boosting LLM-based Repository-level Code Completion with Static Analysis",
                    "url": "https://consensus.app/papers/details/7aae93bdebb2520186033a9e991cf89f/?utm_source=claude_desktop",
                    "authors": "Jun-Wei Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did their input token costs compare in one study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-134",
            "claim": "Spending one LLM call per chunk on generated metadata gave no measurable gain over a free section-path prefix",
            "grade": "moderate",
            "boundary": "One 2026 study with a committed analysis plan, qwen2.5:7b enrichment and hybrid and BM25 retrieval on Qasper and Laravel documentation",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "MDKeyChunker: What Does One LLM Call per Chunk Buy for Markdown Retrieval?",
                    "url": "https://consensus.app/papers/details/83db097612875e1d81d112bedde35a10/?utm_source=claude_desktop",
                    "authors": "Bhavik Mangla",
                    "year": 2026
                }
            ]
        }
    ],
    "How did they compare with GPT-4 without it?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-02",
            "claim": "With retrieval, a smaller model can match a much larger one: a retrieval-augmented model beat a 540B model by 3 points with 50 times fewer parameters, and medical retrieval lifted GPT-3.5 and Mixtral to GPT-4 level",
            "grade": "moderate",
            "boundary": "The 540B model is PaLM: in 2022, the 11B Atlas beat it on Natural Questions with 64 examples [5]. The medical result is from 2024 [4]. A third benchmark finds that smaller models gain more from retrieval than larger ones",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Few-shot Learning with Retrieval Augmented Language Models",
                    "url": "https://consensus.app/papers/details/0884bb4cc99f562d9b24c3cf1fe0bc33/?utm_source=claude_desktop",
                    "authors": "Gautier Izacard et al.",
                    "year": 2022
                },
                {
                    "n": 4,
                    "title": "Benchmarking Retrieval-Augmented Generation for Medicine",
                    "url": "https://consensus.app/papers/details/85dfac9a043e5c7cbb907c995df2b6ec/?utm_source=claude_desktop",
                    "authors": "Guang-Zhi Xiong et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "U-NIAH: Unified RAG and LLM Evaluation for Long Context Needle-in-a-Haystack",
                    "url": "https://consensus.app/papers/details/7131de6b4c4c5b90b1d8133a4b9eda1d/?utm_source=claude_desktop",
                    "authors": "Yun-Fan Gao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did this compare with plain retrieval in one study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-74",
            "claim": "Query rewriting by the same small model that answers did not beat plain retrieve-then-answer, and it added latency and failure points",
            "grade": "moderate",
            "boundary": "One 2026 study of 12 quantized local generators on a reduced KILT-NQ set with one rewrite prompt",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Resource-Constrained Evaluation of Quantized Local LLMs for Retrieval-Augmented Generation on a Reduced-Corpus Setting",
                    "url": "https://consensus.app/papers/details/ec674c163e805d3c83e945bac14dcdee/?utm_source=claude_desktop",
                    "authors": "Márcio L. Lima de Oliveira et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did this compare with retrieval for its cost?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-40",
            "claim": "Putting file-level dependencies from static analysis into the prompt improved repository-level completion and was more cost-effective than retrieval augmentation",
            "grade": "moderate",
            "boundary": "One 2024 study on several code LLMs over CrossCodeEval. The two methods were complementary, not alternatives",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "STALL+: Boosting LLM-based Repository-level Code Completion with Static Analysis",
                    "url": "https://consensus.app/papers/details/7aae93bdebb2520186033a9e991cf89f/?utm_source=claude_desktop",
                    "authors": "Jun-Wei Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How do most of those studies score answers?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-41",
            "claim": "Retrieval augmentation research mostly scores answers by word overlap, and its results are too heterogeneous for a meta-analysis",
            "grade": "moderate",
            "boundary": "A 2025 systematic review of 128 studies from 2020 to 2025. A statement about the evidence base, not about any model",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "A Systematic Literature Review of Retrieval-Augmented Generation: Techniques, Metrics, and Challenges",
                    "url": "https://consensus.app/papers/details/497383253aa85076a0cb56e7b00d0a03/?utm_source=claude_desktop",
                    "authors": "Andrew Brown et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How do OCR errors affect the final answers?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-129",
            "claim": "Document parsing quality decides retrieval-augmented answer quality, because parsing and OCR errors propagate to the answer",
            "grade": "strong",
            "boundary": "Four independent 2024 to 2026 studies: PDF conversion pipelines from 86.2 to 94.1 percent accuracy, a structure-aware parser better on 47 percent of questions, no OCR solution fit to build a clean knowledge base, and a 2,965-document benchmark that names parsing as decisive",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "From PDF to RAG-Ready: Evaluating Document Conversion Frameworks for Domain-Specific Question Answering",
                    "url": "https://consensus.app/papers/details/81f80c44b9ee58e398c9efcf1efec27d/?utm_source=claude_desktop",
                    "authors": "José Guilherme Marques dos Santos et al.",
                    "year": 2026
                },
                {
                    "n": 148,
                    "title": "Revolutionizing Retrieval-Augmented Generation with Enhanced PDF Structure Recognition",
                    "url": "https://consensus.app/papers/details/1e3af0553ba35c3f84fce0ab7ae63d43/?utm_source=claude_desktop",
                    "authors": "D. Lin",
                    "year": 2024
                },
                {
                    "n": 149,
                    "title": "OCR Hinders RAG: Evaluating the Cascading Impact of OCR on Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/ed02e7cf62445c7a9fd135bae76e97b0/?utm_source=claude_desktop",
                    "authors": "Junyuan Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 150,
                    "title": "UDA: A Benchmark Suite for Retrieval Augmented Generation in Real-world Document Analysis",
                    "url": "https://consensus.app/papers/details/2e191b74955956b9abcfadfea02d9991/?utm_source=claude_desktop",
                    "authors": "Yu-Long Hui et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How do the two cost profiles differ?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-115",
            "claim": "Long-context inference costs more on every call as the context grows, even with prompt caching, while a retrieval store's read cost stays roughly fixed",
            "grade": "moderate",
            "boundary": "A 2026 cost model with GPT-5-mini, where retrieval-based memory became cheaper after about ten turns at 100K tokens, and a 2026 testbed where a retrieval baseline matched the top accuracy cluster at 8.4 times lower total cost",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Beyond the Context Window: A Cost-Performance Analysis of Fact-Based Memory vs. Long-Context LLMs for Persistent Agents",
                    "url": "https://consensus.app/papers/details/042c9b30709554caa06c059c1ddbea95/?utm_source=claude_desktop",
                    "authors": "Natchanon Pollertlam et al.",
                    "year": 2026
                },
                {
                    "n": 129,
                    "title": "Cost and Accuracy of Long-Term Memory in Distributed Multi-Agent Systems Based on Large Language Models",
                    "url": "https://consensus.app/papers/details/dbc2b7511c8f548385f6dc60994dff51/?utm_source=claude_desktop",
                    "authors": "Benedict Wolff et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do these near misses compare with unrelated passages?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-10",
            "claim": "Retrieved passages that score high on similarity but do not contain the answer hurt accuracy more than unrelated passages do",
            "grade": "moderate",
            "boundary": "2024 open models. In one study, adding random documents raised accuracy by up to 35 percent, while semantically related distractors misled every model tested",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "The Power of Noise: Redefining Retrieval for RAG Systems",
                    "url": "https://consensus.app/papers/details/d82bc4033e155e9e9a5db69308b01e75/?utm_source=claude_desktop",
                    "authors": "Florin Cuconasu et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "How Easily do Irrelevant Inputs Skew the Responses of Large Language Models?",
                    "url": "https://consensus.app/papers/details/25841d7386b15b43993a9a8defa92717/?utm_source=claude_desktop",
                    "authors": "Siye Wu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How does a dense retriever trained on them do?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-28",
            "claim": "Trained on in-domain questions, a dense retriever beat BM25 by 9 to 19 points in top-20 passage accuracy",
            "grade": "moderate",
            "boundary": "2020 BERT-based dual encoder on open-domain QA. The gain is in-domain, which is the boundary `-27` sets",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Dense Passage Retrieval for Open-Domain Question Answering",
                    "url": "https://consensus.app/papers/details/b4c663fbcb6c5e69b21f4f2d6911f49d/?utm_source=claude_desktop",
                    "authors": "Vladimir Karpukhin et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How does BM25 compare with an embedding retriever trained elsewhere?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-27",
            "claim": "BM25 keyword search is a robust zero-shot baseline, and dense retrievers trained on one domain often underperform it on another",
            "grade": "strong",
            "boundary": "2021 and 2022 retrievers on 18 English datasets, replicated in 11 languages and in Dutch in 2024. See `-29` for newer embedding models",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 47,
                    "title": "Mr. TyDi: A Multi-lingual Benchmark for Dense Retrieval",
                    "url": "https://consensus.app/papers/details/6b980204ec745981af9c75f4d2056630/?utm_source=claude_desktop",
                    "authors": "Xinyu Crystina Zhang et al.",
                    "year": 2021
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-48",
            "claim": "Dense embedding search always beats keyword search",
            "grade": "folklore",
            "boundary": "Searched for and contradicted out of domain and outside English. See `-27` and `-30`",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How does that compare with placing it first or last?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-15",
            "claim": "Models use information at the start or end of a long input better than information in the middle",
            "grade": "strong",
            "boundary": "First measured on 2023 models including GPT-3.5-Turbo. Replicated on GPT-4 and Claude 3 Opus in 2024, and in medical retrieval. See `-16` for where it stops holding",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Lost in the Middle: How Language Models Use Long Contexts",
                    "url": "https://consensus.app/papers/details/e1b180f71d3555a5b4b10bfddc86ae63/?utm_source=claude_desktop",
                    "authors": "Nelson F. Liu et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "Evaluating Language Model Context Windows: A \"Working Memory\" Test and Inference-time Correction",
                    "url": "https://consensus.app/papers/details/d91aba17bb54541f899e68165284f588/?utm_source=claude_desktop",
                    "authors": "A. Dsouza et al.",
                    "year": 2024
                },
                {
                    "n": 4,
                    "title": "Benchmarking Retrieval-Augmented Generation for Medicine",
                    "url": "https://consensus.app/papers/details/85dfac9a043e5c7cbb907c995df2b6ec/?utm_source=claude_desktop",
                    "authors": "Guang-Zhi Xiong et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-45",
            "claim": "A model uses its whole advertised context window equally well",
            "grade": "folklore",
            "boundary": "Searched for and contradicted across three benchmarks of 2024 and 2025 models. See `-17`",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "RULER: What's the Real Context Size of Your Long-Context Language Models?",
                    "url": "https://consensus.app/papers/details/9a1fd56577845b48842b1bf528740795/?utm_source=claude_desktop",
                    "authors": "Cheng-Ping Hsieh et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "NoLiMa: Long-Context Evaluation Beyond Literal Matching",
                    "url": "https://consensus.app/papers/details/0f219c1bc4d25d6684cedfae09121171/?utm_source=claude_desktop",
                    "authors": "Ali Modarressi et al.",
                    "year": 2025
                },
                {
                    "n": 35,
                    "title": "Long Context RAG Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/1fb466c3ff745c5092ed4f61279614ae/?utm_source=claude_desktop",
                    "authors": "Quinn Leng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How does the effect change as contracts get longer?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-21",
            "claim": "Self-consistency, sampling several answers and taking the most common, degrades performance on long-context tasks instead of improving it",
            "grade": "moderate",
            "boundary": "One 2024 study across several models. The degradation grew with context length and with smaller models, and did not depend on prompt format",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Self-Consistency Falls Short! The Adverse Effects of Positional Bias on Long-Context Problems",
                    "url": "https://consensus.app/papers/details/f3a287b068ed50a9bf00b5cf74e0815a/?utm_source=claude_desktop",
                    "authors": "Adam Byerly et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How does the position effect change at that fill level?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-16",
            "claim": "The lost-in-the-middle effect is strongest when the input fills up to half the window; past that, only a bias toward the end remains, and most 2024 models handle a single middle fact well but are biased by the spacing between several facts",
            "grade": "moderate",
            "boundary": "2024 and 2025 models, five commercial and six open in one study. This is the boundary on `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Positional Biases Shift as Inputs Approach Context Window Limits",
                    "url": "https://consensus.app/papers/details/48c635518fc5589fb3a492fc9433c1ae/?utm_source=claude_desktop",
                    "authors": "Blerta Veseli et al.",
                    "year": 2025
                },
                {
                    "n": 32,
                    "title": "Distance between Relevant Information Pieces Causes Bias in Long-Context LLMs",
                    "url": "https://consensus.app/papers/details/0e9d1f31bfa454828ebcb345e2262c96/?utm_source=claude_desktop",
                    "authors": "Runchu Tian et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How far does a no-gain result generalize?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-74",
            "claim": "Query rewriting by the same small model that answers did not beat plain retrieve-then-answer, and it added latency and failure points",
            "grade": "moderate",
            "boundary": "One 2026 study of 12 quantized local generators on a reduced KILT-NQ set with one rewrite prompt",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Resource-Constrained Evaluation of Quantized Local LLMs for Retrieval-Augmented Generation on a Reduced-Corpus Setting",
                    "url": "https://consensus.app/papers/details/ec674c163e805d3c83e945bac14dcdee/?utm_source=claude_desktop",
                    "authors": "Márcio L. Lima de Oliveira et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How hard did a 2024 benchmark find this task?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-141",
            "claim": "Automatic attribution checking is hard even for strong models: a fine-tuned GPT-3.5 reached about 80 percent macro-F1 on whether a claim is supported",
            "grade": "moderate",
            "boundary": "One 2024 benchmark compiled from existing attribution datasets, with over 300 error cases analyzed. See `-69`",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "AttributionBench: How Hard is Automatic Attribution Evaluation?",
                    "url": "https://consensus.app/papers/details/b708c87d54e55d6b86a1c13f6cee5d2b/?utm_source=claude_desktop",
                    "authors": "Yifei Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How large was the relative gain in one 2023 study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-38",
            "claim": "Adding retrieved cross-file context from the repository substantially improves code completion over the current file alone",
            "grade": "strong",
            "boundary": "2022 and 2023 code models including CodeGen and StarCoder: over 10 percent on one benchmark and 33.94 percent relative exact match on another",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "CrossCodeEval: A Diverse and Multilingual Benchmark for Cross-File Code Completion",
                    "url": "https://consensus.app/papers/details/4043607562065bdc83fa0978a6babdc8/?utm_source=claude_desktop",
                    "authors": "Yangruibo Ding et al.",
                    "year": 2023
                },
                {
                    "n": 66,
                    "title": "RepoCoder: Repository-Level Code Completion Through Iterative Retrieval and Generation",
                    "url": "https://consensus.app/papers/details/fe7b2822212859a6b924245adaec14b3/?utm_source=claude_desktop",
                    "authors": "Fengji Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 67,
                    "title": "CoCoMIC: Code Completion by Jointly Modeling In-file and Cross-file Context",
                    "url": "https://consensus.app/papers/details/604d9ba9ce0a58169cd0864590b9e8bc/?utm_source=claude_desktop",
                    "authors": "Yangruibo Ding et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How large were the gains from retrieving its documentation?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-120",
            "claim": "Retrieving API documentation lets a code model use libraries it was not trained on, with large gains",
            "grade": "strong",
            "boundary": "Three independent studies from 2022 to 2026, on CodeT5 and GPT-Neo through 2025 LLMs. Gains ranged from 52 percent relative pass@1 to 83 to 220 percent on less-common Python libraries",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "When Retrieval Augmentation Meets API Documentation: Can LLMs Code with Less-Common Libraries?",
                    "url": "https://consensus.app/papers/details/d9a4c10d08a75a23849bdbcc0a389ecb/?utm_source=claude_desktop",
                    "authors": "Jing-Yi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "DocPrompting: Generating Code by Retrieving the Docs",
                    "url": "https://consensus.app/papers/details/8c9b1ca2400458cfb72fbf6f63748191/?utm_source=claude_desktop",
                    "authors": "Shuyan Zhou et al.",
                    "year": 2022
                },
                {
                    "n": 136,
                    "title": "When Language Model Meets Private Library",
                    "url": "https://consensus.app/papers/details/49780dd87770550ea75bc158cb109c1d/?utm_source=claude_desktop",
                    "authors": "Dao-Guang Zan et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How much accuracy did it lose?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-12",
            "claim": "Every model tested loses accuracy as the share of noisy retrieved documents rises, but 2025-era frontier models lose little",
            "grade": "moderate",
            "boundary": "Claude-4 Sonnet lost 4.67 points at 80 percent noise on an Arabic benchmark. A second study across 11 LLMs found generally high robustness that varied by task",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Benchmarking retrieval augmented generation LLMs for Arabic noise robustness",
                    "url": "https://consensus.app/papers/details/ef8d555dbb4557d99b6367a126b7bd04/?utm_source=claude_desktop",
                    "authors": "Saleh Almohaimeed et al.",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Evaluating the Retrieval Robustness of Large Language Models",
                    "url": "https://consensus.app/papers/details/06981a2e11be5631b4fb372f3e8599b7/?utm_source=claude_desktop",
                    "authors": "Shuyang Cao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much can that one difference change accuracy?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-56",
            "claim": "Changing only the chunking, with the model and retriever held fixed, moves retrieval and answer quality by large margins",
            "grade": "strong",
            "boundary": "2025 and 2026 studies. Gemini 1.0 Pro clinical answers rose from 50 to 87 percent accurate with topic-aligned chunks on 30 questions, nDCG@5 roughly doubled across five embedding models, and structure-aware chunking won on enterprise documents",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Comparative Evaluation of Advanced Chunking for Retrieval-Augmented Generation in Large Language Models for Clinical Decision Support",
                    "url": "https://consensus.app/papers/details/77c9cb7a24e359448537da4266cf4607/?utm_source=claude_desktop",
                    "authors": "C. A. Gomez-Cabello et al.",
                    "year": 2025
                },
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "Evaluating Chunking Strategies For Retrieval-Augmented Generation in Oil and Gas Enterprise Documents",
                    "url": "https://consensus.app/papers/details/13549d64e1ca555bb4f9316a2850cb47/?utm_source=claude_desktop",
                    "authors": "Samuel Taiwo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much context would byte-exact deduplication remove?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-127",
            "claim": "Removing exact duplicate chunks cut a quarter of enterprise-style context with no measurable quality loss, but almost nothing on clean academic corpora",
            "grade": "moderate",
            "boundary": "One 2026 study across Gemini 2.5 Flash, Claude Sonnet 4.6, Llama 3.3 70B and GPT-5.1: 24.03 percent on enterprise patterns against 0.16 percent on BEIR",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Byte-Exact Deduplication in Retrieval-Augmented Generation: A Three-Regime Empirical Analysis Across Public Benchmarks",
                    "url": "https://consensus.app/papers/details/f0bb860f5ff65f5d829060b7e8131da1/?utm_source=claude_desktop",
                    "authors": "Sietse Schelpe",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did index choice change answer quality?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-09",
            "claim": "In a modular retrieval pipeline, the choice of retriever and similarity metric changes quality significantly, while the choice of index structure has a negligible effect",
            "grade": "moderate",
            "boundary": "A 2026 study with ANOVA across indexes, retrievers, rerankers and metrics on a QA system, and a 2026 benchmark where HNSW matched exact search. Index choice still matters for latency and cost",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "An Empirical Evaluation of Retrieval, Reranking, and Similarity for a Q&A-Based Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/7a0393178d7e5451ae02d0e57b8d12f6/?utm_source=claude_desktop",
                    "authors": "Harun Elkiran et al.",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "Comparative evaluation of embedding and generative model combinations in retrieval-augmented generation pipelines",
                    "url": "https://consensus.app/papers/details/cc7309c40355570e8826977b7942e7b5/?utm_source=claude_desktop",
                    "authors": "Mateo Hitl et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did retrieval add in a large biomedical study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-66",
            "claim": "For open models of 7B to 72B on biomedical questions, retrieval added only 1 to 2 points over no retrieval, and the choice of model mattered far more than the retriever or the corpus",
            "grade": "moderate",
            "boundary": "One 2026 study, five open models, ten datasets, four retrievers and four corpora. The boundary on `-01` for capable open models in a domain they already know",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "When Retrieval Doesn't Help: A Large-Scale Study of Biomedical RAG",
                    "url": "https://consensus.app/papers/details/ead6ed9116c25f2cb039adf0e15f05c5/?utm_source=claude_desktop",
                    "authors": "E. Nourbakhsh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-108",
            "claim": "Adding retrieval reliably improves a capable model's answers in a specialist domain",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names the belief and finds 1 to 2 points over no retrieval, and two studies find retrieval failing even with perfect documents. Serves Grounding in Sources. See `-66` and `-07`",
            "role": "distractor",
            "sources": [
                {
                    "n": 83,
                    "title": "When Retrieval Doesn't Help: A Large-Scale Study of Biomedical RAG",
                    "url": "https://consensus.app/papers/details/ead6ed9116c25f2cb039adf0e15f05c5/?utm_source=claude_desktop",
                    "authors": "E. Nourbakhsh et al.",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 16,
                    "title": "Evaluating the Retrieval Robustness of Large Language Models",
                    "url": "https://consensus.app/papers/details/06981a2e11be5631b4fb372f3e8599b7/?utm_source=claude_desktop",
                    "authors": "Shuyang Cao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much did that raise repair in a 2024 study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-104",
            "claim": "Repository-level bugs are much harder to fix from the buggy function alone, and precise repository context raised repair by up to 160 percent",
            "grade": "moderate",
            "boundary": "One 2024 study on 124 repository-level bugs. GPT-3.5 repaired 22.58 percent from function context, and three mainstream LLMs gained with precise context extraction",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "When Large Language Models Confront Repository-Level Automatic Program Repair: How Well They Done?",
                    "url": "https://consensus.app/papers/details/4424e99f5aff57eda138e47408c5c457/?utm_source=claude_desktop",
                    "authors": "Yu-Xiao Chen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much did the unsupported rate depend on the judge?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-139",
            "claim": "Unsupported claims in cited answers are more often invented specifics and overstatements than outright contradictions, and claims that depart from the source wording are more likely unsupported",
            "grade": "moderate",
            "boundary": "One 2026 audit of Gemini 2.5 Pro over 11,943 claim and video pairs, with 3.7 to 18.7 percent unsupported by judge strictness",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Auditing the Reliability of Multimodal Generative Search",
                    "url": "https://consensus.app/papers/details/56e76d0cf14c53b3a0716121f97da529/?utm_source=claude_desktop",
                    "authors": "Erfan Samieyan Sahneh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much does list position matter here?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-144",
            "claim": "When two retrieved sources compete, topical relevance and list position decide which one a model cites first, and formatting edits have little effect",
            "grade": "moderate",
            "boundary": "One 2026 study of 252,000 trials over six LLMs with counterbalanced source order",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "What Gets Cited: Competitive GEO in AI Answer Engines",
                    "url": "https://consensus.app/papers/details/c5ed7ec84ad85ceca9ca059f8803908c/?utm_source=claude_desktop",
                    "authors": "Rahul Vishwakarma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much of that window works well?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-17",
            "claim": "A model's effective context is far shorter than its advertised window: of 17 models claiming 32K tokens or more, only half performed satisfactorily at 32K",
            "grade": "strong",
            "boundary": "2024 RULER results, replicated in 2025 where 11 of 13 models claiming 128K fell below half their short-context score at 32K, and in a 20-model study where only a few of the newest held accuracy above 64K",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "RULER: What's the Real Context Size of Your Long-Context Language Models?",
                    "url": "https://consensus.app/papers/details/9a1fd56577845b48842b1bf528740795/?utm_source=claude_desktop",
                    "authors": "Cheng-Ping Hsieh et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "NoLiMa: Long-Context Evaluation Beyond Literal Matching",
                    "url": "https://consensus.app/papers/details/0f219c1bc4d25d6684cedfae09121171/?utm_source=claude_desktop",
                    "authors": "Ali Modarressi et al.",
                    "year": 2025
                },
                {
                    "n": 35,
                    "title": "Long Context RAG Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/1fb466c3ff745c5092ed4f61279614ae/?utm_source=claude_desktop",
                    "authors": "Quinn Leng et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-45",
            "claim": "A model uses its whole advertised context window equally well",
            "grade": "folklore",
            "boundary": "Searched for and contradicted across three benchmarks of 2024 and 2025 models. See `-17`",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "RULER: What's the Real Context Size of Your Long-Context Language Models?",
                    "url": "https://consensus.app/papers/details/9a1fd56577845b48842b1bf528740795/?utm_source=claude_desktop",
                    "authors": "Cheng-Ping Hsieh et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "NoLiMa: Long-Context Evaluation Beyond Literal Matching",
                    "url": "https://consensus.app/papers/details/0f219c1bc4d25d6684cedfae09121171/?utm_source=claude_desktop",
                    "authors": "Ali Modarressi et al.",
                    "year": 2025
                },
                {
                    "n": 35,
                    "title": "Long Context RAG Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/1fb466c3ff745c5092ed4f61279614ae/?utm_source=claude_desktop",
                    "authors": "Quinn Leng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often was the right evidence in the cited sources?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-138",
            "claim": "Many wrong cited answers are wrong even though the cited sources contain the right evidence",
            "grade": "moderate",
            "boundary": "One 2026 audit of Google AI summaries on 14,175 MS MARCO queries: 32.31 percent incorrect, and 56.16 percent of those errors with supporting evidence in the cited sources",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Answer First, Evidence Second? Uncovering Hidden Risks in Well-Structured AI Search Summaries",
                    "url": "https://consensus.app/papers/details/d82b6cf5635259e8a55a67bfa3b61de3/?utm_source=claude_desktop",
                    "authors": "Jinman Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How should the passage count be set for each?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-14",
            "claim": "The best number of retrieved passages depends on the task: 5 to 10 for question answering, while code generation needs a setting tuned to the scenario",
            "grade": "moderate",
            "boundary": "Three LLMs over QA and code, 2024. Long-form QA across eight LLMs improved up to 15 snippets and then stalled",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "On the Influence of Context Size and Model Choice in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/8d9089c696a258bdaffe6bc5bb01acd3/?utm_source=claude_desktop",
                    "authors": "Juraj Vladika et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-46",
            "claim": "Retrieving more passages always improves the answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. One source states the assumption directly and then measures quality rising and falling as passages are added. See `-13`",
            "role": "distractor",
            "sources": [
                {
                    "n": 25,
                    "title": "Long-Context LLMs Meet RAG: Overcoming Challenges for Long Inputs in RAG",
                    "url": "https://consensus.app/papers/details/bfbf9699a5295604bfc487e3fa891b9f/?utm_source=claude_desktop",
                    "authors": "Bowen Jin et al.",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "On the Influence of Context Size and Model Choice in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/8d9089c696a258bdaffe6bc5bb01acd3/?utm_source=claude_desktop",
                    "authors": "Juraj Vladika et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well did people judge retrievability in one study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-65",
            "claim": "Neither engineers nor LLMs can tell by reading which version of a document will retrieve better: majority judgments fell at or below chance",
            "grade": "moderate",
            "boundary": "One 2026 study, 100 manufacturing cases, five engineers and five 2025-era LLMs, with one chunk a case",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Evaluating Data Suitability for RAG Systems in Manufacturing: A Comparison Between Human and LLM Judgments",
                    "url": "https://consensus.app/papers/details/5e62ec9915d05984a8ed86f86b4c60bd/?utm_source=claude_desktop",
                    "authors": "T. Keller et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well do such models handle repository-level tasks?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-101",
            "claim": "Even with the whole repository in context, frontier models struggle on repository-level tasks, and longer contexts did not consistently help",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 benchmarks. GPT-5 passed 37.57 percent of masked-file reconstructions in the full-context setting, and the best of seven models reached 69.1 percent even with oracle context",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "RepoReasoner: Evaluating Repository-Level Code Reasoning Ability of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/087da46c93e85bd5975e017bb4a89638/?utm_source=claude_desktop",
                    "authors": "Yan-Lin Wang et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "ReCUBE: Evaluating Repository-Level Context Utilization in Code Generation",
                    "url": "https://consensus.app/papers/details/2b50d7dfeb7d5dd493e51b4f1a5617bc/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "CoReQA: Uncovering Potentials of Language Models in Code Repository Question Answering",
                    "url": "https://consensus.app/papers/details/56da47842e8a5a2ba0a5f001a899d418/?utm_source=claude_desktop",
                    "authors": "Jialiang Chen et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-100",
            "claim": "More repository context, up to the whole repository, makes a code model better at repository tasks",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer contexts did not consistently help, and long-context models given the entire repository struggled. Serves Code & Repository Context. See `-101`",
            "role": "distractor",
            "sources": [
                {
                    "n": 119,
                    "title": "RepoReasoner: Evaluating Repository-Level Code Reasoning Ability of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/087da46c93e85bd5975e017bb4a89638/?utm_source=claude_desktop",
                    "authors": "Yan-Lin Wang et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "ReCUBE: Evaluating Repository-Level Context Utilization in Code Generation",
                    "url": "https://consensus.app/papers/details/2b50d7dfeb7d5dd493e51b4f1a5617bc/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "CoReQA: Uncovering Potentials of Language Models in Code Repository Question Answering",
                    "url": "https://consensus.app/papers/details/56da47842e8a5a2ba0a5f001a899d418/?utm_source=claude_desktop",
                    "authors": "Jialiang Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How widely did their hallucination rates range?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-03",
            "claim": "Retrieval augmentation reduces hallucination but does not remove it: commercial retrieval-based legal research tools hallucinated on 17 to 33 percent of queries",
            "grade": "strong",
            "boundary": "Preregistered evaluation of 2024 products built on GPT-4-era models. Eight 2026 legal systems ranged from under 10 percent to nearly half, and a corpus of about 18,000 retrieval-augmented responses still held unsupported claims",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools",
                    "url": "https://consensus.app/papers/details/5eb81da8ef5d5de0b39ce65eb458f2ad/?utm_source=claude_desktop",
                    "authors": "Varun Magesh et al.",
                    "year": 2024
                },
                {
                    "n": 8,
                    "title": "How Much Do Legal RAG Systems Still Hallucinate?",
                    "url": "https://consensus.app/papers/details/4480b1f45b65552991da129f146cf295/?utm_source=claude_desktop",
                    "authors": "Souvick Das et al.",
                    "year": 2026
                },
                {
                    "n": 9,
                    "title": "RAGTruth: A Hallucination Corpus for Developing Trustworthy Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/273c8244b1e75e84a53b81485a84d5aa/?utm_source=claude_desktop",
                    "authors": "Yuan-Hao Wu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Is a passage-filtering step more or less valuable here?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-78",
            "claim": "A passage-selection step matters most for weaker generators and ambiguous tasks, and adds little for a strong generator on a clear task, where recall decides the outcome",
            "grade": "moderate",
            "boundary": "One 2024 controlled study mixing gold and distractor knowledge across generators",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "How Does Knowledge Selection Help Retrieval Augmented Generation?",
                    "url": "https://consensus.app/papers/details/22e07433034956fab0bd2ab2c6f9b3c5/?utm_source=claude_desktop",
                    "authors": "Xiangci Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Is it worth the extra cost over fixed token windows?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-57",
            "claim": "Semantic chunking does not deliver gains consistent enough to justify its extra computation over fixed-size token chunking",
            "grade": "strong",
            "boundary": "2024 to 2026 studies on document, evidence and answer tasks with 2024 to 2026 embedding models and Llama-era generators. The comparison is with token windows, not character windows, which is why `-53` stays contested",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Is Semantic Chunking Worth the Computational Cost?",
                    "url": "https://consensus.app/papers/details/8a1da9c1f10a5fbca780d984cbacda64/?utm_source=claude_desktop",
                    "authors": "Renyi Qu et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                },
                {
                    "n": 63,
                    "title": "Evaluating Chunking Strategies for Retrieval-Augmented Generation on Academic Texts",
                    "url": "https://consensus.app/papers/details/1f0d7db3da115816869a9a8c2f58bf69/?utm_source=claude_desktop",
                    "authors": "Valentin J. J. Kreileder et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "Beyond Chunk-Then-Embed: A Comprehensive Taxonomy and Evaluation of Document Chunking Strategies for Information Retrieval",
                    "url": "https://consensus.app/papers/details/6399cf228dac538c8639c501cd5dd9bc/?utm_source=claude_desktop",
                    "authors": "Yong Zhou et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-111",
            "claim": "Semantic chunking is always worth its extra computation",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2024 study names the assumption and finds no consistent gain to justify the cost. Serves Chunking & Document Preparation. See `-57`",
            "role": "distractor",
            "sources": [
                {
                    "n": 76,
                    "title": "Is Semantic Chunking Worth the Computational Cost?",
                    "url": "https://consensus.app/papers/details/8a1da9c1f10a5fbca780d984cbacda64/?utm_source=claude_desktop",
                    "authors": "Renyi Qu et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Is picking the largest model enough to ensure faithfulness?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-70",
            "claim": "Models often fail to stay faithful to retrieved context that is unanswerable, inconsistent or counterfactual, and larger models were not more faithful",
            "grade": "moderate",
            "boundary": "FaithEval, 4.9K problems over open and proprietary models of 2024. Agrees with `-11`",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "FaithEval: Can Your Language Model Stay Faithful to Context, Even If \"The Moon is Made of Marshmallows\"",
                    "url": "https://consensus.app/papers/details/bfb487991943551d887b50bf549e7147/?utm_source=claude_desktop",
                    "authors": "Yifei Ming et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Is specialization likely to pay off, per a 2026 study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-76",
            "claim": "Language-specialized embedding models gave no measurable retrieval advantage over the leading general ones",
            "grade": "moderate",
            "boundary": "One 2026 Turkish study, five embedding models, paired tests over 9,000 graded answers. See `-30` for where language does matter",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Comparing Chunking and Embedding Strategies for Turkish RAG Systems",
                    "url": "https://consensus.app/papers/details/943b33e99ded5a02bce68238c23bb8d1/?utm_source=claude_desktop",
                    "authors": "Mustafa Sertac Turkel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Per a systematic review, what best curbs hallucination here?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-04",
            "claim": "In healthcare studies, retrieval augmentation cut hallucinations by 30 to 50 percent, and retrieval combined with a verification step outperformed either method alone",
            "grade": "moderate",
            "boundary": "One systematic review of 44 studies from 2019 to 2025, mostly GPT-3.5 and GPT-4 era. Human review reached larger reductions at a scalability cost",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Mitigating hallucinations in healthcare AI: a systematic review of evidence-based strategies",
                    "url": "https://consensus.app/papers/details/d3685ab2f0955d81a07ddda1d1a343d9/?utm_source=claude_desktop",
                    "authors": "Sanjay Basu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-44",
            "claim": "Retrieval augmentation eliminates hallucination",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Legal vendors claimed it in 2024, and the preregistered evaluation of their products found 17 to 33 percent hallucination. See `-03`",
            "role": "distractor",
            "sources": [
                {
                    "n": 7,
                    "title": "Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools",
                    "url": "https://consensus.app/papers/details/5eb81da8ef5d5de0b39ce65eb458f2ad/?utm_source=claude_desktop",
                    "authors": "Varun Magesh et al.",
                    "year": 2024
                },
                {
                    "n": 8,
                    "title": "How Much Do Legal RAG Systems Still Hallucinate?",
                    "url": "https://consensus.app/papers/details/4480b1f45b65552991da129f146cf295/?utm_source=claude_desktop",
                    "authors": "Souvick Das et al.",
                    "year": 2026
                },
                {
                    "n": 9,
                    "title": "RAGTruth: A Hallucination Corpus for Developing Trustworthy Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/273c8244b1e75e84a53b81485a84d5aa/?utm_source=claude_desktop",
                    "authors": "Yuan-Hao Wu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What best explains the drop in accuracy?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-19",
            "claim": "Input length alone degrades performance by 13.9 to 85 percent even when the model retrieves every relevant fact, and even when the extra tokens are whitespace",
            "grade": "moderate",
            "boundary": "One 2025 study across five open and closed models, including GPT-4o, on math, QA and code, all within the claimed window. Reciting the evidence before answering recovered up to 4 percent",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Context Length Alone Hurts LLM Performance Despite Perfect Retrieval",
                    "url": "https://consensus.app/papers/details/1aecfc3c99265aeab55fa1d25acf1135/?utm_source=claude_desktop",
                    "authors": "Yu-Feng Du et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-49",
            "claim": "Once retrieval puts the right passage in the context, the model will use it correctly",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: performance falls with length even under perfect retrieval, and up to 12.6 percent of samples failed with perfect documents. See `-19` and `-07`",
            "role": "distractor",
            "sources": [
                {
                    "n": 36,
                    "title": "Context Length Alone Hurts LLM Performance Despite Perfect Retrieval",
                    "url": "https://consensus.app/papers/details/1aecfc3c99265aeab55fa1d25acf1135/?utm_source=claude_desktop",
                    "authors": "Yu-Feng Du et al.",
                    "year": 2025
                },
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can a reranker do when first results are strong?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-75",
            "claim": "Reranking every query is suboptimal: when first-stage retrieval is already strong, reranking can make results worse",
            "grade": "moderate",
            "boundary": "A 2026 benchmark with open cross-encoder rerankers, where deciding per query raised Recall@1 by about 6 percent, and a 2024 study where selection added little for a strong generator",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "When to Rerank? Adaptive Reranking Decisions for Efficient Information Retrieval",
                    "url": "https://consensus.app/papers/details/f14179d1f30859f88f7319b9c7ee1a1b/?utm_source=claude_desktop",
                    "authors": "Carlos Gonzalez-Gamella et al.",
                    "year": 2026
                },
                {
                    "n": 87,
                    "title": "How Does Knowledge Selection Help Retrieval Augmented Generation?",
                    "url": "https://consensus.app/papers/details/22e07433034956fab0bd2ab2c6f9b3c5/?utm_source=claude_desktop",
                    "authors": "Xiangci Li et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-113",
            "claim": "Adding a reranker always improves retrieval results",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names universal reranking as common practice and finds it degrades results when first-stage retrieval is strong. Serves Search & Ranking. See `-75`",
            "role": "distractor",
            "sources": [
                {
                    "n": 109,
                    "title": "When to Rerank? Adaptive Reranking Decisions for Efficient Information Retrieval",
                    "url": "https://consensus.app/papers/details/f14179d1f30859f88f7319b9c7ee1a1b/?utm_source=claude_desktop",
                    "authors": "Carlos Gonzalez-Gamella et al.",
                    "year": 2026
                },
                {
                    "n": 87,
                    "title": "How Does Knowledge Selection Help Retrieval Augmented Generation?",
                    "url": "https://consensus.app/papers/details/22e07433034956fab0bd2ab2c6f9b3c5/?utm_source=claude_desktop",
                    "authors": "Xiangci Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can compression also enable beyond speed?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-82",
            "claim": "Compressing the context saves end-to-end time only when prompt length, compression ratio and hardware are matched, and outside that window the compression step cancels the gain",
            "grade": "moderate",
            "boundary": "One 2026 study, 30,000 queries over several open LLMs and three GPU classes, with up to 18 percent speed-up from LLMLingua",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Prompt Compression in the Wild: Measuring Latency, Rate Adherence, and Quality for Faster LLM Inference",
                    "url": "https://consensus.app/papers/details/3077878c97325c0eab1c7b7c9d9fe1fd/?utm_source=claude_desktop",
                    "authors": "Cornelius Kummer et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can happen to accuracy compared with no retrieval?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-06",
            "claim": "Adding retrieval can lower accuracy below the no-retrieval baseline when most retrieved passages are irrelevant",
            "grade": "strong",
            "boundary": "Five open-domain QA benchmarks on 2023 models. An expert evaluation on GPT-4o and Llama-3.1-8B found only 22 percent of top-16 passages relevant and factuality down by up to 6 percent. A clinical preprint on GPT-4o-mini found unsupported claims rise from 5 to 43.6 percent",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Making Retrieval-Augmented Language Models Robust to Irrelevant Context",
                    "url": "https://consensus.app/papers/details/c4d276608a9f598e94956c78b029a5f8/?utm_source=claude_desktop",
                    "authors": "Ori Yoran et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "Rethinking Retrieval-Augmented Generation for Medicine: A Large-Scale, Systematic Expert Evaluation and Practical Insights",
                    "url": "https://consensus.app/papers/details/827e8b3e9304511593e918d03bcff310/?utm_source=claude_desktop",
                    "authors": "Hyunjae Kim et al.",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Representation Before Retrieval: Structured Patient Artifacts Reduce Hallucination in Clinical AI Systems",
                    "url": "https://consensus.app/papers/details/beb2834c705154cdb54c6a276b86fe16/?utm_source=claude_desktop",
                    "authors": "J. Scanlin et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-44",
            "claim": "Retrieval augmentation eliminates hallucination",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Legal vendors claimed it in 2024, and the preregistered evaluation of their products found 17 to 33 percent hallucination. See `-03`",
            "role": "distractor",
            "sources": [
                {
                    "n": 7,
                    "title": "Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools",
                    "url": "https://consensus.app/papers/details/5eb81da8ef5d5de0b39ce65eb458f2ad/?utm_source=claude_desktop",
                    "authors": "Varun Magesh et al.",
                    "year": 2024
                },
                {
                    "n": 8,
                    "title": "How Much Do Legal RAG Systems Still Hallucinate?",
                    "url": "https://consensus.app/papers/details/4480b1f45b65552991da129f146cf295/?utm_source=claude_desktop",
                    "authors": "Souvick Das et al.",
                    "year": 2026
                },
                {
                    "n": 9,
                    "title": "RAGTruth: A Hallucination Corpus for Developing Trustworthy Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/273c8244b1e75e84a53b81485a84d5aa/?utm_source=claude_desktop",
                    "authors": "Yuan-Hao Wu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What can happen to accuracy, besides the cost?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-22",
            "claim": "Selecting or compressing the context to fewer tokens can raise accuracy as well as cutting cost",
            "grade": "moderate",
            "boundary": "Up to 21.4 percent better with about four times fewer tokens on GPT-3.5-Turbo in 2023. Order-preserving retrieval in 2024 beat full long context with far fewer tokens",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "LongLLMLingua: Accelerating and Enhancing LLMs in Long Context Scenarios via Prompt Compression",
                    "url": "https://consensus.app/papers/details/2f9c0ff2b7515a63b11ab6112f453cdb/?utm_source=claude_desktop",
                    "authors": "Huiqiang Jiang et al.",
                    "year": 2023
                },
                {
                    "n": 26,
                    "title": "In Defense of RAG in the Era of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/8aa63075acb55bb9928a43e9e3aba7d0/?utm_source=claude_desktop",
                    "authors": "Tan Yu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can happen to end-to-end latency?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-82",
            "claim": "Compressing the context saves end-to-end time only when prompt length, compression ratio and hardware are matched, and outside that window the compression step cancels the gain",
            "grade": "moderate",
            "boundary": "One 2026 study, 30,000 queries over several open LLMs and three GPU classes, with up to 18 percent speed-up from LLMLingua",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Prompt Compression in the Wild: Measuring Latency, Rate Adherence, and Quality for Faster LLM Inference",
                    "url": "https://consensus.app/papers/details/3077878c97325c0eab1c7b7c9d9fe1fd/?utm_source=claude_desktop",
                    "authors": "Cornelius Kummer et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can removing those already-known facts do?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-128",
            "claim": "Knowledge the model already holds can be pruned from the corpus with little loss, and that redundant knowledge hurt questions the model could answer alone",
            "grade": "moderate",
            "boundary": "One 2025 study that pruned 30 percent of Wikipedia and sped retrieval by 27 percent with under 2 points of loss",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Zero-RAG: towards retrieval-augmented generation with zero redundant knowledge",
                    "url": "https://consensus.app/papers/details/e800af648c585ebd8eb2837f112a4aa9/?utm_source=claude_desktop",
                    "authors": "Qi Luo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can still change the model's answer?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-85",
            "claim": "With the right document fixed in first place, answers still changed substantially across orderings of the other retrieved documents",
            "grade": "moderate",
            "boundary": "One 2026 study, top-5 retrieval on three QA datasets with open models",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Stable-RAG: Mitigating Retrieval-Permutation-Induced Hallucinations in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/5681b791bf585acbb16bb43e95081e91/?utm_source=claude_desktop",
                    "authors": "Qianchi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What ceiling did a 2024 benchmark report?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-141",
            "claim": "Automatic attribution checking is hard even for strong models: a fine-tuned GPT-3.5 reached about 80 percent macro-F1 on whether a claim is supported",
            "grade": "moderate",
            "boundary": "One 2024 benchmark compiled from existing attribution datasets, with over 300 error cases analyzed. See `-69`",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "AttributionBench: How Hard is Automatic Attribution Evaluation?",
                    "url": "https://consensus.app/papers/details/b708c87d54e55d6b86a1c13f6cee5d2b/?utm_source=claude_desktop",
                    "authors": "Yifei Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What control did a 2026 study say such claims need?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-79",
            "claim": "When retrieved text is summarized, filtered or reworded, accuracy depends on whether the answer-bearing content survives, not on the wording, structure or length",
            "grade": "moderate",
            "boundary": "A 2026 comparison of fourteen representations across four generators, and a 2025 study that found some compressors drop key details",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "On the impact of retrieved content representations in RAG Pipelines",
                    "url": "https://consensus.app/papers/details/ac6e78993a1d506f9ce7cbb577a820f7/?utm_source=claude_desktop",
                    "authors": "Jonathan J. Ross et al.",
                    "year": 2026
                },
                {
                    "n": 113,
                    "title": "Understanding and Improving Information Preservation in Prompt Compression for LLMs",
                    "url": "https://consensus.app/papers/details/7f441b4817605a38b2a11b72c97235e9/?utm_source=claude_desktop",
                    "authors": "Weronika Lajewska et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What cost did a 2026 study weigh against the gain?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-63",
            "claim": "Evidence split across chunk boundaries is a measurable failure, and expanding a hit to its neighboring chunks recovers it at a token cost",
            "grade": "moderate",
            "boundary": "A 2026 study traced 17.9 percent of failures to chunk boundaries with Llama-3.1-8B. A 2026 policy reached 92.8 percent recall on boundary-split queries with text-embedding-3-large and BGE models",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                },
                {
                    "n": 81,
                    "title": "SCAR: Semantic Continuity-Aware Retrieval for Efficient Context Expansion in RAG",
                    "url": "https://consensus.app/papers/details/ab3f7c8efd5c50219ec9b2612f7dc46f/?utm_source=claude_desktop",
                    "authors": "Nathanaël Langlois",
                    "year": 2026
                }
            ]
        }
    ],
    "What decided accuracy across these representations?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-79",
            "claim": "When retrieved text is summarized, filtered or reworded, accuracy depends on whether the answer-bearing content survives, not on the wording, structure or length",
            "grade": "moderate",
            "boundary": "A 2026 comparison of fourteen representations across four generators, and a 2025 study that found some compressors drop key details",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "On the impact of retrieved content representations in RAG Pipelines",
                    "url": "https://consensus.app/papers/details/ac6e78993a1d506f9ce7cbb577a820f7/?utm_source=claude_desktop",
                    "authors": "Jonathan J. Ross et al.",
                    "year": 2026
                },
                {
                    "n": 113,
                    "title": "Understanding and Improving Information Preservation in Prompt Compression for LLMs",
                    "url": "https://consensus.app/papers/details/7f441b4817605a38b2a11b72c97235e9/?utm_source=claude_desktop",
                    "authors": "Weronika Lajewska et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2022 and 2024 studies find retrieval allows?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-02",
            "claim": "With retrieval, a smaller model can match a much larger one: a retrieval-augmented model beat a 540B model by 3 points with 50 times fewer parameters, and medical retrieval lifted GPT-3.5 and Mixtral to GPT-4 level",
            "grade": "moderate",
            "boundary": "The 540B model is PaLM: in 2022, the 11B Atlas beat it on Natural Questions with 64 examples [5]. The medical result is from 2024 [4]. A third benchmark finds that smaller models gain more from retrieval than larger ones",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Few-shot Learning with Retrieval Augmented Language Models",
                    "url": "https://consensus.app/papers/details/0884bb4cc99f562d9b24c3cf1fe0bc33/?utm_source=claude_desktop",
                    "authors": "Gautier Izacard et al.",
                    "year": 2022
                },
                {
                    "n": 4,
                    "title": "Benchmarking Retrieval-Augmented Generation for Medicine",
                    "url": "https://consensus.app/papers/details/85dfac9a043e5c7cbb907c995df2b6ec/?utm_source=claude_desktop",
                    "authors": "Guang-Zhi Xiong et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "U-NIAH: Unified RAG and LLM Evaluation for Long Context Needle-in-a-Haystack",
                    "url": "https://consensus.app/papers/details/7131de6b4c4c5b90b1d8133a4b9eda1d/?utm_source=claude_desktop",
                    "authors": "Yun-Fan Gao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2023 and 2024 studies on 70B models find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-25",
            "claim": "Retrieval improves a model's results regardless of its context window size",
            "grade": "moderate",
            "boundary": "Llama2-70B at 4K and 32K in 2023, and Llama3-70B-based models at 32K and 128K in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-47",
            "claim": "Long-context models make retrieval augmentation unnecessary",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The belief is the stated motivation of several 2024 and 2025 comparisons, and none found long context winning in general. See `-24`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs - No Silver Bullet for LC or RAG Routing",
                    "url": "https://consensus.app/papers/details/0f15b878f12e59118a10a068e1aa2e71/?utm_source=claude_desktop",
                    "authors": "Kuan Li et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did 2023 studies find about the small one?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-103",
            "claim": "A small code model trained to use repository context can outperform a far larger model that lacks it",
            "grade": "moderate",
            "boundary": "A 2023 study where a model trained with repository context beat the 73 times larger CodeGen-16B on single-line completion, and a 2023 study where a 1.1B model with static-analysis guidance beat text-davinci-003 on compilation",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "RepoFusion: Training Code Models to Understand Your Repository",
                    "url": "https://consensus.app/papers/details/5a89ddf1ddaa5b7bb25d3663a9f824d9/?utm_source=claude_desktop",
                    "authors": "Disha Shrivastava et al.",
                    "year": 2023
                },
                {
                    "n": 102,
                    "title": "Monitor-Guided Decoding of Code LMs with Static Analysis of Repository Context",
                    "url": "https://consensus.app/papers/details/8e8dd9ea085d5aeda36210cfa9e3868d/?utm_source=claude_desktop",
                    "authors": "Lakshya A Agrawal et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did 2024 and 2025 comparisons find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-26",
            "claim": "A simple retrieve-then-read pipeline that keeps passages in document order matches or beats more elaborate multi-stage pipelines",
            "grade": "moderate",
            "boundary": "2024 and 2025 comparisons under matched token budgets, on long-context QA benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Stronger Baselines for Retrieval-Augmented Generation with Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/13111c6ed7f55ec287bfb1558ef3378f/?utm_source=claude_desktop",
                    "authors": "Alex Laitenberger et al.",
                    "year": 2025
                },
                {
                    "n": 26,
                    "title": "In Defense of RAG in the Era of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/8aa63075acb55bb9928a43e9e3aba7d0/?utm_source=claude_desktop",
                    "authors": "Tan Yu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 2024 comparisons find about single metrics?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-69",
            "claim": "Automatic faithfulness metrics struggle to tell a citation that partly supports a claim from one that fully supports it or not at all, and no single metric was best",
            "grade": "moderate",
            "boundary": "2024 comparisons against human judgments of citation support, and a 2026 study that found RAGAs faithfulness of limited reliability on academic texts",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Towards Fine-Grained Citation Evaluation in Generated Text: A Comparative Analysis of Faithfulness Metrics",
                    "url": "https://consensus.app/papers/details/d84b0f5768835a3bb7cc5a705237f197/?utm_source=claude_desktop",
                    "authors": "Weijia Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "Evaluating Chunking Strategies for Retrieval-Augmented Generation on Academic Texts",
                    "url": "https://consensus.app/papers/details/1f0d7db3da115816869a9a8c2f58bf69/?utm_source=claude_desktop",
                    "authors": "Valentin J. J. Kreileder et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did 2024 studies find this permutation voting did?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-43",
            "claim": "Positional bias can be reduced at inference time: calibrating attention or permuting the documents across several runs and voting improved long-context accuracy by up to 15 and 24 points",
            "grade": "moderate",
            "boundary": "2024 studies on open models and on GPT-4 and Claude 3 Opus era models. Both cost extra computation",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Found in the Middle: Calibrating Positional Attention Bias Improves Long Context Utilization",
                    "url": "https://consensus.app/papers/details/694c246f6c4750f893e1b08a0ad3f62e/?utm_source=claude_desktop",
                    "authors": "Cheng-Yu Hsieh et al.",
                    "year": 2024
                },
                {
                    "n": 30,
                    "title": "Evaluating Language Model Context Windows: A \"Working Memory\" Test and Inference-time Correction",
                    "url": "https://consensus.app/papers/details/d91aba17bb54541f899e68165284f588/?utm_source=claude_desktop",
                    "authors": "A. Dsouza et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 2025 benchmarks find about reasoning models there?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-20",
            "claim": "Reasoning models and chain-of-thought prompting do not rescue long-context retrieval, and reasoning models were more easily distracted",
            "grade": "moderate",
            "boundary": "Two 2025 benchmarks covering 2024 and 2025 reasoning models",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "NoLiMa: Long-Context Evaluation Beyond Literal Matching",
                    "url": "https://consensus.app/papers/details/0f219c1bc4d25d6684cedfae09121171/?utm_source=claude_desktop",
                    "authors": "Ali Modarressi et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "U-NIAH: Unified RAG and LLM Evaluation for Long Context Needle-in-a-Haystack",
                    "url": "https://consensus.app/papers/details/7131de6b4c4c5b90b1d8133a4b9eda1d/?utm_source=claude_desktop",
                    "authors": "Yun-Fan Gao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2025 interviews find about industry evaluation?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-105",
            "claim": "Industry teams evaluate their retrieval-augmented systems mainly by human review rather than by automated metrics",
            "grade": "moderate",
            "boundary": "Two 2025 interview studies with 13 and 16 practitioners, on systems mostly at the prototype stage",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Retrieval-Augmented Generation in Industry: An Interview Study on Use Cases, Requirements, Challenges, and Evaluation",
                    "url": "https://consensus.app/papers/details/861246c820105c87801046527d3a2aa6/?utm_source=claude_desktop",
                    "authors": "Lorenz Brehme et al.",
                    "year": 2025
                },
                {
                    "n": 126,
                    "title": "Data Quality Challenges in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/9ebaad7d0b1254e09dd60a08c0e5b557/?utm_source=claude_desktop",
                    "authors": "Leopold Müller et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2025 long-context benchmarks find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-20",
            "claim": "Reasoning models and chain-of-thought prompting do not rescue long-context retrieval, and reasoning models were more easily distracted",
            "grade": "moderate",
            "boundary": "Two 2025 benchmarks covering 2024 and 2025 reasoning models",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "NoLiMa: Long-Context Evaluation Beyond Literal Matching",
                    "url": "https://consensus.app/papers/details/0f219c1bc4d25d6684cedfae09121171/?utm_source=claude_desktop",
                    "authors": "Ali Modarressi et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "U-NIAH: Unified RAG and LLM Evaluation for Long Context Needle-in-a-Haystack",
                    "url": "https://consensus.app/papers/details/7131de6b4c4c5b90b1d8133a4b9eda1d/?utm_source=claude_desktop",
                    "authors": "Yun-Fan Gao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2026 pipeline studies find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-72",
            "claim": "Approximate nearest-neighbor indexing such as HNSW matched exact search quality while cutting query latency",
            "grade": "moderate",
            "boundary": "2026 studies of question-answering pipelines with open embedding models. Agrees with `-09`: the index decides latency, not quality",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Comparative evaluation of embedding and generative model combinations in retrieval-augmented generation pipelines",
                    "url": "https://consensus.app/papers/details/cc7309c40355570e8826977b7942e7b5/?utm_source=claude_desktop",
                    "authors": "Mateo Hitl et al.",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "An Empirical Evaluation of Retrieval, Reranking, and Similarity for a Q&A-Based Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/7a0393178d7e5451ae02d0e57b8d12f6/?utm_source=claude_desktop",
                    "authors": "Harun Elkiran et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did 2026 studies add to fix this?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-122",
            "claim": "Even with accurate API documentation in context, models still misuse private-library APIs, because documentation tells them what to call more than how",
            "grade": "moderate",
            "boundary": "Two 2026 studies on three or more mainstream LLMs with oracle documentation retrieval",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "To See is Not to Master: Teaching LLMs to Use Private Libraries for Code Generation",
                    "url": "https://consensus.app/papers/details/45209691c58856ee9133e0fe4e2baf1c/?utm_source=claude_desktop",
                    "authors": "Yi-Tong Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 139,
                    "title": "Learning from Execution: Self-Evolving Memory for Private-Library Code Generation",
                    "url": "https://consensus.app/papers/details/d9692457f2345b5ca216b520b44ee6b5/?utm_source=claude_desktop",
                    "authors": "Mo Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did 2026 studies find about such predictors?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-68",
            "claim": "Retrieving only for questions predicted to benefit gives better answers than retrieving for every question",
            "grade": "moderate",
            "boundary": "2026 studies on open-domain QA, and a 2024 study on code completion with 2024 code models where selective retrieval also cut inference time by up to 70 percent",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Predicting the Benefit of Retrieval Augmentation in Open-Domain Question Answering",
                    "url": "https://consensus.app/papers/details/8870ce9ab7505cc69d4708e86fc5effc/?utm_source=claude_desktop",
                    "authors": "Or Dado et al.",
                    "year": 2026
                },
                {
                    "n": 92,
                    "title": "Adaptive Query Performance Prediction for Retrieval-Augmented Generation: Bridging Retrieval Quality and Generation Relevance",
                    "url": "https://consensus.app/papers/details/5ea96426e70756ccbb593d33143ff63c/?utm_source=claude_desktop",
                    "authors": "Aparajita Sinha et al.",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "Repoformer: Selective Retrieval for Repository-Level Code Completion",
                    "url": "https://consensus.app/papers/details/19389b0c04ef56e7aa719e55efe1b0b1/?utm_source=claude_desktop",
                    "authors": "Di Wu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 2026 studies find even with oracle documentation?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-122",
            "claim": "Even with accurate API documentation in context, models still misuse private-library APIs, because documentation tells them what to call more than how",
            "grade": "moderate",
            "boundary": "Two 2026 studies on three or more mainstream LLMs with oracle documentation retrieval",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "To See is Not to Master: Teaching LLMs to Use Private Libraries for Code Generation",
                    "url": "https://consensus.app/papers/details/45209691c58856ee9133e0fe4e2baf1c/?utm_source=claude_desktop",
                    "authors": "Yi-Tong Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 139,
                    "title": "Learning from Execution: Self-Evolving Memory for Private-Library Code Generation",
                    "url": "https://consensus.app/papers/details/d9692457f2345b5ca216b520b44ee6b5/?utm_source=claude_desktop",
                    "authors": "Mo Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2023 study show is possible?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-90",
            "claim": "Checking generated code against the repository with static analysis or compiler feedback fixes many project-context errors",
            "grade": "moderate",
            "boundary": "A 2023 study where a 1.1B model guided this way beat text-davinci-003 on compilation in Java, and a 2024 study where compiler feedback improved GPT-3.5-Turbo and Code Llama by over 80 percent on context-dependent Python",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Monitor-Guided Decoding of Code LMs with Static Analysis of Repository Context",
                    "url": "https://consensus.app/papers/details/8e8dd9ea085d5aeda36210cfa9e3868d/?utm_source=claude_desktop",
                    "authors": "Lakshya A Agrawal et al.",
                    "year": 2023
                },
                {
                    "n": 103,
                    "title": "Iterative Refinement of Project-Level Code Context for Precise Code Generation with Compiler Feedback",
                    "url": "https://consensus.app/papers/details/aa86980a2981523aabb550458c55e4f5/?utm_source=claude_desktop",
                    "authors": "Zhangqian Bi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 Dutch benchmark add?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-29",
            "claim": "Newer general-purpose embedding models can beat BM25 zero-shot, but in a 2024 Dutch benchmark only the larger dense models did",
            "grade": "moderate",
            "boundary": "E5 in 2022 was the first unsupervised model to beat BM25 on BEIR. Smaller multilingual models in 2024 still did not",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Text Embeddings by Weakly-Supervised Contrastive Pre-training",
                    "url": "https://consensus.app/papers/details/deeba8f4a0e651f48b8283eff2aa44eb/?utm_source=claude_desktop",
                    "authors": "Liang Wang et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-48",
            "claim": "Dense embedding search always beats keyword search",
            "grade": "folklore",
            "boundary": "Searched for and contradicted out of domain and outside English. See `-27` and `-30`",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 Dutch benchmark find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-29",
            "claim": "Newer general-purpose embedding models can beat BM25 zero-shot, but in a 2024 Dutch benchmark only the larger dense models did",
            "grade": "moderate",
            "boundary": "E5 in 2022 was the first unsupervised model to beat BM25 on BEIR. Smaller multilingual models in 2024 still did not",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Text Embeddings by Weakly-Supervised Contrastive Pre-training",
                    "url": "https://consensus.app/papers/details/deeba8f4a0e651f48b8283eff2aa44eb/?utm_source=claude_desktop",
                    "authors": "Liang Wang et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-48",
            "claim": "Dense embedding search always beats keyword search",
            "grade": "folklore",
            "boundary": "Searched for and contradicted out of domain and outside English. See `-27` and `-30`",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 error analysis find behind most failures?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-141",
            "claim": "Automatic attribution checking is hard even for strong models: a fine-tuned GPT-3.5 reached about 80 percent macro-F1 on whether a claim is supported",
            "grade": "moderate",
            "boundary": "One 2024 benchmark compiled from existing attribution datasets, with over 300 error cases analyzed. See `-69`",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "AttributionBench: How Hard is Automatic Attribution Evaluation?",
                    "url": "https://consensus.app/papers/details/b708c87d54e55d6b86a1c13f6cee5d2b/?utm_source=claude_desktop",
                    "authors": "Yifei Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find about integrating it?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-40",
            "claim": "Putting file-level dependencies from static analysis into the prompt improved repository-level completion and was more cost-effective than retrieval augmentation",
            "grade": "moderate",
            "boundary": "One 2024 study on several code LLMs over CrossCodeEval. The two methods were complementary, not alternatives",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "STALL+: Boosting LLM-based Repository-level Code Completion with Static Analysis",
                    "url": "https://consensus.app/papers/details/7aae93bdebb2520186033a9e991cf89f/?utm_source=claude_desktop",
                    "authors": "Jun-Wei Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find about such rank changes?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-99",
            "claim": "HNSW recall against exact search depends on the data's intrinsic dimensionality and on insertion order, shifting by up to 12 points and reordering model rankings by up to three places",
            "grade": "moderate",
            "boundary": "One 2024 study using the default parameters of popular vector databases, with retrieval benchmarks, popular embedding models and CLIP image data",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The Impacts of Data, Ordering, and Intrinsic Dimensionality on Recall in Hierarchical Navigable Small Worlds",
                    "url": "https://consensus.app/papers/details/144db78cf3b45b0eb68708372b8430cb/?utm_source=claude_desktop",
                    "authors": "Owen Pendrigh Elliott et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find about that broad context?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-104",
            "claim": "Repository-level bugs are much harder to fix from the buggy function alone, and precise repository context raised repair by up to 160 percent",
            "grade": "moderate",
            "boundary": "One 2024 study on 124 repository-level bugs. GPT-3.5 repaired 22.58 percent from function context, and three mainstream LLMs gained with precise context extraction",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "When Large Language Models Confront Repository-Level Automatic Program Repair: How Well They Done?",
                    "url": "https://consensus.app/papers/details/4424e99f5aff57eda138e47408c5c457/?utm_source=claude_desktop",
                    "authors": "Yu-Xiao Chen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find about their recall?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-99",
            "claim": "HNSW recall against exact search depends on the data's intrinsic dimensionality and on insertion order, shifting by up to 12 points and reordering model rankings by up to three places",
            "grade": "moderate",
            "boundary": "One 2024 study using the default parameters of popular vector databases, with retrieval benchmarks, popular embedding models and CLIP image data",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The Impacts of Data, Ordering, and Intrinsic Dimensionality on Recall in Hierarchical Navigable Small Worlds",
                    "url": "https://consensus.app/papers/details/144db78cf3b45b0eb68708372b8430cb/?utm_source=claude_desktop",
                    "authors": "Owen Pendrigh Elliott et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study on 70B models actually show?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-24",
            "claim": "Neither long context nor retrieval wins in general: the better choice depends on model size, long-context ability, context length, task type and the retrieved chunks",
            "grade": "strong",
            "boundary": "2023 to 2025 models. In 2023 a 4K model with retrieval matched a 16K model. In 2024, retrieval with many chunks beat direct long context on the same 70B models at 32K and 128K. In 2025, 11 LLMs showed no single winner",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs - No Silver Bullet for LC or RAG Routing",
                    "url": "https://consensus.app/papers/details/0f15b878f12e59118a10a068e1aa2e71/?utm_source=claude_desktop",
                    "authors": "Kuan Li et al.",
                    "year": 2025
                },
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                },
                {
                    "n": 40,
                    "title": "Long Context vs. RAG for LLMs: An Evaluation and Revisits",
                    "url": "https://consensus.app/papers/details/2e18baa1ab4a59a79ca507f90561b5bb/?utm_source=claude_desktop",
                    "authors": "Xinze Li et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-47",
            "claim": "Long-context models make retrieval augmentation unnecessary",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The belief is the stated motivation of several 2024 and 2025 comparisons, and none found long context winning in general. See `-24`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs - No Silver Bullet for LC or RAG Routing",
                    "url": "https://consensus.app/papers/details/0f15b878f12e59118a10a068e1aa2e71/?utm_source=claude_desktop",
                    "authors": "Kuan Li et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2024 study report for this approach?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-114",
            "claim": "Routing each query either to retrieval or to the full long context keeps long-context quality at a much lower cost",
            "grade": "moderate",
            "boundary": "A 2024 study on Gemini-1.5 and GPT-4 where the model's own judgment did the routing, and a 2026 cost model on HotpotQA that found distinct regimes and about 25 percent fewer tokens at comparable quality",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach",
                    "url": "https://consensus.app/papers/details/b8d545669596590b87b82b2e910f53f1/?utm_source=claude_desktop",
                    "authors": "Zhuowan Li et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "The Efficiency Frontier: A Unified Framework for Cost–Performance Optimization in LLM Context Management",
                    "url": "https://consensus.app/papers/details/4a91e94ffef359278013e57f07cfe7bd/?utm_source=claude_desktop",
                    "authors": "Bin-Qi Shen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2025 audit find about their citation accuracy?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-137",
            "claim": "Cited answers from generative search often contain statements that their own cited sources do not support",
            "grade": "strong",
            "boundary": "Four independent 2023 to 2026 audits: about half of sentences fully supported and 74.5 percent of citations supporting their sentence in 2023 engines, 40 to 80 percent citation accuracy in GPT-4.5 and GPT-5 era deep research, 31.08 percent citation inconsistency in Google AI summaries, and half of answers lacking full citation support on ELI5",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Evaluating Verifiability in Generative Search Engines",
                    "url": "https://consensus.app/papers/details/6b4568e1a3525887ae042778d43a06b2/?utm_source=claude_desktop",
                    "authors": "Nelson F. Liu et al.",
                    "year": 2023
                },
                {
                    "n": 160,
                    "title": "DeepTRACE: Auditing Deep Research AI Systems for Tracking Reliability Across Citations and Evidence",
                    "url": "https://consensus.app/papers/details/7ade666b5932503d90cee6c5b1d388f0/?utm_source=claude_desktop",
                    "authors": "P. N. Venkit et al.",
                    "year": 2025
                },
                {
                    "n": 161,
                    "title": "Answer First, Evidence Second? Uncovering Hidden Risks in Well-Structured AI Search Summaries",
                    "url": "https://consensus.app/papers/details/d82b6cf5635259e8a55a67bfa3b61de3/?utm_source=claude_desktop",
                    "authors": "Jinman Li et al.",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "Enabling Large Language Models to Generate Text with Citations",
                    "url": "https://consensus.app/papers/details/6de042ca10bc5a72a5747e2f97fc6a54/?utm_source=claude_desktop",
                    "authors": "Tianyu Gao et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2025 comparison find for single-hop questions?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-64",
            "claim": "Finer retrieval units such as single propositions raise recall and single-hop accuracy, but the advantage fades on multi-hop questions",
            "grade": "moderate",
            "boundary": "One 2025 controlled study with DPR and Contriever and LLaMA-2-7B-Chat on NQ, TriviaQA and HotpotQA",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Passage, Sentence, or Proposition? An Empirical Comparison of Retrieval Granularity Effects on LLM Answer Accuracy in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/666fabb19881525582db70ccecc7e22c/?utm_source=claude_desktop",
                    "authors": "Xu Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 interview study conclude about them?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-106",
            "claim": "Data quality problems in retrieval-augmented systems concentrate in the early extraction and transformation steps and propagate through the pipeline",
            "grade": "moderate",
            "boundary": "Two 2025 interview studies. Practitioners named data preprocessing as a key challenge",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Data Quality Challenges in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/9ebaad7d0b1254e09dd60a08c0e5b557/?utm_source=claude_desktop",
                    "authors": "Leopold Müller et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Retrieval-Augmented Generation in Industry: An Interview Study on Use Cases, Requirements, Challenges, and Evaluation",
                    "url": "https://consensus.app/papers/details/861246c820105c87801046527d3a2aa6/?utm_source=claude_desktop",
                    "authors": "Lorenz Brehme et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study add to protect pruned questions?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-128",
            "claim": "Knowledge the model already holds can be pruned from the corpus with little loss, and that redundant knowledge hurt questions the model could answer alone",
            "grade": "moderate",
            "boundary": "One 2025 study that pruned 30 percent of Wikipedia and sped retrieval by 27 percent with under 2 points of loss",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Zero-RAG: towards retrieval-augmented generation with zero redundant knowledge",
                    "url": "https://consensus.app/papers/details/e800af648c585ebd8eb2837f112a4aa9/?utm_source=claude_desktop",
                    "authors": "Qi Luo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find about their chunk preferences?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-61",
            "claim": "A larger embedding model scores higher but stays sensitive to poor segmentation, so it does not make up for bad chunking",
            "grade": "moderate",
            "boundary": "2025 and 2026 studies across five or more embedding models. Models also differ in which chunk size suits them",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Rethinking Chunk Size For Long-Document Retrieval: A Multi-Dataset Analysis",
                    "url": "https://consensus.app/papers/details/463edca2db8a573787e20bafeb85778b/?utm_source=claude_desktop",
                    "authors": "Sinchana Ramakanth Bhat et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find it trades away?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-60",
            "claim": "Prepending document context to each chunk before embedding kept retrieval coherent better than late chunking, at a higher compute cost",
            "grade": "moderate",
            "boundary": "One 2025 comparison of the two techniques with open embedding models on RAG benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Reconstructing Context: Evaluating Advanced Chunking Strategies for Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/879e40ba97ef52e3ab28c5017837e6f1/?utm_source=claude_desktop",
                    "authors": "Carlo Merola et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study say drove the gain?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-67",
            "claim": "Enlarging the retrieval corpus can buy as much accuracy as moving to a larger model tier, with diminishing returns, and mid-sized models gain the most",
            "grade": "moderate",
            "boundary": "One 2025 study on open-domain QA across open generator sizes. The gain comes from coverage of answer-bearing passages, not from better use of them",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Less LLM, More Documents: Searching for Improved RAG",
                    "url": "https://consensus.app/papers/details/8c061345f9fa57ab9f7f0f579ee0df87/?utm_source=claude_desktop",
                    "authors": "Jing-Jie Ning et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study suggest improving first?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-92",
            "claim": "For code completion, the order of files in the context and the granularity of what is retrieved change quality, not only the amount",
            "grade": "moderate",
            "boundary": "One 2025 study in the ASE Context Collection Challenge on Python: static-analysis chunks beat whole files by 6 percent and no context by 16 percent",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Beyond More Context: How Granularity and Order Drive Code Completion Quality",
                    "url": "https://consensus.app/papers/details/2769ccda54c75953b5dbc3608236c3f8/?utm_source=claude_desktop",
                    "authors": "Uswat Yusuf et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2026 audit find tracks the damage?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-83",
            "claim": "Compressors trained on English supervision strip the useful content out of non-English contexts at keep rates where English text survives",
            "grade": "moderate",
            "boundary": "One 2026 audit, ten languages, eleven target models from ten vendors and over 250,000 calls",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Lost in Compression: A Controlled Cross-Lingual Audit of Extractive Prompt Compressors",
                    "url": "https://consensus.app/papers/details/237e9856eb85522dae1214a716d0b8b4/?utm_source=claude_desktop",
                    "authors": "Mantas Lukauskas",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 context benchmark find about scaffolding?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-102",
            "claim": "Coding agents retrieve context favoring recall over precision, use much less of what they explore, and elaborate scaffolding gives only marginal retrieval gains",
            "grade": "moderate",
            "boundary": "One 2026 benchmark of 1,136 issue tasks in eight languages with human-annotated gold context, four frontier LLMs and five coding agents",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "ContextBench: A Benchmark for Context Retrieval in Coding Agents",
                    "url": "https://consensus.app/papers/details/ab2a1b90c08d54c3915bea42e0a2afcd/?utm_source=claude_desktop",
                    "authors": "Han Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 conversion study find mattered more?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-131",
            "claim": "Adding document metadata to each chunk, as a prefix or a fused embedding, consistently beats plain-text chunks on structured, repetitive corpora",
            "grade": "moderate",
            "boundary": "2025 and 2026 studies on regulatory filings and enterprise knowledge bases, and a 2026 study where metadata and hierarchy contributed more than the PDF conversion tool",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Utilizing Metadata for Better Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/7c06c215cb6258b6915ea718df1d7e46/?utm_source=claude_desktop",
                    "authors": "Raquib Bin Yousuf et al.",
                    "year": 2026
                },
                {
                    "n": 153,
                    "title": "A Systematic Framework for Enterprise Knowledge Retrieval: Leveraging LLM-Generated Metadata to Enhance RAG Systems",
                    "url": "https://consensus.app/papers/details/4caa2150ba2650d3b288f46f1b94e2b6/?utm_source=claude_desktop",
                    "authors": "P. Mishra et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "From PDF to RAG-Ready: Evaluating Document Conversion Frameworks for Domain-Specific Question Answering",
                    "url": "https://consensus.app/papers/details/81f80c44b9ee58e398c9efcf1efec27d/?utm_source=claude_desktop",
                    "authors": "José Guilherme Marques dos Santos et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 follow-up add to that explanation?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-32",
            "claim": "Single-vector embeddings have a hard limit on which sets of documents a query can return, and 2025 state-of-the-art embedding models fail a simple dataset built to reach that limit",
            "grade": "moderate",
            "boundary": "A 2025 theoretical and empirical result, and a 2026 follow-up that found domain shift and relevance misalignment contribute too. Multi-vector models were markedly stronger",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "On Strengths and Limitations of Single-Vector Embeddings",
                    "url": "https://consensus.app/papers/details/cf16bf18ca555c0ba0ca0505417f09e8/?utm_source=claude_desktop",
                    "authors": "S. Archish et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 industrial evaluation measure for overlap?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-132",
            "claim": "Chunk overlap gives little or no measurable benefit, and it raises indexing cost",
            "grade": "moderate",
            "boundary": "A 2026 end-to-end study with SPLADE retrieval and a Mistral-8B generator, and a 2025 chemistry benchmark across 41 embedding models where low overlap was generally favored",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "A Systematic Analysis of Chunking Strategies for Reliable Question Answering",
                    "url": "https://consensus.app/papers/details/194bc619d6a05d379725abbf560f4abc/?utm_source=claude_desktop",
                    "authors": "Sofia M. Bennani et al.",
                    "year": 2026
                },
                {
                    "n": 155,
                    "title": "Chunk Twice, Embed Once: A Systematic Study of Segmentation and Representation Trade-offs in Chemistry-Aware Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/e4406918899852c7a1f40735204f28c3/?utm_source=claude_desktop",
                    "authors": "Mahmoud Amiri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2026 reproduction find about such conclusions?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-86",
            "claim": "The number of topics a test samples decides whether an ordering effect shows: small topic sets can mask or exaggerate lost in the middle",
            "grade": "moderate",
            "boundary": "One 2026 reproducibility study on contemporary LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Lost in the Evidence? Reproducing Document Position and Context Size Effects in RAG",
                    "url": "https://consensus.app/papers/details/cffe324c0bf75a1086ca3b2165af87a0/?utm_source=claude_desktop",
                    "authors": "Jorge Gabín et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 reproduction find for that setting?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-55",
            "claim": "The best chunking method depends on the retrieval setting: simple structure-based splitting matches or beats LLM-guided chunking for search across a corpus, while an LLM-guided chunker did best for search inside one long document",
            "grade": "moderate",
            "boundary": "One 2026 reproduction study of published chunkers over 2024 to 2026 embedding models. Contextualized chunking helped corpus search and hurt in-document search",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Beyond Chunk-Then-Embed: A Comprehensive Taxonomy and Evaluation of Document Chunking Strategies for Information Retrieval",
                    "url": "https://consensus.app/papers/details/6399cf228dac538c8639c501cd5dd9bc/?utm_source=claude_desktop",
                    "authors": "Yong Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study call this weakness?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-85",
            "claim": "With the right document fixed in first place, answers still changed substantially across orderings of the other retrieved documents",
            "grade": "moderate",
            "boundary": "One 2026 study, top-5 retrieval on three QA datasets with open models",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Stable-RAG: Mitigating Retrieval-Permutation-Induced Hallucinations in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/5681b791bf585acbb16bb43e95081e91/?utm_source=claude_desktop",
                    "authors": "Qianchi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study conclude from that?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-32",
            "claim": "Single-vector embeddings have a hard limit on which sets of documents a query can return, and 2025 state-of-the-art embedding models fail a simple dataset built to reach that limit",
            "grade": "moderate",
            "boundary": "A 2025 theoretical and empirical result, and a 2026 follow-up that found domain shift and relevance misalignment contribute too. Multi-vector models were markedly stronger",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "On Strengths and Limitations of Single-Vector Embeddings",
                    "url": "https://consensus.app/papers/details/cf16bf18ca555c0ba0ca0505417f09e8/?utm_source=claude_desktop",
                    "authors": "S. Archish et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-95",
            "claim": "Single-vector embedding failures come only from unrealistic queries, and better training data and larger models remove them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2025 paper names this as the common assumption and shows state-of-the-art models failing simple realistic queries. Serves Search & Ranking. See `-96`",
            "role": "distractor",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "Retrieval Needs Multivectors: An Exponential Separation",
                    "url": "https://consensus.app/papers/details/6417523f5644593aa58e87dcfb350962/?utm_source=claude_desktop",
                    "authors": "Mihir Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find about both returns?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-73",
            "claim": "Spending on stronger retrieval generally buys more answer quality than spending on more generation effort, though both show diminishing returns",
            "grade": "moderate",
            "boundary": "2026 studies across three LLM families and four QA benchmarks, and a benchmark with Llama-3-8B, Mistral-7B and Gemma-2-9B where retrieval quality was the main determinant",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "One Size Does Not Fit All! Dynamic Retriever and Generator Selection for RAG",
                    "url": "https://consensus.app/papers/details/9280f0ebb41258c7a438804270aa07a6/?utm_source=claude_desktop",
                    "authors": "Neeraj Anand et al.",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "Comparative evaluation of embedding and generative model combinations in retrieval-augmented generation pipelines",
                    "url": "https://consensus.app/papers/details/cc7309c40355570e8826977b7942e7b5/?utm_source=claude_desktop",
                    "authors": "Mateo Hitl et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find about example quality?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-121",
            "claim": "In retrieved API documentation, example code helps a model most, more than descriptions or parameter lists",
            "grade": "moderate",
            "boundary": "A 2026 study on four less-common Python libraries and 1,017 APIs, and a 2026 study where example complexity, readability and correctness decided the gain across five private-library benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "When Retrieval Augmentation Meets API Documentation: Can LLMs Code with Less-Common Libraries?",
                    "url": "https://consensus.app/papers/details/d9a4c10d08a75a23849bdbcc0a389ecb/?utm_source=claude_desktop",
                    "authors": "Jing-Yi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 137,
                    "title": "Example Quality Matters: Multi-Aspects Example Augmentation for Private Library Programming",
                    "url": "https://consensus.app/papers/details/256bde8fd1c45d7587c085cd86536aff/?utm_source=claude_desktop",
                    "authors": "Yuhao Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find about such scores?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-135",
            "claim": "Enriching retrieved passages with quality metadata and structured records mostly reduced accuracy, and models told to use confidence scores complied yet answered worse",
            "grade": "moderate",
            "boundary": "One 2026 study, six benchmarks, four models from three families and over 24,000 responses. Metadata the model could act on helped a smaller model beat a frontier one by 19 F1 points",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Metadata, Structure, or Strategy? A Decomposition of RAG Context Enrichment",
                    "url": "https://consensus.app/papers/details/cee26e46e9ec55deba825bbd5de37a1e/?utm_source=claude_desktop",
                    "authors": "S. Zerhoudi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find diversification does here?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-126",
            "claim": "Diversifying the retrieved set helps only when the candidate pool is redundant and the question needs several pieces of evidence, and it harms answers on clean pools",
            "grade": "moderate",
            "boundary": "A 2026 study with controlled near-duplicate injection across datasets and encoders, and a 2026 study with 4 to 10 percent F1 gains on reasoning-heavy QA",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Finding the Right Balance: Relevance and Diversity in LLM Retrieval",
                    "url": "https://consensus.app/papers/details/264bae70d1405d6e992521b28e69e873/?utm_source=claude_desktop",
                    "authors": "Guillaume Brouillette et al.",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "DF-RAG: Query-Aware Diversity for Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/96e226e9adff5e45b652d7780e05b8b1/?utm_source=claude_desktop",
                    "authors": "S. Khan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find on MS MARCO afterwards?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-96",
            "claim": "Multi-vector embeddings outperform single-vector embeddings on retrieval tasks built to need them, and fine-tuning closes little of the gap",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 studies on state-of-the-art embedding models with LIMIT- and ANDOR-style datasets. Fine-tuning a single-vector model on such data also cost it over 40 percent on MS MARCO",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "On Strengths and Limitations of Single-Vector Embeddings",
                    "url": "https://consensus.app/papers/details/cf16bf18ca555c0ba0ca0505417f09e8/?utm_source=claude_desktop",
                    "authors": "S. Archish et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Retrieval Needs Multivectors: An Exponential Separation",
                    "url": "https://consensus.app/papers/details/6417523f5644593aa58e87dcfb350962/?utm_source=claude_desktop",
                    "authors": "Mihir Agarwal et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-95",
            "claim": "Single-vector embedding failures come only from unrealistic queries, and better training data and larger models remove them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2025 paper names this as the common assumption and shows state-of-the-art models failing simple realistic queries. Serves Search & Ranking. See `-96`",
            "role": "distractor",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "Retrieval Needs Multivectors: An Exponential Separation",
                    "url": "https://consensus.app/papers/details/6417523f5644593aa58e87dcfb350962/?utm_source=claude_desktop",
                    "authors": "Mihir Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find on quality and tokens?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-77",
            "claim": "Retrieval relevance scores such as nDCG correlate weakly with end-to-end answer quality, and the correlation can turn negative when many passages are injected",
            "grade": "moderate",
            "boundary": "One 2026 study over five open-domain QA benchmarks with several retrievers and generators. A generator-aligned pruning step gained 12 to 20 percent relative F1 with 76 to 79 percent fewer input tokens",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Less is More for RAG: Information Gain Pruning for Generator-Aligned Reranking and Evidence Selection",
                    "url": "https://consensus.app/papers/details/bef51fe8fba559e090b58588cf53c2a6/?utm_source=claude_desktop",
                    "authors": "Zhi-Peng Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study identify as a major cause?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-86",
            "claim": "The number of topics a test samples decides whether an ordering effect shows: small topic sets can mask or exaggerate lost in the middle",
            "grade": "moderate",
            "boundary": "One 2026 reproducibility study on contemporary LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Lost in the Evidence? Reproducing Document Position and Context Size Effects in RAG",
                    "url": "https://consensus.app/papers/details/cffe324c0bf75a1086ca3b2165af87a0/?utm_source=claude_desktop",
                    "authors": "Jorge Gabín et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a benchmark find about the context it gathers?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-102",
            "claim": "Coding agents retrieve context favoring recall over precision, use much less of what they explore, and elaborate scaffolding gives only marginal retrieval gains",
            "grade": "moderate",
            "boundary": "One 2026 benchmark of 1,136 issue tasks in eight languages with human-annotated gold context, four frontier LLMs and five coding agents",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "ContextBench: A Benchmark for Context Retrieval in Coding Agents",
                    "url": "https://consensus.app/papers/details/ab2a1b90c08d54c3915bea42e0a2afcd/?utm_source=claude_desktop",
                    "authors": "Han Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a careful ablation find this does?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-133",
            "claim": "Structure-aligned chunks with real heading paths beat contextualized fixed windows and a shuffled-heading placebo, though the effects are small",
            "grade": "moderate",
            "boundary": "One 2026 preregistered ablation on Wikipedia and QASPER. Naive two-stage hierarchical retrieval hurt",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Does Document Structure Help Dense Retrieval? A Placebo-Controlled Ablation of Four Mechanisms Across Two Corpora",
                    "url": "https://consensus.app/papers/details/d5c7df8df5fc5c4ea77cdb6cf26ea268/?utm_source=claude_desktop",
                    "authors": "Andrey Kuehlkamp et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a case-study report say about validation?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-42",
            "claim": "A retrieval-augmented system can be validated only in operation, and its robustness grows through use rather than being designed in up front",
            "grade": "moderate",
            "boundary": "An experience report from three 2023 case studies on ChatGPT-era models. Small sample, and the strongest evidence in this ledger on how teams build these systems",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Seven Failure Points When Engineering a Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/a87b2ff30118550887f67d53f0ad1367/?utm_source=claude_desktop",
                    "authors": "Scott Barnett et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a context collection study find mattered?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-92",
            "claim": "For code completion, the order of files in the context and the granularity of what is retrieved change quality, not only the amount",
            "grade": "moderate",
            "boundary": "One 2025 study in the ASE Context Collection Challenge on Python: static-analysis chunks beat whole files by 6 percent and no context by 16 percent",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Beyond More Context: How Granularity and Order Drive Code Completion Quality",
                    "url": "https://consensus.app/papers/details/2769ccda54c75953b5dbc3608236c3f8/?utm_source=claude_desktop",
                    "authors": "Uswat Yusuf et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a cross-lingual audit find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-83",
            "claim": "Compressors trained on English supervision strip the useful content out of non-English contexts at keep rates where English text survives",
            "grade": "moderate",
            "boundary": "One 2026 audit, ten languages, eleven target models from ten vendors and over 250,000 calls",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Lost in Compression: A Controlled Cross-Lingual Audit of Extractive Prompt Compressors",
                    "url": "https://consensus.app/papers/details/237e9856eb85522dae1214a716d0b8b4/?utm_source=claude_desktop",
                    "authors": "Mantas Lukauskas",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a faithfulness benchmark find models often do?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-70",
            "claim": "Models often fail to stay faithful to retrieved context that is unanswerable, inconsistent or counterfactual, and larger models were not more faithful",
            "grade": "moderate",
            "boundary": "FaithEval, 4.9K problems over open and proprietary models of 2024. Agrees with `-11`",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "FaithEval: Can Your Language Model Stay Faithful to Context, Even If \"The Moon is Made of Marshmallows\"",
                    "url": "https://consensus.app/papers/details/bfb487991943551d887b50bf549e7147/?utm_source=claude_desktop",
                    "authors": "Yifei Ming et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a large Turkish study find about specialization?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-76",
            "claim": "Language-specialized embedding models gave no measurable retrieval advantage over the leading general ones",
            "grade": "moderate",
            "boundary": "One 2026 Turkish study, five embedding models, paired tests over 9,000 graded answers. See `-30` for where language does matter",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Comparing Chunking and Embedding Strategies for Turkish RAG Systems",
                    "url": "https://consensus.app/papers/details/943b33e99ded5a02bce68238c23bb8d1/?utm_source=claude_desktop",
                    "authors": "Mustafa Sertac Turkel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a preregistered study find this bought?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-134",
            "claim": "Spending one LLM call per chunk on generated metadata gave no measurable gain over a free section-path prefix",
            "grade": "moderate",
            "boundary": "One 2026 study with a committed analysis plan, qwen2.5:7b enrichment and hybrid and BM25 retrieval on Qasper and Laravel documentation",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "MDKeyChunker: What Does One LLM Call per Chunk Buy for Markdown Retrieval?",
                    "url": "https://consensus.app/papers/details/83db097612875e1d81d112bedde35a10/?utm_source=claude_desktop",
                    "authors": "Bhavik Mangla",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a preregistered test find under hybrid retrieval?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-134",
            "claim": "Spending one LLM call per chunk on generated metadata gave no measurable gain over a free section-path prefix",
            "grade": "moderate",
            "boundary": "One 2026 study with a committed analysis plan, qwen2.5:7b enrichment and hybrid and BM25 retrieval on Qasper and Laravel documentation",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "MDKeyChunker: What Does One LLM Call per Chunk Buy for Markdown Retrieval?",
                    "url": "https://consensus.app/papers/details/83db097612875e1d81d112bedde35a10/?utm_source=claude_desktop",
                    "authors": "Bhavik Mangla",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a production deployment at Ant Group find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-91",
            "claim": "In production for over 10,000 developers, combining dependency context with similar-code context raised completion acceptance by 18 percent within a 200 ms budget and with a quarter of the baseline tokens",
            "grade": "moderate",
            "boundary": "One 2026 industrial report at Ant Group with a one-week A/B test of 80,000 requests",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "RepoFuse: A Dual-Context Approach to Repository-Level Code Completion at Industrial Scale",
                    "url": "https://consensus.app/papers/details/946d855305835133a2f079b05a13ca2b/?utm_source=claude_desktop",
                    "authors": "Ming Liang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a RAGAS evaluation find against standard chunking?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-130",
            "claim": "Table-dependent questions drive the largest accuracy gaps between preparation pipelines",
            "grade": "moderate",
            "boundary": "A 2026 study where hierarchical splitting beat basic splitting by 33 points on table questions over 1,706 pages, and a 2026 study where structure-aware table chunking gave the best answers on course documents",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "From PDF to RAG-Ready: Evaluating Document Conversion Frameworks for Domain-Specific Question Answering",
                    "url": "https://consensus.app/papers/details/81f80c44b9ee58e398c9efcf1efec27d/?utm_source=claude_desktop",
                    "authors": "José Guilherme Marques dos Santos et al.",
                    "year": 2026
                },
                {
                    "n": 151,
                    "title": "Structure-Aware Chunking for Complex Tables in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/2e6b0c51ad89597d9691669770cf14d8/?utm_source=claude_desktop",
                    "authors": "Xin-Kuang Koay et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a repository-completion study find about static analysis?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-40",
            "claim": "Putting file-level dependencies from static analysis into the prompt improved repository-level completion and was more cost-effective than retrieval augmentation",
            "grade": "moderate",
            "boundary": "One 2024 study on several code LLMs over CrossCodeEval. The two methods were complementary, not alternatives",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "STALL+: Boosting LLM-based Repository-level Code Completion with Static Analysis",
                    "url": "https://consensus.app/papers/details/7aae93bdebb2520186033a9e991cf89f/?utm_source=claude_desktop",
                    "authors": "Jun-Wei Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a reproducibility study warn about this?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-86",
            "claim": "The number of topics a test samples decides whether an ordering effect shows: small topic sets can mask or exaggerate lost in the middle",
            "grade": "moderate",
            "boundary": "One 2026 reproducibility study on contemporary LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Lost in the Evidence? Reproducing Document Position and Context Size Effects in RAG",
                    "url": "https://consensus.app/papers/details/cffe324c0bf75a1086ca3b2165af87a0/?utm_source=claude_desktop",
                    "authors": "Jorge Gabín et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a standardized 2024 comparison find instead?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-81",
            "claim": "Extractive compression, which keeps whole relevant sentences, often beats abstractive summaries and token pruning, and allowed up to 10 times compression with little accuracy loss",
            "grade": "moderate",
            "boundary": "One 2024 standardized comparison on long-context tasks with open models. Gains on summarization tasks were marginal",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Characterizing Prompt Compression Methods for Long Context Inference",
                    "url": "https://consensus.app/papers/details/826f9fc4a5ee5267bd1b6325e741cc7d/?utm_source=claude_desktop",
                    "authors": "Siddharth Jha et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a study across ten biomedical datasets find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-66",
            "claim": "For open models of 7B to 72B on biomedical questions, retrieval added only 1 to 2 points over no retrieval, and the choice of model mattered far more than the retriever or the corpus",
            "grade": "moderate",
            "boundary": "One 2026 study, five open models, ten datasets, four retrievers and four corpora. The boundary on `-01` for capable open models in a domain they already know",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "When Retrieval Doesn't Help: A Large-Scale Study of Biomedical RAG",
                    "url": "https://consensus.app/papers/details/ead6ed9116c25f2cb039adf0e15f05c5/?utm_source=claude_desktop",
                    "authors": "E. Nourbakhsh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-108",
            "claim": "Adding retrieval reliably improves a capable model's answers in a specialist domain",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names the belief and finds 1 to 2 points over no retrieval, and two studies find retrieval failing even with perfect documents. Serves Grounding in Sources. See `-66` and `-07`",
            "role": "distractor",
            "sources": [
                {
                    "n": 83,
                    "title": "When Retrieval Doesn't Help: A Large-Scale Study of Biomedical RAG",
                    "url": "https://consensus.app/papers/details/ead6ed9116c25f2cb039adf0e15f05c5/?utm_source=claude_desktop",
                    "authors": "E. Nourbakhsh et al.",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 16,
                    "title": "Evaluating the Retrieval Robustness of Large Language Models",
                    "url": "https://consensus.app/papers/details/06981a2e11be5631b4fb372f3e8599b7/?utm_source=claude_desktop",
                    "authors": "Shuyang Cao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a study comparing these two sources find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-05",
            "claim": "Retrieving from a curated source produced fewer hallucinations than retrieving from general web search, and the curated system declined to answer when its source was silent",
            "grade": "moderate",
            "boundary": "One 2025 study on GPT-4 and GPT-3.5 with 62 cancer questions and two clinician reviewers. On the questions that the curated source covers, GPT-4 hallucinated on 0 percent with it and 6 percent with web search, and the chatbots with no retrieval on about 40 percent",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Reducing Hallucinations and Trade-Offs in Responses in Generative AI Chatbots for Cancer Information: Development and Evaluation Study",
                    "url": "https://consensus.app/papers/details/c7cf3ca43b455efa9afea9d1a232ef04/?utm_source=claude_desktop",
                    "authors": "Sota Nishisako et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a study find about all that extra context?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-118",
            "claim": "For text-to-SQL, a long-context model did not get lost in extra schema, examples and hints, and the added context raised accuracy",
            "grade": "moderate",
            "boundary": "One 2025 study on Gemini 1.5 Pro across several benchmarks, with a latency cost. A task where the extra context is all relevant, unlike `-19`",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Is Long Context All You Need? Leveraging LLM's Extended Context for NL2SQL",
                    "url": "https://consensus.app/papers/details/3929ff1469df585cb7937cab602c077c/?utm_source=claude_desktop",
                    "authors": "Yeounoh Chung et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a study find about enlarging the corpus?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-67",
            "claim": "Enlarging the retrieval corpus can buy as much accuracy as moving to a larger model tier, with diminishing returns, and mid-sized models gain the most",
            "grade": "moderate",
            "boundary": "One 2025 study on open-domain QA across open generator sizes. The gain comes from coverage of answer-bearing passages, not from better use of them",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Less LLM, More Documents: Searching for Improved RAG",
                    "url": "https://consensus.app/papers/details/8c061345f9fa57ab9f7f0f579ee0df87/?utm_source=claude_desktop",
                    "authors": "Jing-Jie Ning et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a study find about retrieved similar code?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-88",
            "claim": "For repository-level code generation, in-file context and API information help, while retrieved similar code often adds noise and cut results by up to 15 percent",
            "grade": "moderate",
            "boundary": "One 2025 study on two benchmarks with 2024 code LLMs. Agrees with `-39`",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "What to Retrieve for Effective Retrieval-Augmented Code Generation? An Empirical Study and Beyond",
                    "url": "https://consensus.app/papers/details/5818a9bd83ed5fe085fd1959fbf24a10/?utm_source=claude_desktop",
                    "authors": "Wenchao Gu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-112",
            "claim": "The most similar code in the repository is the best context for generating new code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: retrieved similar code degraded results by up to 15 percent, and structure-following context beat similarity-only retrieval. Serves Code & Repository Context. See `-88` and `-89`",
            "role": "distractor",
            "sources": [
                {
                    "n": 97,
                    "title": "What to Retrieve for Effective Retrieval-Augmented Code Generation? An Empirical Study and Beyond",
                    "url": "https://consensus.app/papers/details/5818a9bd83ed5fe085fd1959fbf24a10/?utm_source=claude_desktop",
                    "authors": "Wenchao Gu et al.",
                    "year": 2025
                },
                {
                    "n": 98,
                    "title": "CatCoder: Repository-Level Code Generation with Relevant Code and Type Context",
                    "url": "https://consensus.app/papers/details/758e88978c4b528cb2d14890620370b8/?utm_source=claude_desktop",
                    "authors": "Zhi-Yuan Pan et al.",
                    "year": 2024
                },
                {
                    "n": 99,
                    "title": "RepoScope: Leveraging Call Chain-Aware Multi-View Context for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/a02ffad3948f5d3889a7bc490a4a6aef/?utm_source=claude_desktop",
                    "authors": "Yang Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a study find search does to hedging?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-142",
            "claim": "Adding web search to a model cut hedging language by up to 60 percent while keeping its confident language",
            "grade": "moderate",
            "boundary": "One 2026 study of 11,000 real queries over five systems including Search GPT, Perplexity and Google AI Overviews",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Answer Bubbles: Information Exposure in AI-Mediated Search",
                    "url": "https://consensus.app/papers/details/d9e4140b2ce95257be87142babf6134b/?utm_source=claude_desktop",
                    "authors": "Michelle Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a study find with that budget allocated well?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-117",
            "claim": "Scaling inference compute for retrieval, through more retrieved documents and more generation steps, gives near-linear gains when the budget is allocated well",
            "grade": "moderate",
            "boundary": "One 2024 study on long-context models, with gains of up to 58.9 percent over standard retrieval at the optimal allocation",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Inference Scaling for Long-Context Retrieval Augmented Generation",
                    "url": "https://consensus.app/papers/details/77649cddb6125322ab692738072ef6e7/?utm_source=claude_desktop",
                    "authors": "Zhenrui Yue et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a study of 24,000 responses find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-135",
            "claim": "Enriching retrieved passages with quality metadata and structured records mostly reduced accuracy, and models told to use confidence scores complied yet answered worse",
            "grade": "moderate",
            "boundary": "One 2026 study, six benchmarks, four models from three families and over 24,000 responses. Metadata the model could act on helped a smaller model beat a frontier one by 19 F1 points",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Metadata, Structure, or Strategy? A Decomposition of RAG Context Enrichment",
                    "url": "https://consensus.app/papers/details/cee26e46e9ec55deba825bbd5de37a1e/?utm_source=claude_desktop",
                    "authors": "S. Zerhoudi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a study of 270 real API updates find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-123",
            "claim": "When retrieved documentation describes an API change, models often keep the outdated usage they learned in training",
            "grade": "moderate",
            "boundary": "One 2026 study of 270 real API updates across eight Python libraries and 11 models: 42.55 percent of code ran without full documentation and 66.36 percent with structured documentation",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "When LLMs Lag Behind: Knowledge Conflicts from Evolving APIs in Code Generation",
                    "url": "https://consensus.app/papers/details/d63862dbf7d35ae1826c3bfa61a37a01/?utm_source=claude_desktop",
                    "authors": "Ahmed Nusayer Ashik et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a study of real pipelines find instead?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-84",
            "claim": "In real retrieval pipelines, reordering passages to suit the model's position bias did no better than random shuffling, because distracting passages also sit at the favored ranks",
            "grade": "moderate",
            "boundary": "A 2025 study on three benchmarks, and a 2026 reproduction finding that idealized position results do not always transfer to retriever-fed pipelines on current LLMs. The boundary on `-15` and `-43`",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Do RAG Systems Really Suffer From Positional Bias?",
                    "url": "https://consensus.app/papers/details/154ecc3863d552c6a0a68284e3b4e90b/?utm_source=claude_desktop",
                    "authors": "Florin Cuconasu et al.",
                    "year": 2025
                },
                {
                    "n": 107,
                    "title": "Lost in the Evidence? Reproducing Document Position and Context Size Effects in RAG",
                    "url": "https://consensus.app/papers/details/cffe324c0bf75a1086ca3b2165af87a0/?utm_source=claude_desktop",
                    "authors": "Jorge Gabín et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a study of real pipelines find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-84",
            "claim": "In real retrieval pipelines, reordering passages to suit the model's position bias did no better than random shuffling, because distracting passages also sit at the favored ranks",
            "grade": "moderate",
            "boundary": "A 2025 study on three benchmarks, and a 2026 reproduction finding that idealized position results do not always transfer to retriever-fed pipelines on current LLMs. The boundary on `-15` and `-43`",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Do RAG Systems Really Suffer From Positional Bias?",
                    "url": "https://consensus.app/papers/details/154ecc3863d552c6a0a68284e3b4e90b/?utm_source=claude_desktop",
                    "authors": "Florin Cuconasu et al.",
                    "year": 2025
                },
                {
                    "n": 107,
                    "title": "Lost in the Evidence? Reproducing Document Position and Context Size Effects in RAG",
                    "url": "https://consensus.app/papers/details/cffe324c0bf75a1086ca3b2165af87a0/?utm_source=claude_desktop",
                    "authors": "Jorge Gabín et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-110",
            "claim": "Lost in the middle is the main problem to fix in a production retrieval pipeline",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2025 study names the effect as prominent in controlled settings and finds it marginal in real pipelines. Serves Long Context & Placement. See `-84`",
            "role": "distractor",
            "sources": [
                {
                    "n": 106,
                    "title": "Do RAG Systems Really Suffer From Positional Bias?",
                    "url": "https://consensus.app/papers/details/154ecc3863d552c6a0a68284e3b4e90b/?utm_source=claude_desktop",
                    "authors": "Florin Cuconasu et al.",
                    "year": 2025
                },
                {
                    "n": 107,
                    "title": "Lost in the Evidence? Reproducing Document Position and Context Size Effects in RAG",
                    "url": "https://consensus.app/papers/details/cffe324c0bf75a1086ca3b2165af87a0/?utm_source=claude_desktop",
                    "authors": "Jorge Gabín et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a study of real retrieval pipelines find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-80",
            "claim": "Retrieval pipelines routinely put highly distracting passages in the top ranks: over 60 percent of queries had at least one in the top 10",
            "grade": "moderate",
            "boundary": "A 2025 study on three benchmarks with current retrievers, and a 2025 expert evaluation on GPT-4o where only 22 percent of top-16 passages were relevant",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Do RAG Systems Really Suffer From Positional Bias?",
                    "url": "https://consensus.app/papers/details/154ecc3863d552c6a0a68284e3b4e90b/?utm_source=claude_desktop",
                    "authors": "Florin Cuconasu et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "Rethinking Retrieval-Augmented Generation for Medicine: A Large-Scale, Systematic Expert Evaluation and Practical Insights",
                    "url": "https://consensus.app/papers/details/827e8b3e9304511593e918d03bcff310/?utm_source=claude_desktop",
                    "authors": "Hyunjae Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a study of repository-level bugs find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-104",
            "claim": "Repository-level bugs are much harder to fix from the buggy function alone, and precise repository context raised repair by up to 160 percent",
            "grade": "moderate",
            "boundary": "One 2024 study on 124 repository-level bugs. GPT-3.5 repaired 22.58 percent from function context, and three mainstream LLMs gained with precise context extraction",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "When Large Language Models Confront Repository-Level Automatic Program Repair: How Well They Done?",
                    "url": "https://consensus.app/papers/details/4424e99f5aff57eda138e47408c5c457/?utm_source=claude_desktop",
                    "authors": "Yu-Xiao Chen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a systematic review find works best?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-04",
            "claim": "In healthcare studies, retrieval augmentation cut hallucinations by 30 to 50 percent, and retrieval combined with a verification step outperformed either method alone",
            "grade": "moderate",
            "boundary": "One systematic review of 44 studies from 2019 to 2025, mostly GPT-3.5 and GPT-4 era. Human review reached larger reductions at a scalability cost",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Mitigating hallucinations in healthcare AI: a systematic review of evidence-based strategies",
                    "url": "https://consensus.app/papers/details/d3685ab2f0955d81a07ddda1d1a343d9/?utm_source=claude_desktop",
                    "authors": "Sanjay Basu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did adding search do to hedging words?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-142",
            "claim": "Adding web search to a model cut hedging language by up to 60 percent while keeping its confident language",
            "grade": "moderate",
            "boundary": "One 2026 study of 11,000 real queries over five systems including Search GPT, Perplexity and Google AI Overviews",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Answer Bubbles: Information Exposure in AI-Mediated Search",
                    "url": "https://consensus.app/papers/details/d9e4140b2ce95257be87142babf6134b/?utm_source=claude_desktop",
                    "authors": "Michelle Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did an independent test of such tools find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-03",
            "claim": "Retrieval augmentation reduces hallucination but does not remove it: commercial retrieval-based legal research tools hallucinated on 17 to 33 percent of queries",
            "grade": "strong",
            "boundary": "Preregistered evaluation of 2024 products built on GPT-4-era models. Eight 2026 legal systems ranged from under 10 percent to nearly half, and a corpus of about 18,000 retrieval-augmented responses still held unsupported claims",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools",
                    "url": "https://consensus.app/papers/details/5eb81da8ef5d5de0b39ce65eb458f2ad/?utm_source=claude_desktop",
                    "authors": "Varun Magesh et al.",
                    "year": 2024
                },
                {
                    "n": 8,
                    "title": "How Much Do Legal RAG Systems Still Hallucinate?",
                    "url": "https://consensus.app/papers/details/4480b1f45b65552991da129f146cf295/?utm_source=claude_desktop",
                    "authors": "Souvick Das et al.",
                    "year": 2026
                },
                {
                    "n": 9,
                    "title": "RAGTruth: A Hallucination Corpus for Developing Trustworthy Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/273c8244b1e75e84a53b81485a84d5aa/?utm_source=claude_desktop",
                    "authors": "Yuan-Hao Wu et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-44",
            "claim": "Retrieval augmentation eliminates hallucination",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Legal vendors claimed it in 2024, and the preregistered evaluation of their products found 17 to 33 percent hallucination. See `-03`",
            "role": "distractor",
            "sources": [
                {
                    "n": 7,
                    "title": "Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools",
                    "url": "https://consensus.app/papers/details/5eb81da8ef5d5de0b39ce65eb458f2ad/?utm_source=claude_desktop",
                    "authors": "Varun Magesh et al.",
                    "year": 2024
                },
                {
                    "n": 8,
                    "title": "How Much Do Legal RAG Systems Still Hallucinate?",
                    "url": "https://consensus.app/papers/details/4480b1f45b65552991da129f146cf295/?utm_source=claude_desktop",
                    "authors": "Souvick Das et al.",
                    "year": 2026
                },
                {
                    "n": 9,
                    "title": "RAGTruth: A Hallucination Corpus for Developing Trustworthy Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/273c8244b1e75e84a53b81485a84d5aa/?utm_source=claude_desktop",
                    "authors": "Yuan-Hao Wu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did an OCR benchmark find about current solutions?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-129",
            "claim": "Document parsing quality decides retrieval-augmented answer quality, because parsing and OCR errors propagate to the answer",
            "grade": "strong",
            "boundary": "Four independent 2024 to 2026 studies: PDF conversion pipelines from 86.2 to 94.1 percent accuracy, a structure-aware parser better on 47 percent of questions, no OCR solution fit to build a clean knowledge base, and a 2,965-document benchmark that names parsing as decisive",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "From PDF to RAG-Ready: Evaluating Document Conversion Frameworks for Domain-Specific Question Answering",
                    "url": "https://consensus.app/papers/details/81f80c44b9ee58e398c9efcf1efec27d/?utm_source=claude_desktop",
                    "authors": "José Guilherme Marques dos Santos et al.",
                    "year": 2026
                },
                {
                    "n": 148,
                    "title": "Revolutionizing Retrieval-Augmented Generation with Enhanced PDF Structure Recognition",
                    "url": "https://consensus.app/papers/details/1e3af0553ba35c3f84fce0ab7ae63d43/?utm_source=claude_desktop",
                    "authors": "D. Lin",
                    "year": 2024
                },
                {
                    "n": 149,
                    "title": "OCR Hinders RAG: Evaluating the Cascading Impact of OCR on Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/ed02e7cf62445c7a9fd135bae76e97b0/?utm_source=claude_desktop",
                    "authors": "Junyuan Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 150,
                    "title": "UDA: A Benchmark Suite for Retrieval Augmented Generation in Real-world Document Analysis",
                    "url": "https://consensus.app/papers/details/2e191b74955956b9abcfadfea02d9991/?utm_source=claude_desktop",
                    "authors": "Yu-Long Hui et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did checking citations after generation achieve?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-140",
            "claim": "Checking each generated citation against the retrieved documents after generation catches many bad citations at low cost",
            "grade": "moderate",
            "boundary": "A 2025 production study with 15.46 percent relative accuracy gain, enough to swap in a model about 12 times cheaper, and a 2026 biomedical system whose claim verification cut hallucinated citations",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "CiteFix: Enhancing RAG Accuracy Through Post-Processing Citation Correction",
                    "url": "https://consensus.app/papers/details/9aa27a8c202a5d61be66c5abea12295b/?utm_source=claude_desktop",
                    "authors": "Harsh Maheshwari et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "VerifAI: A Verifiable Open-Source Search Engine for Biomedical Question Answering",
                    "url": "https://consensus.app/papers/details/235b9d57c4c758c3a2aea52e495305ca/?utm_source=claude_desktop",
                    "authors": "Miloš Košprdić et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did combining both buy at Ant Group?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-91",
            "claim": "In production for over 10,000 developers, combining dependency context with similar-code context raised completion acceptance by 18 percent within a 200 ms budget and with a quarter of the baseline tokens",
            "grade": "moderate",
            "boundary": "One 2026 industrial report at Ant Group with a one-week A/B test of 80,000 requests",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "RepoFuse: A Dual-Context Approach to Repository-Level Code Completion at Industrial Scale",
                    "url": "https://consensus.app/papers/details/946d855305835133a2f079b05a13ca2b/?utm_source=claude_desktop",
                    "authors": "Ming Liang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did comparisons at equal token budgets find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-26",
            "claim": "A simple retrieve-then-read pipeline that keeps passages in document order matches or beats more elaborate multi-stage pipelines",
            "grade": "moderate",
            "boundary": "2024 and 2025 comparisons under matched token budgets, on long-context QA benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Stronger Baselines for Retrieval-Augmented Generation with Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/13111c6ed7f55ec287bfb1558ef3378f/?utm_source=claude_desktop",
                    "authors": "Alex Laitenberger et al.",
                    "year": 2025
                },
                {
                    "n": 26,
                    "title": "In Defense of RAG in the Era of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/8aa63075acb55bb9928a43e9e3aba7d0/?utm_source=claude_desktop",
                    "authors": "Tan Yu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did end-to-end studies find overlap buys?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-132",
            "claim": "Chunk overlap gives little or no measurable benefit, and it raises indexing cost",
            "grade": "moderate",
            "boundary": "A 2026 end-to-end study with SPLADE retrieval and a Mistral-8B generator, and a 2025 chemistry benchmark across 41 embedding models where low overlap was generally favored",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "A Systematic Analysis of Chunking Strategies for Reliable Question Answering",
                    "url": "https://consensus.app/papers/details/194bc619d6a05d379725abbf560f4abc/?utm_source=claude_desktop",
                    "authors": "Sofia M. Bennani et al.",
                    "year": 2026
                },
                {
                    "n": 155,
                    "title": "Chunk Twice, Embed Once: A Systematic Study of Segmentation and Representation Trade-offs in Chemistry-Aware Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/e4406918899852c7a1f40735204f28c3/?utm_source=claude_desktop",
                    "authors": "Mahmoud Amiri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did engineering case studies conclude about robustness?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-42",
            "claim": "A retrieval-augmented system can be validated only in operation, and its robustness grows through use rather than being designed in up front",
            "grade": "moderate",
            "boundary": "An experience report from three 2023 case studies on ChatGPT-era models. Small sample, and the strongest evidence in this ledger on how teams build these systems",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Seven Failure Points When Engineering a Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/a87b2ff30118550887f67d53f0ad1367/?utm_source=claude_desktop",
                    "authors": "Scott Barnett et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did engineering case studies conclude about validating such systems?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-42",
            "claim": "A retrieval-augmented system can be validated only in operation, and its robustness grows through use rather than being designed in up front",
            "grade": "moderate",
            "boundary": "An experience report from three 2023 case studies on ChatGPT-era models. Small sample, and the strongest evidence in this ledger on how teams build these systems",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Seven Failure Points When Engineering a Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/a87b2ff30118550887f67d53f0ad1367/?utm_source=claude_desktop",
                    "authors": "Scott Barnett et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did in-domain dense retrievers achieve in 2020?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-28",
            "claim": "Trained on in-domain questions, a dense retriever beat BM25 by 9 to 19 points in top-20 passage accuracy",
            "grade": "moderate",
            "boundary": "2020 BERT-based dual encoder on open-domain QA. The gain is in-domain, which is the boundary `-27` sets",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Dense Passage Retrieval for Open-Domain Question Answering",
                    "url": "https://consensus.app/papers/details/b4c663fbcb6c5e69b21f4f2d6911f49d/?utm_source=claude_desktop",
                    "authors": "Vladimir Karpukhin et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did inference scaling research model for this?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-117",
            "claim": "Scaling inference compute for retrieval, through more retrieved documents and more generation steps, gives near-linear gains when the budget is allocated well",
            "grade": "moderate",
            "boundary": "One 2024 study on long-context models, with gains of up to 58.9 percent over standard retrieval at the optimal allocation",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Inference Scaling for Long-Context Retrieval Augmented Generation",
                    "url": "https://consensus.app/papers/details/77649cddb6125322ab692738072ef6e7/?utm_source=claude_desktop",
                    "authors": "Zhenrui Yue et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did it do when the curated source was silent?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-05",
            "claim": "Retrieving from a curated source produced fewer hallucinations than retrieving from general web search, and the curated system declined to answer when its source was silent",
            "grade": "moderate",
            "boundary": "One 2025 study on GPT-4 and GPT-3.5 with 62 cancer questions and two clinician reviewers. On the questions that the curated source covers, GPT-4 hallucinated on 0 percent with it and 6 percent with web search, and the chatbots with no retrieval on about 40 percent",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Reducing Hallucinations and Trade-Offs in Responses in Generative AI Chatbots for Cancer Information: Development and Evaluation Study",
                    "url": "https://consensus.app/papers/details/c7cf3ca43b455efa9afea9d1a232ef04/?utm_source=claude_desktop",
                    "authors": "Sota Nishisako et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did it find about compute for that splitter?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-59",
            "claim": "Across 90 chunker and embedding-model pairs, sentence-based splitting with overlap beat other heuristics, and smaller embedding models held steadier across domains than larger ones",
            "grade": "moderate",
            "boundary": "One 2025 benchmark, seven open-source embedding models, seven arXiv domains and 2,520 runs. Retrieval metrics only",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "The Impact of Chunking Strategies on Domain-Specific Information Retrieval in RAG Systems",
                    "url": "https://consensus.app/papers/details/c35a6a94d0fd55c4add19e031122c518/?utm_source=claude_desktop",
                    "authors": "Maximilian Stäbler et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did it find about robustness across tasks?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-12",
            "claim": "Every model tested loses accuracy as the share of noisy retrieved documents rises, but 2025-era frontier models lose little",
            "grade": "moderate",
            "boundary": "Claude-4 Sonnet lost 4.67 points at 80 percent noise on an Arabic benchmark. A second study across 11 LLMs found generally high robustness that varied by task",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Benchmarking retrieval augmented generation LLMs for Arabic noise robustness",
                    "url": "https://consensus.app/papers/details/ef8d555dbb4557d99b6367a126b7bd04/?utm_source=claude_desktop",
                    "authors": "Saleh Almohaimeed et al.",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Evaluating the Retrieval Robustness of Large Language Models",
                    "url": "https://consensus.app/papers/details/06981a2e11be5631b4fb372f3e8599b7/?utm_source=claude_desktop",
                    "authors": "Shuyang Cao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did it find about smaller embedding models?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-59",
            "claim": "Across 90 chunker and embedding-model pairs, sentence-based splitting with overlap beat other heuristics, and smaller embedding models held steadier across domains than larger ones",
            "grade": "moderate",
            "boundary": "One 2025 benchmark, seven open-source embedding models, seven arXiv domains and 2,520 runs. Retrieval metrics only",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "The Impact of Chunking Strategies on Domain-Specific Information Retrieval in RAG Systems",
                    "url": "https://consensus.app/papers/details/c35a6a94d0fd55c4add19e031122c518/?utm_source=claude_desktop",
                    "authors": "Maximilian Stäbler et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did it find on HotpotQA?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-114",
            "claim": "Routing each query either to retrieval or to the full long context keeps long-context quality at a much lower cost",
            "grade": "moderate",
            "boundary": "A 2024 study on Gemini-1.5 and GPT-4 where the model's own judgment did the routing, and a 2026 cost model on HotpotQA that found distinct regimes and about 25 percent fewer tokens at comparable quality",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach",
                    "url": "https://consensus.app/papers/details/b8d545669596590b87b82b2e910f53f1/?utm_source=claude_desktop",
                    "authors": "Zhuowan Li et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "The Efficiency Frontier: A Unified Framework for Cost–Performance Optimization in LLM Context Management",
                    "url": "https://consensus.app/papers/details/4a91e94ffef359278013e57f07cfe7bd/?utm_source=claude_desktop",
                    "authors": "Bin-Qi Shen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did it report against static-graph baselines?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-89",
            "claim": "Context that follows code structure, such as types, call chains and dependencies, beats similarity-only retrieval for repository-level code generation",
            "grade": "strong",
            "boundary": "Four independent 2024 to 2026 studies on Java, Rust and Python benchmarks with code and general models up to DeepSeek-V3. Each study proposes its own method, so the gain varies from 14 to 60 percent relative",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "CatCoder: Repository-Level Code Generation with Relevant Code and Type Context",
                    "url": "https://consensus.app/papers/details/758e88978c4b528cb2d14890620370b8/?utm_source=claude_desktop",
                    "authors": "Zhi-Yuan Pan et al.",
                    "year": 2024
                },
                {
                    "n": 99,
                    "title": "RepoScope: Leveraging Call Chain-Aware Multi-View Context for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/a02ffad3948f5d3889a7bc490a4a6aef/?utm_source=claude_desktop",
                    "authors": "Yang Liu et al.",
                    "year": 2025
                },
                {
                    "n": 100,
                    "title": "Effective and Efficient Context Retrieval via Partial Dependency Graph for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/1548045089995c4099a3309986ced73a/?utm_source=claude_desktop",
                    "authors": "Zhong-Xin Liu et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "GRACE: Graph-Guided Repository-Aware Code Completion through Hierarchical Code Fusion",
                    "url": "https://consensus.app/papers/details/2536258e8ff3526f848366b292cf5050/?utm_source=claude_desktop",
                    "authors": "Xing-Liang Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did long-context benchmarks find about reasoning models?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-20",
            "claim": "Reasoning models and chain-of-thought prompting do not rescue long-context retrieval, and reasoning models were more easily distracted",
            "grade": "moderate",
            "boundary": "Two 2025 benchmarks covering 2024 and 2025 reasoning models",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "NoLiMa: Long-Context Evaluation Beyond Literal Matching",
                    "url": "https://consensus.app/papers/details/0f219c1bc4d25d6684cedfae09121171/?utm_source=claude_desktop",
                    "authors": "Ali Modarressi et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "U-NIAH: Unified RAG and LLM Evaluation for Long Context Needle-in-a-Haystack",
                    "url": "https://consensus.app/papers/details/7131de6b4c4c5b90b1d8133a4b9eda1d/?utm_source=claude_desktop",
                    "authors": "Yun-Fan Gao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did most unsupported claims look like?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-139",
            "claim": "Unsupported claims in cited answers are more often invented specifics and overstatements than outright contradictions, and claims that depart from the source wording are more likely unsupported",
            "grade": "moderate",
            "boundary": "One 2026 audit of Gemini 2.5 Pro over 11,943 claim and video pairs, with 3.7 to 18.7 percent unsupported by judge strictness",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Auditing the Reliability of Multimodal Generative Search",
                    "url": "https://consensus.app/papers/details/56e76d0cf14c53b3a0716121f97da529/?utm_source=claude_desktop",
                    "authors": "Erfan Samieyan Sahneh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did one study find past a few thousand tokens?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-136",
            "claim": "In an industrial question-answering setup, answer quality fell sharply once retrieved context passed about 2,500 tokens",
            "grade": "moderate",
            "boundary": "One 2026 study with SPLADE retrieval and a Mistral-8B generator on Natural Questions. The cliff depends on the model and the goal",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "A Systematic Analysis of Chunking Strategies for Reliable Question Answering",
                    "url": "https://consensus.app/papers/details/194bc619d6a05d379725abbf560f4abc/?utm_source=claude_desktop",
                    "authors": "Sofia M. Bennani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did operational advice say about flat brute-force indexes?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-94",
            "claim": "An existing search library's HNSW index served OpenAI embeddings adequately, and flat brute-force indexes are a viable option for smaller corpora",
            "grade": "moderate",
            "boundary": "A 2023 end-to-end demonstration on MS MARCO with OpenAI ada-era embeddings in Lucene, and 2024 operational results on BEIR comparing HNSW, flat and quantized indexes",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Vector Search with OpenAI Embeddings: Lucene Is All You Need",
                    "url": "https://consensus.app/papers/details/2589b6ebec2a5448b8ac8a56aaebddbc/?utm_source=claude_desktop",
                    "authors": "Jasper Xian et al.",
                    "year": 2023
                },
                {
                    "n": 115,
                    "title": "Operational Advice for Dense and Sparse Retrievers: HNSW, Flat, or Inverted Indexes?",
                    "url": "https://consensus.app/papers/details/d60a0eb943995249a402e60ee7d5986a/?utm_source=claude_desktop",
                    "authors": "Jimmy Lin",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-93",
            "claim": "Vector search for retrieval needs a dedicated vector database",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2023 study names the belief as the prevailing narrative and serves OpenAI embeddings from an existing search library. Serves Search & Ranking. See `-94`",
            "role": "distractor",
            "sources": [
                {
                    "n": 114,
                    "title": "Vector Search with OpenAI Embeddings: Lucene Is All You Need",
                    "url": "https://consensus.app/papers/details/2589b6ebec2a5448b8ac8a56aaebddbc/?utm_source=claude_desktop",
                    "authors": "Jasper Xian et al.",
                    "year": 2023
                },
                {
                    "n": 115,
                    "title": "Operational Advice for Dense and Sparse Retrievers: HNSW, Flat, or Inverted Indexes?",
                    "url": "https://consensus.app/papers/details/d60a0eb943995249a402e60ee7d5986a/?utm_source=claude_desktop",
                    "authors": "Jimmy Lin",
                    "year": 2024
                }
            ]
        }
    ],
    "What did paired tests find between the leading models?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-76",
            "claim": "Language-specialized embedding models gave no measurable retrieval advantage over the leading general ones",
            "grade": "moderate",
            "boundary": "One 2026 Turkish study, five embedding models, paired tests over 9,000 graded answers. See `-30` for where language does matter",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Comparing Chunking and Embedding Strategies for Turkish RAG Systems",
                    "url": "https://consensus.app/papers/details/943b33e99ded5a02bce68238c23bb8d1/?utm_source=claude_desktop",
                    "authors": "Mustafa Sertac Turkel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did per-query rerank decisions use as strong predictors?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-75",
            "claim": "Reranking every query is suboptimal: when first-stage retrieval is already strong, reranking can make results worse",
            "grade": "moderate",
            "boundary": "A 2026 benchmark with open cross-encoder rerankers, where deciding per query raised Recall@1 by about 6 percent, and a 2024 study where selection added little for a strong generator",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "When to Rerank? Adaptive Reranking Decisions for Efficient Information Retrieval",
                    "url": "https://consensus.app/papers/details/f14179d1f30859f88f7319b9c7ee1a1b/?utm_source=claude_desktop",
                    "authors": "Carlos Gonzalez-Gamella et al.",
                    "year": 2026
                },
                {
                    "n": 87,
                    "title": "How Does Knowledge Selection Help Retrieval Augmented Generation?",
                    "url": "https://consensus.app/papers/details/22e07433034956fab0bd2ab2c6f9b3c5/?utm_source=claude_desktop",
                    "authors": "Xiangci Li et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-113",
            "claim": "Adding a reranker always improves retrieval results",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names universal reranking as common practice and finds it degrades results when first-stage retrieval is strong. Serves Search & Ranking. See `-75`",
            "role": "distractor",
            "sources": [
                {
                    "n": 109,
                    "title": "When to Rerank? Adaptive Reranking Decisions for Efficient Information Retrieval",
                    "url": "https://consensus.app/papers/details/f14179d1f30859f88f7319b9c7ee1a1b/?utm_source=claude_desktop",
                    "authors": "Carlos Gonzalez-Gamella et al.",
                    "year": 2026
                },
                {
                    "n": 87,
                    "title": "How Does Knowledge Selection Help Retrieval Augmented Generation?",
                    "url": "https://consensus.app/papers/details/22e07433034956fab0bd2ab2c6f9b3c5/?utm_source=claude_desktop",
                    "authors": "Xiangci Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did pruning those facts do to retrieval speed?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-128",
            "claim": "Knowledge the model already holds can be pruned from the corpus with little loss, and that redundant knowledge hurt questions the model could answer alone",
            "grade": "moderate",
            "boundary": "One 2025 study that pruned 30 percent of Wikipedia and sped retrieval by 27 percent with under 2 points of loss",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Zero-RAG: towards retrieval-augmented generation with zero redundant knowledge",
                    "url": "https://consensus.app/papers/details/e800af648c585ebd8eb2837f112a4aa9/?utm_source=claude_desktop",
                    "authors": "Qi Luo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did repository benchmarks find about full context?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-101",
            "claim": "Even with the whole repository in context, frontier models struggle on repository-level tasks, and longer contexts did not consistently help",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 benchmarks. GPT-5 passed 37.57 percent of masked-file reconstructions in the full-context setting, and the best of seven models reached 69.1 percent even with oracle context",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "RepoReasoner: Evaluating Repository-Level Code Reasoning Ability of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/087da46c93e85bd5975e017bb4a89638/?utm_source=claude_desktop",
                    "authors": "Yan-Lin Wang et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "ReCUBE: Evaluating Repository-Level Context Utilization in Code Generation",
                    "url": "https://consensus.app/papers/details/2b50d7dfeb7d5dd493e51b4f1a5617bc/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "CoReQA: Uncovering Potentials of Language Models in Code Repository Question Answering",
                    "url": "https://consensus.app/papers/details/56da47842e8a5a2ba0a5f001a899d418/?utm_source=claude_desktop",
                    "authors": "Jialiang Chen et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-100",
            "claim": "More repository context, up to the whole repository, makes a code model better at repository tasks",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer contexts did not consistently help, and long-context models given the entire repository struggled. Serves Code & Repository Context. See `-101`",
            "role": "distractor",
            "sources": [
                {
                    "n": 119,
                    "title": "RepoReasoner: Evaluating Repository-Level Code Reasoning Ability of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/087da46c93e85bd5975e017bb4a89638/?utm_source=claude_desktop",
                    "authors": "Yan-Lin Wang et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "ReCUBE: Evaluating Repository-Level Context Utilization in Code Generation",
                    "url": "https://consensus.app/papers/details/2b50d7dfeb7d5dd493e51b4f1a5617bc/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "CoReQA: Uncovering Potentials of Language Models in Code Repository Question Answering",
                    "url": "https://consensus.app/papers/details/56da47842e8a5a2ba0a5f001a899d418/?utm_source=claude_desktop",
                    "authors": "Jialiang Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did retrieval add at the larger window?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-25",
            "claim": "Retrieval improves a model's results regardless of its context window size",
            "grade": "moderate",
            "boundary": "Llama2-70B at 4K and 32K in 2023, and Llama3-70B-based models at 32K and 128K in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-47",
            "claim": "Long-context models make retrieval augmentation unnecessary",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The belief is the stated motivation of several 2024 and 2025 comparisons, and none found long context winning in general. See `-24`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs - No Silver Bullet for LC or RAG Routing",
                    "url": "https://consensus.app/papers/details/0f15b878f12e59118a10a068e1aa2e71/?utm_source=claude_desktop",
                    "authors": "Kuan Li et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did retrieval studies find about model size?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-02",
            "claim": "With retrieval, a smaller model can match a much larger one: a retrieval-augmented model beat a 540B model by 3 points with 50 times fewer parameters, and medical retrieval lifted GPT-3.5 and Mixtral to GPT-4 level",
            "grade": "moderate",
            "boundary": "The 540B model is PaLM: in 2022, the 11B Atlas beat it on Natural Questions with 64 examples [5]. The medical result is from 2024 [4]. A third benchmark finds that smaller models gain more from retrieval than larger ones",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Few-shot Learning with Retrieval Augmented Language Models",
                    "url": "https://consensus.app/papers/details/0884bb4cc99f562d9b24c3cf1fe0bc33/?utm_source=claude_desktop",
                    "authors": "Gautier Izacard et al.",
                    "year": 2022
                },
                {
                    "n": 4,
                    "title": "Benchmarking Retrieval-Augmented Generation for Medicine",
                    "url": "https://consensus.app/papers/details/85dfac9a043e5c7cbb907c995df2b6ec/?utm_source=claude_desktop",
                    "authors": "Guang-Zhi Xiong et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "U-NIAH: Unified RAG and LLM Evaluation for Long Context Needle-in-a-Haystack",
                    "url": "https://consensus.app/papers/details/7131de6b4c4c5b90b1d8133a4b9eda1d/?utm_source=claude_desktop",
                    "authors": "Yun-Fan Gao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did retrieving the relevant manual pages do?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-120",
            "claim": "Retrieving API documentation lets a code model use libraries it was not trained on, with large gains",
            "grade": "strong",
            "boundary": "Three independent studies from 2022 to 2026, on CodeT5 and GPT-Neo through 2025 LLMs. Gains ranged from 52 percent relative pass@1 to 83 to 220 percent on less-common Python libraries",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "When Retrieval Augmentation Meets API Documentation: Can LLMs Code with Less-Common Libraries?",
                    "url": "https://consensus.app/papers/details/d9a4c10d08a75a23849bdbcc0a389ecb/?utm_source=claude_desktop",
                    "authors": "Jing-Yi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "DocPrompting: Generating Code by Retrieving the Docs",
                    "url": "https://consensus.app/papers/details/8c9b1ca2400458cfb72fbf6f63748191/?utm_source=claude_desktop",
                    "authors": "Shuyan Zhou et al.",
                    "year": 2022
                },
                {
                    "n": 136,
                    "title": "When Language Model Meets Private Library",
                    "url": "https://consensus.app/papers/details/49780dd87770550ea75bc158cb109c1d/?utm_source=claude_desktop",
                    "authors": "Dao-Guang Zan et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did routing keep, compared with full context?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-114",
            "claim": "Routing each query either to retrieval or to the full long context keeps long-context quality at a much lower cost",
            "grade": "moderate",
            "boundary": "A 2024 study on Gemini-1.5 and GPT-4 where the model's own judgment did the routing, and a 2026 cost model on HotpotQA that found distinct regimes and about 25 percent fewer tokens at comparable quality",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach",
                    "url": "https://consensus.app/papers/details/b8d545669596590b87b82b2e910f53f1/?utm_source=claude_desktop",
                    "authors": "Zhuowan Li et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "The Efficiency Frontier: A Unified Framework for Cost–Performance Optimization in LLM Context Management",
                    "url": "https://consensus.app/papers/details/4a91e94ffef359278013e57f07cfe7bd/?utm_source=claude_desktop",
                    "authors": "Bin-Qi Shen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did selective retrieval achieve in online serving?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-39",
            "claim": "Much of the cross-file context retrieved for code completion is unhelpful or harmful, and retrieving only when needed keeps quality while cutting inference time by up to 70 percent",
            "grade": "moderate",
            "boundary": "Two studies on 2024 and 2025 code models over RepoEval and CrossCodeEval",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Repoformer: Selective Retrieval for Repository-Level Code Completion",
                    "url": "https://consensus.app/papers/details/19389b0c04ef56e7aa719e55efe1b0b1/?utm_source=claude_desktop",
                    "authors": "Di Wu et al.",
                    "year": 2024
                },
                {
                    "n": 69,
                    "title": "Impact-driven Context Filtering For Cross-file Code Completion",
                    "url": "https://consensus.app/papers/details/fe2e5ef6489d548080c9170937b8dcd1/?utm_source=claude_desktop",
                    "authors": "Yanzhou Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did studies find about much of that context?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-39",
            "claim": "Much of the cross-file context retrieved for code completion is unhelpful or harmful, and retrieving only when needed keeps quality while cutting inference time by up to 70 percent",
            "grade": "moderate",
            "boundary": "Two studies on 2024 and 2025 code models over RepoEval and CrossCodeEval",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Repoformer: Selective Retrieval for Repository-Level Code Completion",
                    "url": "https://consensus.app/papers/details/19389b0c04ef56e7aa719e55efe1b0b1/?utm_source=claude_desktop",
                    "authors": "Di Wu et al.",
                    "year": 2024
                },
                {
                    "n": 69,
                    "title": "Impact-driven Context Filtering For Cross-file Code Completion",
                    "url": "https://consensus.app/papers/details/fe2e5ef6489d548080c9170937b8dcd1/?utm_source=claude_desktop",
                    "authors": "Yanzhou Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did studies find about routing each question?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-114",
            "claim": "Routing each query either to retrieval or to the full long context keeps long-context quality at a much lower cost",
            "grade": "moderate",
            "boundary": "A 2024 study on Gemini-1.5 and GPT-4 where the model's own judgment did the routing, and a 2026 cost model on HotpotQA that found distinct regimes and about 25 percent fewer tokens at comparable quality",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach",
                    "url": "https://consensus.app/papers/details/b8d545669596590b87b82b2e910f53f1/?utm_source=claude_desktop",
                    "authors": "Zhuowan Li et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "The Efficiency Frontier: A Unified Framework for Cost–Performance Optimization in LLM Context Management",
                    "url": "https://consensus.app/papers/details/4a91e94ffef359278013e57f07cfe7bd/?utm_source=claude_desktop",
                    "authors": "Bin-Qi Shen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did studies find about their chunk sensitivity?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-61",
            "claim": "A larger embedding model scores higher but stays sensitive to poor segmentation, so it does not make up for bad chunking",
            "grade": "moderate",
            "boundary": "2025 and 2026 studies across five or more embedding models. Models also differ in which chunk size suits them",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Rethinking Chunk Size For Long-Document Retrieval: A Multi-Dataset Analysis",
                    "url": "https://consensus.app/papers/details/463edca2db8a573787e20bafeb85778b/?utm_source=claude_desktop",
                    "authors": "Sinchana Ramakanth Bhat et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did studies of this always-retrieve design find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-39",
            "claim": "Much of the cross-file context retrieved for code completion is unhelpful or harmful, and retrieving only when needed keeps quality while cutting inference time by up to 70 percent",
            "grade": "moderate",
            "boundary": "Two studies on 2024 and 2025 code models over RepoEval and CrossCodeEval",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Repoformer: Selective Retrieval for Repository-Level Code Completion",
                    "url": "https://consensus.app/papers/details/19389b0c04ef56e7aa719e55efe1b0b1/?utm_source=claude_desktop",
                    "authors": "Di Wu et al.",
                    "year": 2024
                },
                {
                    "n": 69,
                    "title": "Impact-driven Context Filtering For Cross-file Code Completion",
                    "url": "https://consensus.app/papers/details/fe2e5ef6489d548080c9170937b8dcd1/?utm_source=claude_desktop",
                    "authors": "Yanzhou Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did that and later benchmarks find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-38",
            "claim": "Adding retrieved cross-file context from the repository substantially improves code completion over the current file alone",
            "grade": "strong",
            "boundary": "2022 and 2023 code models including CodeGen and StarCoder: over 10 percent on one benchmark and 33.94 percent relative exact match on another",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "CrossCodeEval: A Diverse and Multilingual Benchmark for Cross-File Code Completion",
                    "url": "https://consensus.app/papers/details/4043607562065bdc83fa0978a6babdc8/?utm_source=claude_desktop",
                    "authors": "Yangruibo Ding et al.",
                    "year": 2023
                },
                {
                    "n": 66,
                    "title": "RepoCoder: Repository-Level Code Completion Through Iterative Retrieval and Generation",
                    "url": "https://consensus.app/papers/details/fe7b2822212859a6b924245adaec14b3/?utm_source=claude_desktop",
                    "authors": "Fengji Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 67,
                    "title": "CoCoMIC: Code Completion by Jointly Modeling In-file and Cross-file Context",
                    "url": "https://consensus.app/papers/details/604d9ba9ce0a58169cd0864590b9e8bc/?utm_source=claude_desktop",
                    "authors": "Yangruibo Ding et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did that extra cost buy in a 2025 comparison?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-60",
            "claim": "Prepending document context to each chunk before embedding kept retrieval coherent better than late chunking, at a higher compute cost",
            "grade": "moderate",
            "boundary": "One 2025 comparison of the two techniques with open embedding models on RAG benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Reconstructing Context: Evaluating Advanced Chunking Strategies for Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/879e40ba97ef52e3ab28c5017837e6f1/?utm_source=claude_desktop",
                    "authors": "Carlo Merola et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the best model reach even then?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-101",
            "claim": "Even with the whole repository in context, frontier models struggle on repository-level tasks, and longer contexts did not consistently help",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 benchmarks. GPT-5 passed 37.57 percent of masked-file reconstructions in the full-context setting, and the best of seven models reached 69.1 percent even with oracle context",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "RepoReasoner: Evaluating Repository-Level Code Reasoning Ability of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/087da46c93e85bd5975e017bb4a89638/?utm_source=claude_desktop",
                    "authors": "Yan-Lin Wang et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "ReCUBE: Evaluating Repository-Level Context Utilization in Code Generation",
                    "url": "https://consensus.app/papers/details/2b50d7dfeb7d5dd493e51b4f1a5617bc/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "CoReQA: Uncovering Potentials of Language Models in Code Repository Question Answering",
                    "url": "https://consensus.app/papers/details/56da47842e8a5a2ba0a5f001a899d418/?utm_source=claude_desktop",
                    "authors": "Jialiang Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the preregistered ablation conclude?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-133",
            "claim": "Structure-aligned chunks with real heading paths beat contextualized fixed windows and a shuffled-heading placebo, though the effects are small",
            "grade": "moderate",
            "boundary": "One 2026 preregistered ablation on Wikipedia and QASPER. Naive two-stage hierarchical retrieval hurt",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Does Document Structure Help Dense Retrieval? A Placebo-Controlled Ablation of Four Mechanisms Across Two Corpora",
                    "url": "https://consensus.app/papers/details/d5c7df8df5fc5c4ea77cdb6cf26ea268/?utm_source=claude_desktop",
                    "authors": "Andrey Kuehlkamp et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the stronger simple baselines show?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-26",
            "claim": "A simple retrieve-then-read pipeline that keeps passages in document order matches or beats more elaborate multi-stage pipelines",
            "grade": "moderate",
            "boundary": "2024 and 2025 comparisons under matched token budgets, on long-context QA benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Stronger Baselines for Retrieval-Augmented Generation with Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/13111c6ed7f55ec287bfb1558ef3378f/?utm_source=claude_desktop",
                    "authors": "Alex Laitenberger et al.",
                    "year": 2025
                },
                {
                    "n": 26,
                    "title": "In Defense of RAG in the Era of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/8aa63075acb55bb9928a43e9e3aba7d0/?utm_source=claude_desktop",
                    "authors": "Tan Yu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did two 2025 benchmarks find about that bet?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-20",
            "claim": "Reasoning models and chain-of-thought prompting do not rescue long-context retrieval, and reasoning models were more easily distracted",
            "grade": "moderate",
            "boundary": "Two 2025 benchmarks covering 2024 and 2025 reasoning models",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "NoLiMa: Long-Context Evaluation Beyond Literal Matching",
                    "url": "https://consensus.app/papers/details/0f219c1bc4d25d6684cedfae09121171/?utm_source=claude_desktop",
                    "authors": "Ali Modarressi et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "U-NIAH: Unified RAG and LLM Evaluation for Long Context Needle-in-a-Haystack",
                    "url": "https://consensus.app/papers/details/7131de6b4c4c5b90b1d8133a4b9eda1d/?utm_source=claude_desktop",
                    "authors": "Yun-Fan Gao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do 2023 studies suggest training it on?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-103",
            "claim": "A small code model trained to use repository context can outperform a far larger model that lacks it",
            "grade": "moderate",
            "boundary": "A 2023 study where a model trained with repository context beat the 73 times larger CodeGen-16B on single-line completion, and a 2023 study where a 1.1B model with static-analysis guidance beat text-davinci-003 on compilation",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "RepoFusion: Training Code Models to Understand Your Repository",
                    "url": "https://consensus.app/papers/details/5a89ddf1ddaa5b7bb25d3663a9f824d9/?utm_source=claude_desktop",
                    "authors": "Disha Shrivastava et al.",
                    "year": 2023
                },
                {
                    "n": 102,
                    "title": "Monitor-Guided Decoding of Code LMs with Static Analysis of Repository Context",
                    "url": "https://consensus.app/papers/details/8e8dd9ea085d5aeda36210cfa9e3868d/?utm_source=claude_desktop",
                    "authors": "Lakshya A Agrawal et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do 2023 to 2025 comparisons conclude?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-24",
            "claim": "Neither long context nor retrieval wins in general: the better choice depends on model size, long-context ability, context length, task type and the retrieved chunks",
            "grade": "strong",
            "boundary": "2023 to 2025 models. In 2023 a 4K model with retrieval matched a 16K model. In 2024, retrieval with many chunks beat direct long context on the same 70B models at 32K and 128K. In 2025, 11 LLMs showed no single winner",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs - No Silver Bullet for LC or RAG Routing",
                    "url": "https://consensus.app/papers/details/0f15b878f12e59118a10a068e1aa2e71/?utm_source=claude_desktop",
                    "authors": "Kuan Li et al.",
                    "year": 2025
                },
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                },
                {
                    "n": 40,
                    "title": "Long Context vs. RAG for LLMs: An Evaluation and Revisits",
                    "url": "https://consensus.app/papers/details/2e18baa1ab4a59a79ca507f90561b5bb/?utm_source=claude_desktop",
                    "authors": "Xinze Li et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-47",
            "claim": "Long-context models make retrieval augmentation unnecessary",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The belief is the stated motivation of several 2024 and 2025 comparisons, and none found long context winning in general. See `-24`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs - No Silver Bullet for LC or RAG Routing",
                    "url": "https://consensus.app/papers/details/0f15b878f12e59118a10a068e1aa2e71/?utm_source=claude_desktop",
                    "authors": "Kuan Li et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do 2025 and 2026 studies say about this?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-96",
            "claim": "Multi-vector embeddings outperform single-vector embeddings on retrieval tasks built to need them, and fine-tuning closes little of the gap",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 studies on state-of-the-art embedding models with LIMIT- and ANDOR-style datasets. Fine-tuning a single-vector model on such data also cost it over 40 percent on MS MARCO",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "On Strengths and Limitations of Single-Vector Embeddings",
                    "url": "https://consensus.app/papers/details/cf16bf18ca555c0ba0ca0505417f09e8/?utm_source=claude_desktop",
                    "authors": "S. Archish et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Retrieval Needs Multivectors: An Exponential Separation",
                    "url": "https://consensus.app/papers/details/6417523f5644593aa58e87dcfb350962/?utm_source=claude_desktop",
                    "authors": "Mihir Agarwal et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-95",
            "claim": "Single-vector embedding failures come only from unrealistic queries, and better training data and larger models remove them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2025 paper names this as the common assumption and shows state-of-the-art models failing simple realistic queries. Serves Search & Ranking. See `-96`",
            "role": "distractor",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "Retrieval Needs Multivectors: An Exponential Separation",
                    "url": "https://consensus.app/papers/details/6417523f5644593aa58e87dcfb350962/?utm_source=claude_desktop",
                    "authors": "Mihir Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do audits find about cited answers like these?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-137",
            "claim": "Cited answers from generative search often contain statements that their own cited sources do not support",
            "grade": "strong",
            "boundary": "Four independent 2023 to 2026 audits: about half of sentences fully supported and 74.5 percent of citations supporting their sentence in 2023 engines, 40 to 80 percent citation accuracy in GPT-4.5 and GPT-5 era deep research, 31.08 percent citation inconsistency in Google AI summaries, and half of answers lacking full citation support on ELI5",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Evaluating Verifiability in Generative Search Engines",
                    "url": "https://consensus.app/papers/details/6b4568e1a3525887ae042778d43a06b2/?utm_source=claude_desktop",
                    "authors": "Nelson F. Liu et al.",
                    "year": 2023
                },
                {
                    "n": 160,
                    "title": "DeepTRACE: Auditing Deep Research AI Systems for Tracking Reliability Across Citations and Evidence",
                    "url": "https://consensus.app/papers/details/7ade666b5932503d90cee6c5b1d388f0/?utm_source=claude_desktop",
                    "authors": "P. N. Venkit et al.",
                    "year": 2025
                },
                {
                    "n": 161,
                    "title": "Answer First, Evidence Second? Uncovering Hidden Risks in Well-Structured AI Search Summaries",
                    "url": "https://consensus.app/papers/details/d82b6cf5635259e8a55a67bfa3b61de3/?utm_source=claude_desktop",
                    "authors": "Jinman Li et al.",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "Enabling Large Language Models to Generate Text with Citations",
                    "url": "https://consensus.app/papers/details/6de042ca10bc5a72a5747e2f97fc6a54/?utm_source=claude_desktop",
                    "authors": "Tianyu Gao et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-143",
            "claim": "Citations in an AI answer show that the answer is supported by its sources",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Two audits name the trustworthy appearance of cited answers as the risk and measure the gap. Serves Grounding in Sources. See `-137`",
            "role": "distractor",
            "sources": [
                {
                    "n": 159,
                    "title": "Evaluating Verifiability in Generative Search Engines",
                    "url": "https://consensus.app/papers/details/6b4568e1a3525887ae042778d43a06b2/?utm_source=claude_desktop",
                    "authors": "Nelson F. Liu et al.",
                    "year": 2023
                },
                {
                    "n": 161,
                    "title": "Answer First, Evidence Second? Uncovering Hidden Risks in Well-Structured AI Search Summaries",
                    "url": "https://consensus.app/papers/details/d82b6cf5635259e8a55a67bfa3b61de3/?utm_source=claude_desktop",
                    "authors": "Jinman Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do audits find about the nearest neighbors returned?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-34",
            "claim": "Cosine similarity of embeddings tracks broad topic rather than the finer relevance a task needs: four 2025-era models put only 15 to 21 percent of top-10 neighbors in the query's research agenda",
            "grade": "moderate",
            "boundary": "Scientific literature with Gemini and Qwen3 embeddings. An analytical result shows cosine similarity can be arbitrary for some learned embeddings, and a third study names relevance misalignment",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Topic Is Not Agenda: A Citation-Community Audit of Text Embeddings",
                    "url": "https://consensus.app/papers/details/6e1cda8292a95e88a018d85b2d436128/?utm_source=claude_desktop",
                    "authors": "J. Yoo",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "On Strengths and Limitations of Single-Vector Embeddings",
                    "url": "https://consensus.app/papers/details/cf16bf18ca555c0ba0ca0505417f09e8/?utm_source=claude_desktop",
                    "authors": "S. Archish et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "Is Cosine-Similarity of Embeddings Really About Similarity?",
                    "url": "https://consensus.app/papers/details/15ff7aee6b045da5a1a18a5b49e3a49b/?utm_source=claude_desktop",
                    "authors": "Harald Steck et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do audits find about what that score captures?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-34",
            "claim": "Cosine similarity of embeddings tracks broad topic rather than the finer relevance a task needs: four 2025-era models put only 15 to 21 percent of top-10 neighbors in the query's research agenda",
            "grade": "moderate",
            "boundary": "Scientific literature with Gemini and Qwen3 embeddings. An analytical result shows cosine similarity can be arbitrary for some learned embeddings, and a third study names relevance misalignment",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Topic Is Not Agenda: A Citation-Community Audit of Text Embeddings",
                    "url": "https://consensus.app/papers/details/6e1cda8292a95e88a018d85b2d436128/?utm_source=claude_desktop",
                    "authors": "J. Yoo",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "On Strengths and Limitations of Single-Vector Embeddings",
                    "url": "https://consensus.app/papers/details/cf16bf18ca555c0ba0ca0505417f09e8/?utm_source=claude_desktop",
                    "authors": "S. Archish et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "Is Cosine-Similarity of Embeddings Really About Similarity?",
                    "url": "https://consensus.app/papers/details/15ff7aee6b045da5a1a18a5b49e3a49b/?utm_source=claude_desktop",
                    "authors": "Harald Steck et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-51",
            "claim": "Cosine similarity between embeddings reflects meaning, including negation",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. One 2026 source names the assumption that vector search rests on, and three sources measure where it breaks. See `-33` and `-34`",
            "role": "distractor",
            "sources": [
                {
                    "n": 57,
                    "title": "Topic Is Not Agenda: A Citation-Community Audit of Text Embeddings",
                    "url": "https://consensus.app/papers/details/6e1cda8292a95e88a018d85b2d436128/?utm_source=claude_desktop",
                    "authors": "J. Yoo",
                    "year": 2026
                },
                {
                    "n": 54,
                    "title": "Semantic Adapter for Universal Text Embeddings: Diagnosing and Mitigating Negation Blindness to Enhance Universality",
                    "url": "https://consensus.app/papers/details/93074ad817da5ea9a66a28560931bd85/?utm_source=claude_desktop",
                    "authors": "Hong-Liu Cao",
                    "year": 2025
                },
                {
                    "n": 56,
                    "title": "Training for Compositional Sensitivity Reduces Dense Retrieval Generalization",
                    "url": "https://consensus.app/papers/details/5f696816e98857d7bb9e51a32796c5f1/?utm_source=claude_desktop",
                    "authors": "Radoslav Ralev et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do chunking studies say about this splitter?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-36",
            "claim": "Chunking that preserves document structure, such as recursive or paragraph-group splitting, beats naive fixed-length character splitting",
            "grade": "moderate",
            "boundary": "Two 2026 studies, one with 36 methods across six domains and five embedding models. The comparison is with fixed character windows, not fixed token windows of 512 to 1024, see `-53`",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Evaluating document chunking approaches for retrieval augmented generation in editorial content",
                    "url": "https://consensus.app/papers/details/e75be3a25e1c55189a2388cd1ac28843/?utm_source=claude_desktop",
                    "authors": "Erwann Lavarec et al.",
                    "year": 2026
                },
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do chunking studies suggest instead?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-36",
            "claim": "Chunking that preserves document structure, such as recursive or paragraph-group splitting, beats naive fixed-length character splitting",
            "grade": "moderate",
            "boundary": "Two 2026 studies, one with 36 methods across six domains and five embedding models. The comparison is with fixed character windows, not fixed token windows of 512 to 1024, see `-53`",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Evaluating document chunking approaches for retrieval augmented generation in editorial content",
                    "url": "https://consensus.app/papers/details/e75be3a25e1c55189a2388cd1ac28843/?utm_source=claude_desktop",
                    "authors": "Erwann Lavarec et al.",
                    "year": 2026
                },
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do comparisons with fixed token windows find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-57",
            "claim": "Semantic chunking does not deliver gains consistent enough to justify its extra computation over fixed-size token chunking",
            "grade": "strong",
            "boundary": "2024 to 2026 studies on document, evidence and answer tasks with 2024 to 2026 embedding models and Llama-era generators. The comparison is with token windows, not character windows, which is why `-53` stays contested",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Is Semantic Chunking Worth the Computational Cost?",
                    "url": "https://consensus.app/papers/details/8a1da9c1f10a5fbca780d984cbacda64/?utm_source=claude_desktop",
                    "authors": "Renyi Qu et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                },
                {
                    "n": 63,
                    "title": "Evaluating Chunking Strategies for Retrieval-Augmented Generation on Academic Texts",
                    "url": "https://consensus.app/papers/details/1f0d7db3da115816869a9a8c2f58bf69/?utm_source=claude_desktop",
                    "authors": "Valentin J. J. Kreileder et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "Beyond Chunk-Then-Embed: A Comprehensive Taxonomy and Evaluation of Document Chunking Strategies for Information Retrieval",
                    "url": "https://consensus.app/papers/details/6399cf228dac538c8639c501cd5dd9bc/?utm_source=claude_desktop",
                    "authors": "Yong Zhou et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-111",
            "claim": "Semantic chunking is always worth its extra computation",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2024 study names the assumption and finds no consistent gain to justify the cost. Serves Chunking & Document Preparation. See `-57`",
            "role": "distractor",
            "sources": [
                {
                    "n": 76,
                    "title": "Is Semantic Chunking Worth the Computational Cost?",
                    "url": "https://consensus.app/papers/details/8a1da9c1f10a5fbca780d984cbacda64/?utm_source=claude_desktop",
                    "authors": "Renyi Qu et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do head-to-head comparisons of retrieval and long context conclude?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-24",
            "claim": "Neither long context nor retrieval wins in general: the better choice depends on model size, long-context ability, context length, task type and the retrieved chunks",
            "grade": "strong",
            "boundary": "2023 to 2025 models. In 2023 a 4K model with retrieval matched a 16K model. In 2024, retrieval with many chunks beat direct long context on the same 70B models at 32K and 128K. In 2025, 11 LLMs showed no single winner",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs - No Silver Bullet for LC or RAG Routing",
                    "url": "https://consensus.app/papers/details/0f15b878f12e59118a10a068e1aa2e71/?utm_source=claude_desktop",
                    "authors": "Kuan Li et al.",
                    "year": 2025
                },
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                },
                {
                    "n": 40,
                    "title": "Long Context vs. RAG for LLMs: An Evaluation and Revisits",
                    "url": "https://consensus.app/papers/details/2e18baa1ab4a59a79ca507f90561b5bb/?utm_source=claude_desktop",
                    "authors": "Xinze Li et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-47",
            "claim": "Long-context models make retrieval augmentation unnecessary",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The belief is the stated motivation of several 2024 and 2025 comparisons, and none found long context winning in general. See `-24`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs - No Silver Bullet for LC or RAG Routing",
                    "url": "https://consensus.app/papers/details/0f15b878f12e59118a10a068e1aa2e71/?utm_source=claude_desktop",
                    "authors": "Kuan Li et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do interview studies say most teams rely on?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-105",
            "claim": "Industry teams evaluate their retrieval-augmented systems mainly by human review rather than by automated metrics",
            "grade": "moderate",
            "boundary": "Two 2025 interview studies with 13 and 16 practitioners, on systems mostly at the prototype stage",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Retrieval-Augmented Generation in Industry: An Interview Study on Use Cases, Requirements, Challenges, and Evaluation",
                    "url": "https://consensus.app/papers/details/861246c820105c87801046527d3a2aa6/?utm_source=claude_desktop",
                    "authors": "Lorenz Brehme et al.",
                    "year": 2025
                },
                {
                    "n": 126,
                    "title": "Data Quality Challenges in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/9ebaad7d0b1254e09dd60a08c0e5b557/?utm_source=claude_desktop",
                    "authors": "Leopold Müller et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do models usually do without extra safeguards?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-11",
            "claim": "Retrieval-augmented models often fail to notice that the retrieved set cannot answer the question or contradicts itself, and they hallucinate an answer instead",
            "grade": "strong",
            "boundary": "Three independent studies on GPT-3.5-era and 2024 models, including Gemini and Claude. Imperfect retrieval was found common as well as harmful",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Toward Robust RALMs: Revealing the Impact of Imperfect Retrieval on Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/5aa42972a7ef511aae3bd0ec0e42d969/?utm_source=claude_desktop",
                    "authors": "Seong-Il Park et al.",
                    "year": 2024
                },
                {
                    "n": 22,
                    "title": "Why So Gullible? Enhancing the Robustness of Retrieval-Augmented Models against Counterfactual Noise",
                    "url": "https://consensus.app/papers/details/883d89af392057a5b201152f8d0ff1f0/?utm_source=claude_desktop",
                    "authors": "Giwon Hong et al.",
                    "year": 2023
                },
                {
                    "n": 23,
                    "title": "Astute RAG: Overcoming Imperfect Retrieval Augmentation and Knowledge Conflicts for Large Language Models",
                    "url": "https://consensus.app/papers/details/c9baa783dd145d19a2e7a6539076d1ad/?utm_source=claude_desktop",
                    "authors": "Fei Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do multi-model chunking studies predict?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-61",
            "claim": "A larger embedding model scores higher but stays sensitive to poor segmentation, so it does not make up for bad chunking",
            "grade": "moderate",
            "boundary": "2025 and 2026 studies across five or more embedding models. Models also differ in which chunk size suits them",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Rethinking Chunk Size For Long-Document Retrieval: A Multi-Dataset Analysis",
                    "url": "https://consensus.app/papers/details/463edca2db8a573787e20bafeb85778b/?utm_source=claude_desktop",
                    "authors": "Sinchana Ramakanth Bhat et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do retrieval-augmented models most often do here?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-11",
            "claim": "Retrieval-augmented models often fail to notice that the retrieved set cannot answer the question or contradicts itself, and they hallucinate an answer instead",
            "grade": "strong",
            "boundary": "Three independent studies on GPT-3.5-era and 2024 models, including Gemini and Claude. Imperfect retrieval was found common as well as harmful",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Toward Robust RALMs: Revealing the Impact of Imperfect Retrieval on Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/5aa42972a7ef511aae3bd0ec0e42d969/?utm_source=claude_desktop",
                    "authors": "Seong-Il Park et al.",
                    "year": 2024
                },
                {
                    "n": 22,
                    "title": "Why So Gullible? Enhancing the Robustness of Retrieval-Augmented Models against Counterfactual Noise",
                    "url": "https://consensus.app/papers/details/883d89af392057a5b201152f8d0ff1f0/?utm_source=claude_desktop",
                    "authors": "Giwon Hong et al.",
                    "year": 2023
                },
                {
                    "n": 23,
                    "title": "Astute RAG: Overcoming Imperfect Retrieval Augmentation and Knowledge Conflicts for Large Language Models",
                    "url": "https://consensus.app/papers/details/c9baa783dd145d19a2e7a6539076d1ad/?utm_source=claude_desktop",
                    "authors": "Fei Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do retrieval-augmented models often do with such conflicts?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-11",
            "claim": "Retrieval-augmented models often fail to notice that the retrieved set cannot answer the question or contradicts itself, and they hallucinate an answer instead",
            "grade": "strong",
            "boundary": "Three independent studies on GPT-3.5-era and 2024 models, including Gemini and Claude. Imperfect retrieval was found common as well as harmful",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Toward Robust RALMs: Revealing the Impact of Imperfect Retrieval on Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/5aa42972a7ef511aae3bd0ec0e42d969/?utm_source=claude_desktop",
                    "authors": "Seong-Il Park et al.",
                    "year": 2024
                },
                {
                    "n": 22,
                    "title": "Why So Gullible? Enhancing the Robustness of Retrieval-Augmented Models against Counterfactual Noise",
                    "url": "https://consensus.app/papers/details/883d89af392057a5b201152f8d0ff1f0/?utm_source=claude_desktop",
                    "authors": "Giwon Hong et al.",
                    "year": 2023
                },
                {
                    "n": 23,
                    "title": "Astute RAG: Overcoming Imperfect Retrieval Augmentation and Knowledge Conflicts for Large Language Models",
                    "url": "https://consensus.app/papers/details/c9baa783dd145d19a2e7a6539076d1ad/?utm_source=claude_desktop",
                    "authors": "Fei Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do studies find about its API usage?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-122",
            "claim": "Even with accurate API documentation in context, models still misuse private-library APIs, because documentation tells them what to call more than how",
            "grade": "moderate",
            "boundary": "Two 2026 studies on three or more mainstream LLMs with oracle documentation retrieval",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "To See is Not to Master: Teaching LLMs to Use Private Libraries for Code Generation",
                    "url": "https://consensus.app/papers/details/45209691c58856ee9133e0fe4e2baf1c/?utm_source=claude_desktop",
                    "authors": "Yi-Tong Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 139,
                    "title": "Learning from Execution: Self-Evolving Memory for Private-Library Code Generation",
                    "url": "https://consensus.app/papers/details/d9692457f2345b5ca216b520b44ee6b5/?utm_source=claude_desktop",
                    "authors": "Mo Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do studies of retrieval robustness recommend instead?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-07",
            "claim": "Whether retrieval helps is task-dependent: up to 12.6 percent of samples failed with retrieval even when the documents were perfect, and robustness to retrieval varied substantially across tasks",
            "grade": "moderate",
            "boundary": "Three LLMs across QA and code generation, and 11 LLMs of 2024 and 2025 across five datasets. Both studies conclude that retrieval is a case-by-case decision",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 16,
                    "title": "Evaluating the Retrieval Robustness of Large Language Models",
                    "url": "https://consensus.app/papers/details/06981a2e11be5631b4fb372f3e8599b7/?utm_source=claude_desktop",
                    "authors": "Shuyang Cao et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-108",
            "claim": "Adding retrieval reliably improves a capable model's answers in a specialist domain",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names the belief and finds 1 to 2 points over no retrieval, and two studies find retrieval failing even with perfect documents. Serves Grounding in Sources. See `-66` and `-07`",
            "role": "distractor",
            "sources": [
                {
                    "n": 83,
                    "title": "When Retrieval Doesn't Help: A Large-Scale Study of Biomedical RAG",
                    "url": "https://consensus.app/papers/details/ead6ed9116c25f2cb039adf0e15f05c5/?utm_source=claude_desktop",
                    "authors": "E. Nourbakhsh et al.",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 16,
                    "title": "Evaluating the Retrieval Robustness of Large Language Models",
                    "url": "https://consensus.app/papers/details/06981a2e11be5631b4fb372f3e8599b7/?utm_source=claude_desktop",
                    "authors": "Shuyang Cao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does a 2025 granularity study predict?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-64",
            "claim": "Finer retrieval units such as single propositions raise recall and single-hop accuracy, but the advantage fades on multi-hop questions",
            "grade": "moderate",
            "boundary": "One 2025 controlled study with DPR and Contriever and LLaMA-2-7B-Chat on NQ, TriviaQA and HotpotQA",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Passage, Sentence, or Proposition? An Empirical Comparison of Retrieval Granularity Effects on LLM Answer Accuracy in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/666fabb19881525582db70ccecc7e22c/?utm_source=claude_desktop",
                    "authors": "Xu Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does removing those exact duplicates cost in quality?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-127",
            "claim": "Removing exact duplicate chunks cut a quarter of enterprise-style context with no measurable quality loss, but almost nothing on clean academic corpora",
            "grade": "moderate",
            "boundary": "One 2026 study across Gemini 2.5 Flash, Claude Sonnet 4.6, Llama 3.3 70B and GPT-5.1: 24.03 percent on enterprise patterns against 0.16 percent on BEIR",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Byte-Exact Deduplication in Retrieval-Augmented Generation: A Three-Regime Empirical Analysis Across Public Benchmarks",
                    "url": "https://consensus.app/papers/details/f0bb860f5ff65f5d829060b7e8131da1/?utm_source=claude_desktop",
                    "authors": "Sietse Schelpe",
                    "year": 2026
                }
            ]
        }
    ],
    "What does research say about the parsing step?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-129",
            "claim": "Document parsing quality decides retrieval-augmented answer quality, because parsing and OCR errors propagate to the answer",
            "grade": "strong",
            "boundary": "Four independent 2024 to 2026 studies: PDF conversion pipelines from 86.2 to 94.1 percent accuracy, a structure-aware parser better on 47 percent of questions, no OCR solution fit to build a clean knowledge base, and a 2,965-document benchmark that names parsing as decisive",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "From PDF to RAG-Ready: Evaluating Document Conversion Frameworks for Domain-Specific Question Answering",
                    "url": "https://consensus.app/papers/details/81f80c44b9ee58e398c9efcf1efec27d/?utm_source=claude_desktop",
                    "authors": "José Guilherme Marques dos Santos et al.",
                    "year": 2026
                },
                {
                    "n": 148,
                    "title": "Revolutionizing Retrieval-Augmented Generation with Enhanced PDF Structure Recognition",
                    "url": "https://consensus.app/papers/details/1e3af0553ba35c3f84fce0ab7ae63d43/?utm_source=claude_desktop",
                    "authors": "D. Lin",
                    "year": 2024
                },
                {
                    "n": 149,
                    "title": "OCR Hinders RAG: Evaluating the Cascading Impact of OCR on Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/ed02e7cf62445c7a9fd135bae76e97b0/?utm_source=claude_desktop",
                    "authors": "Junyuan Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 150,
                    "title": "UDA: A Benchmark Suite for Retrieval Augmented Generation in Real-world Document Analysis",
                    "url": "https://consensus.app/papers/details/2e191b74955956b9abcfadfea02d9991/?utm_source=claude_desktop",
                    "authors": "Yu-Long Hui et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-107",
            "claim": "Retrieval augmentation removes the need to prepare or annotate documents",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2024 experience report lists it as an aim of retrieval systems, and two 2025 interview studies find preprocessing and early data quality the main challenge. Serves Chunking & Document Preparation. See `-106`",
            "role": "distractor",
            "sources": [
                {
                    "n": 72,
                    "title": "Seven Failure Points When Engineering a Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/a87b2ff30118550887f67d53f0ad1367/?utm_source=claude_desktop",
                    "authors": "Scott Barnett et al.",
                    "year": 2024
                },
                {
                    "n": 125,
                    "title": "Retrieval-Augmented Generation in Industry: An Interview Study on Use Cases, Requirements, Challenges, and Evaluation",
                    "url": "https://consensus.app/papers/details/861246c820105c87801046527d3a2aa6/?utm_source=claude_desktop",
                    "authors": "Lorenz Brehme et al.",
                    "year": 2025
                },
                {
                    "n": 126,
                    "title": "Data Quality Challenges in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/9ebaad7d0b1254e09dd60a08c0e5b557/?utm_source=claude_desktop",
                    "authors": "Leopold Müller et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does retrieving only when predicted to help achieve?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-68",
            "claim": "Retrieving only for questions predicted to benefit gives better answers than retrieving for every question",
            "grade": "moderate",
            "boundary": "2026 studies on open-domain QA, and a 2024 study on code completion with 2024 code models where selective retrieval also cut inference time by up to 70 percent",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Predicting the Benefit of Retrieval Augmentation in Open-Domain Question Answering",
                    "url": "https://consensus.app/papers/details/8870ce9ab7505cc69d4708e86fc5effc/?utm_source=claude_desktop",
                    "authors": "Or Dado et al.",
                    "year": 2026
                },
                {
                    "n": 92,
                    "title": "Adaptive Query Performance Prediction for Retrieval-Augmented Generation: Bridging Retrieval Quality and Generation Relevance",
                    "url": "https://consensus.app/papers/details/5ea96426e70756ccbb593d33143ff63c/?utm_source=claude_desktop",
                    "authors": "Aparajita Sinha et al.",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "Repoformer: Selective Retrieval for Repository-Level Code Completion",
                    "url": "https://consensus.app/papers/details/19389b0c04ef56e7aa719e55efe1b0b1/?utm_source=claude_desktop",
                    "authors": "Di Wu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that imply for choosing context length?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-136",
            "claim": "In an industrial question-answering setup, answer quality fell sharply once retrieved context passed about 2,500 tokens",
            "grade": "moderate",
            "boundary": "One 2026 study with SPLADE retrieval and a Mistral-8B generator on Natural Questions. The cliff depends on the model and the goal",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "A Systematic Analysis of Chunking Strategies for Reliable Question Answering",
                    "url": "https://consensus.app/papers/details/194bc619d6a05d379725abbf560f4abc/?utm_source=claude_desktop",
                    "authors": "Sofia M. Bennani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that score tell you about final answers?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-77",
            "claim": "Retrieval relevance scores such as nDCG correlate weakly with end-to-end answer quality, and the correlation can turn negative when many passages are injected",
            "grade": "moderate",
            "boundary": "One 2026 study over five open-domain QA benchmarks with several retrievers and generators. A generator-aligned pruning step gained 12 to 20 percent relative F1 with 76 to 79 percent fewer input tokens",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Less is More for RAG: Information Gain Pruning for Generator-Aligned Reranking and Evidence Selection",
                    "url": "https://consensus.app/papers/details/bef51fe8fba559e090b58588cf53c2a6/?utm_source=claude_desktop",
                    "authors": "Zhi-Peng Song et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-109",
            "claim": "A higher retrieval relevance score means a better final answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: relevance metrics correlated weakly, and sometimes negatively, with answer quality, and judged retrievability fell to chance. Serves Context Selection. See `-77`",
            "role": "distractor",
            "sources": [
                {
                    "n": 86,
                    "title": "Less is More for RAG: Information Gain Pruning for Generator-Aligned Reranking and Evidence Selection",
                    "url": "https://consensus.app/papers/details/bef51fe8fba559e090b58588cf53c2a6/?utm_source=claude_desktop",
                    "authors": "Zhi-Peng Song et al.",
                    "year": 2026
                },
                {
                    "n": 95,
                    "title": "Evaluating Data Suitability for RAG Systems in Manufacturing: A Comparison Between Human and LLM Judgments",
                    "url": "https://consensus.app/papers/details/5e62ec9915d05984a8ed86f86b4c60bd/?utm_source=claude_desktop",
                    "authors": "T. Keller et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that score tell you about real long-document work?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-18",
            "claim": "A near-perfect needle-in-a-haystack score overstates long-context ability, because the test lets the model match the needle literally",
            "grade": "strong",
            "boundary": "Two independent 2024 and 2025 benchmarks. GPT-4o fell from 99.3 to 69.7 percent at 32K once the lexical overlap was removed",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "RULER: What's the Real Context Size of Your Long-Context Language Models?",
                    "url": "https://consensus.app/papers/details/9a1fd56577845b48842b1bf528740795/?utm_source=claude_desktop",
                    "authors": "Cheng-Ping Hsieh et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "NoLiMa: Long-Context Evaluation Beyond Literal Matching",
                    "url": "https://consensus.app/papers/details/0f219c1bc4d25d6684cedfae09121171/?utm_source=claude_desktop",
                    "authors": "Ali Modarressi et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-50",
            "claim": "A near-perfect needle-in-a-haystack score shows that a model handles long context",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by two benchmarks built to test exactly this. See `-18`",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "RULER: What's the Real Context Size of Your Long-Context Language Models?",
                    "url": "https://consensus.app/papers/details/9a1fd56577845b48842b1bf528740795/?utm_source=claude_desktop",
                    "authors": "Cheng-Ping Hsieh et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "NoLiMa: Long-Context Evaluation Beyond Literal Matching",
                    "url": "https://consensus.app/papers/details/0f219c1bc4d25d6684cedfae09121171/?utm_source=claude_desktop",
                    "authors": "Ali Modarressi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that tell you about where they fail?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-138",
            "claim": "Many wrong cited answers are wrong even though the cited sources contain the right evidence",
            "grade": "moderate",
            "boundary": "One 2026 audit of Google AI summaries on 14,175 MS MARCO queries: 32.31 percent incorrect, and 56.16 percent of those errors with supporting evidence in the cited sources",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Answer First, Evidence Second? Uncovering Hidden Risks in Well-Structured AI Search Summaries",
                    "url": "https://consensus.app/papers/details/d82b6cf5635259e8a55a67bfa3b61de3/?utm_source=claude_desktop",
                    "authors": "Jinman Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the BEIR finding warn about this evaluation?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-27",
            "claim": "BM25 keyword search is a robust zero-shot baseline, and dense retrievers trained on one domain often underperform it on another",
            "grade": "strong",
            "boundary": "2021 and 2022 retrievers on 18 English datasets, replicated in 11 languages and in Dutch in 2024. See `-29` for newer embedding models",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 47,
                    "title": "Mr. TyDi: A Multi-lingual Benchmark for Dense Retrieval",
                    "url": "https://consensus.app/papers/details/6b980204ec745981af9c75f4d2056630/?utm_source=claude_desktop",
                    "authors": "Xinyu Crystina Zhang et al.",
                    "year": 2021
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the claim's boundary require you to check?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-15",
            "claim": "Models use information at the start or end of a long input better than information in the middle",
            "grade": "strong",
            "boundary": "First measured on 2023 models including GPT-3.5-Turbo. Replicated on GPT-4 and Claude 3 Opus in 2024, and in medical retrieval. See `-16` for where it stops holding",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Lost in the Middle: How Language Models Use Long Contexts",
                    "url": "https://consensus.app/papers/details/e1b180f71d3555a5b4b10bfddc86ae63/?utm_source=claude_desktop",
                    "authors": "Nelson F. Liu et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "Evaluating Language Model Context Windows: A \"Working Memory\" Test and Inference-time Correction",
                    "url": "https://consensus.app/papers/details/d91aba17bb54541f899e68165284f588/?utm_source=claude_desktop",
                    "authors": "A. Dsouza et al.",
                    "year": 2024
                },
                {
                    "n": 4,
                    "title": "Benchmarking Retrieval-Augmented Generation for Medicine",
                    "url": "https://consensus.app/papers/details/85dfac9a043e5c7cbb907c995df2b6ec/?utm_source=claude_desktop",
                    "authors": "Guang-Zhi Xiong et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the evidence say about a blanket retrieval rule?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-07",
            "claim": "Whether retrieval helps is task-dependent: up to 12.6 percent of samples failed with retrieval even when the documents were perfect, and robustness to retrieval varied substantially across tasks",
            "grade": "moderate",
            "boundary": "Three LLMs across QA and code generation, and 11 LLMs of 2024 and 2025 across five datasets. Both studies conclude that retrieval is a case-by-case decision",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 16,
                    "title": "Evaluating the Retrieval Robustness of Large Language Models",
                    "url": "https://consensus.app/papers/details/06981a2e11be5631b4fb372f3e8599b7/?utm_source=claude_desktop",
                    "authors": "Shuyang Cao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the evidence say about keeping document structure?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-36",
            "claim": "Chunking that preserves document structure, such as recursive or paragraph-group splitting, beats naive fixed-length character splitting",
            "grade": "moderate",
            "boundary": "Two 2026 studies, one with 36 methods across six domains and five embedding models. The comparison is with fixed character windows, not fixed token windows of 512 to 1024, see `-53`",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Evaluating document chunking approaches for retrieval augmented generation in editorial content",
                    "url": "https://consensus.app/papers/details/e75be3a25e1c55189a2388cd1ac28843/?utm_source=claude_desktop",
                    "authors": "Erwann Lavarec et al.",
                    "year": 2026
                },
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-53",
            "claim": "Semantic or LLM-based chunking beats fixed-size chunking",
            "grade": "contested",
            "boundary": "Three 2026 studies found no consistent advantage over fixed token windows or recursive splitting. A fourth found content-aware chunking far better than fixed character windows. The baseline being compared against decides the answer. Pass 3 kept the grade: `-57` keys the token-window comparison and `-36` the character-window one",
            "role": "distractor",
            "sources": [
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                },
                {
                    "n": 63,
                    "title": "Evaluating Chunking Strategies for Retrieval-Augmented Generation on Academic Texts",
                    "url": "https://consensus.app/papers/details/1f0d7db3da115816869a9a8c2f58bf69/?utm_source=claude_desktop",
                    "authors": "Valentin J. J. Kreileder et al.",
                    "year": 2026
                },
                {
                    "n": 61,
                    "title": "Evaluating document chunking approaches for retrieval augmented generation in editorial content",
                    "url": "https://consensus.app/papers/details/e75be3a25e1c55189a2388cd1ac28843/?utm_source=claude_desktop",
                    "authors": "Erwann Lavarec et al.",
                    "year": 2026
                },
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the research say about a single default?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-24",
            "claim": "Neither long context nor retrieval wins in general: the better choice depends on model size, long-context ability, context length, task type and the retrieved chunks",
            "grade": "strong",
            "boundary": "2023 to 2025 models. In 2023 a 4K model with retrieval matched a 16K model. In 2024, retrieval with many chunks beat direct long context on the same 70B models at 32K and 128K. In 2025, 11 LLMs showed no single winner",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs - No Silver Bullet for LC or RAG Routing",
                    "url": "https://consensus.app/papers/details/0f15b878f12e59118a10a068e1aa2e71/?utm_source=claude_desktop",
                    "authors": "Kuan Li et al.",
                    "year": 2025
                },
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                },
                {
                    "n": 40,
                    "title": "Long Context vs. RAG for LLMs: An Evaluation and Revisits",
                    "url": "https://consensus.app/papers/details/2e18baa1ab4a59a79ca507f90561b5bb/?utm_source=claude_desktop",
                    "authors": "Xinze Li et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-47",
            "claim": "Long-context models make retrieval augmentation unnecessary",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The belief is the stated motivation of several 2024 and 2025 comparisons, and none found long context winning in general. See `-24`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs - No Silver Bullet for LC or RAG Routing",
                    "url": "https://consensus.app/papers/details/0f15b878f12e59118a10a068e1aa2e71/?utm_source=claude_desktop",
                    "authors": "Kuan Li et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does this experiment rule out as the cause?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-19",
            "claim": "Input length alone degrades performance by 13.9 to 85 percent even when the model retrieves every relevant fact, and even when the extra tokens are whitespace",
            "grade": "moderate",
            "boundary": "One 2025 study across five open and closed models, including GPT-4o, on math, QA and code, all within the claimed window. Reciting the evidence before answering recovered up to 4 percent",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Context Length Alone Hurts LLM Performance Despite Perfect Retrieval",
                    "url": "https://consensus.app/papers/details/1aecfc3c99265aeab55fa1d25acf1135/?utm_source=claude_desktop",
                    "authors": "Yu-Feng Du et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does this voting do on long inputs?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-21",
            "claim": "Self-consistency, sampling several answers and taking the most common, degrades performance on long-context tasks instead of improving it",
            "grade": "moderate",
            "boundary": "One 2024 study across several models. The degradation grew with context length and with smaller models, and did not depend on prompt format",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Self-Consistency Falls Short! The Adverse Effects of Positional Bias on Long-Context Problems",
                    "url": "https://consensus.app/papers/details/f3a287b068ed50a9bf00b5cf74e0815a/?utm_source=claude_desktop",
                    "authors": "Adam Byerly et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What drives the decline in quality as you add more?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-13",
            "claim": "As more passages are retrieved, answer quality first rises and then falls, even while recall keeps rising",
            "grade": "strong",
            "boundary": "Four independent studies on 2024 to 2026 models, including long-context models. Hard negatives, passages that look relevant and are not, drive the decline",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Long-Context LLMs Meet RAG: Overcoming Challenges for Long Inputs in RAG",
                    "url": "https://consensus.app/papers/details/bfbf9699a5295604bfc487e3fa891b9f/?utm_source=claude_desktop",
                    "authors": "Bowen Jin et al.",
                    "year": 2024
                },
                {
                    "n": 26,
                    "title": "In Defense of RAG in the Era of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/8aa63075acb55bb9928a43e9e3aba7d0/?utm_source=claude_desktop",
                    "authors": "Tan Yu et al.",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "On the Influence of Context Size and Model Choice in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/8d9089c696a258bdaffe6bc5bb01acd3/?utm_source=claude_desktop",
                    "authors": "Juraj Vladika et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What drove the gain from the diverse set?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-125",
            "claim": "Duplicate or paraphrased retrieved documents do not improve answers, while documents of diverse genres improved correctness by 17 to 47 percent",
            "grade": "moderate",
            "boundary": "One 2026 controlled study on a fictional QA set that the generator cannot answer from memory",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "How retriever redundancy and diversity impact RAG effectiveness",
                    "url": "https://consensus.app/papers/details/78ebbcef7ef254019a789a4ea62f01b1/?utm_source=claude_desktop",
                    "authors": "Jonathan J. Ross et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What else did 2026 studies show it changes?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-62",
            "claim": "Smaller chunks enlarge the index and raise retrieval latency, while larger chunks cut it",
            "grade": "moderate",
            "boundary": "Two 2026 studies with fixed and content-aware chunkers. Retrieval latency only, not generation",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What explained the disagreement in a 2026 study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-126",
            "claim": "Diversifying the retrieved set helps only when the candidate pool is redundant and the question needs several pieces of evidence, and it harms answers on clean pools",
            "grade": "moderate",
            "boundary": "A 2026 study with controlled near-duplicate injection across datasets and encoders, and a 2026 study with 4 to 10 percent F1 gains on reasoning-heavy QA",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Finding the Right Balance: Relevance and Diversity in LLM Retrieval",
                    "url": "https://consensus.app/papers/details/264bae70d1405d6e992521b28e69e873/?utm_source=claude_desktop",
                    "authors": "Guillaume Brouillette et al.",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "DF-RAG: Query-Aware Diversity for Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/96e226e9adff5e45b652d7780e05b8b1/?utm_source=claude_desktop",
                    "authors": "S. Khan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What explains the slowdown, per 2026 studies?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-62",
            "claim": "Smaller chunks enlarge the index and raise retrieval latency, while larger chunks cut it",
            "grade": "moderate",
            "boundary": "Two 2026 studies with fixed and content-aware chunkers. Retrieval latency only, not generation",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What explains this in a 2026 study of API evolution?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-123",
            "claim": "When retrieved documentation describes an API change, models often keep the outdated usage they learned in training",
            "grade": "moderate",
            "boundary": "One 2026 study of 270 real API updates across eight Python libraries and 11 models: 42.55 percent of code ran without full documentation and 66.36 percent with structured documentation",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "When LLMs Lag Behind: Knowledge Conflicts from Evolving APIs in Code Generation",
                    "url": "https://consensus.app/papers/details/d63862dbf7d35ae1826c3bfa61a37a01/?utm_source=claude_desktop",
                    "authors": "Ahmed Nusayer Ashik et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What extra risks did one study attach to that step?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-74",
            "claim": "Query rewriting by the same small model that answers did not beat plain retrieve-then-answer, and it added latency and failure points",
            "grade": "moderate",
            "boundary": "One 2026 study of 12 quantized local generators on a reduced KILT-NQ set with one rewrite prompt",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Resource-Constrained Evaluation of Quantized Local LLMs for Retrieval-Augmented Generation on a Reduced-Corpus Setting",
                    "url": "https://consensus.app/papers/details/ec674c163e805d3c83e945bac14dcdee/?utm_source=claude_desktop",
                    "authors": "Márcio L. Lima de Oliveira et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What fixed many of these errors in studies?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-90",
            "claim": "Checking generated code against the repository with static analysis or compiler feedback fixes many project-context errors",
            "grade": "moderate",
            "boundary": "A 2023 study where a 1.1B model guided this way beat text-davinci-003 on compilation in Java, and a 2024 study where compiler feedback improved GPT-3.5-Turbo and Code Llama by over 80 percent on context-dependent Python",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Monitor-Guided Decoding of Code LMs with Static Analysis of Repository Context",
                    "url": "https://consensus.app/papers/details/8e8dd9ea085d5aeda36210cfa9e3868d/?utm_source=claude_desktop",
                    "authors": "Lakshya A Agrawal et al.",
                    "year": 2023
                },
                {
                    "n": 103,
                    "title": "Iterative Refinement of Project-Level Code Context for Precise Code Generation with Compiler Feedback",
                    "url": "https://consensus.app/papers/details/aa86980a2981523aabb550458c55e4f5/?utm_source=claude_desktop",
                    "authors": "Zhangqian Bi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What gain over the dense model did one study measure?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-30",
            "claim": "Combining keyword and dense retrieval outperforms either alone, most clearly out of domain and outside English",
            "grade": "strong",
            "boundary": "2021 to 2023 retrievers and commercial embedding APIs. One study found 20.4 percent relative gain over the dense model and 9.54 percent over the keyword model",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 47,
                    "title": "Mr. TyDi: A Multi-lingual Benchmark for Dense Retrieval",
                    "url": "https://consensus.app/papers/details/6b980204ec745981af9c75f4d2056630/?utm_source=claude_desktop",
                    "authors": "Xinyu Crystina Zhang et al.",
                    "year": 2021
                },
                {
                    "n": 51,
                    "title": "Evaluating Embedding APIs for Information Retrieval",
                    "url": "https://consensus.app/papers/details/3b6c42b713605759b78c7aa097529529/?utm_source=claude_desktop",
                    "authors": "Ehsan Kamalloo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What gap did a benchmark with gold context reveal?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-102",
            "claim": "Coding agents retrieve context favoring recall over precision, use much less of what they explore, and elaborate scaffolding gives only marginal retrieval gains",
            "grade": "moderate",
            "boundary": "One 2026 benchmark of 1,136 issue tasks in eight languages with human-annotated gold context, four frontier LLMs and five coding agents",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "ContextBench: A Benchmark for Context Retrieval in Coding Agents",
                    "url": "https://consensus.app/papers/details/ab2a1b90c08d54c3915bea42e0a2afcd/?utm_source=claude_desktop",
                    "authors": "Han Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to accuracy as the padding grew?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-19",
            "claim": "Input length alone degrades performance by 13.9 to 85 percent even when the model retrieves every relevant fact, and even when the extra tokens are whitespace",
            "grade": "moderate",
            "boundary": "One 2025 study across five open and closed models, including GPT-4o, on math, QA and code, all within the claimed window. Reciting the evidence before answering recovered up to 4 percent",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Context Length Alone Hurts LLM Performance Despite Perfect Retrieval",
                    "url": "https://consensus.app/papers/details/1aecfc3c99265aeab55fa1d25acf1135/?utm_source=claude_desktop",
                    "authors": "Yu-Feng Du et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-49",
            "claim": "Once retrieval puts the right passage in the context, the model will use it correctly",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: performance falls with length even under perfect retrieval, and up to 12.6 percent of samples failed with perfect documents. See `-19` and `-07`",
            "role": "distractor",
            "sources": [
                {
                    "n": 36,
                    "title": "Context Length Alone Hurts LLM Performance Despite Perfect Retrieval",
                    "url": "https://consensus.app/papers/details/1aecfc3c99265aeab55fa1d25acf1135/?utm_source=claude_desktop",
                    "authors": "Yu-Feng Du et al.",
                    "year": 2025
                },
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happened to accuracy in most enrichment conditions?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-135",
            "claim": "Enriching retrieved passages with quality metadata and structured records mostly reduced accuracy, and models told to use confidence scores complied yet answered worse",
            "grade": "moderate",
            "boundary": "One 2026 study, six benchmarks, four models from three families and over 24,000 responses. Metadata the model could act on helped a smaller model beat a frontier one by 19 F1 points",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Metadata, Structure, or Strategy? A Decomposition of RAG Context Enrichment",
                    "url": "https://consensus.app/papers/details/cee26e46e9ec55deba825bbd5de37a1e/?utm_source=claude_desktop",
                    "authors": "S. Zerhoudi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to accuracy when such compression was measured?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-22",
            "claim": "Selecting or compressing the context to fewer tokens can raise accuracy as well as cutting cost",
            "grade": "moderate",
            "boundary": "Up to 21.4 percent better with about four times fewer tokens on GPT-3.5-Turbo in 2023. Order-preserving retrieval in 2024 beat full long context with far fewer tokens",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "LongLLMLingua: Accelerating and Enhancing LLMs in Long Context Scenarios via Prompt Compression",
                    "url": "https://consensus.app/papers/details/2f9c0ff2b7515a63b11ab6112f453cdb/?utm_source=claude_desktop",
                    "authors": "Huiqiang Jiang et al.",
                    "year": 2023
                },
                {
                    "n": 26,
                    "title": "In Defense of RAG in the Era of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/8aa63075acb55bb9928a43e9e3aba7d0/?utm_source=claude_desktop",
                    "authors": "Tan Yu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-46",
            "claim": "Retrieving more passages always improves the answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. One source states the assumption directly and then measures quality rising and falling as passages are added. See `-13`",
            "role": "distractor",
            "sources": [
                {
                    "n": 25,
                    "title": "Long-Context LLMs Meet RAG: Overcoming Challenges for Long Inputs in RAG",
                    "url": "https://consensus.app/papers/details/bfbf9699a5295604bfc487e3fa891b9f/?utm_source=claude_desktop",
                    "authors": "Bowen Jin et al.",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "On the Influence of Context Size and Model Choice in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/8d9089c696a258bdaffe6bc5bb01acd3/?utm_source=claude_desktop",
                    "authors": "Juraj Vladika et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to answer accuracy on 30 questions?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-56",
            "claim": "Changing only the chunking, with the model and retriever held fixed, moves retrieval and answer quality by large margins",
            "grade": "strong",
            "boundary": "2025 and 2026 studies. Gemini 1.0 Pro clinical answers rose from 50 to 87 percent accurate with topic-aligned chunks on 30 questions, nDCG@5 roughly doubled across five embedding models, and structure-aware chunking won on enterprise documents",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Comparative Evaluation of Advanced Chunking for Retrieval-Augmented Generation in Large Language Models for Clinical Decision Support",
                    "url": "https://consensus.app/papers/details/77c9cb7a24e359448537da4266cf4607/?utm_source=claude_desktop",
                    "authors": "C. A. Gomez-Cabello et al.",
                    "year": 2025
                },
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "Evaluating Chunking Strategies For Retrieval-Augmented Generation in Oil and Gas Enterprise Documents",
                    "url": "https://consensus.app/papers/details/13549d64e1ca555bb4f9316a2850cb47/?utm_source=claude_desktop",
                    "authors": "Samuel Taiwo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to answer quality past a few thousand tokens?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-136",
            "claim": "In an industrial question-answering setup, answer quality fell sharply once retrieved context passed about 2,500 tokens",
            "grade": "moderate",
            "boundary": "One 2026 study with SPLADE retrieval and a Mistral-8B generator on Natural Questions. The cliff depends on the model and the goal",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "A Systematic Analysis of Chunking Strategies for Reliable Question Answering",
                    "url": "https://consensus.app/papers/details/194bc619d6a05d379725abbf560f4abc/?utm_source=claude_desktop",
                    "authors": "Sofia M. Bennani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to conflict risk as citations grew?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-137",
            "claim": "Cited answers from generative search often contain statements that their own cited sources do not support",
            "grade": "strong",
            "boundary": "Four independent 2023 to 2026 audits: about half of sentences fully supported and 74.5 percent of citations supporting their sentence in 2023 engines, 40 to 80 percent citation accuracy in GPT-4.5 and GPT-5 era deep research, 31.08 percent citation inconsistency in Google AI summaries, and half of answers lacking full citation support on ELI5",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Evaluating Verifiability in Generative Search Engines",
                    "url": "https://consensus.app/papers/details/6b4568e1a3525887ae042778d43a06b2/?utm_source=claude_desktop",
                    "authors": "Nelson F. Liu et al.",
                    "year": 2023
                },
                {
                    "n": 160,
                    "title": "DeepTRACE: Auditing Deep Research AI Systems for Tracking Reliability Across Citations and Evidence",
                    "url": "https://consensus.app/papers/details/7ade666b5932503d90cee6c5b1d388f0/?utm_source=claude_desktop",
                    "authors": "P. N. Venkit et al.",
                    "year": 2025
                },
                {
                    "n": 161,
                    "title": "Answer First, Evidence Second? Uncovering Hidden Risks in Well-Structured AI Search Summaries",
                    "url": "https://consensus.app/papers/details/d82b6cf5635259e8a55a67bfa3b61de3/?utm_source=claude_desktop",
                    "authors": "Jinman Li et al.",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "Enabling Large Language Models to Generate Text with Citations",
                    "url": "https://consensus.app/papers/details/6de042ca10bc5a72a5747e2f97fc6a54/?utm_source=claude_desktop",
                    "authors": "Tianyu Gao et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What happened to its unsupported claims?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-06",
            "claim": "Adding retrieval can lower accuracy below the no-retrieval baseline when most retrieved passages are irrelevant",
            "grade": "strong",
            "boundary": "Five open-domain QA benchmarks on 2023 models. An expert evaluation on GPT-4o and Llama-3.1-8B found only 22 percent of top-16 passages relevant and factuality down by up to 6 percent. A clinical preprint on GPT-4o-mini found unsupported claims rise from 5 to 43.6 percent",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Making Retrieval-Augmented Language Models Robust to Irrelevant Context",
                    "url": "https://consensus.app/papers/details/c4d276608a9f598e94956c78b029a5f8/?utm_source=claude_desktop",
                    "authors": "Ori Yoran et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "Rethinking Retrieval-Augmented Generation for Medicine: A Large-Scale, Systematic Expert Evaluation and Practical Insights",
                    "url": "https://consensus.app/papers/details/827e8b3e9304511593e918d03bcff310/?utm_source=claude_desktop",
                    "authors": "Hyunjae Kim et al.",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Representation Before Retrieval: Structured Patient Artifacts Reduce Hallucination in Clinical AI Systems",
                    "url": "https://consensus.app/papers/details/beb2834c705154cdb54c6a276b86fe16/?utm_source=claude_desktop",
                    "authors": "J. Scanlin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to quality and retrieval speed?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-128",
            "claim": "Knowledge the model already holds can be pruned from the corpus with little loss, and that redundant knowledge hurt questions the model could answer alone",
            "grade": "moderate",
            "boundary": "One 2025 study that pruned 30 percent of Wikipedia and sped retrieval by 27 percent with under 2 points of loss",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Zero-RAG: towards retrieval-augmented generation with zero redundant knowledge",
                    "url": "https://consensus.app/papers/details/e800af648c585ebd8eb2837f112a4aa9/?utm_source=claude_desktop",
                    "authors": "Qi Luo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened when methods were re-ranked by application metrics?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-98",
            "claim": "Ranking vector search methods by application-level metrics gives a substantially different order than ranking them by recall and latency",
            "grade": "moderate",
            "boundary": "One 2025 benchmark of 13 methods over eight datasets of 1M to 100M vectors, which traces the loss to the embedding, the metric and the data distribution",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Reveal Hidden Pitfalls and Navigate Next Generation of Vector Similarity Search from Task-Centric Views: [Experiments & Analysis]",
                    "url": "https://consensus.app/papers/details/72937ef143e752779a2b5de83f34aa87/?utm_source=claude_desktop",
                    "authors": "Ting-Yang Chen et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-97",
            "claim": "The recall-latency ranking of a vector search benchmark tells you which method will serve your application best",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by a 2025 benchmark that re-ranks 13 methods by application metrics and names the disconnect as misleading practice. Serves Search & Ranking. See `-98`",
            "role": "distractor",
            "sources": [
                {
                    "n": 117,
                    "title": "Reveal Hidden Pitfalls and Navigate Next Generation of Vector Similarity Search from Task-Centric Views: [Experiments & Analysis]",
                    "url": "https://consensus.app/papers/details/72937ef143e752779a2b5de83f34aa87/?utm_source=claude_desktop",
                    "authors": "Ting-Yang Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to cost as the context grows?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-115",
            "claim": "Long-context inference costs more on every call as the context grows, even with prompt caching, while a retrieval store's read cost stays roughly fixed",
            "grade": "moderate",
            "boundary": "A 2026 cost model with GPT-5-mini, where retrieval-based memory became cheaper after about ten turns at 100K tokens, and a 2026 testbed where a retrieval baseline matched the top accuracy cluster at 8.4 times lower total cost",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Beyond the Context Window: A Cost-Performance Analysis of Fact-Based Memory vs. Long-Context LLMs for Persistent Agents",
                    "url": "https://consensus.app/papers/details/042c9b30709554caa06c059c1ddbea95/?utm_source=claude_desktop",
                    "authors": "Natchanon Pollertlam et al.",
                    "year": 2026
                },
                {
                    "n": 129,
                    "title": "Cost and Accuracy of Long-Term Memory in Distributed Multi-Agent Systems Based on Large Language Models",
                    "url": "https://consensus.app/papers/details/dbc2b7511c8f548385f6dc60994dff51/?utm_source=claude_desktop",
                    "authors": "Benedict Wolff et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to made-up answers in measured tools?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-03",
            "claim": "Retrieval augmentation reduces hallucination but does not remove it: commercial retrieval-based legal research tools hallucinated on 17 to 33 percent of queries",
            "grade": "strong",
            "boundary": "Preregistered evaluation of 2024 products built on GPT-4-era models. Eight 2026 legal systems ranged from under 10 percent to nearly half, and a corpus of about 18,000 retrieval-augmented responses still held unsupported claims",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools",
                    "url": "https://consensus.app/papers/details/5eb81da8ef5d5de0b39ce65eb458f2ad/?utm_source=claude_desktop",
                    "authors": "Varun Magesh et al.",
                    "year": 2024
                },
                {
                    "n": 8,
                    "title": "How Much Do Legal RAG Systems Still Hallucinate?",
                    "url": "https://consensus.app/papers/details/4480b1f45b65552991da129f146cf295/?utm_source=claude_desktop",
                    "authors": "Souvick Das et al.",
                    "year": 2026
                },
                {
                    "n": 9,
                    "title": "RAGTruth: A Hallucination Corpus for Developing Trustworthy Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/273c8244b1e75e84a53b81485a84d5aa/?utm_source=claude_desktop",
                    "authors": "Yuan-Hao Wu et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-44",
            "claim": "Retrieval augmentation eliminates hallucination",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Legal vendors claimed it in 2024, and the preregistered evaluation of their products found 17 to 33 percent hallucination. See `-03`",
            "role": "distractor",
            "sources": [
                {
                    "n": 7,
                    "title": "Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools",
                    "url": "https://consensus.app/papers/details/5eb81da8ef5d5de0b39ce65eb458f2ad/?utm_source=claude_desktop",
                    "authors": "Varun Magesh et al.",
                    "year": 2024
                },
                {
                    "n": 8,
                    "title": "How Much Do Legal RAG Systems Still Hallucinate?",
                    "url": "https://consensus.app/papers/details/4480b1f45b65552991da129f146cf295/?utm_source=claude_desktop",
                    "authors": "Souvick Das et al.",
                    "year": 2026
                },
                {
                    "n": 9,
                    "title": "RAGTruth: A Hallucination Corpus for Developing Trustworthy Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/273c8244b1e75e84a53b81485a84d5aa/?utm_source=claude_desktop",
                    "authors": "Yuan-Hao Wu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What happens to the index and to retrieval latency?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-62",
            "claim": "Smaller chunks enlarge the index and raise retrieval latency, while larger chunks cut it",
            "grade": "moderate",
            "boundary": "Two 2026 studies with fixed and content-aware chunkers. Retrieval latency only, not generation",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the model's answers across orderings?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-85",
            "claim": "With the right document fixed in first place, answers still changed substantially across orderings of the other retrieved documents",
            "grade": "moderate",
            "boundary": "One 2026 study, top-5 retrieval on three QA datasets with open models",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Stable-RAG: Mitigating Retrieval-Permutation-Induced Hallucinations in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/5681b791bf585acbb16bb43e95081e91/?utm_source=claude_desktop",
                    "authors": "Qianchi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens when that cross-file code is left out?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-38",
            "claim": "Adding retrieved cross-file context from the repository substantially improves code completion over the current file alone",
            "grade": "strong",
            "boundary": "2022 and 2023 code models including CodeGen and StarCoder: over 10 percent on one benchmark and 33.94 percent relative exact match on another",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "CrossCodeEval: A Diverse and Multilingual Benchmark for Cross-File Code Completion",
                    "url": "https://consensus.app/papers/details/4043607562065bdc83fa0978a6babdc8/?utm_source=claude_desktop",
                    "authors": "Yangruibo Ding et al.",
                    "year": 2023
                },
                {
                    "n": 66,
                    "title": "RepoCoder: Repository-Level Code Completion Through Iterative Retrieval and Generation",
                    "url": "https://consensus.app/papers/details/fe7b2822212859a6b924245adaec14b3/?utm_source=claude_desktop",
                    "authors": "Fengji Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 67,
                    "title": "CoCoMIC: Code Completion by Jointly Modeling In-file and Cross-file Context",
                    "url": "https://consensus.app/papers/details/604d9ba9ce0a58169cd0864590b9e8bc/?utm_source=claude_desktop",
                    "authors": "Yangruibo Ding et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What helped retrieval separate such chunks in a 2026 study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-131",
            "claim": "Adding document metadata to each chunk, as a prefix or a fused embedding, consistently beats plain-text chunks on structured, repetitive corpora",
            "grade": "moderate",
            "boundary": "2025 and 2026 studies on regulatory filings and enterprise knowledge bases, and a 2026 study where metadata and hierarchy contributed more than the PDF conversion tool",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Utilizing Metadata for Better Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/7c06c215cb6258b6915ea718df1d7e46/?utm_source=claude_desktop",
                    "authors": "Raquib Bin Yousuf et al.",
                    "year": 2026
                },
                {
                    "n": 153,
                    "title": "A Systematic Framework for Enterprise Knowledge Retrieval: Leveraging LLM-Generated Metadata to Enhance RAG Systems",
                    "url": "https://consensus.app/papers/details/4caa2150ba2650d3b288f46f1b94e2b6/?utm_source=claude_desktop",
                    "authors": "P. Mishra et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "From PDF to RAG-Ready: Evaluating Document Conversion Frameworks for Domain-Specific Question Answering",
                    "url": "https://consensus.app/papers/details/81f80c44b9ee58e398c9efcf1efec27d/?utm_source=claude_desktop",
                    "authors": "José Guilherme Marques dos Santos et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What helps recover evidence split at a chunk boundary?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-63",
            "claim": "Evidence split across chunk boundaries is a measurable failure, and expanding a hit to its neighboring chunks recovers it at a token cost",
            "grade": "moderate",
            "boundary": "A 2026 study traced 17.9 percent of failures to chunk boundaries with Llama-3.1-8B. A 2026 policy reached 92.8 percent recall on boundary-split queries with text-embedding-3-large and BGE models",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                },
                {
                    "n": 81,
                    "title": "SCAR: Semantic Continuity-Aware Retrieval for Efficient Context Expansion in RAG",
                    "url": "https://consensus.app/papers/details/ab3f7c8efd5c50219ec9b2612f7dc46f/?utm_source=claude_desktop",
                    "authors": "Nathanaël Langlois",
                    "year": 2026
                }
            ]
        }
    ],
    "What helps retrieval tell their chunks apart?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-131",
            "claim": "Adding document metadata to each chunk, as a prefix or a fused embedding, consistently beats plain-text chunks on structured, repetitive corpora",
            "grade": "moderate",
            "boundary": "2025 and 2026 studies on regulatory filings and enterprise knowledge bases, and a 2026 study where metadata and hierarchy contributed more than the PDF conversion tool",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Utilizing Metadata for Better Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/7c06c215cb6258b6915ea718df1d7e46/?utm_source=claude_desktop",
                    "authors": "Raquib Bin Yousuf et al.",
                    "year": 2026
                },
                {
                    "n": 153,
                    "title": "A Systematic Framework for Enterprise Knowledge Retrieval: Leveraging LLM-Generated Metadata to Enhance RAG Systems",
                    "url": "https://consensus.app/papers/details/4caa2150ba2650d3b288f46f1b94e2b6/?utm_source=claude_desktop",
                    "authors": "P. Mishra et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "From PDF to RAG-Ready: Evaluating Document Conversion Frameworks for Domain-Specific Question Answering",
                    "url": "https://consensus.app/papers/details/81f80c44b9ee58e398c9efcf1efec27d/?utm_source=claude_desktop",
                    "authors": "José Guilherme Marques dos Santos et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What inference-time fix improved accuracy in 2024 studies?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-43",
            "claim": "Positional bias can be reduced at inference time: calibrating attention or permuting the documents across several runs and voting improved long-context accuracy by up to 15 and 24 points",
            "grade": "moderate",
            "boundary": "2024 studies on open models and on GPT-4 and Claude 3 Opus era models. Both cost extra computation",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Found in the Middle: Calibrating Positional Attention Bias Improves Long Context Utilization",
                    "url": "https://consensus.app/papers/details/694c246f6c4750f893e1b08a0ad3f62e/?utm_source=claude_desktop",
                    "authors": "Cheng-Yu Hsieh et al.",
                    "year": 2024
                },
                {
                    "n": 30,
                    "title": "Evaluating Language Model Context Windows: A \"Working Memory\" Test and Inference-time Correction",
                    "url": "https://consensus.app/papers/details/d91aba17bb54541f899e68165284f588/?utm_source=claude_desktop",
                    "authors": "A. Dsouza et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is a budget-friendly way to combine them?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-31",
            "claim": "Reranking the top BM25 results with a neural model is an effective, budget-friendly design, often better than using the neural model as the first-stage retriever",
            "grade": "strong",
            "boundary": "2021 BEIR, 2023 embedding APIs on English, and 2024 Dutch replication. Reranking costs more compute per query than first-stage retrieval",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Evaluating Embedding APIs for Information Retrieval",
                    "url": "https://consensus.app/papers/details/3b6c42b713605759b78c7aa097529529/?utm_source=claude_desktop",
                    "authors": "Ehsan Kamalloo et al.",
                    "year": 2023
                },
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is a low-cost fix that studies tested?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-140",
            "claim": "Checking each generated citation against the retrieved documents after generation catches many bad citations at low cost",
            "grade": "moderate",
            "boundary": "A 2025 production study with 15.46 percent relative accuracy gain, enough to swap in a model about 12 times cheaper, and a 2026 biomedical system whose claim verification cut hallucinated citations",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "CiteFix: Enhancing RAG Accuracy Through Post-Processing Citation Correction",
                    "url": "https://consensus.app/papers/details/9aa27a8c202a5d61be66c5abea12295b/?utm_source=claude_desktop",
                    "authors": "Harsh Maheshwari et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "VerifAI: A Verifiable Open-Source Search Engine for Biomedical Question Answering",
                    "url": "https://consensus.app/papers/details/235b9d57c4c758c3a2aea52e495305ca/?utm_source=claude_desktop",
                    "authors": "Miloš Košprdić et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the main risk compared with BM25?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-27",
            "claim": "BM25 keyword search is a robust zero-shot baseline, and dense retrievers trained on one domain often underperform it on another",
            "grade": "strong",
            "boundary": "2021 and 2022 retrievers on 18 English datasets, replicated in 11 languages and in Dutch in 2024. See `-29` for newer embedding models",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 47,
                    "title": "Mr. TyDi: A Multi-lingual Benchmark for Dense Retrieval",
                    "url": "https://consensus.app/papers/details/6b980204ec745981af9c75f4d2056630/?utm_source=claude_desktop",
                    "authors": "Xinyu Crystina Zhang et al.",
                    "year": 2021
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-48",
            "claim": "Dense embedding search always beats keyword search",
            "grade": "folklore",
            "boundary": "Searched for and contradicted out of domain and outside English. See `-27` and `-30`",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What kind of gain did such methods report?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-89",
            "claim": "Context that follows code structure, such as types, call chains and dependencies, beats similarity-only retrieval for repository-level code generation",
            "grade": "strong",
            "boundary": "Four independent 2024 to 2026 studies on Java, Rust and Python benchmarks with code and general models up to DeepSeek-V3. Each study proposes its own method, so the gain varies from 14 to 60 percent relative",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "CatCoder: Repository-Level Code Generation with Relevant Code and Type Context",
                    "url": "https://consensus.app/papers/details/758e88978c4b528cb2d14890620370b8/?utm_source=claude_desktop",
                    "authors": "Zhi-Yuan Pan et al.",
                    "year": 2024
                },
                {
                    "n": 99,
                    "title": "RepoScope: Leveraging Call Chain-Aware Multi-View Context for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/a02ffad3948f5d3889a7bc490a4a6aef/?utm_source=claude_desktop",
                    "authors": "Yang Liu et al.",
                    "year": 2025
                },
                {
                    "n": 100,
                    "title": "Effective and Efficient Context Retrieval via Partial Dependency Graph for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/1548045089995c4099a3309986ced73a/?utm_source=claude_desktop",
                    "authors": "Zhong-Xin Liu et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "GRACE: Graph-Guided Repository-Aware Code Completion through Hierarchical Code Fusion",
                    "url": "https://consensus.app/papers/details/2536258e8ff3526f848366b292cf5050/?utm_source=claude_desktop",
                    "authors": "Xing-Liang Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What kinds of errors did 2026 studies still find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-122",
            "claim": "Even with accurate API documentation in context, models still misuse private-library APIs, because documentation tells them what to call more than how",
            "grade": "moderate",
            "boundary": "Two 2026 studies on three or more mainstream LLMs with oracle documentation retrieval",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "To See is Not to Master: Teaching LLMs to Use Private Libraries for Code Generation",
                    "url": "https://consensus.app/papers/details/45209691c58856ee9133e0fe4e2baf1c/?utm_source=claude_desktop",
                    "authors": "Yi-Tong Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 139,
                    "title": "Learning from Execution: Self-Evolving Memory for Private-Library Code Generation",
                    "url": "https://consensus.app/papers/details/d9692457f2345b5ca216b520b44ee6b5/?utm_source=claude_desktop",
                    "authors": "Mo Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits how far that literature can be generalized?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-41",
            "claim": "Retrieval augmentation research mostly scores answers by word overlap, and its results are too heterogeneous for a meta-analysis",
            "grade": "moderate",
            "boundary": "A 2025 systematic review of 128 studies from 2020 to 2025. A statement about the evidence base, not about any model",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "A Systematic Literature Review of Retrieval-Augmented Generation: Techniques, Metrics, and Challenges",
                    "url": "https://consensus.app/papers/details/497383253aa85076a0cb56e7b00d0a03/?utm_source=claude_desktop",
                    "authors": "Andrew Brown et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What limits how far that result generalizes?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-71",
            "claim": "With a curated guideline corpus, GPT-4 with retrieval answered pre-operative assessment questions more accurately than human clinicians, 96.4 against 86.6 percent",
            "grade": "moderate",
            "boundary": "One 2025 study of ten LLMs including GPT-4o, Gemini, Llama 3 and Claude, 14 scenarios and 3,234 responses. The 96.4 percent is GPT-4 with retrieval over international guidelines, not GPT-4o. A narrow task with a curated source, as in `-05`",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Retrieval augmented generation for 10 large language models and its generalizability in assessing medical fitness",
                    "url": "https://consensus.app/papers/details/48c20515a8b95107a2b5d1cd124bf963/?utm_source=claude_desktop",
                    "authors": "Yu-He Ke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What limits this one-vector design, according to recent analysis?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-32",
            "claim": "Single-vector embeddings have a hard limit on which sets of documents a query can return, and 2025 state-of-the-art embedding models fail a simple dataset built to reach that limit",
            "grade": "moderate",
            "boundary": "A 2025 theoretical and empirical result, and a 2026 follow-up that found domain shift and relevance misalignment contribute too. Multi-vector models were markedly stronger",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "On Strengths and Limitations of Single-Vector Embeddings",
                    "url": "https://consensus.app/papers/details/cf16bf18ca555c0ba0ca0505417f09e8/?utm_source=claude_desktop",
                    "authors": "S. Archish et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What made that possible in a 2025 production study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-140",
            "claim": "Checking each generated citation against the retrieved documents after generation catches many bad citations at low cost",
            "grade": "moderate",
            "boundary": "A 2025 production study with 15.46 percent relative accuracy gain, enough to swap in a model about 12 times cheaper, and a 2026 biomedical system whose claim verification cut hallucinated citations",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "CiteFix: Enhancing RAG Accuracy Through Post-Processing Citation Correction",
                    "url": "https://consensus.app/papers/details/9aa27a8c202a5d61be66c5abea12295b/?utm_source=claude_desktop",
                    "authors": "Harsh Maheshwari et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "VerifAI: A Verifiable Open-Source Search Engine for Biomedical Question Answering",
                    "url": "https://consensus.app/papers/details/235b9d57c4c758c3a2aea52e495305ca/?utm_source=claude_desktop",
                    "authors": "Miloš Košprdić et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What made the difference, per a 2026 study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-135",
            "claim": "Enriching retrieved passages with quality metadata and structured records mostly reduced accuracy, and models told to use confidence scores complied yet answered worse",
            "grade": "moderate",
            "boundary": "One 2026 study, six benchmarks, four models from three families and over 24,000 responses. Metadata the model could act on helped a smaller model beat a frontier one by 19 F1 points",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Metadata, Structure, or Strategy? A Decomposition of RAG Context Enrichment",
                    "url": "https://consensus.app/papers/details/cee26e46e9ec55deba825bbd5de37a1e/?utm_source=claude_desktop",
                    "authors": "S. Zerhoudi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What matters most for answer quality then?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-78",
            "claim": "A passage-selection step matters most for weaker generators and ambiguous tasks, and adds little for a strong generator on a clear task, where recall decides the outcome",
            "grade": "moderate",
            "boundary": "One 2024 controlled study mixing gold and distractor knowledge across generators",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "How Does Knowledge Selection Help Retrieval Augmented Generation?",
                    "url": "https://consensus.app/papers/details/22e07433034956fab0bd2ab2c6f9b3c5/?utm_source=claude_desktop",
                    "authors": "Xiangci Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What most decides which page the model cites first?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-144",
            "claim": "When two retrieved sources compete, topical relevance and list position decide which one a model cites first, and formatting edits have little effect",
            "grade": "moderate",
            "boundary": "One 2026 study of 252,000 trials over six LLMs with counterbalanced source order",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "What Gets Cited: Competitive GEO in AI Answer Engines",
                    "url": "https://consensus.app/papers/details/c5ed7ec84ad85ceca9ca059f8803908c/?utm_source=claude_desktop",
                    "authors": "Rahul Vishwakarma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What most helps a model write code against it?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-120",
            "claim": "Retrieving API documentation lets a code model use libraries it was not trained on, with large gains",
            "grade": "strong",
            "boundary": "Three independent studies from 2022 to 2026, on CodeT5 and GPT-Neo through 2025 LLMs. Gains ranged from 52 percent relative pass@1 to 83 to 220 percent on less-common Python libraries",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "When Retrieval Augmentation Meets API Documentation: Can LLMs Code with Less-Common Libraries?",
                    "url": "https://consensus.app/papers/details/d9a4c10d08a75a23849bdbcc0a389ecb/?utm_source=claude_desktop",
                    "authors": "Jing-Yi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "DocPrompting: Generating Code by Retrieving the Docs",
                    "url": "https://consensus.app/papers/details/8c9b1ca2400458cfb72fbf6f63748191/?utm_source=claude_desktop",
                    "authors": "Shuyan Zhou et al.",
                    "year": 2022
                },
                {
                    "n": 136,
                    "title": "When Language Model Meets Private Library",
                    "url": "https://consensus.app/papers/details/49780dd87770550ea75bc158cb109c1d/?utm_source=claude_desktop",
                    "authors": "Dao-Guang Zan et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What most improves this completion, according to code-completion benchmarks?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-38",
            "claim": "Adding retrieved cross-file context from the repository substantially improves code completion over the current file alone",
            "grade": "strong",
            "boundary": "2022 and 2023 code models including CodeGen and StarCoder: over 10 percent on one benchmark and 33.94 percent relative exact match on another",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "CrossCodeEval: A Diverse and Multilingual Benchmark for Cross-File Code Completion",
                    "url": "https://consensus.app/papers/details/4043607562065bdc83fa0978a6babdc8/?utm_source=claude_desktop",
                    "authors": "Yangruibo Ding et al.",
                    "year": 2023
                },
                {
                    "n": 66,
                    "title": "RepoCoder: Repository-Level Code Completion Through Iterative Retrieval and Generation",
                    "url": "https://consensus.app/papers/details/fe7b2822212859a6b924245adaec14b3/?utm_source=claude_desktop",
                    "authors": "Fengji Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 67,
                    "title": "CoCoMIC: Code Completion by Jointly Modeling In-file and Cross-file Context",
                    "url": "https://consensus.app/papers/details/604d9ba9ce0a58169cd0864590b9e8bc/?utm_source=claude_desktop",
                    "authors": "Yangruibo Ding et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What must the rewrite preserve to keep accuracy?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-79",
            "claim": "When retrieved text is summarized, filtered or reworded, accuracy depends on whether the answer-bearing content survives, not on the wording, structure or length",
            "grade": "moderate",
            "boundary": "A 2026 comparison of fourteen representations across four generators, and a 2025 study that found some compressors drop key details",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "On the impact of retrieved content representations in RAG Pipelines",
                    "url": "https://consensus.app/papers/details/ac6e78993a1d506f9ce7cbb577a820f7/?utm_source=claude_desktop",
                    "authors": "Jonathan J. Ross et al.",
                    "year": 2026
                },
                {
                    "n": 113,
                    "title": "Understanding and Improving Information Preservation in Prompt Compression for LLMs",
                    "url": "https://consensus.app/papers/details/7f441b4817605a38b2a11b72c97235e9/?utm_source=claude_desktop",
                    "authors": "Weronika Lajewska et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What part of documentation helped models most in studies?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-121",
            "claim": "In retrieved API documentation, example code helps a model most, more than descriptions or parameter lists",
            "grade": "moderate",
            "boundary": "A 2026 study on four less-common Python libraries and 1,017 APIs, and a 2026 study where example complexity, readability and correctness decided the gain across five private-library benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "When Retrieval Augmentation Meets API Documentation: Can LLMs Code with Less-Common Libraries?",
                    "url": "https://consensus.app/papers/details/d9a4c10d08a75a23849bdbcc0a389ecb/?utm_source=claude_desktop",
                    "authors": "Jing-Yi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 137,
                    "title": "Example Quality Matters: Multi-Aspects Example Augmentation for Private Library Programming",
                    "url": "https://consensus.app/papers/details/256bde8fd1c45d7587c085cd86536aff/?utm_source=claude_desktop",
                    "authors": "Yuhao Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What position bias remains near that fill level?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-16",
            "claim": "The lost-in-the-middle effect is strongest when the input fills up to half the window; past that, only a bias toward the end remains, and most 2024 models handle a single middle fact well but are biased by the spacing between several facts",
            "grade": "moderate",
            "boundary": "2024 and 2025 models, five commercial and six open in one study. This is the boundary on `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Positional Biases Shift as Inputs Approach Context Window Limits",
                    "url": "https://consensus.app/papers/details/48c635518fc5589fb3a492fc9433c1ae/?utm_source=claude_desktop",
                    "authors": "Blerta Veseli et al.",
                    "year": 2025
                },
                {
                    "n": 32,
                    "title": "Distance between Relevant Information Pieces Causes Bias in Long-Context LLMs",
                    "url": "https://consensus.app/papers/details/0e9d1f31bfa454828ebcb345e2262c96/?utm_source=claude_desktop",
                    "authors": "Runchu Tian et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What practice did it argue against?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-94",
            "claim": "An existing search library's HNSW index served OpenAI embeddings adequately, and flat brute-force indexes are a viable option for smaller corpora",
            "grade": "moderate",
            "boundary": "A 2023 end-to-end demonstration on MS MARCO with OpenAI ada-era embeddings in Lucene, and 2024 operational results on BEIR comparing HNSW, flat and quantized indexes",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Vector Search with OpenAI Embeddings: Lucene Is All You Need",
                    "url": "https://consensus.app/papers/details/2589b6ebec2a5448b8ac8a56aaebddbc/?utm_source=claude_desktop",
                    "authors": "Jasper Xian et al.",
                    "year": 2023
                },
                {
                    "n": 115,
                    "title": "Operational Advice for Dense and Sparse Retrievers: HNSW, Flat, or Inverted Indexes?",
                    "url": "https://consensus.app/papers/details/d60a0eb943995249a402e60ee7d5986a/?utm_source=claude_desktop",
                    "authors": "Jimmy Lin",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-93",
            "claim": "Vector search for retrieval needs a dedicated vector database",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2023 study names the belief as the prevailing narrative and serves OpenAI embeddings from an existing search library. Serves Search & Ranking. See `-94`",
            "role": "distractor",
            "sources": [
                {
                    "n": 114,
                    "title": "Vector Search with OpenAI Embeddings: Lucene Is All You Need",
                    "url": "https://consensus.app/papers/details/2589b6ebec2a5448b8ac8a56aaebddbc/?utm_source=claude_desktop",
                    "authors": "Jasper Xian et al.",
                    "year": 2023
                },
                {
                    "n": 115,
                    "title": "Operational Advice for Dense and Sparse Retrievers: HNSW, Flat, or Inverted Indexes?",
                    "url": "https://consensus.app/papers/details/d60a0eb943995249a402e60ee7d5986a/?utm_source=claude_desktop",
                    "authors": "Jimmy Lin",
                    "year": 2024
                }
            ]
        }
    ],
    "What price did those studies note?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-43",
            "claim": "Positional bias can be reduced at inference time: calibrating attention or permuting the documents across several runs and voting improved long-context accuracy by up to 15 and 24 points",
            "grade": "moderate",
            "boundary": "2024 studies on open models and on GPT-4 and Claude 3 Opus era models. Both cost extra computation",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Found in the Middle: Calibrating Positional Attention Bias Improves Long Context Utilization",
                    "url": "https://consensus.app/papers/details/694c246f6c4750f893e1b08a0ad3f62e/?utm_source=claude_desktop",
                    "authors": "Cheng-Yu Hsieh et al.",
                    "year": 2024
                },
                {
                    "n": 30,
                    "title": "Evaluating Language Model Context Windows: A \"Working Memory\" Test and Inference-time Correction",
                    "url": "https://consensus.app/papers/details/d91aba17bb54541f899e68165284f588/?utm_source=claude_desktop",
                    "authors": "A. Dsouza et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What problem is this designed to reduce?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-85",
            "claim": "With the right document fixed in first place, answers still changed substantially across orderings of the other retrieved documents",
            "grade": "moderate",
            "boundary": "One 2026 study, top-5 retrieval on three QA datasets with open models",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Stable-RAG: Mitigating Retrieval-Permutation-Induced Hallucinations in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/5681b791bf585acbb16bb43e95081e91/?utm_source=claude_desktop",
                    "authors": "Qianchi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What raised executable code in a study of API updates?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-123",
            "claim": "When retrieved documentation describes an API change, models often keep the outdated usage they learned in training",
            "grade": "moderate",
            "boundary": "One 2026 study of 270 real API updates across eight Python libraries and 11 models: 42.55 percent of code ran without full documentation and 66.36 percent with structured documentation",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "When LLMs Lag Behind: Knowledge Conflicts from Evolving APIs in Code Generation",
                    "url": "https://consensus.app/papers/details/d63862dbf7d35ae1826c3bfa61a37a01/?utm_source=claude_desktop",
                    "authors": "Ahmed Nusayer Ashik et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What range did a study find best for question answering?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-14",
            "claim": "The best number of retrieved passages depends on the task: 5 to 10 for question answering, while code generation needs a setting tuned to the scenario",
            "grade": "moderate",
            "boundary": "Three LLMs over QA and code, 2024. Long-form QA across eight LLMs improved up to 15 snippets and then stalled",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "On the Influence of Context Size and Model Choice in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/8d9089c696a258bdaffe6bc5bb01acd3/?utm_source=claude_desktop",
                    "authors": "Juraj Vladika et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What results are likely near the top?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-33",
            "claim": "Text embeddings are largely blind to negation: a sentence and its negation often score as near-identical",
            "grade": "strong",
            "boundary": "Three independent studies, on 2019 biomedical embeddings, 2025 universal text embeddings including LLM-based ones, and 2026 dual encoders",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Semantic Adapter for Universal Text Embeddings: Diagnosing and Mitigating Negation Blindness to Enhance Universality",
                    "url": "https://consensus.app/papers/details/93074ad817da5ea9a66a28560931bd85/?utm_source=claude_desktop",
                    "authors": "Hong-Liu Cao",
                    "year": 2025
                },
                {
                    "n": 55,
                    "title": "Neural sentence embedding models for semantic similarity estimation in the biomedical domain",
                    "url": "https://consensus.app/papers/details/200526d4a3c154ddb9e86601672bc983/?utm_source=claude_desktop",
                    "authors": "Kathrin Blagec et al.",
                    "year": 2019
                },
                {
                    "n": 56,
                    "title": "Training for Compositional Sensitivity Reduces Dense Retrieval Generalization",
                    "url": "https://consensus.app/papers/details/5f696816e98857d7bb9e51a32796c5f1/?utm_source=claude_desktop",
                    "authors": "Radoslav Ralev et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-51",
            "claim": "Cosine similarity between embeddings reflects meaning, including negation",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. One 2026 source names the assumption that vector search rests on, and three sources measure where it breaks. See `-33` and `-34`",
            "role": "distractor",
            "sources": [
                {
                    "n": 57,
                    "title": "Topic Is Not Agenda: A Citation-Community Audit of Text Embeddings",
                    "url": "https://consensus.app/papers/details/6e1cda8292a95e88a018d85b2d436128/?utm_source=claude_desktop",
                    "authors": "J. Yoo",
                    "year": 2026
                },
                {
                    "n": 54,
                    "title": "Semantic Adapter for Universal Text Embeddings: Diagnosing and Mitigating Negation Blindness to Enhance Universality",
                    "url": "https://consensus.app/papers/details/93074ad817da5ea9a66a28560931bd85/?utm_source=claude_desktop",
                    "authors": "Hong-Liu Cao",
                    "year": 2025
                },
                {
                    "n": 56,
                    "title": "Training for Compositional Sensitivity Reduces Dense Retrieval Generalization",
                    "url": "https://consensus.app/papers/details/5f696816e98857d7bb9e51a32796c5f1/?utm_source=claude_desktop",
                    "authors": "Radoslav Ralev et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What risk did a 2025 study find with this context?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-88",
            "claim": "For repository-level code generation, in-file context and API information help, while retrieved similar code often adds noise and cut results by up to 15 percent",
            "grade": "moderate",
            "boundary": "One 2025 study on two benchmarks with 2024 code LLMs. Agrees with `-39`",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "What to Retrieve for Effective Retrieval-Augmented Code Generation? An Empirical Study and Beyond",
                    "url": "https://consensus.app/papers/details/5818a9bd83ed5fe085fd1959fbf24a10/?utm_source=claude_desktop",
                    "authors": "Wenchao Gu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-112",
            "claim": "The most similar code in the repository is the best context for generating new code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: retrieved similar code degraded results by up to 15 percent, and structure-following context beat similarity-only retrieval. Serves Code & Repository Context. See `-88` and `-89`",
            "role": "distractor",
            "sources": [
                {
                    "n": 97,
                    "title": "What to Retrieve for Effective Retrieval-Augmented Code Generation? An Empirical Study and Beyond",
                    "url": "https://consensus.app/papers/details/5818a9bd83ed5fe085fd1959fbf24a10/?utm_source=claude_desktop",
                    "authors": "Wenchao Gu et al.",
                    "year": 2025
                },
                {
                    "n": 98,
                    "title": "CatCoder: Repository-Level Code Generation with Relevant Code and Type Context",
                    "url": "https://consensus.app/papers/details/758e88978c4b528cb2d14890620370b8/?utm_source=claude_desktop",
                    "authors": "Zhi-Yuan Pan et al.",
                    "year": 2024
                },
                {
                    "n": 99,
                    "title": "RepoScope: Leveraging Call Chain-Aware Multi-View Context for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/a02ffad3948f5d3889a7bc490a4a6aef/?utm_source=claude_desktop",
                    "authors": "Yang Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What risk does the word \"not\" carry in this search?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-33",
            "claim": "Text embeddings are largely blind to negation: a sentence and its negation often score as near-identical",
            "grade": "strong",
            "boundary": "Three independent studies, on 2019 biomedical embeddings, 2025 universal text embeddings including LLM-based ones, and 2026 dual encoders",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Semantic Adapter for Universal Text Embeddings: Diagnosing and Mitigating Negation Blindness to Enhance Universality",
                    "url": "https://consensus.app/papers/details/93074ad817da5ea9a66a28560931bd85/?utm_source=claude_desktop",
                    "authors": "Hong-Liu Cao",
                    "year": 2025
                },
                {
                    "n": 55,
                    "title": "Neural sentence embedding models for semantic similarity estimation in the biomedical domain",
                    "url": "https://consensus.app/papers/details/200526d4a3c154ddb9e86601672bc983/?utm_source=claude_desktop",
                    "authors": "Kathrin Blagec et al.",
                    "year": 2019
                },
                {
                    "n": 56,
                    "title": "Training for Compositional Sensitivity Reduces Dense Retrieval Generalization",
                    "url": "https://consensus.app/papers/details/5f696816e98857d7bb9e51a32796c5f1/?utm_source=claude_desktop",
                    "authors": "Radoslav Ralev et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-51",
            "claim": "Cosine similarity between embeddings reflects meaning, including negation",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. One 2026 source names the assumption that vector search rests on, and three sources measure where it breaks. See `-33` and `-34`",
            "role": "distractor",
            "sources": [
                {
                    "n": 57,
                    "title": "Topic Is Not Agenda: A Citation-Community Audit of Text Embeddings",
                    "url": "https://consensus.app/papers/details/6e1cda8292a95e88a018d85b2d436128/?utm_source=claude_desktop",
                    "authors": "J. Yoo",
                    "year": 2026
                },
                {
                    "n": 54,
                    "title": "Semantic Adapter for Universal Text Embeddings: Diagnosing and Mitigating Negation Blindness to Enhance Universality",
                    "url": "https://consensus.app/papers/details/93074ad817da5ea9a66a28560931bd85/?utm_source=claude_desktop",
                    "authors": "Hong-Liu Cao",
                    "year": 2025
                },
                {
                    "n": 56,
                    "title": "Training for Compositional Sensitivity Reduces Dense Retrieval Generalization",
                    "url": "https://consensus.app/papers/details/5f696816e98857d7bb9e51a32796c5f1/?utm_source=claude_desktop",
                    "authors": "Radoslav Ralev et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of failures came from chunk boundaries?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-63",
            "claim": "Evidence split across chunk boundaries is a measurable failure, and expanding a hit to its neighboring chunks recovers it at a token cost",
            "grade": "moderate",
            "boundary": "A 2026 study traced 17.9 percent of failures to chunk boundaries with Llama-3.1-8B. A 2026 policy reached 92.8 percent recall on boundary-split queries with text-embedding-3-large and BGE models",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                },
                {
                    "n": 81,
                    "title": "SCAR: Semantic Continuity-Aware Retrieval for Efficient Context Expansion in RAG",
                    "url": "https://consensus.app/papers/details/ab3f7c8efd5c50219ec9b2612f7dc46f/?utm_source=claude_desktop",
                    "authors": "Nathanaël Langlois",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of samples still failed in one study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-07",
            "claim": "Whether retrieval helps is task-dependent: up to 12.6 percent of samples failed with retrieval even when the documents were perfect, and robustness to retrieval varied substantially across tasks",
            "grade": "moderate",
            "boundary": "Three LLMs across QA and code generation, and 11 LLMs of 2024 and 2025 across five datasets. Both studies conclude that retrieval is a case-by-case decision",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 16,
                    "title": "Evaluating the Retrieval Robustness of Large Language Models",
                    "url": "https://consensus.app/papers/details/06981a2e11be5631b4fb372f3e8599b7/?utm_source=claude_desktop",
                    "authors": "Shuyang Cao et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-49",
            "claim": "Once retrieval puts the right passage in the context, the model will use it correctly",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: performance falls with length even under perfect retrieval, and up to 12.6 percent of samples failed with perfect documents. See `-19` and `-07`",
            "role": "distractor",
            "sources": [
                {
                    "n": 36,
                    "title": "Context Length Alone Hurts LLM Performance Despite Perfect Retrieval",
                    "url": "https://consensus.app/papers/details/1aecfc3c99265aeab55fa1d25acf1135/?utm_source=claude_desktop",
                    "authors": "Yu-Feng Du et al.",
                    "year": 2025
                },
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of those passages did experts judge relevant?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-80",
            "claim": "Retrieval pipelines routinely put highly distracting passages in the top ranks: over 60 percent of queries had at least one in the top 10",
            "grade": "moderate",
            "boundary": "A 2025 study on three benchmarks with current retrievers, and a 2025 expert evaluation on GPT-4o where only 22 percent of top-16 passages were relevant",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Do RAG Systems Really Suffer From Positional Bias?",
                    "url": "https://consensus.app/papers/details/154ecc3863d552c6a0a68284e3b4e90b/?utm_source=claude_desktop",
                    "authors": "Florin Cuconasu et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "Rethinking Retrieval-Augmented Generation for Medicine: A Large-Scale, Systematic Expert Evaluation and Practical Insights",
                    "url": "https://consensus.app/papers/details/827e8b3e9304511593e918d03bcff310/?utm_source=claude_desktop",
                    "authors": "Hyunjae Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What simple change does lost-in-the-middle research suggest?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-15",
            "claim": "Models use information at the start or end of a long input better than information in the middle",
            "grade": "strong",
            "boundary": "First measured on 2023 models including GPT-3.5-Turbo. Replicated on GPT-4 and Claude 3 Opus in 2024, and in medical retrieval. See `-16` for where it stops holding",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Lost in the Middle: How Language Models Use Long Contexts",
                    "url": "https://consensus.app/papers/details/e1b180f71d3555a5b4b10bfddc86ae63/?utm_source=claude_desktop",
                    "authors": "Nelson F. Liu et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "Evaluating Language Model Context Windows: A \"Working Memory\" Test and Inference-time Correction",
                    "url": "https://consensus.app/papers/details/d91aba17bb54541f899e68165284f588/?utm_source=claude_desktop",
                    "authors": "A. Dsouza et al.",
                    "year": 2024
                },
                {
                    "n": 4,
                    "title": "Benchmarking Retrieval-Augmented Generation for Medicine",
                    "url": "https://consensus.app/papers/details/85dfac9a043e5c7cbb907c995df2b6ec/?utm_source=claude_desktop",
                    "authors": "Guang-Zhi Xiong et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What trade-off did 2024 comparisons on frontier models find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-23",
            "claim": "Given enough resources, a long-context model outperforms retrieval augmentation on average for question answering, while retrieval costs far less",
            "grade": "moderate",
            "boundary": "2024 comparisons on Gemini-1.5 and GPT-4. The advantage was largest on Wikipedia-based questions, and retrieval did better on dialogue queries",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach",
                    "url": "https://consensus.app/papers/details/b8d545669596590b87b82b2e910f53f1/?utm_source=claude_desktop",
                    "authors": "Zhuowan Li et al.",
                    "year": 2024
                },
                {
                    "n": 40,
                    "title": "Long Context vs. RAG for LLMs: An Evaluation and Revisits",
                    "url": "https://consensus.app/papers/details/2e18baa1ab4a59a79ca507f90561b5bb/?utm_source=claude_desktop",
                    "authors": "Xinze Li et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-47",
            "claim": "Long-context models make retrieval augmentation unnecessary",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The belief is the stated motivation of several 2024 and 2025 comparisons, and none found long context winning in general. See `-24`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs - No Silver Bullet for LC or RAG Routing",
                    "url": "https://consensus.app/papers/details/0f15b878f12e59118a10a068e1aa2e71/?utm_source=claude_desktop",
                    "authors": "Kuan Li et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "ChatQA 2: Bridging the Gap to Proprietary LLMs in Long Context and RAG Capabilities",
                    "url": "https://consensus.app/papers/details/dd13a9638fce53c8a0633f0f05f6a780/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Retrieval meets Long Context Large Language Models",
                    "url": "https://consensus.app/papers/details/d01b8797529a573eb569c5ddc90b8d08/?utm_source=claude_desktop",
                    "authors": "Peng Xu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What trade-off did a 2025 comparison find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-60",
            "claim": "Prepending document context to each chunk before embedding kept retrieval coherent better than late chunking, at a higher compute cost",
            "grade": "moderate",
            "boundary": "One 2025 comparison of the two techniques with open embedding models on RAG benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Reconstructing Context: Evaluating Advanced Chunking Strategies for Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/879e40ba97ef52e3ab28c5017837e6f1/?utm_source=claude_desktop",
                    "authors": "Carlo Merola et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What trade-off did it report for human review?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-04",
            "claim": "In healthcare studies, retrieval augmentation cut hallucinations by 30 to 50 percent, and retrieval combined with a verification step outperformed either method alone",
            "grade": "moderate",
            "boundary": "One systematic review of 44 studies from 2019 to 2025, mostly GPT-3.5 and GPT-4 era. Human review reached larger reductions at a scalability cost",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Mitigating hallucinations in healthcare AI: a systematic review of evidence-based strategies",
                    "url": "https://consensus.app/papers/details/d3685ab2f0955d81a07ddda1d1a343d9/?utm_source=claude_desktop",
                    "authors": "Sanjay Basu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What usually happens to answer quality as the count climbs?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-13",
            "claim": "As more passages are retrieved, answer quality first rises and then falls, even while recall keeps rising",
            "grade": "strong",
            "boundary": "Four independent studies on 2024 to 2026 models, including long-context models. Hard negatives, passages that look relevant and are not, drive the decline",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Long-Context LLMs Meet RAG: Overcoming Challenges for Long Inputs in RAG",
                    "url": "https://consensus.app/papers/details/bfbf9699a5295604bfc487e3fa891b9f/?utm_source=claude_desktop",
                    "authors": "Bowen Jin et al.",
                    "year": 2024
                },
                {
                    "n": 26,
                    "title": "In Defense of RAG in the Era of Long-Context Language Models",
                    "url": "https://consensus.app/papers/details/8aa63075acb55bb9928a43e9e3aba7d0/?utm_source=claude_desktop",
                    "authors": "Tan Yu et al.",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "On the Influence of Context Size and Model Choice in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/8d9089c696a258bdaffe6bc5bb01acd3/?utm_source=claude_desktop",
                    "authors": "Juraj Vladika et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-46",
            "claim": "Retrieving more passages always improves the answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. One source states the assumption directly and then measures quality rising and falling as passages are added. See `-13`",
            "role": "distractor",
            "sources": [
                {
                    "n": 25,
                    "title": "Long-Context LLMs Meet RAG: Overcoming Challenges for Long Inputs in RAG",
                    "url": "https://consensus.app/papers/details/bfbf9699a5295604bfc487e3fa891b9f/?utm_source=claude_desktop",
                    "authors": "Bowen Jin et al.",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "On the Influence of Context Size and Model Choice in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/8d9089c696a258bdaffe6bc5bb01acd3/?utm_source=claude_desktop",
                    "authors": "Juraj Vladika et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When did compression actually speed things up end to end?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-82",
            "claim": "Compressing the context saves end-to-end time only when prompt length, compression ratio and hardware are matched, and outside that window the compression step cancels the gain",
            "grade": "moderate",
            "boundary": "One 2026 study, 30,000 queries over several open LLMs and three GPU classes, with up to 18 percent speed-up from LLMLingua",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Prompt Compression in the Wild: Measuring Latency, Rate Adherence, and Quality for Faster LLM Inference",
                    "url": "https://consensus.app/papers/details/3077878c97325c0eab1c7b7c9d9fe1fd/?utm_source=claude_desktop",
                    "authors": "Cornelius Kummer et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When did diversifying the retrieved set help?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-126",
            "claim": "Diversifying the retrieved set helps only when the candidate pool is redundant and the question needs several pieces of evidence, and it harms answers on clean pools",
            "grade": "moderate",
            "boundary": "A 2026 study with controlled near-duplicate injection across datasets and encoders, and a 2026 study with 4 to 10 percent F1 gains on reasoning-heavy QA",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Finding the Right Balance: Relevance and Diversity in LLM Retrieval",
                    "url": "https://consensus.app/papers/details/264bae70d1405d6e992521b28e69e873/?utm_source=claude_desktop",
                    "authors": "Guillaume Brouillette et al.",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "DF-RAG: Query-Aware Diversity for Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/96e226e9adff5e45b652d7780e05b8b1/?utm_source=claude_desktop",
                    "authors": "S. Khan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When does adding a diversity step help most?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-126",
            "claim": "Diversifying the retrieved set helps only when the candidate pool is redundant and the question needs several pieces of evidence, and it harms answers on clean pools",
            "grade": "moderate",
            "boundary": "A 2026 study with controlled near-duplicate injection across datasets and encoders, and a 2026 study with 4 to 10 percent F1 gains on reasoning-heavy QA",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Finding the Right Balance: Relevance and Diversity in LLM Retrieval",
                    "url": "https://consensus.app/papers/details/264bae70d1405d6e992521b28e69e873/?utm_source=claude_desktop",
                    "authors": "Guillaume Brouillette et al.",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "DF-RAG: Query-Aware Diversity for Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/96e226e9adff5e45b652d7780e05b8b1/?utm_source=claude_desktop",
                    "authors": "S. Khan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When does that selection step matter most?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-78",
            "claim": "A passage-selection step matters most for weaker generators and ambiguous tasks, and adds little for a strong generator on a clear task, where recall decides the outcome",
            "grade": "moderate",
            "boundary": "One 2024 controlled study mixing gold and distractor knowledge across generators",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "How Does Knowledge Selection Help Retrieval Augmented Generation?",
                    "url": "https://consensus.app/papers/details/22e07433034956fab0bd2ab2c6f9b3c5/?utm_source=claude_desktop",
                    "authors": "Xiangci Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "When will accuracy hold up after summarizing?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-79",
            "claim": "When retrieved text is summarized, filtered or reworded, accuracy depends on whether the answer-bearing content survives, not on the wording, structure or length",
            "grade": "moderate",
            "boundary": "A 2026 comparison of fourteen representations across four generators, and a 2025 study that found some compressors drop key details",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "On the impact of retrieved content representations in RAG Pipelines",
                    "url": "https://consensus.app/papers/details/ac6e78993a1d506f9ce7cbb577a820f7/?utm_source=claude_desktop",
                    "authors": "Jonathan J. Ross et al.",
                    "year": 2026
                },
                {
                    "n": 113,
                    "title": "Understanding and Improving Information Preservation in Prompt Compression for LLMs",
                    "url": "https://consensus.app/papers/details/7f441b4817605a38b2a11b72c97235e9/?utm_source=claude_desktop",
                    "authors": "Weronika Lajewska et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did 2026 studies place its effect?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-72",
            "claim": "Approximate nearest-neighbor indexing such as HNSW matched exact search quality while cutting query latency",
            "grade": "moderate",
            "boundary": "2026 studies of question-answering pipelines with open embedding models. Agrees with `-09`: the index decides latency, not quality",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Comparative evaluation of embedding and generative model combinations in retrieval-augmented generation pipelines",
                    "url": "https://consensus.app/papers/details/cc7309c40355570e8826977b7942e7b5/?utm_source=claude_desktop",
                    "authors": "Mateo Hitl et al.",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "An Empirical Evaluation of Retrieval, Reranking, and Similarity for a Q&A-Based Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/7a0393178d7e5451ae02d0e57b8d12f6/?utm_source=claude_desktop",
                    "authors": "Harun Elkiran et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did a 2025 expert evaluation find the key failures?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-08",
            "claim": "Most failures of a retrieval-augmented system start at the retrieval stage, not at generation",
            "grade": "moderate",
            "boundary": "A legal benchmark attributed 74.25 percent of outcomes to retrieval misses against 2.58 percent to answer realization. A 2026 pipeline study found the retriever choice dominant, and the 2025 expert evaluation of GPT-4o found retrieval and evidence selection the key failure points",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Retrieval Error or Generation Error? Hierarchical Failure Attribution and Evidence-Constrained Correction for Legal LLM-RAG",
                    "url": "https://consensus.app/papers/details/1cb1562260975fada09e5d4fb7be59f9/?utm_source=claude_desktop",
                    "authors": "Adeline Zhou",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "An Empirical Evaluation of Retrieval, Reranking, and Similarity for a Q&A-Based Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/7a0393178d7e5451ae02d0e57b8d12f6/?utm_source=claude_desktop",
                    "authors": "Harun Elkiran et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "Rethinking Retrieval-Augmented Generation for Medicine: A Large-Scale, Systematic Expert Evaluation and Practical Insights",
                    "url": "https://consensus.app/papers/details/827e8b3e9304511593e918d03bcff310/?utm_source=claude_desktop",
                    "authors": "Hyunjae Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did a legal benchmark attribute most outcomes?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-08",
            "claim": "Most failures of a retrieval-augmented system start at the retrieval stage, not at generation",
            "grade": "moderate",
            "boundary": "A legal benchmark attributed 74.25 percent of outcomes to retrieval misses against 2.58 percent to answer realization. A 2026 pipeline study found the retriever choice dominant, and the 2025 expert evaluation of GPT-4o found retrieval and evidence selection the key failure points",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Retrieval Error or Generation Error? Hierarchical Failure Attribution and Evidence-Constrained Correction for Legal LLM-RAG",
                    "url": "https://consensus.app/papers/details/1cb1562260975fada09e5d4fb7be59f9/?utm_source=claude_desktop",
                    "authors": "Adeline Zhou",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "An Empirical Evaluation of Retrieval, Reranking, and Similarity for a Q&A-Based Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/7a0393178d7e5451ae02d0e57b8d12f6/?utm_source=claude_desktop",
                    "authors": "Harun Elkiran et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "Rethinking Retrieval-Augmented Generation for Medicine: A Large-Scale, Systematic Expert Evaluation and Practical Insights",
                    "url": "https://consensus.app/papers/details/827e8b3e9304511593e918d03bcff310/?utm_source=claude_desktop",
                    "authors": "Hyunjae Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did byte-exact deduplication save the most?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-127",
            "claim": "Removing exact duplicate chunks cut a quarter of enterprise-style context with no measurable quality loss, but almost nothing on clean academic corpora",
            "grade": "moderate",
            "boundary": "One 2026 study across Gemini 2.5 Flash, Claude Sonnet 4.6, Llama 3.3 70B and GPT-5.1: 24.03 percent on enterprise patterns against 0.16 percent on BEIR",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Byte-Exact Deduplication in Retrieval-Augmented Generation: A Three-Regime Empirical Analysis Across Public Benchmarks",
                    "url": "https://consensus.app/papers/details/f0bb860f5ff65f5d829060b7e8131da1/?utm_source=claude_desktop",
                    "authors": "Sietse Schelpe",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did deduplication save the most context?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-127",
            "claim": "Removing exact duplicate chunks cut a quarter of enterprise-style context with no measurable quality loss, but almost nothing on clean academic corpora",
            "grade": "moderate",
            "boundary": "One 2026 study across Gemini 2.5 Flash, Claude Sonnet 4.6, Llama 3.3 70B and GPT-5.1: 24.03 percent on enterprise patterns against 0.16 percent on BEIR",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Byte-Exact Deduplication in Retrieval-Augmented Generation: A Three-Regime Empirical Analysis Across Public Benchmarks",
                    "url": "https://consensus.app/papers/details/f0bb860f5ff65f5d829060b7e8131da1/?utm_source=claude_desktop",
                    "authors": "Sietse Schelpe",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did developers value dual context most?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-91",
            "claim": "In production for over 10,000 developers, combining dependency context with similar-code context raised completion acceptance by 18 percent within a 200 ms budget and with a quarter of the baseline tokens",
            "grade": "moderate",
            "boundary": "One 2026 industrial report at Ant Group with a one-week A/B test of 80,000 requests",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "RepoFuse: A Dual-Context Approach to Repository-Level Code Completion at Industrial Scale",
                    "url": "https://consensus.app/papers/details/946d855305835133a2f079b05a13ca2b/?utm_source=claude_desktop",
                    "authors": "Ming Liang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did each measure peak in one 2026 study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-136",
            "claim": "In an industrial question-answering setup, answer quality fell sharply once retrieved context passed about 2,500 tokens",
            "grade": "moderate",
            "boundary": "One 2026 study with SPLADE retrieval and a Mistral-8B generator on Natural Questions. The cliff depends on the model and the goal",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "A Systematic Analysis of Chunking Strategies for Reliable Question Answering",
                    "url": "https://consensus.app/papers/details/194bc619d6a05d379725abbf560f4abc/?utm_source=claude_desktop",
                    "authors": "Sofia M. Bennani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did interviews find most data quality issues start?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-106",
            "claim": "Data quality problems in retrieval-augmented systems concentrate in the early extraction and transformation steps and propagate through the pipeline",
            "grade": "moderate",
            "boundary": "Two 2025 interview studies. Practitioners named data preprocessing as a key challenge",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Data Quality Challenges in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/9ebaad7d0b1254e09dd60a08c0e5b557/?utm_source=claude_desktop",
                    "authors": "Leopold Müller et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Retrieval-Augmented Generation in Industry: An Interview Study on Use Cases, Requirements, Challenges, and Evaluation",
                    "url": "https://consensus.app/papers/details/861246c820105c87801046527d3a2aa6/?utm_source=claude_desktop",
                    "authors": "Lorenz Brehme et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did layout-aware chunking help far more?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-58",
            "claim": "Layout-aware chunking helps table-heavy documents far more than text-heavy ones, and every text-only method did poorly on engineering diagrams",
            "grade": "moderate",
            "boundary": "Two 2026 studies: Turkish documents with two LLMs and 9,000 graded answers, and oil and gas enterprise documents",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Comparing Chunking and Embedding Strategies for Turkish RAG Systems",
                    "url": "https://consensus.app/papers/details/943b33e99ded5a02bce68238c23bb8d1/?utm_source=claude_desktop",
                    "authors": "Mustafa Sertac Turkel et al.",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "Evaluating Chunking Strategies For Retrieval-Augmented Generation in Oil and Gas Enterprise Documents",
                    "url": "https://consensus.app/papers/details/13549d64e1ca555bb4f9316a2850cb47/?utm_source=claude_desktop",
                    "authors": "Samuel Taiwo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did long-form quality stop improving?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-14",
            "claim": "The best number of retrieved passages depends on the task: 5 to 10 for question answering, while code generation needs a setting tuned to the scenario",
            "grade": "moderate",
            "boundary": "Three LLMs over QA and code, 2024. Long-form QA across eight LLMs improved up to 15 snippets and then stalled",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "On the Influence of Context Size and Model Choice in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/8d9089c696a258bdaffe6bc5bb01acd3/?utm_source=claude_desktop",
                    "authors": "Juraj Vladika et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did the finer units stop helping?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-64",
            "claim": "Finer retrieval units such as single propositions raise recall and single-hop accuracy, but the advantage fades on multi-hop questions",
            "grade": "moderate",
            "boundary": "One 2025 controlled study with DPR and Contriever and LLaMA-2-7B-Chat on NQ, TriviaQA and HotpotQA",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Passage, Sentence, or Proposition? An Empirical Comparison of Retrieval Granularity Effects on LLM Answer Accuracy in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/666fabb19881525582db70ccecc7e22c/?utm_source=claude_desktop",
                    "authors": "Xu Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did the long-context advantage appear largest?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-23",
            "claim": "Given enough resources, a long-context model outperforms retrieval augmentation on average for question answering, while retrieval costs far less",
            "grade": "moderate",
            "boundary": "2024 comparisons on Gemini-1.5 and GPT-4. The advantage was largest on Wikipedia-based questions, and retrieval did better on dialogue queries",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach",
                    "url": "https://consensus.app/papers/details/b8d545669596590b87b82b2e910f53f1/?utm_source=claude_desktop",
                    "authors": "Zhuowan Li et al.",
                    "year": 2024
                },
                {
                    "n": 40,
                    "title": "Long Context vs. RAG for LLMs: An Evaluation and Revisits",
                    "url": "https://consensus.app/papers/details/2e18baa1ab4a59a79ca507f90561b5bb/?utm_source=claude_desktop",
                    "authors": "Xinze Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where do automatic faithfulness metrics fall short?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-69",
            "claim": "Automatic faithfulness metrics struggle to tell a citation that partly supports a claim from one that fully supports it or not at all, and no single metric was best",
            "grade": "moderate",
            "boundary": "2024 comparisons against human judgments of citation support, and a 2026 study that found RAGAs faithfulness of limited reliability on academic texts",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Towards Fine-Grained Citation Evaluation in Generated Text: A Comparative Analysis of Faithfulness Metrics",
                    "url": "https://consensus.app/papers/details/d84b0f5768835a3bb7cc5a705237f197/?utm_source=claude_desktop",
                    "authors": "Weijia Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "Evaluating Chunking Strategies for Retrieval-Augmented Generation on Academic Texts",
                    "url": "https://consensus.app/papers/details/1f0d7db3da115816869a9a8c2f58bf69/?utm_source=claude_desktop",
                    "authors": "Valentin J. J. Kreileder et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where do interview studies say checks are needed most?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-106",
            "claim": "Data quality problems in retrieval-augmented systems concentrate in the early extraction and transformation steps and propagate through the pipeline",
            "grade": "moderate",
            "boundary": "Two 2025 interview studies. Practitioners named data preprocessing as a key challenge",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Data Quality Challenges in Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/9ebaad7d0b1254e09dd60a08c0e5b557/?utm_source=claude_desktop",
                    "authors": "Leopold Müller et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Retrieval-Augmented Generation in Industry: An Interview Study on Use Cases, Requirements, Challenges, and Evaluation",
                    "url": "https://consensus.app/papers/details/861246c820105c87801046527d3a2aa6/?utm_source=claude_desktop",
                    "authors": "Lorenz Brehme et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where do most failures start, according to failure-attribution studies?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-08",
            "claim": "Most failures of a retrieval-augmented system start at the retrieval stage, not at generation",
            "grade": "moderate",
            "boundary": "A legal benchmark attributed 74.25 percent of outcomes to retrieval misses against 2.58 percent to answer realization. A 2026 pipeline study found the retriever choice dominant, and the 2025 expert evaluation of GPT-4o found retrieval and evidence selection the key failure points",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Retrieval Error or Generation Error? Hierarchical Failure Attribution and Evidence-Constrained Correction for Legal LLM-RAG",
                    "url": "https://consensus.app/papers/details/1cb1562260975fada09e5d4fb7be59f9/?utm_source=claude_desktop",
                    "authors": "Adeline Zhou",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "An Empirical Evaluation of Retrieval, Reranking, and Similarity for a Q&A-Based Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/7a0393178d7e5451ae02d0e57b8d12f6/?utm_source=claude_desktop",
                    "authors": "Harun Elkiran et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "Rethinking Retrieval-Augmented Generation for Medicine: A Large-Scale, Systematic Expert Evaluation and Practical Insights",
                    "url": "https://consensus.app/papers/details/827e8b3e9304511593e918d03bcff310/?utm_source=claude_desktop",
                    "authors": "Hyunjae Kim et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-49",
            "claim": "Once retrieval puts the right passage in the context, the model will use it correctly",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: performance falls with length even under perfect retrieval, and up to 12.6 percent of samples failed with perfect documents. See `-19` and `-07`",
            "role": "distractor",
            "sources": [
                {
                    "n": 36,
                    "title": "Context Length Alone Hurts LLM Performance Despite Perfect Retrieval",
                    "url": "https://consensus.app/papers/details/1aecfc3c99265aeab55fa1d25acf1135/?utm_source=claude_desktop",
                    "authors": "Yu-Feng Du et al.",
                    "year": 2025
                },
                {
                    "n": 15,
                    "title": "Understanding the Fundamental Design Decisions of Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/89c75bf18d0d5c7c98fdcdbb996afb5e/?utm_source=claude_desktop",
                    "authors": "Shengming Zhao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where do most such failures start, per failure studies?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-08",
            "claim": "Most failures of a retrieval-augmented system start at the retrieval stage, not at generation",
            "grade": "moderate",
            "boundary": "A legal benchmark attributed 74.25 percent of outcomes to retrieval misses against 2.58 percent to answer realization. A 2026 pipeline study found the retriever choice dominant, and the 2025 expert evaluation of GPT-4o found retrieval and evidence selection the key failure points",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Retrieval Error or Generation Error? Hierarchical Failure Attribution and Evidence-Constrained Correction for Legal LLM-RAG",
                    "url": "https://consensus.app/papers/details/1cb1562260975fada09e5d4fb7be59f9/?utm_source=claude_desktop",
                    "authors": "Adeline Zhou",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "An Empirical Evaluation of Retrieval, Reranking, and Similarity for a Q&A-Based Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/7a0393178d7e5451ae02d0e57b8d12f6/?utm_source=claude_desktop",
                    "authors": "Harun Elkiran et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "Rethinking Retrieval-Augmented Generation for Medicine: A Large-Scale, Systematic Expert Evaluation and Practical Insights",
                    "url": "https://consensus.app/papers/details/827e8b3e9304511593e918d03bcff310/?utm_source=claude_desktop",
                    "authors": "Hyunjae Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where does layout-aware chunking help most?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-58",
            "claim": "Layout-aware chunking helps table-heavy documents far more than text-heavy ones, and every text-only method did poorly on engineering diagrams",
            "grade": "moderate",
            "boundary": "Two 2026 studies: Turkish documents with two LLMs and 9,000 graded answers, and oil and gas enterprise documents",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Comparing Chunking and Embedding Strategies for Turkish RAG Systems",
                    "url": "https://consensus.app/papers/details/943b33e99ded5a02bce68238c23bb8d1/?utm_source=claude_desktop",
                    "authors": "Mustafa Sertac Turkel et al.",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "Evaluating Chunking Strategies For Retrieval-Augmented Generation in Oil and Gas Enterprise Documents",
                    "url": "https://consensus.app/papers/details/13549d64e1ca555bb4f9316a2850cb47/?utm_source=claude_desktop",
                    "authors": "Samuel Taiwo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where does the paid embedding model add most value?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-31",
            "claim": "Reranking the top BM25 results with a neural model is an effective, budget-friendly design, often better than using the neural model as the first-stage retriever",
            "grade": "strong",
            "boundary": "2021 BEIR, 2023 embedding APIs on English, and 2024 Dutch replication. Reranking costs more compute per query than first-stage retrieval",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Evaluating Embedding APIs for Information Retrieval",
                    "url": "https://consensus.app/papers/details/3b6c42b713605759b78c7aa097529529/?utm_source=claude_desktop",
                    "authors": "Ehsan Kamalloo et al.",
                    "year": 2023
                },
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-48",
            "claim": "Dense embedding search always beats keyword search",
            "grade": "folklore",
            "boundary": "Searched for and contradicted out of domain and outside English. See `-27` and `-30`",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where is the lost-in-the-middle effect strongest?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-16",
            "claim": "The lost-in-the-middle effect is strongest when the input fills up to half the window; past that, only a bias toward the end remains, and most 2024 models handle a single middle fact well but are biased by the spacing between several facts",
            "grade": "moderate",
            "boundary": "2024 and 2025 models, five commercial and six open in one study. This is the boundary on `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Positional Biases Shift as Inputs Approach Context Window Limits",
                    "url": "https://consensus.app/papers/details/48c635518fc5589fb3a492fc9433c1ae/?utm_source=claude_desktop",
                    "authors": "Blerta Veseli et al.",
                    "year": 2025
                },
                {
                    "n": 32,
                    "title": "Distance between Relevant Information Pieces Causes Bias in Long-Context LLMs",
                    "url": "https://consensus.app/papers/details/0e9d1f31bfa454828ebcb345e2262c96/?utm_source=claude_desktop",
                    "authors": "Runchu Tian et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which 2025 finding questions that rule?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-118",
            "claim": "For text-to-SQL, a long-context model did not get lost in extra schema, examples and hints, and the added context raised accuracy",
            "grade": "moderate",
            "boundary": "One 2025 study on Gemini 1.5 Pro across several benchmarks, with a latency cost. A task where the extra context is all relevant, unlike `-19`",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Is Long Context All You Need? Leveraging LLM's Extended Context for NL2SQL",
                    "url": "https://consensus.app/papers/details/3929ff1469df585cb7937cab602c077c/?utm_source=claude_desktop",
                    "authors": "Yeounoh Chung et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-50",
            "claim": "A near-perfect needle-in-a-haystack score shows that a model handles long context",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by two benchmarks built to test exactly this. See `-18`",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "RULER: What's the Real Context Size of Your Long-Context Language Models?",
                    "url": "https://consensus.app/papers/details/9a1fd56577845b48842b1bf528740795/?utm_source=claude_desktop",
                    "authors": "Cheng-Ping Hsieh et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "NoLiMa: Long-Context Evaluation Beyond Literal Matching",
                    "url": "https://consensus.app/papers/details/0f219c1bc4d25d6684cedfae09121171/?utm_source=claude_desktop",
                    "authors": "Ali Modarressi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which 2026 reproduction finding applies to your test?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-86",
            "claim": "The number of topics a test samples decides whether an ordering effect shows: small topic sets can mask or exaggerate lost in the middle",
            "grade": "moderate",
            "boundary": "One 2026 reproducibility study on contemporary LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Lost in the Evidence? Reproducing Document Position and Context Size Effects in RAG",
                    "url": "https://consensus.app/papers/details/cffe324c0bf75a1086ca3b2165af87a0/?utm_source=claude_desktop",
                    "authors": "Jorge Gabín et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which approach did a 2024 study usually favor?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-81",
            "claim": "Extractive compression, which keeps whole relevant sentences, often beats abstractive summaries and token pruning, and allowed up to 10 times compression with little accuracy loss",
            "grade": "moderate",
            "boundary": "One 2024 standardized comparison on long-context tasks with open models. Gains on summarization tasks were marginal",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Characterizing Prompt Compression Methods for Long Context Inference",
                    "url": "https://consensus.app/papers/details/826f9fc4a5ee5267bd1b6325e741cc7d/?utm_source=claude_desktop",
                    "authors": "Siddharth Jha et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which approach did a 2025 study evaluate?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-119",
            "claim": "Splitting a long retrieved context into parts, answering over each and then combining the answers reduced lost-in-the-middle errors",
            "grade": "moderate",
            "boundary": "One 2025 study on medical question answering with several LLM backbones and no weight changes",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Leveraging long context in retrieval augmented language models for medical question answering",
                    "url": "https://consensus.app/papers/details/e55016ea68de540294713aeb397c8c4e/?utm_source=claude_desktop",
                    "authors": "Gongbo Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which baseline do zero-shot benchmarks support?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-27",
            "claim": "BM25 keyword search is a robust zero-shot baseline, and dense retrievers trained on one domain often underperform it on another",
            "grade": "strong",
            "boundary": "2021 and 2022 retrievers on 18 English datasets, replicated in 11 languages and in Dutch in 2024. See `-29` for newer embedding models",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 47,
                    "title": "Mr. TyDi: A Multi-lingual Benchmark for Dense Retrieval",
                    "url": "https://consensus.app/papers/details/6b980204ec745981af9c75f4d2056630/?utm_source=claude_desktop",
                    "authors": "Xinyu Crystina Zhang et al.",
                    "year": 2021
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-48",
            "claim": "Dense embedding search always beats keyword search",
            "grade": "folklore",
            "boundary": "Searched for and contradicted out of domain and outside English. See `-27` and `-30`",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which boundary limits that 2020 result?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-28",
            "claim": "Trained on in-domain questions, a dense retriever beat BM25 by 9 to 19 points in top-20 passage accuracy",
            "grade": "moderate",
            "boundary": "2020 BERT-based dual encoder on open-domain QA. The gain is in-domain, which is the boundary `-27` sets",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Dense Passage Retrieval for Open-Domain Question Answering",
                    "url": "https://consensus.app/papers/details/b4c663fbcb6c5e69b21f4f2d6911f49d/?utm_source=claude_desktop",
                    "authors": "Vladimir Karpukhin et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which case do such metrics handle worst?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-69",
            "claim": "Automatic faithfulness metrics struggle to tell a citation that partly supports a claim from one that fully supports it or not at all, and no single metric was best",
            "grade": "moderate",
            "boundary": "2024 comparisons against human judgments of citation support, and a 2026 study that found RAGAs faithfulness of limited reliability on academic texts",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Towards Fine-Grained Citation Evaluation in Generated Text: A Comparative Analysis of Faithfulness Metrics",
                    "url": "https://consensus.app/papers/details/d84b0f5768835a3bb7cc5a705237f197/?utm_source=claude_desktop",
                    "authors": "Weijia Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "Evaluating Chunking Strategies for Retrieval-Augmented Generation on Academic Texts",
                    "url": "https://consensus.app/papers/details/1f0d7db3da115816869a9a8c2f58bf69/?utm_source=claude_desktop",
                    "authors": "Valentin J. J. Kreileder et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change moves answer quality more?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-09",
            "claim": "In a modular retrieval pipeline, the choice of retriever and similarity metric changes quality significantly, while the choice of index structure has a negligible effect",
            "grade": "moderate",
            "boundary": "A 2026 study with ANOVA across indexes, retrievers, rerankers and metrics on a QA system, and a 2026 benchmark where HNSW matched exact search. Index choice still matters for latency and cost",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "An Empirical Evaluation of Retrieval, Reranking, and Similarity for a Q&A-Based Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/7a0393178d7e5451ae02d0e57b8d12f6/?utm_source=claude_desktop",
                    "authors": "Harun Elkiran et al.",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "Comparative evaluation of embedding and generative model combinations in retrieval-augmented generation pipelines",
                    "url": "https://consensus.app/papers/details/cc7309c40355570e8826977b7942e7b5/?utm_source=claude_desktop",
                    "authors": "Mateo Hitl et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change reduced these lost-in-the-middle errors?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-119",
            "claim": "Splitting a long retrieved context into parts, answering over each and then combining the answers reduced lost-in-the-middle errors",
            "grade": "moderate",
            "boundary": "One 2025 study on medical question answering with several LLM backbones and no weight changes",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Leveraging long context in retrieval augmented language models for medical question answering",
                    "url": "https://consensus.app/papers/details/e55016ea68de540294713aeb397c8c4e/?utm_source=claude_desktop",
                    "authors": "Gongbo Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which choice had by far the largest effect?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-66",
            "claim": "For open models of 7B to 72B on biomedical questions, retrieval added only 1 to 2 points over no retrieval, and the choice of model mattered far more than the retriever or the corpus",
            "grade": "moderate",
            "boundary": "One 2026 study, five open models, ten datasets, four retrievers and four corpora. The boundary on `-01` for capable open models in a domain they already know",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "When Retrieval Doesn't Help: A Large-Scale Study of Biomedical RAG",
                    "url": "https://consensus.app/papers/details/ead6ed9116c25f2cb039adf0e15f05c5/?utm_source=claude_desktop",
                    "authors": "E. Nourbakhsh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which choice made the least difference?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-76",
            "claim": "Language-specialized embedding models gave no measurable retrieval advantage over the leading general ones",
            "grade": "moderate",
            "boundary": "One 2026 Turkish study, five embedding models, paired tests over 9,000 graded answers. See `-30` for where language does matter",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Comparing Chunking and Embedding Strategies for Turkish RAG Systems",
                    "url": "https://consensus.app/papers/details/943b33e99ded5a02bce68238c23bb8d1/?utm_source=claude_desktop",
                    "authors": "Mustafa Sertac Turkel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which choice moved answer quality more in a controlled study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-09",
            "claim": "In a modular retrieval pipeline, the choice of retriever and similarity metric changes quality significantly, while the choice of index structure has a negligible effect",
            "grade": "moderate",
            "boundary": "A 2026 study with ANOVA across indexes, retrievers, rerankers and metrics on a QA system, and a 2026 benchmark where HNSW matched exact search. Index choice still matters for latency and cost",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "An Empirical Evaluation of Retrieval, Reranking, and Similarity for a Q&A-Based Retrieval Augmented Generation System",
                    "url": "https://consensus.app/papers/details/7a0393178d7e5451ae02d0e57b8d12f6/?utm_source=claude_desktop",
                    "authors": "Harun Elkiran et al.",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "Comparative evaluation of embedding and generative model combinations in retrieval-augmented generation pipelines",
                    "url": "https://consensus.app/papers/details/cc7309c40355570e8826977b7942e7b5/?utm_source=claude_desktop",
                    "authors": "Mateo Hitl et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which chunk size does the retrieval evidence favor?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-35",
            "claim": "No chunk size is best: small chunks favor precision and short factual answers, large chunks favor recall and answers that need broad context",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 studies across several embedding models and Llama-3.1-8B. Embedding models differ in which chunk size suits them, and 17.9 percent of failures in one study came from chunk boundaries",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Rethinking Chunk Size For Long-Document Retrieval: A Multi-Dataset Analysis",
                    "url": "https://consensus.app/papers/details/463edca2db8a573787e20bafeb85778b/?utm_source=claude_desktop",
                    "authors": "Sinchana Ramakanth Bhat et al.",
                    "year": 2025
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-53",
            "claim": "Semantic or LLM-based chunking beats fixed-size chunking",
            "grade": "contested",
            "boundary": "Three 2026 studies found no consistent advantage over fixed token windows or recursive splitting. A fourth found content-aware chunking far better than fixed character windows. The baseline being compared against decides the answer. Pass 3 kept the grade: `-57` keys the token-window comparison and `-36` the character-window one",
            "role": "distractor",
            "sources": [
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                },
                {
                    "n": 63,
                    "title": "Evaluating Chunking Strategies for Retrieval-Augmented Generation on Academic Texts",
                    "url": "https://consensus.app/papers/details/1f0d7db3da115816869a9a8c2f58bf69/?utm_source=claude_desktop",
                    "authors": "Valentin J. J. Kreileder et al.",
                    "year": 2026
                },
                {
                    "n": 61,
                    "title": "Evaluating document chunking approaches for retrieval augmented generation in editorial content",
                    "url": "https://consensus.app/papers/details/e75be3a25e1c55189a2388cd1ac28843/?utm_source=claude_desktop",
                    "authors": "Erwann Lavarec et al.",
                    "year": 2026
                },
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which chunk size suits those questions better?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-35",
            "claim": "No chunk size is best: small chunks favor precision and short factual answers, large chunks favor recall and answers that need broad context",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 studies across several embedding models and Llama-3.1-8B. Embedding models differ in which chunk size suits them, and 17.9 percent of failures in one study came from chunk boundaries",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Rethinking Chunk Size For Long-Document Retrieval: A Multi-Dataset Analysis",
                    "url": "https://consensus.app/papers/details/463edca2db8a573787e20bafeb85778b/?utm_source=claude_desktop",
                    "authors": "Sinchana Ramakanth Bhat et al.",
                    "year": 2025
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which chunk sizes did a multi-dataset study favor for that?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-35",
            "claim": "No chunk size is best: small chunks favor precision and short factual answers, large chunks favor recall and answers that need broad context",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 studies across several embedding models and Llama-3.1-8B. Embedding models differ in which chunk size suits them, and 17.9 percent of failures in one study came from chunk boundaries",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Rethinking Chunk Size For Long-Document Retrieval: A Multi-Dataset Analysis",
                    "url": "https://consensus.app/papers/details/463edca2db8a573787e20bafeb85778b/?utm_source=claude_desktop",
                    "authors": "Sinchana Ramakanth Bhat et al.",
                    "year": 2025
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "Chunk Size and Retrieval Depth Optimization in a Minimal Retrieval-Augmented Generation Pipeline",
                    "url": "https://consensus.app/papers/details/f0148c9866d857e484d0c72cfcac6873/?utm_source=claude_desktop",
                    "authors": "Sajjad Ahmad et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which chunker did a 2026 reproduction favor for that?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-55",
            "claim": "The best chunking method depends on the retrieval setting: simple structure-based splitting matches or beats LLM-guided chunking for search across a corpus, while an LLM-guided chunker did best for search inside one long document",
            "grade": "moderate",
            "boundary": "One 2026 reproduction study of published chunkers over 2024 to 2026 embedding models. Contextualized chunking helped corpus search and hurt in-document search",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Beyond Chunk-Then-Embed: A Comprehensive Taxonomy and Evaluation of Document Chunking Strategies for Information Retrieval",
                    "url": "https://consensus.app/papers/details/6399cf228dac538c8639c501cd5dd9bc/?utm_source=claude_desktop",
                    "authors": "Yong Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which chunking change tends to lower latency?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-62",
            "claim": "Smaller chunks enlarge the index and raise retrieval latency, while larger chunks cut it",
            "grade": "moderate",
            "boundary": "Two 2026 studies with fixed and content-aware chunkers. Retrieval latency only, not generation",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity",
                    "url": "https://consensus.app/papers/details/20442b68c32e5882b3da49b5b163185e/?utm_source=claude_desktop",
                    "authors": "M. A. Shaukat et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which claims were more likely to be unsupported?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-139",
            "claim": "Unsupported claims in cited answers are more often invented specifics and overstatements than outright contradictions, and claims that depart from the source wording are more likely unsupported",
            "grade": "moderate",
            "boundary": "One 2026 audit of Gemini 2.5 Pro over 11,943 claim and video pairs, with 3.7 to 18.7 percent unsupported by judge strictness",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Auditing the Reliability of Multimodal Generative Search",
                    "url": "https://consensus.app/papers/details/56e76d0cf14c53b3a0716121f97da529/?utm_source=claude_desktop",
                    "authors": "Erfan Samieyan Sahneh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which compression approach often did best in a standardized comparison?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-81",
            "claim": "Extractive compression, which keeps whole relevant sentences, often beats abstractive summaries and token pruning, and allowed up to 10 times compression with little accuracy loss",
            "grade": "moderate",
            "boundary": "One 2024 standardized comparison on long-context tasks with open models. Gains on summarization tasks were marginal",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Characterizing Prompt Compression Methods for Long Context Inference",
                    "url": "https://consensus.app/papers/details/826f9fc4a5ee5267bd1b6325e741cc7d/?utm_source=claude_desktop",
                    "authors": "Siddharth Jha et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which cost did a 2025 comparison weigh against coherence?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-60",
            "claim": "Prepending document context to each chunk before embedding kept retrieval coherent better than late chunking, at a higher compute cost",
            "grade": "moderate",
            "boundary": "One 2025 comparison of the two techniques with open embedding models on RAG benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Reconstructing Context: Evaluating Advanced Chunking Strategies for Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/879e40ba97ef52e3ab28c5017837e6f1/?utm_source=claude_desktop",
                    "authors": "Carlo Merola et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which design did benchmarks find effective and cheaper?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-31",
            "claim": "Reranking the top BM25 results with a neural model is an effective, budget-friendly design, often better than using the neural model as the first-stage retriever",
            "grade": "strong",
            "boundary": "2021 BEIR, 2023 embedding APIs on English, and 2024 Dutch replication. Reranking costs more compute per query than first-stage retrieval",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Evaluating Embedding APIs for Information Retrieval",
                    "url": "https://consensus.app/papers/details/3b6c42b713605759b78c7aa097529529/?utm_source=claude_desktop",
                    "authors": "Ehsan Kamalloo et al.",
                    "year": 2023
                },
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which design tends to work best here?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-30",
            "claim": "Combining keyword and dense retrieval outperforms either alone, most clearly out of domain and outside English",
            "grade": "strong",
            "boundary": "2021 to 2023 retrievers and commercial embedding APIs. One study found 20.4 percent relative gain over the dense model and 9.54 percent over the keyword model",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 47,
                    "title": "Mr. TyDi: A Multi-lingual Benchmark for Dense Retrieval",
                    "url": "https://consensus.app/papers/details/6b980204ec745981af9c75f4d2056630/?utm_source=claude_desktop",
                    "authors": "Xinyu Crystina Zhang et al.",
                    "year": 2021
                },
                {
                    "n": 51,
                    "title": "Evaluating Embedding APIs for Information Retrieval",
                    "url": "https://consensus.app/papers/details/3b6c42b713605759b78c7aa097529529/?utm_source=claude_desktop",
                    "authors": "Ehsan Kamalloo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which did a 2026 reproduction study favor there?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-55",
            "claim": "The best chunking method depends on the retrieval setting: simple structure-based splitting matches or beats LLM-guided chunking for search across a corpus, while an LLM-guided chunker did best for search inside one long document",
            "grade": "moderate",
            "boundary": "One 2026 reproduction study of published chunkers over 2024 to 2026 embedding models. Contextualized chunking helped corpus search and hurt in-document search",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Beyond Chunk-Then-Embed: A Comprehensive Taxonomy and Evaluation of Document Chunking Strategies for Information Retrieval",
                    "url": "https://consensus.app/papers/details/6399cf228dac538c8639c501cd5dd9bc/?utm_source=claude_desktop",
                    "authors": "Yong Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which did a 90-configuration benchmark support?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-59",
            "claim": "Across 90 chunker and embedding-model pairs, sentence-based splitting with overlap beat other heuristics, and smaller embedding models held steadier across domains than larger ones",
            "grade": "moderate",
            "boundary": "One 2025 benchmark, seven open-source embedding models, seven arXiv domains and 2,520 runs. Retrieval metrics only",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "The Impact of Chunking Strategies on Domain-Specific Information Retrieval in RAG Systems",
                    "url": "https://consensus.app/papers/details/c35a6a94d0fd55c4add19e031122c518/?utm_source=claude_desktop",
                    "authors": "Maximilian Stäbler et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which edits barely changed which source got cited?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-144",
            "claim": "When two retrieved sources compete, topical relevance and list position decide which one a model cites first, and formatting edits have little effect",
            "grade": "moderate",
            "boundary": "One 2026 study of 252,000 trials over six LLMs with counterbalanced source order",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "What Gets Cited: Competitive GEO in AI Answer Engines",
                    "url": "https://consensus.app/papers/details/c5ed7ec84ad85ceca9ca059f8803908c/?utm_source=claude_desktop",
                    "authors": "Rahul Vishwakarma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which effect does the research on retrieval most consistently report?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-01",
            "claim": "Retrieval augmentation improves factual accuracy on knowledge-intensive tasks over the same model without retrieval, from 2020 seq2seq models to 2024 GPT-3.5, GPT-4 and Mixtral",
            "grade": "strong",
            "boundary": "Open-domain QA, knowledge-grounded dialogue, language modeling and medical QA. Gains are measured on benchmarks where the answer is in the corpus",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
                    "url": "https://consensus.app/papers/details/fbc9d8d6f6de501987cc8c3afa034696/?utm_source=claude_desktop",
                    "authors": "Patrick Lewis et al.",
                    "year": 2020
                },
                {
                    "n": 2,
                    "title": "Retrieval Augmentation Reduces Hallucination in Conversation",
                    "url": "https://consensus.app/papers/details/b128b6080c9753608f7ad76eee58acb1/?utm_source=claude_desktop",
                    "authors": "Kurt Shuster et al.",
                    "year": 2021
                },
                {
                    "n": 3,
                    "title": "In-Context Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/b91c543f0b9e58198eba753f83dcfea6/?utm_source=claude_desktop",
                    "authors": "Ori Ram et al.",
                    "year": 2023
                },
                {
                    "n": 4,
                    "title": "Benchmarking Retrieval-Augmented Generation for Medicine",
                    "url": "https://consensus.app/papers/details/85dfac9a043e5c7cbb907c995df2b6ec/?utm_source=claude_desktop",
                    "authors": "Guang-Zhi Xiong et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which factors did a 2025 study highlight?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-92",
            "claim": "For code completion, the order of files in the context and the granularity of what is retrieved change quality, not only the amount",
            "grade": "moderate",
            "boundary": "One 2025 study in the ASE Context Collection Challenge on Python: static-analysis chunks beat whole files by 6 percent and no context by 16 percent",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Beyond More Context: How Granularity and Order Drive Code Completion Quality",
                    "url": "https://consensus.app/papers/details/2769ccda54c75953b5dbc3608236c3f8/?utm_source=claude_desktop",
                    "authors": "Uswat Yusuf et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which family of models handled such queries better?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-96",
            "claim": "Multi-vector embeddings outperform single-vector embeddings on retrieval tasks built to need them, and fine-tuning closes little of the gap",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 studies on state-of-the-art embedding models with LIMIT- and ANDOR-style datasets. Fine-tuning a single-vector model on such data also cost it over 40 percent on MS MARCO",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "On Strengths and Limitations of Single-Vector Embeddings",
                    "url": "https://consensus.app/papers/details/cf16bf18ca555c0ba0ca0505417f09e8/?utm_source=claude_desktop",
                    "authors": "S. Archish et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Retrieval Needs Multivectors: An Exponential Separation",
                    "url": "https://consensus.app/papers/details/6417523f5644593aa58e87dcfb350962/?utm_source=claude_desktop",
                    "authors": "Mihir Agarwal et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-95",
            "claim": "Single-vector embedding failures come only from unrealistic queries, and better training data and larger models remove them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2025 paper names this as the common assumption and shows state-of-the-art models failing simple realistic queries. Serves Search & Ranking. See `-96`",
            "role": "distractor",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "Retrieval Needs Multivectors: An Exponential Separation",
                    "url": "https://consensus.app/papers/details/6417523f5644593aa58e87dcfb350962/?utm_source=claude_desktop",
                    "authors": "Mihir Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which generations of model has retrieval helped there?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-01",
            "claim": "Retrieval augmentation improves factual accuracy on knowledge-intensive tasks over the same model without retrieval, from 2020 seq2seq models to 2024 GPT-3.5, GPT-4 and Mixtral",
            "grade": "strong",
            "boundary": "Open-domain QA, knowledge-grounded dialogue, language modeling and medical QA. Gains are measured on benchmarks where the answer is in the corpus",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
                    "url": "https://consensus.app/papers/details/fbc9d8d6f6de501987cc8c3afa034696/?utm_source=claude_desktop",
                    "authors": "Patrick Lewis et al.",
                    "year": 2020
                },
                {
                    "n": 2,
                    "title": "Retrieval Augmentation Reduces Hallucination in Conversation",
                    "url": "https://consensus.app/papers/details/b128b6080c9753608f7ad76eee58acb1/?utm_source=claude_desktop",
                    "authors": "Kurt Shuster et al.",
                    "year": 2021
                },
                {
                    "n": 3,
                    "title": "In-Context Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/b91c543f0b9e58198eba753f83dcfea6/?utm_source=claude_desktop",
                    "authors": "Ori Ram et al.",
                    "year": 2023
                },
                {
                    "n": 4,
                    "title": "Benchmarking Retrieval-Augmented Generation for Medicine",
                    "url": "https://consensus.app/papers/details/85dfac9a043e5c7cbb907c995df2b6ec/?utm_source=claude_desktop",
                    "authors": "Guang-Zhi Xiong et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which hurt the model's accuracy more?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-10",
            "claim": "Retrieved passages that score high on similarity but do not contain the answer hurt accuracy more than unrelated passages do",
            "grade": "moderate",
            "boundary": "2024 open models. In one study, adding random documents raised accuracy by up to 35 percent, while semantically related distractors misled every model tested",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "The Power of Noise: Redefining Retrieval for RAG Systems",
                    "url": "https://consensus.app/papers/details/d82bc4033e155e9e9a5db69308b01e75/?utm_source=claude_desktop",
                    "authors": "Florin Cuconasu et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "How Easily do Irrelevant Inputs Skew the Responses of Large Language Models?",
                    "url": "https://consensus.app/papers/details/25841d7386b15b43993a9a8defa92717/?utm_source=claude_desktop",
                    "authors": "Siye Wu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which inference-time fix improved accuracy in studies of this problem?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-43",
            "claim": "Positional bias can be reduced at inference time: calibrating attention or permuting the documents across several runs and voting improved long-context accuracy by up to 15 and 24 points",
            "grade": "moderate",
            "boundary": "2024 studies on open models and on GPT-4 and Claude 3 Opus era models. Both cost extra computation",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Found in the Middle: Calibrating Positional Attention Bias Improves Long Context Utilization",
                    "url": "https://consensus.app/papers/details/694c246f6c4750f893e1b08a0ad3f62e/?utm_source=claude_desktop",
                    "authors": "Cheng-Yu Hsieh et al.",
                    "year": 2024
                },
                {
                    "n": 30,
                    "title": "Evaluating Language Model Context Windows: A \"Working Memory\" Test and Inference-time Correction",
                    "url": "https://consensus.app/papers/details/d91aba17bb54541f899e68165284f588/?utm_source=claude_desktop",
                    "authors": "A. Dsouza et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which kind of check fixed many such errors?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-90",
            "claim": "Checking generated code against the repository with static analysis or compiler feedback fixes many project-context errors",
            "grade": "moderate",
            "boundary": "A 2023 study where a 1.1B model guided this way beat text-davinci-003 on compilation in Java, and a 2024 study where compiler feedback improved GPT-3.5-Turbo and Code Llama by over 80 percent on context-dependent Python",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Monitor-Guided Decoding of Code LMs with Static Analysis of Repository Context",
                    "url": "https://consensus.app/papers/details/8e8dd9ea085d5aeda36210cfa9e3868d/?utm_source=claude_desktop",
                    "authors": "Lakshya A Agrawal et al.",
                    "year": 2023
                },
                {
                    "n": 103,
                    "title": "Iterative Refinement of Project-Level Code Context for Precise Code Generation with Compiler Feedback",
                    "url": "https://consensus.app/papers/details/aa86980a2981523aabb550458c55e4f5/?utm_source=claude_desktop",
                    "authors": "Zhangqian Bi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which larger model did it nearly match?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-103",
            "claim": "A small code model trained to use repository context can outperform a far larger model that lacks it",
            "grade": "moderate",
            "boundary": "A 2023 study where a model trained with repository context beat the 73 times larger CodeGen-16B on single-line completion, and a 2023 study where a 1.1B model with static-analysis guidance beat text-davinci-003 on compilation",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "RepoFusion: Training Code Models to Understand Your Repository",
                    "url": "https://consensus.app/papers/details/5a89ddf1ddaa5b7bb25d3663a9f824d9/?utm_source=claude_desktop",
                    "authors": "Disha Shrivastava et al.",
                    "year": 2023
                },
                {
                    "n": 102,
                    "title": "Monitor-Guided Decoding of Code LMs with Static Analysis of Repository Context",
                    "url": "https://consensus.app/papers/details/8e8dd9ea085d5aeda36210cfa9e3868d/?utm_source=claude_desktop",
                    "authors": "Lakshya A Agrawal et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which levers proved most reproducible in 2026 studies?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-144",
            "claim": "When two retrieved sources compete, topical relevance and list position decide which one a model cites first, and formatting edits have little effect",
            "grade": "moderate",
            "boundary": "One 2026 study of 252,000 trials over six LLMs with counterbalanced source order",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "What Gets Cited: Competitive GEO in AI Answer Engines",
                    "url": "https://consensus.app/papers/details/c5ed7ec84ad85ceca9ca059f8803908c/?utm_source=claude_desktop",
                    "authors": "Rahul Vishwakarma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which mattered more there, the budget or chunk size?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-37",
            "claim": "For retrieval-augmented code completion, splitting code by function underperforms other chunking by 3.57 to 5.64 points, and the amount of cross-file context matters more than chunk size",
            "grade": "moderate",
            "boundary": "One controlled 2026 study, 864 settings over four retrievers and five generators. Raising cross-file context fourfold, from 2,048 to 8,192 tokens, added up to 4.2 points",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "How Does Chunking Affect Retrieval-Augmented Code Completion? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/395dfe5b79dd5086ae144c2d01e24818/?utm_source=claude_desktop",
                    "authors": "Xin-Jian Wu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-52",
            "claim": "Functions are the best unit to chunk code into for retrieval",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by one controlled study that calls its result contrary to intuition and notes that practitioner recommendations are inconsistent. See `-37`",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "How Does Chunking Affect Retrieval-Augmented Code Completion? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/395dfe5b79dd5086ae144c2d01e24818/?utm_source=claude_desktop",
                    "authors": "Xin-Jian Wu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which model sizes gained the most from a bigger corpus?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-67",
            "claim": "Enlarging the retrieval corpus can buy as much accuracy as moving to a larger model tier, with diminishing returns, and mid-sized models gain the most",
            "grade": "moderate",
            "boundary": "One 2025 study on open-domain QA across open generator sizes. The gain comes from coverage of answer-bearing passages, not from better use of them",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Less LLM, More Documents: Searching for Improved RAG",
                    "url": "https://consensus.app/papers/details/8c061345f9fa57ab9f7f0f579ee0df87/?utm_source=claude_desktop",
                    "authors": "Jing-Jie Ning et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which order of hallucination rates did a study find?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-05",
            "claim": "Retrieving from a curated source produced fewer hallucinations than retrieving from general web search, and the curated system declined to answer when its source was silent",
            "grade": "moderate",
            "boundary": "One 2025 study on GPT-4 and GPT-3.5 with 62 cancer questions and two clinician reviewers. On the questions that the curated source covers, GPT-4 hallucinated on 0 percent with it and 6 percent with web search, and the chatbots with no retrieval on about 40 percent",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Reducing Hallucinations and Trade-Offs in Responses in Generative AI Chatbots for Cancer Information: Development and Evaluation Study",
                    "url": "https://consensus.app/papers/details/c7cf3ca43b455efa9afea9d1a232ef04/?utm_source=claude_desktop",
                    "authors": "Sota Nishisako et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which overlap setting was generally favored?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-132",
            "claim": "Chunk overlap gives little or no measurable benefit, and it raises indexing cost",
            "grade": "moderate",
            "boundary": "A 2026 end-to-end study with SPLADE retrieval and a Mistral-8B generator, and a 2025 chemistry benchmark across 41 embedding models where low overlap was generally favored",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "A Systematic Analysis of Chunking Strategies for Reliable Question Answering",
                    "url": "https://consensus.app/papers/details/194bc619d6a05d379725abbf560f4abc/?utm_source=claude_desktop",
                    "authors": "Sofia M. Bennani et al.",
                    "year": 2026
                },
                {
                    "n": 155,
                    "title": "Chunk Twice, Embed Once: A Systematic Study of Segmentation and Representation Trade-offs in Chemistry-Aware Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/e4406918899852c7a1f40735204f28c3/?utm_source=claude_desktop",
                    "authors": "Mahmoud Amiri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which part did a study find most worth improving?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-121",
            "claim": "In retrieved API documentation, example code helps a model most, more than descriptions or parameter lists",
            "grade": "moderate",
            "boundary": "A 2026 study on four less-common Python libraries and 1,017 APIs, and a 2026 study where example complexity, readability and correctness decided the gain across five private-library benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "When Retrieval Augmentation Meets API Documentation: Can LLMs Code with Less-Common Libraries?",
                    "url": "https://consensus.app/papers/details/d9a4c10d08a75a23849bdbcc0a389ecb/?utm_source=claude_desktop",
                    "authors": "Jing-Yi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 137,
                    "title": "Example Quality Matters: Multi-Aspects Example Augmentation for Private Library Programming",
                    "url": "https://consensus.app/papers/details/256bde8fd1c45d7587c085cd86536aff/?utm_source=claude_desktop",
                    "authors": "Yuhao Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which part helped code models most when retrieved?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-121",
            "claim": "In retrieved API documentation, example code helps a model most, more than descriptions or parameter lists",
            "grade": "moderate",
            "boundary": "A 2026 study on four less-common Python libraries and 1,017 APIs, and a 2026 study where example complexity, readability and correctness decided the gain across five private-library benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "When Retrieval Augmentation Meets API Documentation: Can LLMs Code with Less-Common Libraries?",
                    "url": "https://consensus.app/papers/details/d9a4c10d08a75a23849bdbcc0a389ecb/?utm_source=claude_desktop",
                    "authors": "Jing-Yi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 137,
                    "title": "Example Quality Matters: Multi-Aspects Example Augmentation for Private Library Programming",
                    "url": "https://consensus.app/papers/details/256bde8fd1c45d7587c085cd86536aff/?utm_source=claude_desktop",
                    "authors": "Yuhao Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which positions do models use most reliably?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-15",
            "claim": "Models use information at the start or end of a long input better than information in the middle",
            "grade": "strong",
            "boundary": "First measured on 2023 models including GPT-3.5-Turbo. Replicated on GPT-4 and Claude 3 Opus in 2024, and in medical retrieval. See `-16` for where it stops holding",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Lost in the Middle: How Language Models Use Long Contexts",
                    "url": "https://consensus.app/papers/details/e1b180f71d3555a5b4b10bfddc86ae63/?utm_source=claude_desktop",
                    "authors": "Nelson F. Liu et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "Evaluating Language Model Context Windows: A \"Working Memory\" Test and Inference-time Correction",
                    "url": "https://consensus.app/papers/details/d91aba17bb54541f899e68165284f588/?utm_source=claude_desktop",
                    "authors": "A. Dsouza et al.",
                    "year": 2024
                },
                {
                    "n": 4,
                    "title": "Benchmarking Retrieval-Augmented Generation for Medicine",
                    "url": "https://consensus.app/papers/details/85dfac9a043e5c7cbb907c995df2b6ec/?utm_source=claude_desktop",
                    "authors": "Guang-Zhi Xiong et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-45",
            "claim": "A model uses its whole advertised context window equally well",
            "grade": "folklore",
            "boundary": "Searched for and contradicted across three benchmarks of 2024 and 2025 models. See `-17`",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "RULER: What's the Real Context Size of Your Long-Context Language Models?",
                    "url": "https://consensus.app/papers/details/9a1fd56577845b48842b1bf528740795/?utm_source=claude_desktop",
                    "authors": "Cheng-Ping Hsieh et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "NoLiMa: Long-Context Evaluation Beyond Literal Matching",
                    "url": "https://consensus.app/papers/details/0f219c1bc4d25d6684cedfae09121171/?utm_source=claude_desktop",
                    "authors": "Ali Modarressi et al.",
                    "year": 2025
                },
                {
                    "n": 35,
                    "title": "Long Context RAG Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/1fb466c3ff745c5092ed4f61279614ae/?utm_source=claude_desktop",
                    "authors": "Quinn Leng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which questions are most sensitive to how you split documents?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-130",
            "claim": "Table-dependent questions drive the largest accuracy gaps between preparation pipelines",
            "grade": "moderate",
            "boundary": "A 2026 study where hierarchical splitting beat basic splitting by 33 points on table questions over 1,706 pages, and a 2026 study where structure-aware table chunking gave the best answers on course documents",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "From PDF to RAG-Ready: Evaluating Document Conversion Frameworks for Domain-Specific Question Answering",
                    "url": "https://consensus.app/papers/details/81f80c44b9ee58e398c9efcf1efec27d/?utm_source=claude_desktop",
                    "authors": "José Guilherme Marques dos Santos et al.",
                    "year": 2026
                },
                {
                    "n": 151,
                    "title": "Structure-Aware Chunking for Complex Tables in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/2e6b0c51ad89597d9691669770cf14d8/?utm_source=claude_desktop",
                    "authors": "Xin-Kuang Koay et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which questions showed the biggest gaps between pipelines?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-130",
            "claim": "Table-dependent questions drive the largest accuracy gaps between preparation pipelines",
            "grade": "moderate",
            "boundary": "A 2026 study where hierarchical splitting beat basic splitting by 33 points on table questions over 1,706 pages, and a 2026 study where structure-aware table chunking gave the best answers on course documents",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "From PDF to RAG-Ready: Evaluating Document Conversion Frameworks for Domain-Specific Question Answering",
                    "url": "https://consensus.app/papers/details/81f80c44b9ee58e398c9efcf1efec27d/?utm_source=claude_desktop",
                    "authors": "José Guilherme Marques dos Santos et al.",
                    "year": 2026
                },
                {
                    "n": 151,
                    "title": "Structure-Aware Chunking for Complex Tables in Retrieval-Augmented Generation Systems",
                    "url": "https://consensus.app/papers/details/2e6b0c51ad89597d9691669770cf14d8/?utm_source=claude_desktop",
                    "authors": "Xin-Kuang Koay et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which representation handled such needs better?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-96",
            "claim": "Multi-vector embeddings outperform single-vector embeddings on retrieval tasks built to need them, and fine-tuning closes little of the gap",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 studies on state-of-the-art embedding models with LIMIT- and ANDOR-style datasets. Fine-tuning a single-vector model on such data also cost it over 40 percent on MS MARCO",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "On Strengths and Limitations of Single-Vector Embeddings",
                    "url": "https://consensus.app/papers/details/cf16bf18ca555c0ba0ca0505417f09e8/?utm_source=claude_desktop",
                    "authors": "S. Archish et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Retrieval Needs Multivectors: An Exponential Separation",
                    "url": "https://consensus.app/papers/details/6417523f5644593aa58e87dcfb350962/?utm_source=claude_desktop",
                    "authors": "Mihir Agarwal et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-95",
            "claim": "Single-vector embedding failures come only from unrealistic queries, and better training data and larger models remove them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2025 paper names this as the common assumption and shows state-of-the-art models failing simple realistic queries. Serves Search & Ranking. See `-96`",
            "role": "distractor",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Theoretical Limitations of Embedding-Based Retrieval",
                    "url": "https://consensus.app/papers/details/b9fd727132af55edad0641e95641c663/?utm_source=claude_desktop",
                    "authors": "Orion Weller et al.",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "Retrieval Needs Multivectors: An Exponential Separation",
                    "url": "https://consensus.app/papers/details/6417523f5644593aa58e87dcfb350962/?utm_source=claude_desktop",
                    "authors": "Mihir Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which restructuring did a medical study find helpful?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-119",
            "claim": "Splitting a long retrieved context into parts, answering over each and then combining the answers reduced lost-in-the-middle errors",
            "grade": "moderate",
            "boundary": "One 2025 study on medical question answering with several LLM backbones and no weight changes",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Leveraging long context in retrieval augmented language models for medical question answering",
                    "url": "https://consensus.app/papers/details/e55016ea68de540294713aeb397c8c4e/?utm_source=claude_desktop",
                    "authors": "Gongbo Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which result has held from 2020 models to GPT-4?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-01",
            "claim": "Retrieval augmentation improves factual accuracy on knowledge-intensive tasks over the same model without retrieval, from 2020 seq2seq models to 2024 GPT-3.5, GPT-4 and Mixtral",
            "grade": "strong",
            "boundary": "Open-domain QA, knowledge-grounded dialogue, language modeling and medical QA. Gains are measured on benchmarks where the answer is in the corpus",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
                    "url": "https://consensus.app/papers/details/fbc9d8d6f6de501987cc8c3afa034696/?utm_source=claude_desktop",
                    "authors": "Patrick Lewis et al.",
                    "year": 2020
                },
                {
                    "n": 2,
                    "title": "Retrieval Augmentation Reduces Hallucination in Conversation",
                    "url": "https://consensus.app/papers/details/b128b6080c9753608f7ad76eee58acb1/?utm_source=claude_desktop",
                    "authors": "Kurt Shuster et al.",
                    "year": 2021
                },
                {
                    "n": 3,
                    "title": "In-Context Retrieval-Augmented Language Models",
                    "url": "https://consensus.app/papers/details/b91c543f0b9e58198eba753f83dcfea6/?utm_source=claude_desktop",
                    "authors": "Ori Ram et al.",
                    "year": 2023
                },
                {
                    "n": 4,
                    "title": "Benchmarking Retrieval-Augmented Generation for Medicine",
                    "url": "https://consensus.app/papers/details/85dfac9a043e5c7cbb907c995df2b6ec/?utm_source=claude_desktop",
                    "authors": "Guang-Zhi Xiong et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which retrieval design did multilingual studies favor?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-30",
            "claim": "Combining keyword and dense retrieval outperforms either alone, most clearly out of domain and outside English",
            "grade": "strong",
            "boundary": "2021 to 2023 retrievers and commercial embedding APIs. One study found 20.4 percent relative gain over the dense model and 9.54 percent over the keyword model",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 47,
                    "title": "Mr. TyDi: A Multi-lingual Benchmark for Dense Retrieval",
                    "url": "https://consensus.app/papers/details/6b980204ec745981af9c75f4d2056630/?utm_source=claude_desktop",
                    "authors": "Xinyu Crystina Zhang et al.",
                    "year": 2021
                },
                {
                    "n": 51,
                    "title": "Evaluating Embedding APIs for Information Retrieval",
                    "url": "https://consensus.app/papers/details/3b6c42b713605759b78c7aa097529529/?utm_source=claude_desktop",
                    "authors": "Ehsan Kamalloo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which retrieval design does the evidence favor for unfamiliar domains?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-30",
            "claim": "Combining keyword and dense retrieval outperforms either alone, most clearly out of domain and outside English",
            "grade": "strong",
            "boundary": "2021 to 2023 retrievers and commercial embedding APIs. One study found 20.4 percent relative gain over the dense model and 9.54 percent over the keyword model",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 47,
                    "title": "Mr. TyDi: A Multi-lingual Benchmark for Dense Retrieval",
                    "url": "https://consensus.app/papers/details/6b980204ec745981af9c75f4d2056630/?utm_source=claude_desktop",
                    "authors": "Xinyu Crystina Zhang et al.",
                    "year": 2021
                },
                {
                    "n": 51,
                    "title": "Evaluating Embedding APIs for Information Retrieval",
                    "url": "https://consensus.app/papers/details/3b6c42b713605759b78c7aa097529529/?utm_source=claude_desktop",
                    "authors": "Ehsan Kamalloo et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-48",
            "claim": "Dense embedding search always beats keyword search",
            "grade": "folklore",
            "boundary": "Searched for and contradicted out of domain and outside English. See `-27` and `-30`",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models",
                    "url": "https://consensus.app/papers/details/cd080751b3f35484b25d10092d717f81/?utm_source=claude_desktop",
                    "authors": "Nandan Thakur et al.",
                    "year": 2021
                },
                {
                    "n": 46,
                    "title": "Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models",
                    "url": "https://consensus.app/papers/details/ae9c8fe47a58523e89751b5ecd4a6ff6/?utm_source=claude_desktop",
                    "authors": "Tao Chen et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which retrieved context beat similar code snippets?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-124",
            "claim": "For project-specific completion, retrieving the project's internal API information beats retrieving similar code",
            "grade": "moderate",
            "boundary": "A 2025 study on CrossCodeEval and a new benchmark free of leaked imports, with 22.72 percent relative gain in exact match, and a 2025 study where similar code added noise",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Enhancing Project-Specific Code Completion by Inferring Internal API Information",
                    "url": "https://consensus.app/papers/details/4975073a857753f4866eed1ec98e19f4/?utm_source=claude_desktop",
                    "authors": "Le Deng et al.",
                    "year": 2025
                },
                {
                    "n": 97,
                    "title": "What to Retrieve for Effective Retrieval-Augmented Code Generation? An Empirical Study and Beyond",
                    "url": "https://consensus.app/papers/details/5818a9bd83ed5fe085fd1959fbf24a10/?utm_source=claude_desktop",
                    "authors": "Wenchao Gu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which retrieved information helped project-specific completion most?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-124",
            "claim": "For project-specific completion, retrieving the project's internal API information beats retrieving similar code",
            "grade": "moderate",
            "boundary": "A 2025 study on CrossCodeEval and a new benchmark free of leaked imports, with 22.72 percent relative gain in exact match, and a 2025 study where similar code added noise",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Enhancing Project-Specific Code Completion by Inferring Internal API Information",
                    "url": "https://consensus.app/papers/details/4975073a857753f4866eed1ec98e19f4/?utm_source=claude_desktop",
                    "authors": "Le Deng et al.",
                    "year": 2025
                },
                {
                    "n": 97,
                    "title": "What to Retrieve for Effective Retrieval-Augmented Code Generation? An Empirical Study and Beyond",
                    "url": "https://consensus.app/papers/details/5818a9bd83ed5fe085fd1959fbf24a10/?utm_source=claude_desktop",
                    "authors": "Wenchao Gu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which setup came out most accurate?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-71",
            "claim": "With a curated guideline corpus, GPT-4 with retrieval answered pre-operative assessment questions more accurately than human clinicians, 96.4 against 86.6 percent",
            "grade": "moderate",
            "boundary": "One 2025 study of ten LLMs including GPT-4o, Gemini, Llama 3 and Claude, 14 scenarios and 3,234 responses. The 96.4 percent is GPT-4 with retrieval over international guidelines, not GPT-4o. A narrow task with a curated source, as in `-05`",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Retrieval augmented generation for 10 large language models and its generalizability in assessing medical fitness",
                    "url": "https://consensus.app/papers/details/48c20515a8b95107a2b5d1cd124bf963/?utm_source=claude_desktop",
                    "authors": "Yu-He Ke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which simple method often worked best in a 2024 comparison?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-81",
            "claim": "Extractive compression, which keeps whole relevant sentences, often beats abstractive summaries and token pruning, and allowed up to 10 times compression with little accuracy loss",
            "grade": "moderate",
            "boundary": "One 2024 standardized comparison on long-context tasks with open models. Gains on summarization tasks were marginal",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Characterizing Prompt Compression Methods for Long Context Inference",
                    "url": "https://consensus.app/papers/details/826f9fc4a5ee5267bd1b6325e741cc7d/?utm_source=claude_desktop",
                    "authors": "Siddharth Jha et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which simple splitter came out ahead?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-59",
            "claim": "Across 90 chunker and embedding-model pairs, sentence-based splitting with overlap beat other heuristics, and smaller embedding models held steadier across domains than larger ones",
            "grade": "moderate",
            "boundary": "One 2025 benchmark, seven open-source embedding models, seven arXiv domains and 2,520 runs. Retrieval metrics only",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "The Impact of Chunking Strategies on Domain-Specific Information Retrieval in RAG Systems",
                    "url": "https://consensus.app/papers/details/c35a6a94d0fd55c4add19e031122c518/?utm_source=claude_desktop",
                    "authors": "Maximilian Stäbler et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which source did its preliminary study find noisy?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-88",
            "claim": "For repository-level code generation, in-file context and API information help, while retrieved similar code often adds noise and cut results by up to 15 percent",
            "grade": "moderate",
            "boundary": "One 2025 study on two benchmarks with 2024 code LLMs. Agrees with `-39`",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "What to Retrieve for Effective Retrieval-Augmented Code Generation? An Empirical Study and Beyond",
                    "url": "https://consensus.app/papers/details/5818a9bd83ed5fe085fd1959fbf24a10/?utm_source=claude_desktop",
                    "authors": "Wenchao Gu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which source of loss did it name?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-98",
            "claim": "Ranking vector search methods by application-level metrics gives a substantially different order than ranking them by recall and latency",
            "grade": "moderate",
            "boundary": "One 2025 benchmark of 13 methods over eight datasets of 1M to 100M vectors, which traces the loss to the embedding, the metric and the data distribution",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Reveal Hidden Pitfalls and Navigate Next Generation of Vector Similarity Search from Task-Centric Views: [Experiments & Analysis]",
                    "url": "https://consensus.app/papers/details/72937ef143e752779a2b5de83f34aa87/?utm_source=claude_desktop",
                    "authors": "Ting-Yang Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which source often hurt results in a 2025 study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-88",
            "claim": "For repository-level code generation, in-file context and API information help, while retrieved similar code often adds noise and cut results by up to 15 percent",
            "grade": "moderate",
            "boundary": "One 2025 study on two benchmarks with 2024 code LLMs. Agrees with `-39`",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "What to Retrieve for Effective Retrieval-Augmented Code Generation? An Empirical Study and Beyond",
                    "url": "https://consensus.app/papers/details/5818a9bd83ed5fe085fd1959fbf24a10/?utm_source=claude_desktop",
                    "authors": "Wenchao Gu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which spend gave larger gains in a 2026 study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-73",
            "claim": "Spending on stronger retrieval generally buys more answer quality than spending on more generation effort, though both show diminishing returns",
            "grade": "moderate",
            "boundary": "2026 studies across three LLM families and four QA benchmarks, and a benchmark with Llama-3-8B, Mistral-7B and Gemma-2-9B where retrieval quality was the main determinant",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "One Size Does Not Fit All! Dynamic Retriever and Generator Selection for RAG",
                    "url": "https://consensus.app/papers/details/9280f0ebb41258c7a438804270aa07a6/?utm_source=claude_desktop",
                    "authors": "Neeraj Anand et al.",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "Comparative evaluation of embedding and generative model combinations in retrieval-augmented generation pipelines",
                    "url": "https://consensus.app/papers/details/cc7309c40355570e8826977b7942e7b5/?utm_source=claude_desktop",
                    "authors": "Mateo Hitl et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which spend usually buys more answer quality?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-73",
            "claim": "Spending on stronger retrieval generally buys more answer quality than spending on more generation effort, though both show diminishing returns",
            "grade": "moderate",
            "boundary": "2026 studies across three LLM families and four QA benchmarks, and a benchmark with Llama-3-8B, Mistral-7B and Gemma-2-9B where retrieval quality was the main determinant",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "One Size Does Not Fit All! Dynamic Retriever and Generator Selection for RAG",
                    "url": "https://consensus.app/papers/details/9280f0ebb41258c7a438804270aa07a6/?utm_source=claude_desktop",
                    "authors": "Neeraj Anand et al.",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "Comparative evaluation of embedding and generative model combinations in retrieval-augmented generation pipelines",
                    "url": "https://consensus.app/papers/details/cc7309c40355570e8826977b7942e7b5/?utm_source=claude_desktop",
                    "authors": "Mateo Hitl et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which stage failed in a case like this?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-138",
            "claim": "Many wrong cited answers are wrong even though the cited sources contain the right evidence",
            "grade": "moderate",
            "boundary": "One 2026 audit of Google AI summaries on 14,175 MS MARCO queries: 32.31 percent incorrect, and 56.16 percent of those errors with supporting evidence in the cited sources",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Answer First, Evidence Second? Uncovering Hidden Risks in Well-Structured AI Search Summaries",
                    "url": "https://consensus.app/papers/details/d82b6cf5635259e8a55a67bfa3b61de3/?utm_source=claude_desktop",
                    "authors": "Jinman Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which study result contradicts that general conclusion?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-118",
            "claim": "For text-to-SQL, a long-context model did not get lost in extra schema, examples and hints, and the added context raised accuracy",
            "grade": "moderate",
            "boundary": "One 2025 study on Gemini 1.5 Pro across several benchmarks, with a latency cost. A task where the extra context is all relevant, unlike `-19`",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Is Long Context All You Need? Leveraging LLM's Extended Context for NL2SQL",
                    "url": "https://consensus.app/papers/details/3929ff1469df585cb7937cab602c077c/?utm_source=claude_desktop",
                    "authors": "Yeounoh Chung et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which technique generalized to such errors in a 2023 study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-90",
            "claim": "Checking generated code against the repository with static analysis or compiler feedback fixes many project-context errors",
            "grade": "moderate",
            "boundary": "A 2023 study where a 1.1B model guided this way beat text-davinci-003 on compilation in Java, and a 2024 study where compiler feedback improved GPT-3.5-Turbo and Code Llama by over 80 percent on context-dependent Python",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Monitor-Guided Decoding of Code LMs with Static Analysis of Repository Context",
                    "url": "https://consensus.app/papers/details/8e8dd9ea085d5aeda36210cfa9e3868d/?utm_source=claude_desktop",
                    "authors": "Lakshya A Agrawal et al.",
                    "year": 2023
                },
                {
                    "n": 103,
                    "title": "Iterative Refinement of Project-Level Code Context for Precise Code Generation with Compiler Feedback",
                    "url": "https://consensus.app/papers/details/aa86980a2981523aabb550458c55e4f5/?utm_source=claude_desktop",
                    "authors": "Zhangqian Bi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which wins for repository-level code generation?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-89",
            "claim": "Context that follows code structure, such as types, call chains and dependencies, beats similarity-only retrieval for repository-level code generation",
            "grade": "strong",
            "boundary": "Four independent 2024 to 2026 studies on Java, Rust and Python benchmarks with code and general models up to DeepSeek-V3. Each study proposes its own method, so the gain varies from 14 to 60 percent relative",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "CatCoder: Repository-Level Code Generation with Relevant Code and Type Context",
                    "url": "https://consensus.app/papers/details/758e88978c4b528cb2d14890620370b8/?utm_source=claude_desktop",
                    "authors": "Zhi-Yuan Pan et al.",
                    "year": 2024
                },
                {
                    "n": 99,
                    "title": "RepoScope: Leveraging Call Chain-Aware Multi-View Context for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/a02ffad3948f5d3889a7bc490a4a6aef/?utm_source=claude_desktop",
                    "authors": "Yang Liu et al.",
                    "year": 2025
                },
                {
                    "n": 100,
                    "title": "Effective and Efficient Context Retrieval via Partial Dependency Graph for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/1548045089995c4099a3309986ced73a/?utm_source=claude_desktop",
                    "authors": "Zhong-Xin Liu et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "GRACE: Graph-Guided Repository-Aware Code Completion through Hierarchical Code Fusion",
                    "url": "https://consensus.app/papers/details/2536258e8ff3526f848366b292cf5050/?utm_source=claude_desktop",
                    "authors": "Xing-Liang Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why are these passages especially harmful?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-10",
            "claim": "Retrieved passages that score high on similarity but do not contain the answer hurt accuracy more than unrelated passages do",
            "grade": "moderate",
            "boundary": "2024 open models. In one study, adding random documents raised accuracy by up to 35 percent, while semantically related distractors misled every model tested",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "The Power of Noise: Redefining Retrieval for RAG Systems",
                    "url": "https://consensus.app/papers/details/d82bc4033e155e9e9a5db69308b01e75/?utm_source=claude_desktop",
                    "authors": "Florin Cuconasu et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "How Easily do Irrelevant Inputs Skew the Responses of Large Language Models?",
                    "url": "https://consensus.app/papers/details/25841d7386b15b43993a9a8defa92717/?utm_source=claude_desktop",
                    "authors": "Siye Wu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why can position findings from the tests mislead?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-80",
            "claim": "Retrieval pipelines routinely put highly distracting passages in the top ranks: over 60 percent of queries had at least one in the top 10",
            "grade": "moderate",
            "boundary": "A 2025 study on three benchmarks with current retrievers, and a 2025 expert evaluation on GPT-4o where only 22 percent of top-16 passages were relevant",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Do RAG Systems Really Suffer From Positional Bias?",
                    "url": "https://consensus.app/papers/details/154ecc3863d552c6a0a68284e3b4e90b/?utm_source=claude_desktop",
                    "authors": "Florin Cuconasu et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "Rethinking Retrieval-Augmented Generation for Medicine: A Large-Scale, Systematic Expert Evaluation and Practical Insights",
                    "url": "https://consensus.app/papers/details/827e8b3e9304511593e918d03bcff310/?utm_source=claude_desktop",
                    "authors": "Hyunjae Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why can the benchmark ranking mislead you?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-99",
            "claim": "HNSW recall against exact search depends on the data's intrinsic dimensionality and on insertion order, shifting by up to 12 points and reordering model rankings by up to three places",
            "grade": "moderate",
            "boundary": "One 2024 study using the default parameters of popular vector databases, with retrieval benchmarks, popular embedding models and CLIP image data",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The Impacts of Data, Ordering, and Intrinsic Dimensionality on Recall in Hierarchical Navigable Small Worlds",
                    "url": "https://consensus.app/papers/details/144db78cf3b45b0eb68708372b8430cb/?utm_source=claude_desktop",
                    "authors": "Owen Pendrigh Elliott et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why can they still differ in your application?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-98",
            "claim": "Ranking vector search methods by application-level metrics gives a substantially different order than ranking them by recall and latency",
            "grade": "moderate",
            "boundary": "One 2025 benchmark of 13 methods over eight datasets of 1M to 100M vectors, which traces the loss to the embedding, the metric and the data distribution",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Reveal Hidden Pitfalls and Navigate Next Generation of Vector Similarity Search from Task-Centric Views: [Experiments & Analysis]",
                    "url": "https://consensus.app/papers/details/72937ef143e752779a2b5de83f34aa87/?utm_source=claude_desktop",
                    "authors": "Ting-Yang Chen et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-97",
            "claim": "The recall-latency ranking of a vector search benchmark tells you which method will serve your application best",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by a 2025 benchmark that re-ranks 13 methods by application metrics and names the disconnect as misleading practice. Serves Search & Ranking. See `-98`",
            "role": "distractor",
            "sources": [
                {
                    "n": 117,
                    "title": "Reveal Hidden Pitfalls and Navigate Next Generation of Vector Similarity Search from Task-Centric Views: [Experiments & Analysis]",
                    "url": "https://consensus.app/papers/details/72937ef143e752779a2b5de83f34aa87/?utm_source=claude_desktop",
                    "authors": "Ting-Yang Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why did a 2025 systematic review not run one?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-41",
            "claim": "Retrieval augmentation research mostly scores answers by word overlap, and its results are too heterogeneous for a meta-analysis",
            "grade": "moderate",
            "boundary": "A 2025 systematic review of 128 studies from 2020 to 2025. A statement about the evidence base, not about any model",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "A Systematic Literature Review of Retrieval-Augmented Generation: Techniques, Metrics, and Challenges",
                    "url": "https://consensus.app/papers/details/497383253aa85076a0cb56e7b00d0a03/?utm_source=claude_desktop",
                    "authors": "Andrew Brown et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why did a 2026 redundancy study use such a set?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-125",
            "claim": "Duplicate or paraphrased retrieved documents do not improve answers, while documents of diverse genres improved correctness by 17 to 47 percent",
            "grade": "moderate",
            "boundary": "One 2026 controlled study on a fictional QA set that the generator cannot answer from memory",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "How retriever redundancy and diversity impact RAG effectiveness",
                    "url": "https://consensus.app/papers/details/78ebbcef7ef254019a789a4ea62f01b1/?utm_source=claude_desktop",
                    "authors": "Jonathan J. Ross et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did dense retrieval win in that study?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-28",
            "claim": "Trained on in-domain questions, a dense retriever beat BM25 by 9 to 19 points in top-20 passage accuracy",
            "grade": "moderate",
            "boundary": "2020 BERT-based dual encoder on open-domain QA. The gain is in-domain, which is the boundary `-27` sets",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Dense Passage Retrieval for Open-Domain Question Answering",
                    "url": "https://consensus.app/papers/details/b4c663fbcb6c5e69b21f4f2d6911f49d/?utm_source=claude_desktop",
                    "authors": "Vladimir Karpukhin et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Why did position bias matter little in such pipelines?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-84",
            "claim": "In real retrieval pipelines, reordering passages to suit the model's position bias did no better than random shuffling, because distracting passages also sit at the favored ranks",
            "grade": "moderate",
            "boundary": "A 2025 study on three benchmarks, and a 2026 reproduction finding that idealized position results do not always transfer to retriever-fed pipelines on current LLMs. The boundary on `-15` and `-43`",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Do RAG Systems Really Suffer From Positional Bias?",
                    "url": "https://consensus.app/papers/details/154ecc3863d552c6a0a68284e3b4e90b/?utm_source=claude_desktop",
                    "authors": "Florin Cuconasu et al.",
                    "year": 2025
                },
                {
                    "n": 107,
                    "title": "Lost in the Evidence? Reproducing Document Position and Context Size Effects in RAG",
                    "url": "https://consensus.app/papers/details/cffe324c0bf75a1086ca3b2165af87a0/?utm_source=claude_desktop",
                    "authors": "Jorge Gabín et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-110",
            "claim": "Lost in the middle is the main problem to fix in a production retrieval pipeline",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2025 study names the effect as prominent in controlled settings and finds it marginal in real pipelines. Serves Long Context & Placement. See `-84`",
            "role": "distractor",
            "sources": [
                {
                    "n": 106,
                    "title": "Do RAG Systems Really Suffer From Positional Bias?",
                    "url": "https://consensus.app/papers/details/154ecc3863d552c6a0a68284e3b4e90b/?utm_source=claude_desktop",
                    "authors": "Florin Cuconasu et al.",
                    "year": 2025
                },
                {
                    "n": 107,
                    "title": "Lost in the Evidence? Reproducing Document Position and Context Size Effects in RAG",
                    "url": "https://consensus.app/papers/details/cffe324c0bf75a1086ca3b2165af87a0/?utm_source=claude_desktop",
                    "authors": "Jorge Gabín et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why do the reported gains vary so widely?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-89",
            "claim": "Context that follows code structure, such as types, call chains and dependencies, beats similarity-only retrieval for repository-level code generation",
            "grade": "strong",
            "boundary": "Four independent 2024 to 2026 studies on Java, Rust and Python benchmarks with code and general models up to DeepSeek-V3. Each study proposes its own method, so the gain varies from 14 to 60 percent relative",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "CatCoder: Repository-Level Code Generation with Relevant Code and Type Context",
                    "url": "https://consensus.app/papers/details/758e88978c4b528cb2d14890620370b8/?utm_source=claude_desktop",
                    "authors": "Zhi-Yuan Pan et al.",
                    "year": 2024
                },
                {
                    "n": 99,
                    "title": "RepoScope: Leveraging Call Chain-Aware Multi-View Context for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/a02ffad3948f5d3889a7bc490a4a6aef/?utm_source=claude_desktop",
                    "authors": "Yang Liu et al.",
                    "year": 2025
                },
                {
                    "n": 100,
                    "title": "Effective and Efficient Context Retrieval via Partial Dependency Graph for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/1548045089995c4099a3309986ced73a/?utm_source=claude_desktop",
                    "authors": "Zhong-Xin Liu et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "GRACE: Graph-Guided Repository-Aware Code Completion through Hierarchical Code Fusion",
                    "url": "https://consensus.app/papers/details/2536258e8ff3526f848366b292cf5050/?utm_source=claude_desktop",
                    "authors": "Xing-Liang Wang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-112",
            "claim": "The most similar code in the repository is the best context for generating new code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: retrieved similar code degraded results by up to 15 percent, and structure-following context beat similarity-only retrieval. Serves Code & Repository Context. See `-88` and `-89`",
            "role": "distractor",
            "sources": [
                {
                    "n": 97,
                    "title": "What to Retrieve for Effective Retrieval-Augmented Code Generation? An Empirical Study and Beyond",
                    "url": "https://consensus.app/papers/details/5818a9bd83ed5fe085fd1959fbf24a10/?utm_source=claude_desktop",
                    "authors": "Wenchao Gu et al.",
                    "year": 2025
                },
                {
                    "n": 98,
                    "title": "CatCoder: Repository-Level Code Generation with Relevant Code and Type Context",
                    "url": "https://consensus.app/papers/details/758e88978c4b528cb2d14890620370b8/?utm_source=claude_desktop",
                    "authors": "Zhi-Yuan Pan et al.",
                    "year": 2024
                },
                {
                    "n": 99,
                    "title": "RepoScope: Leveraging Call Chain-Aware Multi-View Context for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/a02ffad3948f5d3889a7bc490a4a6aef/?utm_source=claude_desktop",
                    "authors": "Yang Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does that miss many needed APIs?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-124",
            "claim": "For project-specific completion, retrieving the project's internal API information beats retrieving similar code",
            "grade": "moderate",
            "boundary": "A 2025 study on CrossCodeEval and a new benchmark free of leaked imports, with 22.72 percent relative gain in exact match, and a 2025 study where similar code added noise",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Enhancing Project-Specific Code Completion by Inferring Internal API Information",
                    "url": "https://consensus.app/papers/details/4975073a857753f4866eed1ec98e19f4/?utm_source=claude_desktop",
                    "authors": "Le Deng et al.",
                    "year": 2025
                },
                {
                    "n": 97,
                    "title": "What to Retrieve for Effective Retrieval-Augmented Code Generation? An Empirical Study and Beyond",
                    "url": "https://consensus.app/papers/details/5818a9bd83ed5fe085fd1959fbf24a10/?utm_source=claude_desktop",
                    "authors": "Wenchao Gu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does that not settle it for smaller models?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-29",
            "claim": "Newer general-purpose embedding models can beat BM25 zero-shot, but in a 2024 Dutch benchmark only the larger dense models did",
            "grade": "moderate",
            "boundary": "E5 in 2022 was the first unsupervised model to beat BM25 on BEIR. Smaller multilingual models in 2024 still did not",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Text Embeddings by Weakly-Supervised Contrastive Pre-training",
                    "url": "https://consensus.app/papers/details/deeba8f4a0e651f48b8283eff2aa44eb/?utm_source=claude_desktop",
                    "authors": "Liang Wang et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "BEIR-NL: Zero-shot Information Retrieval Benchmark for the Dutch Language",
                    "url": "https://consensus.app/papers/details/4a7088beede25a5d85e9ad7e1d59739f/?utm_source=claude_desktop",
                    "authors": "Nikolay Banar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why does the baseline decide the verdict?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-57",
            "claim": "Semantic chunking does not deliver gains consistent enough to justify its extra computation over fixed-size token chunking",
            "grade": "strong",
            "boundary": "2024 to 2026 studies on document, evidence and answer tasks with 2024 to 2026 embedding models and Llama-era generators. The comparison is with token windows, not character windows, which is why `-53` stays contested",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Is Semantic Chunking Worth the Computational Cost?",
                    "url": "https://consensus.app/papers/details/8a1da9c1f10a5fbca780d984cbacda64/?utm_source=claude_desktop",
                    "authors": "Renyi Qu et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                },
                {
                    "n": 63,
                    "title": "Evaluating Chunking Strategies for Retrieval-Augmented Generation on Academic Texts",
                    "url": "https://consensus.app/papers/details/1f0d7db3da115816869a9a8c2f58bf69/?utm_source=claude_desktop",
                    "authors": "Valentin J. J. Kreileder et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "Beyond Chunk-Then-Embed: A Comprehensive Taxonomy and Evaluation of Document Chunking Strategies for Information Retrieval",
                    "url": "https://consensus.app/papers/details/6399cf228dac538c8639c501cd5dd9bc/?utm_source=claude_desktop",
                    "authors": "Yong Zhou et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-111",
            "claim": "Semantic chunking is always worth its extra computation",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2024 study names the assumption and finds no consistent gain to justify the cost. Serves Chunking & Document Preparation. See `-57`",
            "role": "distractor",
            "sources": [
                {
                    "n": 76,
                    "title": "Is Semantic Chunking Worth the Computational Cost?",
                    "url": "https://consensus.app/papers/details/8a1da9c1f10a5fbca780d984cbacda64/?utm_source=claude_desktop",
                    "authors": "Renyi Qu et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "A Comparative Study of Chunking Strategies for Retrieval-augmented Generation",
                    "url": "https://consensus.app/papers/details/39ca34a843a056a69ee03b1937109090/?utm_source=claude_desktop",
                    "authors": "D. Yuvzhenko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why does the function alone rarely suffice?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-104",
            "claim": "Repository-level bugs are much harder to fix from the buggy function alone, and precise repository context raised repair by up to 160 percent",
            "grade": "moderate",
            "boundary": "One 2024 study on 124 repository-level bugs. GPT-3.5 repaired 22.58 percent from function context, and three mainstream LLMs gained with precise context extraction",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "When Large Language Models Confront Repository-Level Automatic Program Repair: How Well They Done?",
                    "url": "https://consensus.app/papers/details/4424e99f5aff57eda138e47408c5c457/?utm_source=claude_desktop",
                    "authors": "Yu-Xiao Chen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why include the shuffled-heading condition?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-133",
            "claim": "Structure-aligned chunks with real heading paths beat contextualized fixed windows and a shuffled-heading placebo, though the effects are small",
            "grade": "moderate",
            "boundary": "One 2026 preregistered ablation on Wikipedia and QASPER. Naive two-stage hierarchical retrieval hurt",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Does Document Structure Help Dense Retrieval? A Placebo-Controlled Ablation of Four Mechanisms Across Two Corpora",
                    "url": "https://consensus.app/papers/details/d5c7df8df5fc5c4ea77cdb6cf26ea268/?utm_source=claude_desktop",
                    "authors": "Andrey Kuehlkamp et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is a plain embedding search risky here?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-33",
            "claim": "Text embeddings are largely blind to negation: a sentence and its negation often score as near-identical",
            "grade": "strong",
            "boundary": "Three independent studies, on 2019 biomedical embeddings, 2025 universal text embeddings including LLM-based ones, and 2026 dual encoders",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Semantic Adapter for Universal Text Embeddings: Diagnosing and Mitigating Negation Blindness to Enhance Universality",
                    "url": "https://consensus.app/papers/details/93074ad817da5ea9a66a28560931bd85/?utm_source=claude_desktop",
                    "authors": "Hong-Liu Cao",
                    "year": 2025
                },
                {
                    "n": 55,
                    "title": "Neural sentence embedding models for semantic similarity estimation in the biomedical domain",
                    "url": "https://consensus.app/papers/details/200526d4a3c154ddb9e86601672bc983/?utm_source=claude_desktop",
                    "authors": "Kathrin Blagec et al.",
                    "year": 2019
                },
                {
                    "n": 56,
                    "title": "Training for Compositional Sensitivity Reduces Dense Retrieval Generalization",
                    "url": "https://consensus.app/papers/details/5f696816e98857d7bb9e51a32796c5f1/?utm_source=claude_desktop",
                    "authors": "Radoslav Ralev et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Without comprehensive docs, how much generated code ran?": [
        {
            "area": "context_retrieval",
            "claimId": "context_retrieval-123",
            "claim": "When retrieved documentation describes an API change, models often keep the outdated usage they learned in training",
            "grade": "moderate",
            "boundary": "One 2026 study of 270 real API updates across eight Python libraries and 11 models: 42.55 percent of code ran without full documentation and 66.36 percent with structured documentation",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "When LLMs Lag Behind: Knowledge Conflicts from Evolving APIs in Code Generation",
                    "url": "https://consensus.app/papers/details/d63862dbf7d35ae1826c3bfa61a37a01/?utm_source=claude_desktop",
                    "authors": "Ahmed Nusayer Ashik et al.",
                    "year": 2026
                }
            ]
        }
    ],
};
