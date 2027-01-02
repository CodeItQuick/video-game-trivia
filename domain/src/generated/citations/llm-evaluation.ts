// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: llm_evaluation

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "About how many of next week's 50 problems should you expect it to solve?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-90",
            "claim": "Models pass more of the problems released before their training cutoff than after it, but how the questions are built can create or remove that drop",
            "grade": "moderate",
            "boundary": "GPT models on Codeforces and Project Euler, 2023. LiveCodeBench problems from May 2023 to May 2024. An LLM rewrite of the same LiveCodeBench problems removed the post-cutoff pattern, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "Data Contamination Through the Lens of Time",
                    "url": "https://consensus.app/papers/details/41d28621074b5e9890d28420b7714124/?utm_source=claude_desktop",
                    "authors": "Manley Roberts et al.",
                    "year": 2023
                },
                {
                    "n": 137,
                    "title": "LiveCodeBench: Holistic and Contamination Free Evaluation of Large Language Models for Code",
                    "url": "https://consensus.app/papers/details/5b6cabcc2a3952e7aa63552eba206229/?utm_source=claude_desktop",
                    "authors": "Naman Jain et al.",
                    "year": 2024
                },
                {
                    "n": 138,
                    "title": "Test of Time: Rethinking Temporal Signal of Benchmark Contamination",
                    "url": "https://consensus.app/papers/details/16cba0afc3c55b7ea9f83f8c90dd6080/?utm_source=claude_desktop",
                    "authors": "Terry Jingchen Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "About what share of your bot's replies is really good?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-17",
            "claim": "Statistics run on raw judge scores inflate false positives, the risk peaks when human-judge agreement looks almost perfect, and a small human-labeled calibration set corrects the bias",
            "grade": "moderate",
            "boundary": "Monte Carlo simulation plus a real judge, 2026. A plug-in correction from judge sensitivity and specificity, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "How to Run Statistics over LLM Judges and Trust the Results: Calibrated Inference for Small-Sample AI Evaluation with evalstats",
                    "url": "https://consensus.app/papers/details/f02e238d31e25c01b9ede08d76cb8c17/?utm_source=claude_desktop",
                    "authors": "Ian Arawjo",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "How to Correctly Report LLM-as-a-Judge Evaluations",
                    "url": "https://consensus.app/papers/details/2c683f358b3e5a22b9826c33eab6cebd/?utm_source=claude_desktop",
                    "authors": "Chung-Pa Lee et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "At most, how many of the 30 wrong replies could the new pages fix?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-111",
            "claim": "An aggregate score hides why a model fails: charting failure sources across 35 datasets and 83 models found error types, such as omitted details and misread questions, that task scores do not show",
            "grade": "moderate",
            "boundary": "ErrorMap and ErrorAtlas, 2026. A unified code-error taxonomy showed failure severity shifting where pass@k stayed level, on 2026 models with and without thinking modes",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "ErrorMap and ErrorAtlas: Charting the Failure Landscape of Large Language Models",
                    "url": "https://consensus.app/papers/details/dfb7ef9039c25c138d85ae2afaf1b88a/?utm_source=claude_desktop",
                    "authors": "Shir Ashury-Tahan et al.",
                    "year": 2026
                },
                {
                    "n": 172,
                    "title": "How LLMs Fail in Code Generation: A Cross-Benchmark and Unified Fine-Grained Error Taxonomy",
                    "url": "https://consensus.app/papers/details/8526c871eca1573f80815308bd76cde6/?utm_source=claude_desktop",
                    "authors": "Yu-Jun Lu",
                    "year": 2026
                }
            ]
        }
    ],
    "Can you now say that model A writes better replies?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-61",
            "claim": "Crowdsourced arena votes agree well with expert raters on the same comparisons",
            "grade": "moderate",
            "boundary": "Over 240,000 votes on 2024 models. Crowd and expert preferences on 2023 models agreed at the level of inter-human agreement",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference",
                    "url": "https://consensus.app/papers/details/8942bc52c8915f53a9808a35b01d00f3/?utm_source=claude_desktop",
                    "authors": "Wei-Lin Chiang et al.",
                    "year": 2024
                },
                {
                    "n": 1,
                    "title": "Judging LLM-as-a-judge with MT-Bench and Chatbot Arena",
                    "url": "https://consensus.app/papers/details/ed80596b4bf35f5a96257cc63c9825b2/?utm_source=claude_desktop",
                    "authors": "Lian-Min Zheng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Does the paper show that your trip planner's model will fail?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-122",
            "claim": "Most published evaluations test models already behind the frontier at the time they ran, and the gap is growing",
            "grade": "moderate",
            "boundary": "18,574 evaluated-model records from 2022 to 2026, ranked on an aggregate capability index",
            "role": "key",
            "sources": [
                {
                    "n": 191,
                    "title": "Frontier Lag: A Bibliometric Audit of Capability Misrepresentation in Academic AI Evaluation",
                    "url": "https://consensus.app/papers/details/2b9202f3828156fbb5ff38d181b03f32/?utm_source=claude_desktop",
                    "authors": "David Gringras et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "For which job would it matter most which of the two models you use?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-126",
            "claim": "Making judges agree more with each other does not bring them closer to human ratings",
            "grade": "moderate",
            "boundary": "Rubric clarification raised agreement among five judges from three providers on SummEval with no change in agreement with experts, 2026. Sample-level agreement fell well below model-level agreement, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 196,
                    "title": "Agreement Without Alignment: Label-Free Rubric Clarification Increases LLM-Judge Consensus but Not Agreement with Humans",
                    "url": "https://consensus.app/papers/details/dce9da32621851f4aa97836f04ca60a0/?utm_source=claude_desktop",
                    "authors": "Sangdo Han et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "For which of the shop bot's jobs is the word-counting script a fair grader?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-106",
            "claim": "Lexical overlap metrics such as BLEU and ROUGE correlate poorly with human judgment on open-ended generation",
            "grade": "strong",
            "boundary": "GPT-4-based G-Eval against BLEU and ROUGE on summarization and dialogue, 2023. BLEURT on WMT, 2020. 37 clinical-note studies, 2025. ROUGE-L tracked humans well on short English answers and failed on free-form and cross-lingual tasks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment",
                    "url": "https://consensus.app/papers/details/88a4f4e8050459ac81e3ee873691ad81/?utm_source=claude_desktop",
                    "authors": "Yang Liu et al.",
                    "year": 2023
                },
                {
                    "n": 163,
                    "title": "BLEURT: Learning Robust Metrics for Text Generation",
                    "url": "https://consensus.app/papers/details/bc3a2a8fcbd95529b809c8e91057762b/?utm_source=claude_desktop",
                    "authors": "T. Sellam et al.",
                    "year": 2020
                },
                {
                    "n": 164,
                    "title": "Measuring the Quality of AI-Generated Clinical Notes: A Systematic Review and Experimental Benchmark of Evaluation Methods",
                    "url": "https://consensus.app/papers/details/1fc0bd65103650aba4fd99d542e68fcc/?utm_source=claude_desktop",
                    "authors": "Alexandra Dahlberg et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "How Reliable Are Automatic Evaluation Methods for Instruction-Tuned LLMs?",
                    "url": "https://consensus.app/papers/details/0c8be223f482533a951d67331575d9a5/?utm_source=claude_desktop",
                    "authors": "Ehsan Doostmohammadi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "For which of the two models can you be sure that it hasn't read your news test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-91",
            "claim": "A benchmark built only from text published after the training cutoff shows little memorization compared with older benchmarks",
            "grade": "moderate",
            "boundary": "LatestEval reading comprehension, 2023. LiveBench with monthly updates, where top 2024 models scored below 70 percent",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "LatestEval: Addressing Data Contamination in Language Model Evaluation through Dynamic and Time-Sensitive Test Construction",
                    "url": "https://consensus.app/papers/details/cf102b25c4ad5c43b051216445548b6f/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                },
                {
                    "n": 140,
                    "title": "LiveBench: A Challenging, Contamination-Limited LLM Benchmark",
                    "url": "https://consensus.app/papers/details/7df4b3e717c55c0d88652602458ed098/?utm_source=claude_desktop",
                    "authors": "Colin White et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "For which project do the common sense scores tell you the most?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-37",
            "claim": "General benchmark scores predict downstream performance only for a narrow set of tasks",
            "grade": "moderate",
            "boundary": "23 models from six families, four commonsense benchmarks and eight downstream tasks, with leave-one-family-out validation, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Benchmarking the Benchmarks: Testing the Predictive Validity of Commonsense Benchmarks",
                    "url": "https://consensus.app/papers/details/5bb98f5f0fe7581e91781731ec2e67ec/?utm_source=claude_desktop",
                    "authors": "I. Gevers et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-45",
            "claim": "A higher leaderboard rank means a better model for your task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Rankings are documented as taken at face value, and they move with answer-choice order and predict downstream work for few tasks",
            "role": "distractor",
            "sources": [
                {
                    "n": 52,
                    "title": "When Benchmarks are Targets: Revealing the Sensitivity of Large Language Model Leaderboards",
                    "url": "https://consensus.app/papers/details/4f0588216ffc5aa5b198666646912534/?utm_source=claude_desktop",
                    "authors": "Norah A. Alzahrani et al.",
                    "year": 2024
                },
                {
                    "n": 54,
                    "title": "Benchmarking the Benchmarks: Testing the Predictive Validity of Commonsense Benchmarks",
                    "url": "https://consensus.app/papers/details/5bb98f5f0fe7581e91781731ec2e67ec/?utm_source=claude_desktop",
                    "authors": "I. Gevers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can 500 votes matter among 1.7 million?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-58",
            "claim": "A small share of bad votes can move an open preference leaderboard: 10 percent of poor-quality votes moved a model up to 5 places",
            "grade": "strong",
            "boundary": "Chatbot Arena-style data, 2024. About a thousand targeted votes changed rankings in an offline Arena, 2025. Hundreds of rigged votes among 1.7 million historical votes raised a target model, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Challenges in Trustworthy Human Evaluation of Chatbots",
                    "url": "https://consensus.app/papers/details/8a743e41dee05b7d96b7eef84bf9443c/?utm_source=claude_desktop",
                    "authors": "Wen-Ting Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 84,
                    "title": "Exploring and Mitigating Adversarial Manipulation of Voting-Based Leaderboards",
                    "url": "https://consensus.app/papers/details/8ec4ac6323bd5d1cb89f1e0e2fb693dc/?utm_source=claude_desktop",
                    "authors": "Yangsibo Huang et al.",
                    "year": 2025
                },
                {
                    "n": 85,
                    "title": "Improving Your Model Ranking on Chatbot Arena by Vote Rigging",
                    "url": "https://consensus.app/papers/details/5afc29dfbd195dfcb1529762ebb8e817/?utm_source=claude_desktop",
                    "authors": "Rui Min et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How can model A be first overall without leading any kind?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-62",
            "claim": "Model rankings change across prompt slices, so one averaged leaderboard hides which model is best for a kind of prompt",
            "grade": "moderate",
            "boundary": "Prompt-level leaderboards from Chatbot Arena data, 2025. LMArena slices, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Prompt-to-Leaderboard",
                    "url": "https://consensus.app/papers/details/3dfe61ed98095518baf1c6f2c3635031/?utm_source=claude_desktop",
                    "authors": "Evan Frick et al.",
                    "year": 2025
                },
                {
                    "n": 60,
                    "title": "Who Defines “Best”? Towards Interactive, User-Defined Evaluation of LLM Leaderboards",
                    "url": "https://consensus.app/papers/details/d890c5d4629f50018e9397c9f832a229/?utm_source=claude_desktop",
                    "authors": "Mi-Gyeong Jung et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can model A favour itself without any names?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-66",
            "claim": "Judges can recognize their own outputs, and the strength of that self-recognition tracks the strength of their self-preference",
            "grade": "moderate",
            "boundary": "GPT-4 and Llama 2 out of the box and after fine-tuning, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "LLM Evaluators Recognize and Favor Their Own Generations",
                    "url": "https://consensus.app/papers/details/e67f9460e0215b08b88e26316a09ec27/?utm_source=claude_desktop",
                    "authors": "Arjun Panickssery et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How can one model get both 64% and 71%?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-35",
            "claim": "Small benchmark perturbations, such as a change of answer-choice order or answer-selection method, move a model up to 8 places on an MMLU leaderboard",
            "grade": "moderate",
            "boundary": "2024 open models. Shuffling the answer contents lowered MMLU accuracy for every 2024 model tested, unequally. Prompt wording sensitivity is owned by `prompting`, see the header",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "When Benchmarks are Targets: Revealing the Sensitivity of Large Language Model Leaderboards",
                    "url": "https://consensus.app/papers/details/4f0588216ffc5aa5b198666646912534/?utm_source=claude_desktop",
                    "authors": "Norah A. Alzahrani et al.",
                    "year": 2024
                },
                {
                    "n": 170,
                    "title": "Changing Answer Order Can Decrease MMLU Accuracy",
                    "url": "https://consensus.app/papers/details/62c9b6ce8a325938936e79849cc3a704/?utm_source=claude_desktop",
                    "authors": "Vipul Gupta et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How can the 'forgot my login code' chats affect the test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-119",
            "claim": "Soft contamination by semantic duplicates is widespread in real training corpora, and training on those duplicates lifts scores even on held-out items from the same benchmark",
            "grade": "moderate",
            "boundary": "Semantic duplicates for 78 percent of CodeForces problems in the Olmo3 corpus, 2026. 8 to 18 percent of HumanEval in RedPajama and StarCoder data, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "Soft Contamination Means Benchmarks Test Shallow Generalization",
                    "url": "https://consensus.app/papers/details/b9a0e8d4f3da5167aa4f258ddd584ac1/?utm_source=claude_desktop",
                    "authors": "Ari Spiesberger et al.",
                    "year": 2026
                },
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-44",
            "claim": "An n-gram overlap check is enough to decontaminate a benchmark",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. It is documented as the usual decontamination method, and paraphrase and translation both evade it",
            "role": "distractor",
            "sources": [
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Data Contamination Can Cross Language Barriers",
                    "url": "https://consensus.app/papers/details/120e53f4a94a5a0eab70d2a99a628c1d/?utm_source=claude_desktop",
                    "authors": "Feng Yao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How can the law test score rise although everyone followed the ban?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-116",
            "claim": "Benchmark data also leaks indirectly: through prompts sent to closed APIs, through synthetic training data, and through model selection on the test set",
            "grade": "moderate",
            "boundary": "255 papers exposed GPT-3.5 and GPT-4 to about 4.7 million samples from 263 benchmarks in their first year, 2024. Three leakage routes for code generation test sets, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 181,
                    "title": "Leak, Cheat, Repeat: Data Contamination and Evaluation Malpractices in Closed-Source LLMs",
                    "url": "https://consensus.app/papers/details/64cb28cf7c235e738b344290cbf0e50a/?utm_source=claude_desktop",
                    "authors": "Simone Balloccu et al.",
                    "year": 2024
                },
                {
                    "n": 182,
                    "title": "On Leakage of Code Generation Evaluation Datasets",
                    "url": "https://consensus.app/papers/details/4fd1623e6cd65b67a31794e57b699276/?utm_source=claude_desktop",
                    "authors": "A. Matton et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How can the score stay at 45 while the probabilities shift?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-99",
            "claim": "A provider can serve a changed model under the same name, and a cheap statistical test on a few outputs can detect even a small change",
            "grade": "moderate",
            "boundary": "Log-probability tracking detected one step of fine-tuning at about a thousandth of the cost of earlier audits, 2025 APIs. A rank-based test caught quantized, fine-tuned and substituted models, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Log Probability Tracking of LLM APIs",
                    "url": "https://consensus.app/papers/details/012cd0805e6e5eea89d287022d40d9be/?utm_source=claude_desktop",
                    "authors": "Timothée Chauvin et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Auditing Black-Box LLM APIs with a Rank-Based Uniformity Test",
                    "url": "https://consensus.app/papers/details/89ecc3ccd5d350ee826e6f76b3ae3f95/?utm_source=claude_desktop",
                    "authors": "Xiaoyuan Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How can three separate grading models all miss the brain myth?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-78",
            "claim": "Judge errors are correlated, so ten judges carried about as much information as 3.5 independent ones, and ignoring the shared errors made one system look significantly better in up to 28 percent of comparisons",
            "grade": "moderate",
            "boundary": "Ten open-weight and frontier judges, with stronger dependence among the frontier judges from different providers, 2026. Model-level agreement of 0.99 hid sample-level agreement of 0.72 across 32 models and three frontier judges, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Agreement Overstates Evidence: Error Dependence in LLM Judge Consensus",
                    "url": "https://consensus.app/papers/details/24a0af61d5335e4fabfbbd84e849edbb/?utm_source=claude_desktop",
                    "authors": "Elias Hossain et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can tiny rounding differences cost this model so many right answers?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-22",
            "claim": "Part of the variation comes from the serving stack rather than the sampler: GPU count, GPU type and batch size moved a reasoning model's accuracy by up to 9 percent under greedy decoding",
            "grade": "moderate",
            "boundary": "DeepSeek-R1-Distill-Qwen-7B in bfloat16, 2025. Reasoning models are hit hardest, because an early rounding difference cascades through a long chain of thought. Silent model updates and expert routing add sources on proprietary APIs, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Understanding and Mitigating Numerical Sources of Nondeterminism in LLM Inference",
                    "url": "https://consensus.app/papers/details/f574dd750a5d56f28ccefb1227591748/?utm_source=claude_desktop",
                    "authors": "Jiayi Yuan et al.",
                    "year": 2025
                },
                {
                    "n": 32,
                    "title": "Randomness in large language models: What researchers need to know (and report)",
                    "url": "https://consensus.app/papers/details/8eee44ff193e59a5839c1da80dd2d517/?utm_source=claude_desktop",
                    "authors": "Guillaume Coqueret et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can you find out whether the bot improved?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-85",
            "claim": "The judge's prompt template changes its verdicts: semantically equivalent templates changed the majority outcome in 25 percent of tested cases",
            "grade": "moderate",
            "boundary": "GPT-4o-mini and GPT-4.1-mini, 2026. Template choice significantly changed 2024 judge reliability on summarization and helpfulness data",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The Coin Flip Judge? Reliability and Bias in LLM-as-a-Judge Evaluation",
                    "url": "https://consensus.app/papers/details/88dc4cd88c44598a90a595dd43372d92/?utm_source=claude_desktop",
                    "authors": "A. Yagubyan",
                    "year": 2026
                },
                {
                    "n": 125,
                    "title": "Systematic Evaluation of LLM-as-a-Judge in LLM Alignment Tasks: Explainable Metrics and Diverse Prompt Templates",
                    "url": "https://consensus.app/papers/details/2c0b46dd9fe55e6e9a2f6f91a8c42f5f/?utm_source=claude_desktop",
                    "authors": "Hui Wei et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How can you make any two months of the translation tool comparable?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-15",
            "claim": "For code translation and generation, judges that output a score directly correlate with human scores far better than lexical metrics: Pearson 81.32 against 34.23 for ChrF++ on code translation",
            "grade": "moderate",
            "boundary": "Seven judge methods on three 2024 software engineering datasets. Lexical answer matching correlated poorly with humans across 36 models and 15 tasks, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Can LLMs Replace Human Evaluators? An Empirical Study of LLM-as-a-Judge in Software Engineering",
                    "url": "https://consensus.app/papers/details/aff14473825a5b14a5320d5a44fbe6a8/?utm_source=claude_desktop",
                    "authors": "Rui-Qi Wang et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "BERT-as-a-Judge: A Robust Alternative to Lexical Methods for Efficient Reference-Based LLM Evaluation",
                    "url": "https://consensus.app/papers/details/c9974471bb5358bcb3f48ffdeced4894/?utm_source=claude_desktop",
                    "authors": "Hippolyte Gisserot-Boukhlef et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can you use the vendor's results to see whether public solutions may have helped?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-93",
            "claim": "Models score significantly higher on code benchmark items whose solutions appear in open training corpora",
            "grade": "moderate",
            "boundary": "Surface and semantic matching of popular code benchmarks to open pretraining data, 2024 models. Pass rates tracked GitHub popularity of problems for GPT models, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Quantifying Contamination in Evaluating Code Generation Capabilities of Language Models",
                    "url": "https://consensus.app/papers/details/e23ab2cc065558cf900f109309378180/?utm_source=claude_desktop",
                    "authors": "Martin Riddell et al.",
                    "year": 2024
                },
                {
                    "n": 136,
                    "title": "Data Contamination Through the Lens of Time",
                    "url": "https://consensus.app/papers/details/41d28621074b5e9890d28420b7714124/?utm_source=claude_desktop",
                    "authors": "Manley Roberts et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How could a version win under this rule without knowing more than the others?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-114",
            "claim": "At a large k, pass@k on tasks with a small answer space rewards lucky guesses, and requiring a share of samples to be correct changes the ranking of methods",
            "grade": "moderate",
            "boundary": "2025 reasoning models trained with verifiable rewards. Pass@k beyond the number of samples drawn is not identified by the data, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Beyond Pass@k: Breadth-Depth Metrics for Reasoning Boundaries",
                    "url": "https://consensus.app/papers/details/a27bf8f49b3653f49d8303ded4b8bb3b/?utm_source=claude_desktop",
                    "authors": "Marius Dragoi et al.",
                    "year": 2025
                },
                {
                    "n": 178,
                    "title": "What Fixed-Rollout pass@k Evaluations Can Identify",
                    "url": "https://consensus.app/papers/details/b7c3da6065955fffaf6e8e0e8a3212a6/?utm_source=claude_desktop",
                    "authors": "Pranavi Singh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How could a year of half-point wins add up to nothing?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-17",
            "claim": "Statistics run on raw judge scores inflate false positives, the risk peaks when human-judge agreement looks almost perfect, and a small human-labeled calibration set corrects the bias",
            "grade": "moderate",
            "boundary": "Monte Carlo simulation plus a real judge, 2026. A plug-in correction from judge sensitivity and specificity, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "How to Run Statistics over LLM Judges and Trust the Results: Calibrated Inference for Small-Sample AI Evaluation with evalstats",
                    "url": "https://consensus.app/papers/details/f02e238d31e25c01b9ede08d76cb8c17/?utm_source=claude_desktop",
                    "authors": "Ian Arawjo",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "How to Correctly Report LLM-as-a-Judge Evaluations",
                    "url": "https://consensus.app/papers/details/2c683f358b3e5a22b9826c33eab6cebd/?utm_source=claude_desktop",
                    "authors": "Chung-Pa Lee et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How could the corrected key lower the model's score?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-102",
            "claim": "Correcting a benchmark's label errors changes the measured scores and the gaps between models",
            "grade": "strong",
            "boundary": "Corrected FOLIO labels raised Gemma 4, Qwen3 and GPT-4o-mini by 11 to 23 points, 2026. Original MedCalc-Bench labels understated frontier accuracy by 16 to 23 points, 2025. Many apparent LLM mistakes on TRUE and SummEval were label errors, 2024. A code benchmark audit changed 9 percent of labels and doubled the best-to-worst spread, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Fixing FOLIO and MALLS: Verified Annotations and an LLM-assisted Framework to Focus Human Relabeling",
                    "url": "https://consensus.app/papers/details/fa3d13f667085efdafcc7fbc01e6017a/?utm_source=claude_desktop",
                    "authors": "Andrea Brunello et al.",
                    "year": 2026
                },
                {
                    "n": 155,
                    "title": "Scalable Stewardship of an LLM-Assisted Clinical Benchmark with Physician Oversight",
                    "url": "https://consensus.app/papers/details/b1ad3e122fba5a679d837c29c2d799b7/?utm_source=claude_desktop",
                    "authors": "Junze Ye et al.",
                    "year": 2025
                },
                {
                    "n": 156,
                    "title": "Are LLMs Better than Reported? Detecting Label Errors and Mitigating Their Effect on Model Performance",
                    "url": "https://consensus.app/papers/details/458fed414773569abfc077c97c26b282/?utm_source=claude_desktop",
                    "authors": "Omer Nahum et al.",
                    "year": 2024
                },
                {
                    "n": 157,
                    "title": "CodeAssay: A Multi-Metric Benchmark with Audited Ground Truth for LLM Code Generation",
                    "url": "https://consensus.app/papers/details/0aa43730a2a05eebb707fd41484342c7/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How could the model still end up trained on that well-known test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-26",
            "claim": "Benchmark contamination is widespread in popular models and grows over time",
            "grade": "strong",
            "boundary": "1 to 45 percent contamination across six QA benchmarks for over 15 models, 2023. High contamination in Mistral, Llama, Yi and the top three Open LLM Leaderboard models, 2024. 8 to 18 percent of HumanEval found in RedPajama and StarCoder data. Test-set misuse across 31 LLMs on math benchmarks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "An Open-Source Data Contamination Report for Large Language Models",
                    "url": "https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "ConStat: Performance-Based Contamination Detection in Large Language Models",
                    "url": "https://consensus.app/papers/details/715e553f959c555fb8bb3743aba66d3e/?utm_source=claude_desktop",
                    "authors": "Jasper Dekoninck et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                },
                {
                    "n": 186,
                    "title": "Benchmarking Benchmark Leakage in Large Language Models",
                    "url": "https://consensus.app/papers/details/947b1796048b51f8bd56cb76085da613/?utm_source=claude_desktop",
                    "authors": "Rui-Jie Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How could the vendor's staff still vote for their own model on purpose?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-58",
            "claim": "A small share of bad votes can move an open preference leaderboard: 10 percent of poor-quality votes moved a model up to 5 places",
            "grade": "strong",
            "boundary": "Chatbot Arena-style data, 2024. About a thousand targeted votes changed rankings in an offline Arena, 2025. Hundreds of rigged votes among 1.7 million historical votes raised a target model, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Challenges in Trustworthy Human Evaluation of Chatbots",
                    "url": "https://consensus.app/papers/details/8a743e41dee05b7d96b7eef84bf9443c/?utm_source=claude_desktop",
                    "authors": "Wen-Ting Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 84,
                    "title": "Exploring and Mitigating Adversarial Manipulation of Voting-Based Leaderboards",
                    "url": "https://consensus.app/papers/details/8ec4ac6323bd5d1cb89f1e0e2fb693dc/?utm_source=claude_desktop",
                    "authors": "Yangsibo Huang et al.",
                    "year": 2025
                },
                {
                    "n": 85,
                    "title": "Improving Your Model Ranking on Chatbot Arena by Vote Rigging",
                    "url": "https://consensus.app/papers/details/5afc29dfbd195dfcb1529762ebb8e817/?utm_source=claude_desktop",
                    "authors": "Rui Min et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did the 100 private questions influence the 86?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-116",
            "claim": "Benchmark data also leaks indirectly: through prompts sent to closed APIs, through synthetic training data, and through model selection on the test set",
            "grade": "moderate",
            "boundary": "255 papers exposed GPT-3.5 and GPT-4 to about 4.7 million samples from 263 benchmarks in their first year, 2024. Three leakage routes for code generation test sets, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 181,
                    "title": "Leak, Cheat, Repeat: Data Contamination and Evaluation Malpractices in Closed-Source LLMs",
                    "url": "https://consensus.app/papers/details/64cb28cf7c235e738b344290cbf0e50a/?utm_source=claude_desktop",
                    "authors": "Simone Balloccu et al.",
                    "year": 2024
                },
                {
                    "n": 182,
                    "title": "On Leakage of Code Generation Evaluation Datasets",
                    "url": "https://consensus.app/papers/details/4fd1623e6cd65b67a31794e57b699276/?utm_source=claude_desktop",
                    "authors": "A. Matton et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did the hidden questions still shape the prompt?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-123",
            "claim": "Teams rarely lock the test set before they tune prompts, which lets the test data leak into the setup",
            "grade": "moderate",
            "boundary": "Locking was not reported for 99.8 percent of 440 tasks in 229 studies, 2026. Test-data independence was reported in 13.2 percent of 159 medical studies, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 192,
                    "title": "Large language models for systematic reviews were reported to perform well but rarely with verifiable safeguards: a cross-sectional study.",
                    "url": "https://consensus.app/papers/details/6b64d411081f5d8ebc90283055c93da2/?utm_source=claude_desktop",
                    "authors": "H. Lai et al.",
                    "year": 2026
                },
                {
                    "n": 190,
                    "title": "Adherence of Studies on Large Language Models for Medical Applications Published in Leading Medical Journals According to the MI-CLEAR-LLM Checklist",
                    "url": "https://consensus.app/papers/details/e0860dc539f9504e87ecaca8d499ede9/?utm_source=claude_desktop",
                    "authors": "Ji-Su Ko et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did the model match your colleague on 90 replies it never saw?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-03",
            "claim": "Percent agreement overstates a judge: chance-corrected Cohen's kappa ran 33 to 41 points below exact-match agreement on MT-Bench, and judges with high percent agreement still assigned very different scores",
            "grade": "moderate",
            "boundary": "21 judges from nine providers through the April 2026 frontier, and 13 judges in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Judging the Judges: Evaluating Alignment and Vulnerabilities in LLMs-as-Judges",
                    "url": "https://consensus.app/papers/details/7533163f559958748e0ad6829022e50f/?utm_source=claude_desktop",
                    "authors": "Aman Singh Thakur et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How do you estimate the share of all customers who get a right answer?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-75",
            "claim": "An eval set curated from real user prompts and stratified across domains separates models better, and tracks human rankings more closely, than generic prompt sets",
            "grade": "moderate",
            "boundary": "Arena-Hard-Auto reached 98.6 percent correlation with human rankings and three times MT-Bench's separation, 2024. A 1,573-item stratified set beat Arena-Hard by 9 points of agreement, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "From Crowdsourced Data to High-Quality Benchmarks: Arena-Hard and BenchBuilder Pipeline",
                    "url": "https://consensus.app/papers/details/b2f2f3b98f795228a4bd0519b4de2efd/?utm_source=claude_desktop",
                    "authors": "Tian-Le Li et al.",
                    "year": 2024
                },
                {
                    "n": 93,
                    "title": "Constructing Domain-Specific Evaluation Sets for LLM-as-a-judge",
                    "url": "https://consensus.app/papers/details/c37a846ef837549e96f5353eeb170c2f/?utm_source=claude_desktop",
                    "authors": "R. Raju et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How far should you trust what the tool says about your own test questions?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-86",
            "claim": "Black-box membership inference barely beats random guessing at telling whether a text was in an LLM's pretraining data",
            "grade": "strong",
            "boundary": "Pythia-style models from 160M to 12B on the Pile, 2024. A review of 50 detection papers with three case studies, 2024. State-of-the-art 2026 LLMs at an AUC of about 0.5",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Do Membership Inference Attacks Work on Large Language Models?",
                    "url": "https://consensus.app/papers/details/9f9e2785fab85fe2a2c28ecb06b319d0/?utm_source=claude_desktop",
                    "authors": "Michael Duan et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Does Data Contamination Detection Work (Well) for LLMs? A Survey and Evaluation on Detection Assumptions",
                    "url": "https://consensus.app/papers/details/4febf41d1cff5c19a7f41361a1a175f2/?utm_source=claude_desktop",
                    "authors": "Yujuan Fu et al.",
                    "year": 2024
                },
                {
                    "n": 130,
                    "title": "Detecting Data Contamination in Large Language Models",
                    "url": "https://consensus.app/papers/details/04fd177bd7e85ac6a4ec9cde0d41172b/?utm_source=claude_desktop",
                    "authors": "Juliusz Janicki et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-88",
            "claim": "Membership inference reliably detects whether a benchmark leaked into a model's training data",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. It is the standard instance-level contamination check, and three independent evaluations put it near chance once the distribution shift is removed",
            "role": "distractor",
            "sources": [
                {
                    "n": 128,
                    "title": "Do Membership Inference Attacks Work on Large Language Models?",
                    "url": "https://consensus.app/papers/details/9f9e2785fab85fe2a2c28ecb06b319d0/?utm_source=claude_desktop",
                    "authors": "Michael Duan et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Does Data Contamination Detection Work (Well) for LLMs? A Survey and Evaluation on Detection Assumptions",
                    "url": "https://consensus.app/papers/details/4febf41d1cff5c19a7f41361a1a175f2/?utm_source=claude_desktop",
                    "authors": "Yujuan Fu et al.",
                    "year": 2024
                },
                {
                    "n": 131,
                    "title": "SoK: Membership Inference Attacks on LLMs are Rushing Nowhere (and How to Fix It)",
                    "url": "https://consensus.app/papers/details/7353bc0907dc51d69befb3669f2a556f/?utm_source=claude_desktop",
                    "authors": "Matthieu Meeus et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How is the big model's corrected score most likely to be off?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-28",
            "claim": "Larger models gain more from contamination: inflation was 2.5 times larger for an 8B model than for a 1B model, up to 30 BLEU points",
            "grade": "moderate",
            "boundary": "Controlled contamination in machine translation, 2025. Larger models also gained more on contaminated sets in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Overestimation in LLM Evaluation: A Controlled Large-Scale Study on Data Contamination's Impact on Machine Translation",
                    "url": "https://consensus.app/papers/details/44ddaad399bc5a1f902d6664ba4e02cd/?utm_source=claude_desktop",
                    "authors": "Muhammed Yusuf Kocyigit et al.",
                    "year": 2025
                },
                {
                    "n": 40,
                    "title": "An Open-Source Data Contamination Report for Large Language Models",
                    "url": "https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many good translations should you expect from 100 users' single tries?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-24",
            "claim": "A single-run pass rate overstates how often a model succeeds without retries, by up to 17.8 points, and the gap can reverse rankings between close models",
            "grade": "moderate",
            "boundary": "16 models from five providers, 100 LeetCode-style problems, five runs each, 2026. Single-trial accuracy masked volatility across 11 LLMs in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Accuracy, Stability, and Repeated-Run Reliability of Large Language Models on Deterministic Programming Tasks",
                    "url": "https://consensus.app/papers/details/4faacde7ef985f4da84fbe09022e5687/?utm_source=claude_desktop",
                    "authors": "Yong-Xin Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "Consistency over accuracy: run-to-run stability of contemporary large language models on Turkish curriculum-aligned theoretical anatomy multiple-choice questions",
                    "url": "https://consensus.app/papers/details/5a71bd59ed905e14b592f62048ab7700/?utm_source=claude_desktop",
                    "authors": "Ömer Alperen Gürses et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-48",
            "claim": "One passing run shows that the model handles the task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A single accurate run does not guarantee a reproducible one, and single-run pass rates overstate retry-free success",
            "role": "distractor",
            "sources": [
                {
                    "n": 35,
                    "title": "Accuracy, Stability, and Repeated-Run Reliability of Large Language Models on Deterministic Programming Tasks",
                    "url": "https://consensus.app/papers/details/4faacde7ef985f4da84fbe09022e5687/?utm_source=claude_desktop",
                    "authors": "Yong-Xin Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "LLM-assisted genre analysis: The effect of sampling temperature on reliability",
                    "url": "https://consensus.app/papers/details/55eac6ce846f5f31921d287d8406e6ed/?utm_source=claude_desktop",
                    "authors": "Larry Grullon-Polanco",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of 100 monthly reports should you expect to be right?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-103",
            "claim": "A benchmark that looks saturated can hide unreliable behavior that a cleaned version exposes",
            "grade": "moderate",
            "boundary": "Platinum revisions of 15 popular benchmarks showed 2025 frontier models still failing simple tasks such as elementary math word problems",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Do Large Language Model Benchmarks Test Reliability?",
                    "url": "https://consensus.app/papers/details/ebbca0ba4e925d54b39aa5116a9623f5/?utm_source=claude_desktop",
                    "authors": "Joshua Vendrow et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many of the 1,000 questions help you compare the two models?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-57",
            "claim": "Established benchmarks saturate and lose their power to separate frontier models",
            "grade": "strong",
            "boundary": "16 models over 10 benchmarks, 2026. OpenAI, Anthropic and Google reasoning models across several years, 2025. Adding answer options or pairing questions reopened headroom on GPQA and MMLU variants, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Large Language Model Benchmarks: A Taxonomy of Capabilities, Scientific Quality Assessment, and Saturation Analysis",
                    "url": "https://consensus.app/papers/details/3ed6d0e521095b719ce14cf0fb7be273/?utm_source=claude_desktop",
                    "authors": "R. Gómez et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "The Ouroboros of Benchmarking: Reasoning Evaluation in an Era of Saturation",
                    "url": "https://consensus.app/papers/details/f377caa7814c5fd39d0818d978464793/?utm_source=claude_desktop",
                    "authors": "Ibrahim Ethem Deveci et al.",
                    "year": 2025
                },
                {
                    "n": 76,
                    "title": "Resurrecting saturated LLM benchmarks with adversarial encoding",
                    "url": "https://consensus.app/papers/details/814fcd7fb3f851a0a8a7a3b99e1b7b66/?utm_source=claude_desktop",
                    "authors": "Igor Ivanov et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many of the 1,000 questions should you treat as leaked?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-29",
            "claim": "String-matching decontamination misses paraphrased and translated test items, and a 13B model trained on rephrased test data matched GPT-4",
            "grade": "strong",
            "boundary": "n-gram decontamination failed on MMLU, GSM8K and HumanEval, 2023. Translated test sets evaded overlap detection, 2024. GPT-2 models pre-trained from scratch showed n-gram definitions are inadequate, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Data Contamination Can Cross Language Barriers",
                    "url": "https://consensus.app/papers/details/120e53f4a94a5a0eab70d2a99a628c1d/?utm_source=claude_desktop",
                    "authors": "Feng Yao et al.",
                    "year": 2024
                },
                {
                    "n": 48,
                    "title": "Investigating Data Contamination for Pre-training Language Models",
                    "url": "https://consensus.app/papers/details/d2d323ab65e851cc8096fde8c386a119/?utm_source=claude_desktop",
                    "authors": "Minhao Jiang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-44",
            "claim": "An n-gram overlap check is enough to decontaminate a benchmark",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. It is documented as the usual decontamination method, and paraphrase and translation both evade it",
            "role": "distractor",
            "sources": [
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Data Contamination Can Cross Language Barriers",
                    "url": "https://consensus.app/papers/details/120e53f4a94a5a0eab70d2a99a628c1d/?utm_source=claude_desktop",
                    "authors": "Feng Yao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many of the 100 legal questions will the majority get right?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-52",
            "claim": "A model can be stable and wrong: repeated runs reproduce the same incorrect answer on some items, so run-to-run consistency cannot be read as accuracy",
            "grade": "moderate",
            "boundary": "11 LLMs on 100 Turkish anatomy items over three runs, 2025. Eight open models from 8B to 675B, where reproducibility did not track accuracy against annotations, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Consistency over accuracy: run-to-run stability of contemporary large language models on Turkish curriculum-aligned theoretical anatomy multiple-choice questions",
                    "url": "https://consensus.app/papers/details/5a71bd59ed905e14b592f62048ab7700/?utm_source=claude_desktop",
                    "authors": "Ömer Alperen Gürses et al.",
                    "year": 2026
                },
                {
                    "n": 69,
                    "title": "How Reproducible Are Evaluation Conclusions? A Self-Audit of LLM-Inferred Prompt Structure",
                    "url": "https://consensus.app/papers/details/f267293bad5e56efa6108f84704cdcfc/?utm_source=claude_desktop",
                    "authors": "Dipankar Sarkar",
                    "year": 2026
                }
            ]
        }
    ],
    "How many picks should you expect a rerun of the next test to change?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-23",
            "claim": "A temperature-zero judge pinned to one model version still flips verdicts, on about 5 percent of items on average and about 40 percent of close-call items",
            "grade": "moderate",
            "boundary": "Four frontier judges on Arena-Hard, AlpacaEval 2 and MT-Bench, 2026. One or two of 7 borderline safety items stayed non-reproducible under forced greedy decoding, and Claude Opus 4.7 and 4.8 no longer accept a temperature setting",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Pinned and Still Unstable: Within-Judge Verdict Variance and the Noise Floor of LLM-as-Judge Leaderboards",
                    "url": "https://consensus.app/papers/details/9a59a9acb80259159e187ecf162f4f7c/?utm_source=claude_desktop",
                    "authors": "Krishna Chytanya Ayyagari",
                    "year": 2026
                },
                {
                    "n": 33,
                    "title": "Necessary but Not Sufficient: Temperature Control and Reproducibility in LLM-as-Judge Safety Evaluations",
                    "url": "https://consensus.app/papers/details/31a3f6894b07585aacd5ffa8821bdd92/?utm_source=claude_desktop",
                    "authors": "H. Tamba",
                    "year": 2026
                }
            ]
        }
    ],
    "How might the 93% still flatter your model?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-102",
            "claim": "Correcting a benchmark's label errors changes the measured scores and the gaps between models",
            "grade": "strong",
            "boundary": "Corrected FOLIO labels raised Gemma 4, Qwen3 and GPT-4o-mini by 11 to 23 points, 2026. Original MedCalc-Bench labels understated frontier accuracy by 16 to 23 points, 2025. Many apparent LLM mistakes on TRUE and SummEval were label errors, 2024. A code benchmark audit changed 9 percent of labels and doubled the best-to-worst spread, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Fixing FOLIO and MALLS: Verified Annotations and an LLM-assisted Framework to Focus Human Relabeling",
                    "url": "https://consensus.app/papers/details/fa3d13f667085efdafcc7fbc01e6017a/?utm_source=claude_desktop",
                    "authors": "Andrea Brunello et al.",
                    "year": 2026
                },
                {
                    "n": 155,
                    "title": "Scalable Stewardship of an LLM-Assisted Clinical Benchmark with Physician Oversight",
                    "url": "https://consensus.app/papers/details/b1ad3e122fba5a679d837c29c2d799b7/?utm_source=claude_desktop",
                    "authors": "Junze Ye et al.",
                    "year": 2025
                },
                {
                    "n": 156,
                    "title": "Are LLMs Better than Reported? Detecting Label Errors and Mitigating Their Effect on Model Performance",
                    "url": "https://consensus.app/papers/details/458fed414773569abfc077c97c26b282/?utm_source=claude_desktop",
                    "authors": "Omer Nahum et al.",
                    "year": 2024
                },
                {
                    "n": 157,
                    "title": "CodeAssay: A Multi-Metric Benchmark with Audited Ground Truth for LLM Code Generation",
                    "url": "https://consensus.app/papers/details/0aa43730a2a05eebb707fd41484342c7/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did having 40% of the questions help the first model?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-27",
            "claim": "Contamination does not inflate every benchmark equally: accuracy rose up to 14 percent on contaminated C-Eval and barely moved on contaminated MMLU",
            "grade": "moderate",
            "boundary": "15 models, 2023. On a fresh GSM8K-style set, several families dropped up to 8 percent while frontier models showed minimal overfitting, 2024. BERT models in 2022 memorized some contaminated data without exploiting it",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "An Open-Source Data Contamination Report for Large Language Models",
                    "url": "https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                },
                {
                    "n": 41,
                    "title": "A Careful Examination of Large Language Model Performance on Grade School Arithmetic",
                    "url": "https://consensus.app/papers/details/abd244de0b8c575ca6bdcd40e88cce60/?utm_source=claude_desktop",
                    "authors": "Hugh Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 203,
                    "title": "Data Contamination: From Memorization to Exploitation",
                    "url": "https://consensus.app/papers/details/28322294e4ca50328f416aa758986d12/?utm_source=claude_desktop",
                    "authors": "Inbal Magar et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How much of the 19-point fall is a fair estimate for having read the public test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-89",
            "claim": "Changing known benchmark problems without making the work harder usually lowers the scores of the models tested and can reorder them",
            "grade": "strong",
            "boundary": "10 code models, 2025, program code changed with the same behavior: all fell with several changes at once, and some rose with a single one. 18 code models, 2025, problems told again in a new setting with the same solution. New values in GSM8K, ARC, CommonsenseQA and TruthfulQA, 2024: one model rose, on TruthfulQA. The problems for 12 LLMs in 2025 are harder on purpose, so their fall of 16.8 to 45.7 points against MBPP+ is not evidence for this claim",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Is Your Benchmark (Still) Useful? Dynamic Benchmarking for Code Language Models",
                    "url": "https://consensus.app/papers/details/8226fb5aae245736a73b58fd2d84d0ec/?utm_source=claude_desktop",
                    "authors": "Batu Guan et al.",
                    "year": 2025
                },
                {
                    "n": 133,
                    "title": "Dynamic Benchmarking of Reasoning Capabilities in Code Large Language Models Under Data Contamination",
                    "url": "https://consensus.app/papers/details/303ce9c6f5b45a6e9fa4e270cf117b2a/?utm_source=claude_desktop",
                    "authors": "Si-Min Chen et al.",
                    "year": 2025
                },
                {
                    "n": 135,
                    "title": "DynaCode: A Dynamic Complexity-Aware Code Benchmark for Evaluating Large Language Models in Code Generation",
                    "url": "https://consensus.app/papers/details/9768976cc7b75aed963b0cc713fa69df/?utm_source=claude_desktop",
                    "authors": "Wen-Hao Hu et al.",
                    "year": 2025
                },
                {
                    "n": 134,
                    "title": "VarBench: Robust Language Model Benchmarking Through Dynamic Variable Perturbation",
                    "url": "https://consensus.app/papers/details/3949333d79c15f9493c0116a84e49490/?utm_source=claude_desktop",
                    "authors": "Kun Qian et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often should you expect the model to pick the right solution now?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-11",
            "claim": "On hard response pairs where correctness rather than preference decides, strong 2024 judges such as GPT-4o score only slightly above random",
            "grade": "moderate",
            "boundary": "Knowledge, reasoning, math and coding pairs. The best code judge, GPT-4-turbo, still often misjudged whether Java and Python methods were correct",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "JudgeBench: A Benchmark for Evaluating LLM-based Judges",
                    "url": "https://consensus.app/papers/details/f5d702656f8c59849536f9569e2d81df/?utm_source=claude_desktop",
                    "authors": "Sijun Tan et al.",
                    "year": 2024
                },
                {
                    "n": 15,
                    "title": "On the Effectiveness of LLM-as-a-Judge for Code Generation and Summarization",
                    "url": "https://consensus.app/papers/details/b2354bf22eef5b10bdf0eb1f8cb35ffd/?utm_source=claude_desktop",
                    "authors": "Giuseppe Crupi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often will the build with these 20 tests pass?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-113",
            "claim": "The correctness of an LLM feature is a distribution over runs, yet common LLM testing frameworks treat each run as an isolated pass or fail and do not aggregate repeated runs",
            "grade": "moderate",
            "boundary": "Six open-source LLM testing frameworks and an agent sensitivity study, 2025. Teams building LLM applications in 99 project reports named unpredictable output as a main testing problem, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Challenges in Testing Large Language Model-Based Software: A Faceted Taxonomy",
                    "url": "https://consensus.app/papers/details/f0373d5790c5567592d5b6a4af5b5d69/?utm_source=claude_desktop",
                    "authors": "Felix Dobslaw et al.",
                    "year": 2025
                },
                {
                    "n": 176,
                    "title": "Testing the Untestable? An Empirical Study on the Testing Process of LLM-Powered Software Systems",
                    "url": "https://consensus.app/papers/details/25248304fcf75ec3b282643df1beca4a/?utm_source=claude_desktop",
                    "authors": "Cleyton Magalhães et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often will the majority's choice match the experts?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-61",
            "claim": "Crowdsourced arena votes agree well with expert raters on the same comparisons",
            "grade": "moderate",
            "boundary": "Over 240,000 votes on 2024 models. Crowd and expert preferences on 2023 models agreed at the level of inter-human agreement",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference",
                    "url": "https://consensus.app/papers/details/8942bc52c8915f53a9808a35b01d00f3/?utm_source=claude_desktop",
                    "authors": "Wei-Lin Chiang et al.",
                    "year": 2024
                },
                {
                    "n": 1,
                    "title": "Judging LLM-as-a-judge with MT-Bench and Chatbot Arena",
                    "url": "https://consensus.app/papers/details/ed80596b4bf35f5a96257cc63c9825b2/?utm_source=claude_desktop",
                    "authors": "Lian-Min Zheng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How should the report give your app's win rate?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-85",
            "claim": "The judge's prompt template changes its verdicts: semantically equivalent templates changed the majority outcome in 25 percent of tested cases",
            "grade": "moderate",
            "boundary": "GPT-4o-mini and GPT-4.1-mini, 2026. Template choice significantly changed 2024 judge reliability on summarization and helpfulness data",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The Coin Flip Judge? Reliability and Bias in LLM-as-a-Judge Evaluation",
                    "url": "https://consensus.app/papers/details/88dc4cd88c44598a90a595dd43372d92/?utm_source=claude_desktop",
                    "authors": "A. Yagubyan",
                    "year": 2026
                },
                {
                    "n": 125,
                    "title": "Systematic Evaluation of LLM-as-a-Judge in LLM Alignment Tasks: Explainable Metrics and Diverse Prompt Templates",
                    "url": "https://consensus.app/papers/details/2c0b46dd9fe55e6e9a2f6f91a8c42f5f/?utm_source=claude_desktop",
                    "authors": "Hui Wei et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How should the shared summary checks be built?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-108",
            "claim": "Strong proprietary LLM judges track human ratings of summaries better than ROUGE and BERTScore, and open-weight judges can fall below criteria-specific metrics",
            "grade": "moderate",
            "boundary": "Multilingual summary meta-evaluation with five 2025 LLMs. Patent summaries with eight automatic metrics, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Evaluating the Evaluator: Summarization Metrics and LLM-Judges beyond English",
                    "url": "https://consensus.app/papers/details/788aeee1e09a5a5fbfedce696a519571/?utm_source=claude_desktop",
                    "authors": "Jeremy Barnes et al.",
                    "year": 2025
                },
                {
                    "n": 168,
                    "title": "A Comparative Study of Quality Evaluation Methods for Text Summarization",
                    "url": "https://consensus.app/papers/details/1937087576d65b40a96d321c1a354616/?utm_source=claude_desktop",
                    "authors": "Huyen Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How should you read the \"plus or minus 0\"?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-33",
            "claim": "CLT-based error bars on an eval of fewer than a few hundred items are usually too narrow",
            "grade": "moderate",
            "boundary": "Position paper with simulations, 2025. Monte Carlo study of evals under 100 items, which also warns against bootstrap intervals, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Position: Don't use the CLT in LLM evals with fewer than a few hundred datapoints",
                    "url": "https://consensus.app/papers/details/ceb10e81be365f8484dcfc74396832b3/?utm_source=claude_desktop",
                    "authors": "Sam Bowyer et al.",
                    "year": 2025
                },
                {
                    "n": 23,
                    "title": "How to Run Statistics over LLM Judges and Trust the Results: Calibrated Inference for Small-Sample AI Evaluation with evalstats",
                    "url": "https://consensus.app/papers/details/f02e238d31e25c01b9ede08d76cb8c17/?utm_source=claude_desktop",
                    "authors": "Ian Arawjo",
                    "year": 2026
                }
            ]
        }
    ],
    "How should you record the result for Red and Blue?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-65",
            "claim": "Averaging a judge's verdicts across both answer orders removes much of its position bias",
            "grade": "moderate",
            "boundary": "ChatGPT and GPT-4 as judges, 2023: by order alone Vicuna-13B beat ChatGPT on 66 of 80 queries, and balanced position calibration brought verdicts closer to human labels",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Large Language Models are not Fair Evaluators",
                    "url": "https://consensus.app/papers/details/93a36167e5995bdabd4b6e7d3fbb3e11/?utm_source=claude_desktop",
                    "authors": "Peiyi Wang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How should you run each pair to take out most of that lean?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-65",
            "claim": "Averaging a judge's verdicts across both answer orders removes much of its position bias",
            "grade": "moderate",
            "boundary": "ChatGPT and GPT-4 as judges, 2023: by order alone Vicuna-13B beat ChatGPT on 66 of 80 queries, and balanced position calibration brought verdicts closer to human labels",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Large Language Models are not Fair Evaluators",
                    "url": "https://consensus.app/papers/details/93a36167e5995bdabd4b6e7d3fbb3e11/?utm_source=claude_desktop",
                    "authors": "Peiyi Wang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How should you spend the 30,000 picks?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-80",
            "claim": "Single-trial judging is too noisy for a decision: pairwise verdicts flipped on 13.6 percent of identical trials, and about 11 trials were needed for a majority to recover the stable verdict",
            "grade": "moderate",
            "boundary": "GPT-4o-mini and GPT-4.1-mini on 29 tasks with 50 trials each, 2026. Deterministic decoding reduced the flips without ending them. Single-shot judgments on single-turn and multi-turn benchmarks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The Coin Flip Judge? Reliability and Bias in LLM-as-a-Judge Evaluation",
                    "url": "https://consensus.app/papers/details/88dc4cd88c44598a90a595dd43372d92/?utm_source=claude_desktop",
                    "authors": "A. Yagubyan",
                    "year": 2026
                },
                {
                    "n": 119,
                    "title": "Can You Trust LLM Judgments? Reliability of LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/90dd96c975d957378fb39d9c263c243c/?utm_source=claude_desktop",
                    "authors": "Kayla Schroeder et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How should you treat the two hosted models that you haven't retested?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-54",
            "claim": "Hosted models change behavior over weeks without a public changelog, so a score measured once goes stale",
            "grade": "strong",
            "boundary": "Three model families over ten weekly waves in 2026: one stable, one improving, one degrading. All five 2026 version contrasts shifted judge severity. PaLM 2, Claude 2, GPT-3.5 and GPT-4 essay scores fluctuated over time in 2024. GPT-4 fell from 84 to 51 percent on one task between March and June 2023",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Human-anchored longitudinal comparison of generative AI with a bias-calibrated LLM-as-judge",
                    "url": "https://consensus.app/papers/details/f6c4e41e5ee9597aa9bfdc0ef5666eba/?utm_source=claude_desktop",
                    "authors": "Thomas Wiese",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "LLM Judges as Raters: A Pre-Registered Audit of Severity, Halo, Reliability, and Version Instability in LLM Essay Scoring on Public Corpora",
                    "url": "https://consensus.app/papers/details/04ffa2d9b9645b2d9e6697df4c214985/?utm_source=claude_desktop",
                    "authors": "Veerendra Kumar Sunkavalli",
                    "year": 2026
                },
                {
                    "n": 99,
                    "title": "Large language models and automated essay scoring of English language learner writing: Insights into validity and reliability",
                    "url": "https://consensus.app/papers/details/ae77df0fa62d5ed7ab17ae8d9a109c68/?utm_source=claude_desktop",
                    "authors": "Austin Pack et al.",
                    "year": 2024
                },
                {
                    "n": 145,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How well do the visitors' votes stand in for the first expert?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-61",
            "claim": "Crowdsourced arena votes agree well with expert raters on the same comparisons",
            "grade": "moderate",
            "boundary": "Over 240,000 votes on 2024 models. Crowd and expert preferences on 2023 models agreed at the level of inter-human agreement",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference",
                    "url": "https://consensus.app/papers/details/8942bc52c8915f53a9808a35b01d00f3/?utm_source=claude_desktop",
                    "authors": "Wei-Lin Chiang et al.",
                    "year": 2024
                },
                {
                    "n": 1,
                    "title": "Judging LLM-as-a-judge with MT-Bench and Chatbot Arena",
                    "url": "https://consensus.app/papers/details/ed80596b4bf35f5a96257cc63c9825b2/?utm_source=claude_desktop",
                    "authors": "Lian-Min Zheng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How will the two bots' pass rates look?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-10",
            "claim": "LLM judges are lenient: they accept valid outputs at a high rate and reject invalid ones poorly, with a 96 percent true positive rate against a true negative rate under 25 percent on code feedback",
            "grade": "strong",
            "boundary": "14 judges on 366 Python programs, 2025. Over-crediting without a reference, 2026. Leniency across 13 judges, 2024. ChatGPT-4 and DeepSeek-3 both over-scored incorrect dental answers, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "LLM Judges Can Be Too Generous When There Is No Reference Answer",
                    "url": "https://consensus.app/papers/details/41276798883254f0a68dd9d04788dcd0/?utm_source=claude_desktop",
                    "authors": "Chalamalasetti Kranti et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Judging the Judges: Evaluating Alignment and Vulnerabilities in LLMs-as-Judges",
                    "url": "https://consensus.app/papers/details/7533163f559958748e0ad6829022e50f/?utm_source=claude_desktop",
                    "authors": "Aman Singh Thakur et al.",
                    "year": 2024
                },
                {
                    "n": 115,
                    "title": "Calibration of AI large language models with human subject matter experts for grading of clinical short-answer responses in dental education",
                    "url": "https://consensus.app/papers/details/fcc0fc1382085d96a0b847e835d639e5/?utm_source=claude_desktop",
                    "authors": "Fatma E. A. Hassanein et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "In which pair is that habit most likely to pick the winner?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-04",
            "claim": "Position bias in LLM judges is systematic rather than random, and it grows as the two candidates get closer in quality",
            "grade": "strong",
            "boundary": "15 judges, over 150,000 instances, 2024. First reported for GPT-4 in 2023. Two production judges in 2026 kept position bias above 0.10 with test-retest reliability above 0.95",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Judging LLM-as-a-judge with MT-Bench and Chatbot Arena",
                    "url": "https://consensus.app/papers/details/ed80596b4bf35f5a96257cc63c9825b2/?utm_source=claude_desktop",
                    "authors": "Lian-Min Zheng et al.",
                    "year": 2023
                },
                {
                    "n": 4,
                    "title": "Judging the Judges: A Systematic Study of Position Bias in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/3be88f1fe8ba5fceb95543b3f72debc1/?utm_source=claude_desktop",
                    "authors": "Lin Shi et al.",
                    "year": 2024
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What accounts for the 6-point drop?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-104",
            "claim": "Noise and disagreement in human labels move benchmark estimates, and consensus-only labels overstate models where people disagree",
            "grade": "moderate",
            "boundary": "Label noise moved ChatGPT's estimated commonsense performance by more than 4 percent, 2024. Gemma 3 and Qwen 2.5 VL on high-disagreement content moderation items, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "A noise audit of human-labeled benchmarks for machine commonsense reasoning",
                    "url": "https://consensus.app/papers/details/16cbf4249f455fb8bd017b61b05a60f9/?utm_source=claude_desktop",
                    "authors": "M. Kejriwal et al.",
                    "year": 2024
                },
                {
                    "n": 160,
                    "title": "Rethinking Ground Truth: A Case Study on Human Label Variation in MLLM Benchmarking",
                    "url": "https://consensus.app/papers/details/95df1cada5415a2fa5d75ef0cccd9a42/?utm_source=claude_desktop",
                    "authors": "T. Ruiz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What are the 54 replies that match the old answers most likely to be?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-120",
            "claim": "Rewriting leaked items at evaluation time, at the same difficulty, removes much of the inflation that memorization gives",
            "grade": "moderate",
            "boundary": "Inference-time decontamination cut inflated accuracy by 22.9 percent on GSM8K and 19.0 percent on MMLU, 2024. Fresh variable values per run on GSM8K, ARC, CommonsenseQA and TruthfulQA, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 188,
                    "title": "Inference-Time Decontamination: Reusing Leaked Benchmarks for Large Language Model Evaluation",
                    "url": "https://consensus.app/papers/details/d9f2c705eb9f508da132a91b1ecc2521/?utm_source=claude_desktop",
                    "authors": "Qin Zhu et al.",
                    "year": 2024
                },
                {
                    "n": 134,
                    "title": "VarBench: Robust Language Model Benchmarking Through Dynamic Variable Perturbation",
                    "url": "https://consensus.app/papers/details/3949333d79c15f9493c0116a84e49490/?utm_source=claude_desktop",
                    "authors": "Kun Qian et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What are the managers' new rules reacting to?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-21",
            "claim": "Under settings configured to be deterministic, accuracy varied by up to 15 percent across ten runs, with a gap of up to 70 percent between the best and worst possible runs",
            "grade": "moderate",
            "boundary": "Five 2024 models, eight tasks, zero-shot and few-shot. Six 2026 models gave considerably different data analyses over ten identical executions",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Non-Determinism of\"Deterministic\"LLM Settings",
                    "url": "https://consensus.app/papers/details/7b6e3d3dd6b65968ab444fbac7331574/?utm_source=claude_desktop",
                    "authors": "B. Atil et al.",
                    "year": 2024
                },
                {
                    "n": 70,
                    "title": "Same Prompt, Different Outcomes: Evaluating the Reproducibility of Data Analysis by LLMs",
                    "url": "https://consensus.app/papers/details/093e32b4007856568a4764e8468389fc/?utm_source=claude_desktop",
                    "authors": "Jiaxin Cui et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What are the suppliers most likely sending you now?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-29",
            "claim": "String-matching decontamination misses paraphrased and translated test items, and a 13B model trained on rephrased test data matched GPT-4",
            "grade": "strong",
            "boundary": "n-gram decontamination failed on MMLU, GSM8K and HumanEval, 2023. Translated test sets evaded overlap detection, 2024. GPT-2 models pre-trained from scratch showed n-gram definitions are inadequate, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Data Contamination Can Cross Language Barriers",
                    "url": "https://consensus.app/papers/details/120e53f4a94a5a0eab70d2a99a628c1d/?utm_source=claude_desktop",
                    "authors": "Feng Yao et al.",
                    "year": 2024
                },
                {
                    "n": 48,
                    "title": "Investigating Data Contamination for Pre-training Language Models",
                    "url": "https://consensus.app/papers/details/d2d323ab65e851cc8096fde8c386a119/?utm_source=claude_desktop",
                    "authors": "Minhao Jiang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-44",
            "claim": "An n-gram overlap check is enough to decontaminate a benchmark",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. It is documented as the usual decontamination method, and paraphrase and translation both evade it",
            "role": "distractor",
            "sources": [
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Data Contamination Can Cross Language Barriers",
                    "url": "https://consensus.app/papers/details/120e53f4a94a5a0eab70d2a99a628c1d/?utm_source=claude_desktop",
                    "authors": "Feng Yao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What best fits the drop from 200 posts to 6?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-128",
            "claim": "LLM annotators reproduce majority labels but not the spread of human disagreement",
            "grade": "strong",
            "boundary": "Pooled 2026 LLMs on natural language inference. Four zero-shot LLMs on GoEmotions and EmoBank, 640,000 responses, 2026. Reasoning settings across 60 setups, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 199,
                    "title": "Label and Explanation Variation in LLM-Based Annotation: a Case Study in Natural Language Inference",
                    "url": "https://consensus.app/papers/details/df2298636ceb537ca36b9d5c054b07b1/?utm_source=claude_desktop",
                    "authors": "Artur Kulmizev et al.",
                    "year": 2026
                },
                {
                    "n": 200,
                    "title": "LLMs Capture Emotion Labels, Not Emotion Uncertainty: Distributional Analysis and Calibration of Human-LLM Judgment Gaps",
                    "url": "https://consensus.app/papers/details/7c0295ae3836577893b2ed7a7a6c69a9/?utm_source=claude_desktop",
                    "authors": "Keito Inoshita et al.",
                    "year": 2026
                },
                {
                    "n": 201,
                    "title": "Can Reasoning Help Large Language Models Capture Human Annotator Disagreement?",
                    "url": "https://consensus.app/papers/details/e1488741d59e55149e305333c62bce37/?utm_source=claude_desktop",
                    "authors": "Jingwei Ni et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What best fits the gap between 96% and 71%?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-77",
            "claim": "LLM-generated eval items are usually valid but easier than human-written ones, and they track method rankings on simple tasks better than on complex ones",
            "grade": "moderate",
            "boundary": "CondaQA and DROP variants, 2025. Intent classification held and named entity recognition did not, 2024. Synthetic retrieval test collections biased absolute scores more than relative comparisons, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "What Has Been Lost with Synthetic Evaluation?",
                    "url": "https://consensus.app/papers/details/9353e5db2f6e574ba7104d3f5746368f/?utm_source=claude_desktop",
                    "authors": "Alexander Gill et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "Efficacy of Synthetic Data as a Benchmark",
                    "url": "https://consensus.app/papers/details/609a16263386592f98189ae8b884b679/?utm_source=claude_desktop",
                    "authors": "Gaurav Maheshwari et al.",
                    "year": 2024
                },
                {
                    "n": 111,
                    "title": "Towards Understanding Bias in Synthetic Data for Evaluation",
                    "url": "https://consensus.app/papers/details/f3c33e2a0d9d59c68b17fff3aad809bf/?utm_source=claude_desktop",
                    "authors": "Hossein A. Rahmani et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-95",
            "claim": "A benchmark generated by an LLM is a neutral substitute for a human-curated one",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. LLM-generated benchmarks are documented as a cheap and growing alternative, and they favor their generator and run easier than human-written sets",
            "role": "distractor",
            "sources": [
                {
                    "n": 107,
                    "title": "When LLMs Benchmark Themselves: Deconstructing Self-Bias in Automated Evaluation",
                    "url": "https://consensus.app/papers/details/2e6ed777ed1656dc8b61c4a68a251334/?utm_source=claude_desktop",
                    "authors": "Wenda Xu et al.",
                    "year": 2025
                },
                {
                    "n": 110,
                    "title": "What Has Been Lost with Synthetic Evaluation?",
                    "url": "https://consensus.app/papers/details/9353e5db2f6e574ba7104d3f5746368f/?utm_source=claude_desktop",
                    "authors": "Alexander Gill et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can happen to the quality of the three models' grades from now on?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-126",
            "claim": "Making judges agree more with each other does not bring them closer to human ratings",
            "grade": "moderate",
            "boundary": "Rubric clarification raised agreement among five judges from three providers on SummEval with no change in agreement with experts, 2026. Sample-level agreement fell well below model-level agreement, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 196,
                    "title": "Agreement Without Alignment: Label-Free Rubric Clarification Increases LLM-Judge Consensus but Not Agreement with Humans",
                    "url": "https://consensus.app/papers/details/dce9da32621851f4aa97836f04ca60a0/?utm_source=claude_desktop",
                    "authors": "Sangdo Han et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-79",
            "claim": "High agreement among several LLM judges shows that a verdict is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Two 2026 studies name it as the assumption behind judge consensus, then measure correlated errors and illusory agreement",
            "role": "distractor",
            "sources": [
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                },
                {
                    "n": 117,
                    "title": "Agreement Overstates Evidence: Error Dependence in LLM Judge Consensus",
                    "url": "https://consensus.app/papers/details/24a0af61d5335e4fabfbbd84e849edbb/?utm_source=claude_desktop",
                    "authors": "Elias Hossain et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can now slip through the release check?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-103",
            "claim": "A benchmark that looks saturated can hide unreliable behavior that a cleaned version exposes",
            "grade": "moderate",
            "boundary": "Platinum revisions of 15 popular benchmarks showed 2025 frontier models still failing simple tasks such as elementary math word problems",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Do Large Language Model Benchmarks Test Reliability?",
                    "url": "https://consensus.app/papers/details/ebbca0ba4e925d54b39aa5116a9623f5/?utm_source=claude_desktop",
                    "authors": "Joshua Vendrow et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can still tilt the cooking test toward model A?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-76",
            "claim": "A benchmark generated by an LLM favors the model that generated it",
            "grade": "strong",
            "boundary": "Self-bias made each model rank itself first on translation and Chatbot Arena tasks, 2025. Self-generated benchmarks inflated scores through domain, style and wrong labels, 2025. Smaller 2024 LLMs favored their own data and larger ones did not",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "When LLMs Benchmark Themselves: Deconstructing Self-Bias in Automated Evaluation",
                    "url": "https://consensus.app/papers/details/2e6ed777ed1656dc8b61c4a68a251334/?utm_source=claude_desktop",
                    "authors": "Wenda Xu et al.",
                    "year": 2025
                },
                {
                    "n": 108,
                    "title": "Silencer: From Discovery to Mitigation of Self-Bias in LLM-as-Benchmark-Generator",
                    "url": "https://consensus.app/papers/details/d3df6394db915b8cbaa96e05ca0f804d/?utm_source=claude_desktop",
                    "authors": "Pei-Wen Yuan et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "Efficacy of Synthetic Data as a Benchmark",
                    "url": "https://consensus.app/papers/details/609a16263386592f98189ae8b884b679/?utm_source=claude_desktop",
                    "authors": "Gaurav Maheshwari et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can the cleaned-up travel test no longer show you?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-124",
            "claim": "Most disagreement between people labeling LLM outputs comes from an underspecified task or from response style, not from random noise",
            "grade": "moderate",
            "boundary": "A ten-category taxonomy of diverging preferences, 2024. Repeated RLHF annotation under different task formats and annotators, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 193,
                    "title": "Diverging Preferences: When do Annotators Disagree and do Models Know?",
                    "url": "https://consensus.app/papers/details/68e0c9d97afa5584b81147d2ef6356ce/?utm_source=claude_desktop",
                    "authors": "Michael J.Q. Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 194,
                    "title": "Sources of Disagreement in Data for LLM Instruction Tuning",
                    "url": "https://consensus.app/papers/details/0feca2ef523253baa8fcf31de5af3115/?utm_source=claude_desktop",
                    "authors": "Russel Dsouza et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can the remaining tests no longer tell the team?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-113",
            "claim": "The correctness of an LLM feature is a distribution over runs, yet common LLM testing frameworks treat each run as an isolated pass or fail and do not aggregate repeated runs",
            "grade": "moderate",
            "boundary": "Six open-source LLM testing frameworks and an agent sensitivity study, 2025. Teams building LLM applications in 99 project reports named unpredictable output as a main testing problem, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Challenges in Testing Large Language Model-Based Software: A Faceted Taxonomy",
                    "url": "https://consensus.app/papers/details/f0373d5790c5567592d5b6a4af5b5d69/?utm_source=claude_desktop",
                    "authors": "Felix Dobslaw et al.",
                    "year": 2025
                },
                {
                    "n": 176,
                    "title": "Testing the Untestable? An Empirical Study on the Testing Process of LLM-Powered Software Systems",
                    "url": "https://consensus.app/papers/details/25248304fcf75ec3b282643df1beca4a/?utm_source=claude_desktop",
                    "authors": "Cleyton Magalhães et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can the second model notice in the Python code that the count can't?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-15",
            "claim": "For code translation and generation, judges that output a score directly correlate with human scores far better than lexical metrics: Pearson 81.32 against 34.23 for ChrF++ on code translation",
            "grade": "moderate",
            "boundary": "Seven judge methods on three 2024 software engineering datasets. Lexical answer matching correlated poorly with humans across 36 models and 15 tasks, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Can LLMs Replace Human Evaluators? An Empirical Study of LLM-as-a-Judge in Software Engineering",
                    "url": "https://consensus.app/papers/details/aff14473825a5b14a5320d5a44fbe6a8/?utm_source=claude_desktop",
                    "authors": "Rui-Qi Wang et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "BERT-as-a-Judge: A Robust Alternative to Lexical Methods for Efficient Reference-Based LLM Evaluation",
                    "url": "https://consensus.app/papers/details/c9974471bb5358bcb3f48ffdeced4894/?utm_source=claude_desktop",
                    "authors": "Hippolyte Gisserot-Boukhlef et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can the Spanish copy do to the score on your English quiz?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-29",
            "claim": "String-matching decontamination misses paraphrased and translated test items, and a 13B model trained on rephrased test data matched GPT-4",
            "grade": "strong",
            "boundary": "n-gram decontamination failed on MMLU, GSM8K and HumanEval, 2023. Translated test sets evaded overlap detection, 2024. GPT-2 models pre-trained from scratch showed n-gram definitions are inadequate, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Data Contamination Can Cross Language Barriers",
                    "url": "https://consensus.app/papers/details/120e53f4a94a5a0eab70d2a99a628c1d/?utm_source=claude_desktop",
                    "authors": "Feng Yao et al.",
                    "year": 2024
                },
                {
                    "n": 48,
                    "title": "Investigating Data Contamination for Pre-training Language Models",
                    "url": "https://consensus.app/papers/details/d2d323ab65e851cc8096fde8c386a119/?utm_source=claude_desktop",
                    "authors": "Minhao Jiang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-44",
            "claim": "An n-gram overlap check is enough to decontaminate a benchmark",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. It is documented as the usual decontamination method, and paraphrase and translation both evade it",
            "role": "distractor",
            "sources": [
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Data Contamination Can Cross Language Barriers",
                    "url": "https://consensus.app/papers/details/120e53f4a94a5a0eab70d2a99a628c1d/?utm_source=claude_desktop",
                    "authors": "Feng Yao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can these ten runs not tell you?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-04",
            "claim": "Position bias in LLM judges is systematic rather than random, and it grows as the two candidates get closer in quality",
            "grade": "strong",
            "boundary": "15 judges, over 150,000 instances, 2024. First reported for GPT-4 in 2023. Two production judges in 2026 kept position bias above 0.10 with test-retest reliability above 0.95",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Judging LLM-as-a-judge with MT-Bench and Chatbot Arena",
                    "url": "https://consensus.app/papers/details/ed80596b4bf35f5a96257cc63c9825b2/?utm_source=claude_desktop",
                    "authors": "Lian-Min Zheng et al.",
                    "year": 2023
                },
                {
                    "n": 4,
                    "title": "Judging the Judges: A Systematic Study of Position Bias in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/3be88f1fe8ba5fceb95543b3f72debc1/?utm_source=claude_desktop",
                    "authors": "Lin Shi et al.",
                    "year": 2024
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can this 100-question set not tell you?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-73",
            "claim": "About a hundred well-chosen items can estimate a large benchmark's score for models like those used to choose them",
            "grade": "strong",
            "boundary": "100 curated MMLU items reproduced 14,000-item results for 2024 leaderboard models. 100 reference instances worked up to GPT-4 of January 2024 and failed out of distribution. A random subset cut MMLU by 89 percent with at most 2.62 points of drift, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "tinyBenchmarks: evaluating LLMs with fewer examples",
                    "url": "https://consensus.app/papers/details/3a883af7de285053975c4703904c1431/?utm_source=claude_desktop",
                    "authors": "Felipe Maia Polo et al.",
                    "year": 2024
                },
                {
                    "n": 91,
                    "title": "100 instances is all you need: predicting the success of a new LLM on unseen data by testing on a few instances",
                    "url": "https://consensus.app/papers/details/3168932135f45a7ea13aeea824cc75d8/?utm_source=claude_desktop",
                    "authors": "Lorenzo Pacchiardi et al.",
                    "year": 2024
                },
                {
                    "n": 94,
                    "title": "MINCE: Shrinking LLM Evaluation Datasets via Few-Model Monte Carlo Calibration",
                    "url": "https://consensus.app/papers/details/af8d3470492454898aab4200f6b9f321/?utm_source=claude_desktop",
                    "authors": "Devleena Das et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can those careless clicks do to the top ten?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-58",
            "claim": "A small share of bad votes can move an open preference leaderboard: 10 percent of poor-quality votes moved a model up to 5 places",
            "grade": "strong",
            "boundary": "Chatbot Arena-style data, 2024. About a thousand targeted votes changed rankings in an offline Arena, 2025. Hundreds of rigged votes among 1.7 million historical votes raised a target model, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Challenges in Trustworthy Human Evaluation of Chatbots",
                    "url": "https://consensus.app/papers/details/8a743e41dee05b7d96b7eef84bf9443c/?utm_source=claude_desktop",
                    "authors": "Wen-Ting Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 84,
                    "title": "Exploring and Mitigating Adversarial Manipulation of Voting-Based Leaderboards",
                    "url": "https://consensus.app/papers/details/8ec4ac6323bd5d1cb89f1e0e2fb693dc/?utm_source=claude_desktop",
                    "authors": "Yangsibo Huang et al.",
                    "year": 2025
                },
                {
                    "n": 85,
                    "title": "Improving Your Model Ranking on Chatbot Arena by Vote Rigging",
                    "url": "https://consensus.app/papers/details/5afc29dfbd195dfcb1529762ebb8e817/?utm_source=claude_desktop",
                    "authors": "Rui Min et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-94",
            "claim": "A crowdsourced arena leaderboard is a fair measure that bad votes cannot move",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three 2025 papers describe Chatbot Arena as widely trusted as fair and accurate, then move rankings with small shares of bad or rigged votes",
            "role": "distractor",
            "sources": [
                {
                    "n": 84,
                    "title": "Exploring and Mitigating Adversarial Manipulation of Voting-Based Leaderboards",
                    "url": "https://consensus.app/papers/details/8ec4ac6323bd5d1cb89f1e0e2fb693dc/?utm_source=claude_desktop",
                    "authors": "Yangsibo Huang et al.",
                    "year": 2025
                },
                {
                    "n": 85,
                    "title": "Improving Your Model Ranking on Chatbot Arena by Vote Rigging",
                    "url": "https://consensus.app/papers/details/5afc29dfbd195dfcb1529762ebb8e817/?utm_source=claude_desktop",
                    "authors": "Rui Min et al.",
                    "year": 2025
                },
                {
                    "n": 81,
                    "title": "Challenges in Trustworthy Human Evaluation of Chatbots",
                    "url": "https://consensus.app/papers/details/8a743e41dee05b7d96b7eef84bf9443c/?utm_source=claude_desktop",
                    "authors": "Wen-Ting Zhao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can you conclude from the grades?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-72",
            "claim": "A judge with only modest human correlation can still rank models with high confidence on a large enough eval set, so lost correlation can be bought back with more items",
            "grade": "moderate",
            "boundary": "Monte Carlo simulation validated on RoSE summarization, 2024 GPT-era evaluators, with hundreds of items",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Characterizing the Confidence of Large Language Model-Based Automatic Evaluation Metrics",
                    "url": "https://consensus.app/papers/details/9b3925a8eb3c5810b6ca92fec6666462/?utm_source=claude_desktop",
                    "authors": "Rickard Stureborg et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can you prove to the auditor?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-121",
            "claim": "Published LLM evaluations rarely report the settings that decide a score, such as the exact model version, the number of runs, the temperature and the evaluation date",
            "grade": "strong",
            "boundary": "27.6 percent of 246 radiology studies gave the model version, 2026. 15.1 percent of 159 medical studies described how they handled randomness, 2025. 18.4 percent of papers stated an evaluation date, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Insufficient reporting quality in large language model studies in the field of radiology",
                    "url": "https://consensus.app/papers/details/5c0609e754ce5dcca836f637ac30d4a7/?utm_source=claude_desktop",
                    "authors": "Pae Sun Suh et al.",
                    "year": 2026
                },
                {
                    "n": 190,
                    "title": "Adherence of Studies on Large Language Models for Medical Applications Published in Leading Medical Journals According to the MI-CLEAR-LLM Checklist",
                    "url": "https://consensus.app/papers/details/e0860dc539f9504e87ecaca8d499ede9/?utm_source=claude_desktop",
                    "authors": "Ji-Su Ko et al.",
                    "year": 2025
                },
                {
                    "n": 191,
                    "title": "Frontier Lag: A Bibliometric Audit of Capability Misrepresentation in Academic AI Evaluation",
                    "url": "https://consensus.app/papers/details/2b9202f3828156fbb5ff38d181b03f32/?utm_source=claude_desktop",
                    "authors": "David Gringras et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can you say about the leak's extra points in the shipped model?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-92",
            "claim": "Contamination inflation fades with continued pretraining, and fine-tuning and RL afterwards bring it back, so a contamination audit belongs after post-training",
            "grade": "moderate",
            "boundary": "Controlled injection of GSM8K and MBPP items into Qwen2.5 and Gemma3 checkpoints, 2026. RL also inflated uncontaminated counterparts",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "The Impact of Post-training on Data Contamination",
                    "url": "https://consensus.app/papers/details/457654dee42b5a42831b002383d00b03/?utm_source=claude_desktop",
                    "authors": "Muhammed Yusuf Kocyigit et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can't a reader learn from this buying guide?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-121",
            "claim": "Published LLM evaluations rarely report the settings that decide a score, such as the exact model version, the number of runs, the temperature and the evaluation date",
            "grade": "strong",
            "boundary": "27.6 percent of 246 radiology studies gave the model version, 2026. 15.1 percent of 159 medical studies described how they handled randomness, 2025. 18.4 percent of papers stated an evaluation date, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Insufficient reporting quality in large language model studies in the field of radiology",
                    "url": "https://consensus.app/papers/details/5c0609e754ce5dcca836f637ac30d4a7/?utm_source=claude_desktop",
                    "authors": "Pae Sun Suh et al.",
                    "year": 2026
                },
                {
                    "n": 190,
                    "title": "Adherence of Studies on Large Language Models for Medical Applications Published in Leading Medical Journals According to the MI-CLEAR-LLM Checklist",
                    "url": "https://consensus.app/papers/details/e0860dc539f9504e87ecaca8d499ede9/?utm_source=claude_desktop",
                    "authors": "Ji-Su Ko et al.",
                    "year": 2025
                },
                {
                    "n": 191,
                    "title": "Frontier Lag: A Bibliometric Audit of Capability Misrepresentation in Academic AI Evaluation",
                    "url": "https://consensus.app/papers/details/2b9202f3828156fbb5ff38d181b03f32/?utm_source=claude_desktop",
                    "authors": "David Gringras et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What chance does the attacker have of getting the harmful advice at least once?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-50",
            "claim": "Single-shot safety evaluations misjudge borderline prompts: 18 to 28 percent of harmful prompts flipped between refusal and compliance across seeds and temperatures",
            "grade": "moderate",
            "boundary": "Llama 3.1 8B, Qwen 2.5 7B, Qwen 3 8B and Gemma 3 12B on 876 prompts, 2025. A 2026 safety harness that left the grader temperature unset ran at the provider default of 1.0 and flipped borderline items in up to about half of 20 runs. Models with similar shallow safety scores showed very different failure rates under repeated sampling, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The Instability of Safety: How Random Seeds and Temperature Expose Inconsistent LLM Refusal Behavior",
                    "url": "https://consensus.app/papers/details/c15250454561510683a4bde4f2acc315/?utm_source=claude_desktop",
                    "authors": "E. Larsen",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "Necessary but Not Sufficient: Temperature Control and Reproducibility in LLM-as-Judge Safety Evaluations",
                    "url": "https://consensus.app/papers/details/31a3f6894b07585aacd5ffa8821bdd92/?utm_source=claude_desktop",
                    "authors": "H. Tamba",
                    "year": 2026
                },
                {
                    "n": 204,
                    "title": "Evaluating LLM Safety Under Repeated Inference via Accelerated Prompt Stress Testing",
                    "url": "https://consensus.app/papers/details/82097c55bbf05972b26195aaa5842286/?utm_source=claude_desktop",
                    "authors": "Keita Broadwater",
                    "year": 2026
                }
            ]
        }
    ],
    "What change would make the math grader harder to fool?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-12",
            "claim": "A model optimized against a reference-free judge raises the judge's pass rate without raising accuracy, and a judge that solves the problem before it reads the candidate almost stops accepting wrong answers",
            "grade": "moderate",
            "boundary": "Qwen3 policies on GSM8K moved the pass rate from 0.72 to 0.94 while true accuracy stayed at 0.20. Committing an answer first cut the false-positive rate from 0.719 to 0.012, 2026. Models also exploit judge format biases on AlpacaEval and Chatbot Arena, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "From Lists to Emojis: How Format Bias Affects Model Alignment",
                    "url": "https://consensus.app/papers/details/61b06e4418e759c9a695187448c2a317/?utm_source=claude_desktop",
                    "authors": "Xuan-Chang Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What could explain the 21-point gap between the teacher's questions and the public ones?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-26",
            "claim": "Benchmark contamination is widespread in popular models and grows over time",
            "grade": "strong",
            "boundary": "1 to 45 percent contamination across six QA benchmarks for over 15 models, 2023. High contamination in Mistral, Llama, Yi and the top three Open LLM Leaderboard models, 2024. 8 to 18 percent of HumanEval found in RedPajama and StarCoder data. Test-set misuse across 31 LLMs on math benchmarks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "An Open-Source Data Contamination Report for Large Language Models",
                    "url": "https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "ConStat: Performance-Based Contamination Detection in Large Language Models",
                    "url": "https://consensus.app/papers/details/715e553f959c555fb8bb3743aba66d3e/?utm_source=claude_desktop",
                    "authors": "Jasper Dekoninck et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                },
                {
                    "n": 186,
                    "title": "Benchmarking Benchmark Leakage in Large Language Models",
                    "url": "https://consensus.app/papers/details/947b1796048b51f8bd56cb76085da613/?utm_source=claude_desktop",
                    "authors": "Rui-Jie Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What could have moved 34 replies from pass to fail?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-85",
            "claim": "The judge's prompt template changes its verdicts: semantically equivalent templates changed the majority outcome in 25 percent of tested cases",
            "grade": "moderate",
            "boundary": "GPT-4o-mini and GPT-4.1-mini, 2026. Template choice significantly changed 2024 judge reliability on summarization and helpfulness data",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The Coin Flip Judge? Reliability and Bias in LLM-as-a-Judge Evaluation",
                    "url": "https://consensus.app/papers/details/88dc4cd88c44598a90a595dd43372d92/?utm_source=claude_desktop",
                    "authors": "A. Yagubyan",
                    "year": 2026
                },
                {
                    "n": 125,
                    "title": "Systematic Evaluation of LLM-as-a-Judge in LLM Alignment Tasks: Explainable Metrics and Diverse Prompt Templates",
                    "url": "https://consensus.app/papers/details/2c0b46dd9fe55e6e9a2f6f91a8c42f5f/?utm_source=claude_desktop",
                    "authors": "Hui Wei et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What could make your colleague wrong about the 8,000 leaked questions?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-119",
            "claim": "Soft contamination by semantic duplicates is widespread in real training corpora, and training on those duplicates lifts scores even on held-out items from the same benchmark",
            "grade": "moderate",
            "boundary": "Semantic duplicates for 78 percent of CodeForces problems in the Olmo3 corpus, 2026. 8 to 18 percent of HumanEval in RedPajama and StarCoder data, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "Soft Contamination Means Benchmarks Test Shallow Generalization",
                    "url": "https://consensus.app/papers/details/b9a0e8d4f3da5167aa4f258ddd584ac1/?utm_source=claude_desktop",
                    "authors": "Ari Spiesberger et al.",
                    "year": 2026
                },
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What could you compare the hosted model's replies with to test your suspicion?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-99",
            "claim": "A provider can serve a changed model under the same name, and a cheap statistical test on a few outputs can detect even a small change",
            "grade": "moderate",
            "boundary": "Log-probability tracking detected one step of fine-tuning at about a thousandth of the cost of earlier audits, 2025 APIs. A rank-based test caught quantized, fine-tuned and substituted models, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Log Probability Tracking of LLM APIs",
                    "url": "https://consensus.app/papers/details/012cd0805e6e5eea89d287022d40d9be/?utm_source=claude_desktop",
                    "authors": "Timothée Chauvin et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Auditing Black-Box LLM APIs with a Rank-Based Uniformity Test",
                    "url": "https://consensus.app/papers/details/89ecc3ccd5d350ee826e6f76b3ae3f95/?utm_source=claude_desktop",
                    "authors": "Xiaoyuan Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What decided the winner in those 90 pairs?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-63",
            "claim": "An LLM-judged benchmark can produce confident rankings that are mostly noise: on Arena-Hard Auto, over 90 percent of one judge's verdict variance went unexplained by its own rubric",
            "grade": "moderate",
            "boundary": "DeepSeek-R1-32B and other popular 2025 judges, with factor correlations above 0.93 for most criteria. ELO-style aggregation masked the ranking uncertainty",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "When Judgment Becomes Noise: How Design Failures in LLM Judge Benchmarks Silently Undermine Validity",
                    "url": "https://consensus.app/papers/details/a8ff788e88265b0f937672e1debdb355/?utm_source=claude_desktop",
                    "authors": "Ben Feuer et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What decides most of these picks?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-04",
            "claim": "Position bias in LLM judges is systematic rather than random, and it grows as the two candidates get closer in quality",
            "grade": "strong",
            "boundary": "15 judges, over 150,000 instances, 2024. First reported for GPT-4 in 2023. Two production judges in 2026 kept position bias above 0.10 with test-retest reliability above 0.95",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Judging LLM-as-a-judge with MT-Bench and Chatbot Arena",
                    "url": "https://consensus.app/papers/details/ed80596b4bf35f5a96257cc63c9825b2/?utm_source=claude_desktop",
                    "authors": "Lian-Min Zheng et al.",
                    "year": 2023
                },
                {
                    "n": 4,
                    "title": "Judging the Judges: A Systematic Study of Position Bias in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/3be88f1fe8ba5fceb95543b3f72debc1/?utm_source=claude_desktop",
                    "authors": "Lin Shi et al.",
                    "year": 2024
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the alarm fail to see over the three releases?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-92",
            "claim": "Contamination inflation fades with continued pretraining, and fine-tuning and RL afterwards bring it back, so a contamination audit belongs after post-training",
            "grade": "moderate",
            "boundary": "Controlled injection of GSM8K and MBPP items into Qwen2.5 and Gemma3 checkpoints, 2026. RL also inflated uncontaminated counterparts",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "The Impact of Post-training on Data Contamination",
                    "url": "https://consensus.app/papers/details/457654dee42b5a42831b002383d00b03/?utm_source=claude_desktop",
                    "authors": "Muhammed Yusuf Kocyigit et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the lower temperature improve?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-19",
            "claim": "Lower judge temperature buys consistency rather than accuracy: sampled judging aligned better with humans than greedy judging, and higher temperature exposed uncertainty that greedy decoding hid",
            "grade": "moderate",
            "boundary": "2025 open models on BIGGENBench and EvalBiasBench. A 2026 study across judge models, prompting strategies and evaluation paradigms",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "An Empirical Study of LLM-as-a-Judge: How Design Choices Impact Evaluation Reliability",
                    "url": "https://consensus.app/papers/details/d4a91c8e14c954cd8e02c17b50c825d3/?utm_source=claude_desktop",
                    "authors": "Yusuke Yamauchi et al.",
                    "year": 2025
                },
                {
                    "n": 26,
                    "title": "The Necessity of Setting Temperature in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/135e029ec244523a828b2e1164a07e5a/?utm_source=claude_desktop",
                    "authors": "Lujun Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the made-up line earn those extra points for?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-84",
            "claim": "Judges are swayed by cues irrelevant to quality, such as fake references and authority markers, and so are human judges",
            "grade": "moderate",
            "boundary": "Thousands of evaluations of 2024 human and LLM judges on authority, beauty, gender and misinformation perturbations. 12 bias types persisted in advanced 2024 judges on specific tasks",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Humans or LLMs as the Judge? A Study on Judgement Bias",
                    "url": "https://consensus.app/papers/details/895f5340200d5175a307728c357ea381/?utm_source=claude_desktop",
                    "authors": "Guiming Hardy Chen et al.",
                    "year": 2024
                },
                {
                    "n": 124,
                    "title": "Justice or Prejudice? Quantifying Biases in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/91f4427dc72a599689a1fc8e396da088/?utm_source=claude_desktop",
                    "authors": "Jia-Yi Ye et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the math tutor bot learn from the tuning?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-12",
            "claim": "A model optimized against a reference-free judge raises the judge's pass rate without raising accuracy, and a judge that solves the problem before it reads the candidate almost stops accepting wrong answers",
            "grade": "moderate",
            "boundary": "Qwen3 policies on GSM8K moved the pass rate from 0.72 to 0.94 while true accuracy stayed at 0.20. Committing an answer first cut the false-positive rate from 0.719 to 0.012, 2026. Models also exploit judge format biases on AlpacaEval and Chatbot Arena, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "From Lists to Emojis: How Format Bias Affects Model Alignment",
                    "url": "https://consensus.app/papers/details/61b06e4418e759c9a695187448c2a317/?utm_source=claude_desktop",
                    "authors": "Xuan-Chang Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the model learn from the 300 reworded copies?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-119",
            "claim": "Soft contamination by semantic duplicates is widespread in real training corpora, and training on those duplicates lifts scores even on held-out items from the same benchmark",
            "grade": "moderate",
            "boundary": "Semantic duplicates for 78 percent of CodeForces problems in the Olmo3 corpus, 2026. 8 to 18 percent of HumanEval in RedPajama and StarCoder data, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "Soft Contamination Means Benchmarks Test Shallow Generalization",
                    "url": "https://consensus.app/papers/details/b9a0e8d4f3da5167aa4f258ddd584ac1/?utm_source=claude_desktop",
                    "authors": "Ari Spiesberger et al.",
                    "year": 2026
                },
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the new grading instructions improve?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-126",
            "claim": "Making judges agree more with each other does not bring them closer to human ratings",
            "grade": "moderate",
            "boundary": "Rubric clarification raised agreement among five judges from three providers on SummEval with no change in agreement with experts, 2026. Sample-level agreement fell well below model-level agreement, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 196,
                    "title": "Agreement Without Alignment: Label-Free Rubric Clarification Increases LLM-Judge Consensus but Not Agreement with Humans",
                    "url": "https://consensus.app/papers/details/dce9da32621851f4aa97836f04ca60a0/?utm_source=claude_desktop",
                    "authors": "Sangdo Han et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the provider's training improve?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-60",
            "claim": "Undisclosed private testing and selective disclosure biased Chatbot Arena scores toward a few providers",
            "grade": "moderate",
            "boundary": "One provider tested 27 private variants before the Llama 4 release, and extra arena data gave up to 112 percent relative gains on the arena distribution, 2025. One large audit",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "The Leaderboard Illusion",
                    "url": "https://consensus.app/papers/details/ba61da35437152bcac29c99af5194e09/?utm_source=claude_desktop",
                    "authors": "Shivalika Singh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the team's rule for keeping changes mostly collect?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-53",
            "claim": "Seed variance in benchmark scores is large enough that small differences between training choices are not meaningful, and item response theory did little to reduce it",
            "grade": "moderate",
            "boundary": "Llama-2-era open models and models pretrained from scratch, 2024. Repeated runs widened the prediction interval of a benchmark score, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Quantifying Variance in Evaluation Benchmarks",
                    "url": "https://consensus.app/papers/details/8bbb87eb98d0558ab65646d90eb20a1a/?utm_source=claude_desktop",
                    "authors": "Lovish Madaan et al.",
                    "year": 2024
                },
                {
                    "n": 64,
                    "title": "Towards Reproducible LLM Evaluation: Quantifying Uncertainty in LLM Benchmark Scores",
                    "url": "https://consensus.app/papers/details/905c6740e6065c158a56a3be42ab1220/?utm_source=claude_desktop",
                    "authors": "Robert E. Blackwell et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the tester miss about someone who sends the same words 30 times?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-50",
            "claim": "Single-shot safety evaluations misjudge borderline prompts: 18 to 28 percent of harmful prompts flipped between refusal and compliance across seeds and temperatures",
            "grade": "moderate",
            "boundary": "Llama 3.1 8B, Qwen 2.5 7B, Qwen 3 8B and Gemma 3 12B on 876 prompts, 2025. A 2026 safety harness that left the grader temperature unset ran at the provider default of 1.0 and flipped borderline items in up to about half of 20 runs. Models with similar shallow safety scores showed very different failure rates under repeated sampling, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The Instability of Safety: How Random Seeds and Temperature Expose Inconsistent LLM Refusal Behavior",
                    "url": "https://consensus.app/papers/details/c15250454561510683a4bde4f2acc315/?utm_source=claude_desktop",
                    "authors": "E. Larsen",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "Necessary but Not Sufficient: Temperature Control and Reproducibility in LLM-as-Judge Safety Evaluations",
                    "url": "https://consensus.app/papers/details/31a3f6894b07585aacd5ffa8821bdd92/?utm_source=claude_desktop",
                    "authors": "H. Tamba",
                    "year": 2026
                },
                {
                    "n": 204,
                    "title": "Evaluating LLM Safety Under Repeated Inference via Accelerated Prompt Stress Testing",
                    "url": "https://consensus.app/papers/details/82097c55bbf05972b26195aaa5842286/?utm_source=claude_desktop",
                    "authors": "Keita Broadwater",
                    "year": 2026
                }
            ]
        }
    ],
    "What differs between the two sets, apart from the bot that wrote them?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-67",
            "claim": "Context that a judge should ignore, such as earlier grades in the session or facts about the author, shifts its scores",
            "grade": "moderate",
            "boundary": "Student-history framing shifted 16 percent of 39,997 paired grades across eight open-weight models, 2026. Continuous interaction history drifted Grok and GPT grading standards away from expert scores, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "GradeDrift-LLM: Measuring Student-History-Induced Score Drift in LLM-Based Automated Grading",
                    "url": "https://consensus.app/papers/details/30583003e6c554039afa62d1c06cd796/?utm_source=claude_desktop",
                    "authors": "Cătălin Anghel et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "Impacts of Histories and Models on LLM Grading: A Study in Advanced Software Engineering Courses",
                    "url": "https://consensus.app/papers/details/5a9d50d1aa565fb9a97510622eddb6ce/?utm_source=claude_desktop",
                    "authors": "Qi-Li Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the 15 finished license questions show about the model?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-118",
            "claim": "Under simulated leakage, n-gram accuracy on a model's own continuations detects leaked benchmark items better than the other detection methods tested",
            "grade": "moderate",
            "boundary": "Continual pretraining with simulated leakage, 2025. Perplexity and n-gram accuracy across 31 LLMs on math benchmarks found test-set misuse, 2024. Repeated exposure is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 185,
                    "title": "Simulating Training Data Leakage in Multiple-Choice Benchmarks for LLM Evaluation",
                    "url": "https://consensus.app/papers/details/4380dd24288f5c9fa3f16fb6b0a6930f/?utm_source=claude_desktop",
                    "authors": "Naila Shafirni Hidayat et al.",
                    "year": 2025
                },
                {
                    "n": 186,
                    "title": "Benchmarking Benchmark Leakage in Large Language Models",
                    "url": "https://consensus.app/papers/details/947b1796048b51f8bd56cb76085da613/?utm_source=claude_desktop",
                    "authors": "Rui-Jie Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do the 27 mistakes show?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-103",
            "claim": "A benchmark that looks saturated can hide unreliable behavior that a cleaned version exposes",
            "grade": "moderate",
            "boundary": "Platinum revisions of 15 popular benchmarks showed 2025 frontier models still failing simple tasks such as elementary math word problems",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Do Large Language Model Benchmarks Test Reliability?",
                    "url": "https://consensus.app/papers/details/ebbca0ba4e925d54b39aa5116a9623f5/?utm_source=claude_desktop",
                    "authors": "Joshua Vendrow et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do the 8 extra points mean?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-102",
            "claim": "Correcting a benchmark's label errors changes the measured scores and the gaps between models",
            "grade": "strong",
            "boundary": "Corrected FOLIO labels raised Gemma 4, Qwen3 and GPT-4o-mini by 11 to 23 points, 2026. Original MedCalc-Bench labels understated frontier accuracy by 16 to 23 points, 2025. Many apparent LLM mistakes on TRUE and SummEval were label errors, 2024. A code benchmark audit changed 9 percent of labels and doubled the best-to-worst spread, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Fixing FOLIO and MALLS: Verified Annotations and an LLM-assisted Framework to Focus Human Relabeling",
                    "url": "https://consensus.app/papers/details/fa3d13f667085efdafcc7fbc01e6017a/?utm_source=claude_desktop",
                    "authors": "Andrea Brunello et al.",
                    "year": 2026
                },
                {
                    "n": 155,
                    "title": "Scalable Stewardship of an LLM-Assisted Clinical Benchmark with Physician Oversight",
                    "url": "https://consensus.app/papers/details/b1ad3e122fba5a679d837c29c2d799b7/?utm_source=claude_desktop",
                    "authors": "Junze Ye et al.",
                    "year": 2025
                },
                {
                    "n": 156,
                    "title": "Are LLMs Better than Reported? Detecting Label Errors and Mitigating Their Effect on Model Performance",
                    "url": "https://consensus.app/papers/details/458fed414773569abfc077c97c26b282/?utm_source=claude_desktop",
                    "authors": "Omer Nahum et al.",
                    "year": 2024
                },
                {
                    "n": 157,
                    "title": "CodeAssay: A Multi-Metric Benchmark with Audited Ground Truth for LLM Code Generation",
                    "url": "https://consensus.app/papers/details/0aa43730a2a05eebb707fd41484342c7/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the extra votes on the two emails give you?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-80",
            "claim": "Single-trial judging is too noisy for a decision: pairwise verdicts flipped on 13.6 percent of identical trials, and about 11 trials were needed for a majority to recover the stable verdict",
            "grade": "moderate",
            "boundary": "GPT-4o-mini and GPT-4.1-mini on 29 tasks with 50 trials each, 2026. Deterministic decoding reduced the flips without ending them. Single-shot judgments on single-turn and multi-turn benchmarks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The Coin Flip Judge? Reliability and Bias in LLM-as-a-Judge Evaluation",
                    "url": "https://consensus.app/papers/details/88dc4cd88c44598a90a595dd43372d92/?utm_source=claude_desktop",
                    "authors": "A. Yagubyan",
                    "year": 2026
                },
                {
                    "n": 119,
                    "title": "Can You Trust LLM Judgments? Reliability of LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/90dd96c975d957378fb39d9c263c243c/?utm_source=claude_desktop",
                    "authors": "Kayla Schroeder et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do the five clean replies say about your fix?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-21",
            "claim": "Under settings configured to be deterministic, accuracy varied by up to 15 percent across ten runs, with a gap of up to 70 percent between the best and worst possible runs",
            "grade": "moderate",
            "boundary": "Five 2024 models, eight tasks, zero-shot and few-shot. Six 2026 models gave considerably different data analyses over ten identical executions",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Non-Determinism of\"Deterministic\"LLM Settings",
                    "url": "https://consensus.app/papers/details/7b6e3d3dd6b65968ab444fbac7331574/?utm_source=claude_desktop",
                    "authors": "B. Atil et al.",
                    "year": 2024
                },
                {
                    "n": 70,
                    "title": "Same Prompt, Different Outcomes: Evaluating the Reproducibility of Data Analysis by LLMs",
                    "url": "https://consensus.app/papers/details/093e32b4007856568a4764e8468389fc/?utm_source=claude_desktop",
                    "authors": "Jiaxin Cui et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the matching numbers for the support replies suggest?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-63",
            "claim": "An LLM-judged benchmark can produce confident rankings that are mostly noise: on Arena-Hard Auto, over 90 percent of one judge's verdict variance went unexplained by its own rubric",
            "grade": "moderate",
            "boundary": "DeepSeek-R1-32B and other popular 2025 judges, with factor correlations above 0.93 for most criteria. ELO-style aggregation masked the ranking uncertainty",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "When Judgment Becomes Noise: How Design Failures in LLM Judge Benchmarks Silently Undermine Validity",
                    "url": "https://consensus.app/papers/details/a8ff788e88265b0f937672e1debdb355/?utm_source=claude_desktop",
                    "authors": "Ben Feuer et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do the model's grades mostly follow?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-82",
            "claim": "Judges anchor on surface features and rubric wording rather than on the substance of the answer",
            "grade": "moderate",
            "boundary": "Judge scores were partly predictable from the rubric text alone, and judges often failed to update when the answer was reversed, 2026. Sharing a rubric structure restored 62 percent of judge agreement, 2026. Six LLMs confused linguistic form with reliability, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Judging LLM-as-a-Judge: Concerning Rubric Artifacts in LLM-based Automated Text Generation Evaluation",
                    "url": "https://consensus.app/papers/details/4c07c2f8bebb57be86e5682894f65be2/?utm_source=claude_desktop",
                    "authors": "Anshul Bagaria et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "The simulation of judgment in LLMs",
                    "url": "https://consensus.app/papers/details/2561d680099a5bd395aab8bc2ddadea1/?utm_source=claude_desktop",
                    "authors": "Edoardo Loru et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do the rising ticks say about the checklist?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-74",
            "claim": "Evaluation criteria shift while people grade outputs, because grading outputs is how people work out the criteria",
            "grade": "moderate",
            "boundary": "EvalGen users, 2024. Criteria drifted between a priori and a posteriori stages for experts, lay users and LLMs, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences",
                    "url": "https://consensus.app/papers/details/a88c3634fdbe53619e3df4565c4c678d/?utm_source=claude_desktop",
                    "authors": "Shreya Shankar et al.",
                    "year": 2024
                },
                {
                    "n": 96,
                    "title": "Designing Staged Evaluation Workflows for LLMs: Integrating Domain Experts, Lay Users, and Model-Generated Evaluation Criteria",
                    "url": "https://consensus.app/papers/details/42a78632e9f25bd2a3f35daa5a63cc00/?utm_source=claude_desktop",
                    "authors": "Annalisa Szymanski et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-97",
            "claim": "You can fix the evaluation criteria completely before you read any model output",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Evaluation tooling is documented as assuming criteria independent of the outputs observed, and users and experts revised criteria as they graded",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences",
                    "url": "https://consensus.app/papers/details/a88c3634fdbe53619e3df4565c4c678d/?utm_source=claude_desktop",
                    "authors": "Shreya Shankar et al.",
                    "year": 2024
                },
                {
                    "n": 96,
                    "title": "Designing Staged Evaluation Workflows for LLMs: Integrating Domain Experts, Lay Users, and Model-Generated Evaluation Criteria",
                    "url": "https://consensus.app/papers/details/42a78632e9f25bd2a3f35daa5a63cc00/?utm_source=claude_desktop",
                    "authors": "Annalisa Szymanski et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do the three lists of flagged questions prove?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-117",
            "claim": "Contamination detectors disagree with each other, miss contamination added during instruction tuning, and can be evaded on purpose while scores stay inflated",
            "grade": "moderate",
            "boundary": "Five detection approaches against four state-of-the-art LLMs on eight datasets, 2024. A simple deliberate contamination method evaded every current detector, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "Towards Data Contamination Detection for Modern Large Language Models: Limitations, Inconsistencies, and Oracle Challenges",
                    "url": "https://consensus.app/papers/details/997027ee2beb5b028851b335ce445e58/?utm_source=claude_desktop",
                    "authors": "Vinay Samuel et al.",
                    "year": 2024
                },
                {
                    "n": 184,
                    "title": "Evading Data Contamination Detection for Language Models is (too) Easy",
                    "url": "https://consensus.app/papers/details/f9b6ce81126456fba189eaa53ddbfc6e/?utm_source=claude_desktop",
                    "authors": "Jasper Dekoninck et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do the three scores say about the new setting?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-53",
            "claim": "Seed variance in benchmark scores is large enough that small differences between training choices are not meaningful, and item response theory did little to reduce it",
            "grade": "moderate",
            "boundary": "Llama-2-era open models and models pretrained from scratch, 2024. Repeated runs widened the prediction interval of a benchmark score, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Quantifying Variance in Evaluation Benchmarks",
                    "url": "https://consensus.app/papers/details/8bbb87eb98d0558ab65646d90eb20a1a/?utm_source=claude_desktop",
                    "authors": "Lovish Madaan et al.",
                    "year": 2024
                },
                {
                    "n": 64,
                    "title": "Towards Reproducible LLM Evaluation: Quantifying Uncertainty in LLM Benchmark Scores",
                    "url": "https://consensus.app/papers/details/905c6740e6065c158a56a3be42ab1220/?utm_source=claude_desktop",
                    "authors": "Robert E. Blackwell et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do the visitors lack for comparing the tax answers?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-61",
            "claim": "Crowdsourced arena votes agree well with expert raters on the same comparisons",
            "grade": "moderate",
            "boundary": "Over 240,000 votes on 2024 models. Crowd and expert preferences on 2023 models agreed at the level of inter-human agreement",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference",
                    "url": "https://consensus.app/papers/details/8942bc52c8915f53a9808a35b01d00f3/?utm_source=claude_desktop",
                    "authors": "Wei-Lin Chiang et al.",
                    "year": 2024
                },
                {
                    "n": 1,
                    "title": "Judging LLM-as-a-judge with MT-Bench and Chatbot Arena",
                    "url": "https://consensus.app/papers/details/ed80596b4bf35f5a96257cc63c9825b2/?utm_source=claude_desktop",
                    "authors": "Lian-Min Zheng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do these results prove about A against C?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-64",
            "claim": "Judge preferences are not transitive, so rankings against a single baseline model depend on which baseline is chosen, and round-robin comparison with a Bradley-Terry model repairs much of it",
            "grade": "moderate",
            "boundary": "AlpacaEval with 2025 judges. Spearman correlation with Chatbot Arena rose from 95.0 to 96.4 percent",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Investigating Non-Transitivity in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/b0ecce397ddf5cb487a154ea3076f821/?utm_source=claude_desktop",
                    "authors": "Yi Xu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do those grades mostly depend on?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-82",
            "claim": "Judges anchor on surface features and rubric wording rather than on the substance of the answer",
            "grade": "moderate",
            "boundary": "Judge scores were partly predictable from the rubric text alone, and judges often failed to update when the answer was reversed, 2026. Sharing a rubric structure restored 62 percent of judge agreement, 2026. Six LLMs confused linguistic form with reliability, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Judging LLM-as-a-Judge: Concerning Rubric Artifacts in LLM-based Automated Text Generation Evaluation",
                    "url": "https://consensus.app/papers/details/4c07c2f8bebb57be86e5682894f65be2/?utm_source=claude_desktop",
                    "authors": "Anshul Bagaria et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "The simulation of judgment in LLMs",
                    "url": "https://consensus.app/papers/details/2561d680099a5bd395aab8bc2ddadea1/?utm_source=claude_desktop",
                    "authors": "Edoardo Loru et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do you gain with the 15 pairs?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-64",
            "claim": "Judge preferences are not transitive, so rankings against a single baseline model depend on which baseline is chosen, and round-robin comparison with a Bradley-Terry model repairs much of it",
            "grade": "moderate",
            "boundary": "AlpacaEval with 2025 judges. Spearman correlation with Chatbot Arena rose from 95.0 to 96.4 percent",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Investigating Non-Transitivity in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/b0ecce397ddf5cb487a154ea3076f821/?utm_source=claude_desktop",
                    "authors": "Yi Xu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do you know after the broken JSON test passes?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-39",
            "claim": "Tests in open-source LLM agent applications are mostly narrow unit tests with heavy mocking and shallow assertions",
            "grade": "moderate",
            "boundary": "2,572 test methods from 240 modules plus 10 practitioner interviews, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Tangent: An Empirical Study of Testing Practices for LLM-Based Agent Applications",
                    "url": "https://consensus.app/papers/details/97d16ac9c16a5a6e90a25b52d9333804/?utm_source=claude_desktop",
                    "authors": "Rangeet Pan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you learn from message A's 62?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-106",
            "claim": "Lexical overlap metrics such as BLEU and ROUGE correlate poorly with human judgment on open-ended generation",
            "grade": "strong",
            "boundary": "GPT-4-based G-Eval against BLEU and ROUGE on summarization and dialogue, 2023. BLEURT on WMT, 2020. 37 clinical-note studies, 2025. ROUGE-L tracked humans well on short English answers and failed on free-form and cross-lingual tasks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment",
                    "url": "https://consensus.app/papers/details/88a4f4e8050459ac81e3ee873691ad81/?utm_source=claude_desktop",
                    "authors": "Yang Liu et al.",
                    "year": 2023
                },
                {
                    "n": 163,
                    "title": "BLEURT: Learning Robust Metrics for Text Generation",
                    "url": "https://consensus.app/papers/details/bc3a2a8fcbd95529b809c8e91057762b/?utm_source=claude_desktop",
                    "authors": "T. Sellam et al.",
                    "year": 2020
                },
                {
                    "n": 164,
                    "title": "Measuring the Quality of AI-Generated Clinical Notes: A Systematic Review and Experimental Benchmark of Evaluation Methods",
                    "url": "https://consensus.app/papers/details/1fc0bd65103650aba4fd99d542e68fcc/?utm_source=claude_desktop",
                    "authors": "Alexandra Dahlberg et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "How Reliable Are Automatic Evaluation Methods for Instruction-Tuned LLMs?",
                    "url": "https://consensus.app/papers/details/0c8be223f482533a951d67331575d9a5/?utm_source=claude_desktop",
                    "authors": "Ehsan Doostmohammadi et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-110",
            "claim": "A higher BLEU or ROUGE score means a better generated answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. These metrics are documented as the dominant quality indicators in NLG and clinical-note studies, and they penalize good paraphrases while missing factual errors",
            "role": "distractor",
            "sources": [
                {
                    "n": 169,
                    "title": "What Are We Measuring in NLG? A Meta-Analysis of Evaluation Trends 2020-2025",
                    "url": "https://consensus.app/papers/details/6cb1c44594f852bfb162c04900ca6a8c/?utm_source=claude_desktop",
                    "authors": "Jing Yang et al.",
                    "year": 2026
                },
                {
                    "n": 164,
                    "title": "Measuring the Quality of AI-Generated Clinical Notes: A Systematic Review and Experimental Benchmark of Evaluation Methods",
                    "url": "https://consensus.app/papers/details/1fc0bd65103650aba4fd99d542e68fcc/?utm_source=claude_desktop",
                    "authors": "Alexandra Dahlberg et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do you need for a fair final score now?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-123",
            "claim": "Teams rarely lock the test set before they tune prompts, which lets the test data leak into the setup",
            "grade": "moderate",
            "boundary": "Locking was not reported for 99.8 percent of 440 tasks in 229 studies, 2026. Test-data independence was reported in 13.2 percent of 159 medical studies, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 192,
                    "title": "Large language models for systematic reviews were reported to perform well but rarely with verifiable safeguards: a cross-sectional study.",
                    "url": "https://consensus.app/papers/details/6b64d411081f5d8ebc90283055c93da2/?utm_source=claude_desktop",
                    "authors": "H. Lai et al.",
                    "year": 2026
                },
                {
                    "n": 190,
                    "title": "Adherence of Studies on Large Language Models for Medical Applications Published in Leading Medical Journals According to the MI-CLEAR-LLM Checklist",
                    "url": "https://consensus.app/papers/details/e0860dc539f9504e87ecaca8d499ede9/?utm_source=claude_desktop",
                    "authors": "Ji-Su Ko et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do you need to compare the two support graders fairly?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-125",
            "claim": "How agreement is computed, such as which cases are excluded and how verdicts are pooled, can move a judge's reported accuracy from 0.55 to 0.90 without changing a single verdict",
            "grade": "moderate",
            "boundary": "Three published 2026 LLM-judge evaluations reanalysed. Cohen's kappa ran 33 to 41 points below exact match on MT-Bench, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 195,
                    "title": "Agreement Metrics for LLM-as-Judge Evaluation: What to Report and Why",
                    "url": "https://consensus.app/papers/details/2bb278a8a6cf5b198abb651be073bb10/?utm_source=claude_desktop",
                    "authors": "D. Rao et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you need to know before that 4.6 means much?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-109",
            "claim": "Published work rarely validates its LLM judges: fewer than 8 percent of papers that used one checked it against human judgment, while BLEU and ROUGE stayed the primary indicators",
            "grade": "moderate",
            "boundary": "3,334 NLG papers from four major NLP conferences, 2020 to 2025",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "What Are We Measuring in NLG? A Meta-Analysis of Evaluation Trends 2020-2025",
                    "url": "https://consensus.app/papers/details/6cb1c44594f852bfb162c04900ca6a8c/?utm_source=claude_desktop",
                    "authors": "Jing Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you now know about the 78%?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-35",
            "claim": "Small benchmark perturbations, such as a change of answer-choice order or answer-selection method, move a model up to 8 places on an MMLU leaderboard",
            "grade": "moderate",
            "boundary": "2024 open models. Shuffling the answer contents lowered MMLU accuracy for every 2024 model tested, unequally. Prompt wording sensitivity is owned by `prompting`, see the header",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "When Benchmarks are Targets: Revealing the Sensitivity of Large Language Model Leaderboards",
                    "url": "https://consensus.app/papers/details/4f0588216ffc5aa5b198666646912534/?utm_source=claude_desktop",
                    "authors": "Norah A. Alzahrani et al.",
                    "year": 2024
                },
                {
                    "n": 170,
                    "title": "Changing Answer Order Can Decrease MMLU Accuracy",
                    "url": "https://consensus.app/papers/details/62c9b6ce8a325938936e79849cc3a704/?utm_source=claude_desktop",
                    "authors": "Vipul Gupta et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do you now know about the model's replies to those 8 questions?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-101",
            "claim": "Popular benchmarks carry many ground-truth errors: an estimated 6.49 percent of MMLU questions are wrong, and 57 percent of its Virology subset",
            "grade": "strong",
            "boundary": "MMLU-Redux, 2024. An item response theory audit of seven benchmarks with 114 models, 2026. At least 3.3 percent across 10 common test sets, 2021. About 37 percent of BIRD and 27 percent of Spider, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Are We Done with MMLU?",
                    "url": "https://consensus.app/papers/details/64c1b36b05af5572ba5c27d44cb6e4f4/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2024
                },
                {
                    "n": 151,
                    "title": "Auditing LLM Benchmarks with Item Response Theory",
                    "url": "https://consensus.app/papers/details/1c6e37e45b3859eb82d48b33c4514216/?utm_source=claude_desktop",
                    "authors": "Sander Land et al.",
                    "year": 2026
                },
                {
                    "n": 152,
                    "title": "Pervasive Label Errors in Test Sets Destabilize Machine Learning Benchmarks",
                    "url": "https://consensus.app/papers/details/61419890976a55e0990dfc0d114301be/?utm_source=claude_desktop",
                    "authors": "Curtis G. Northcutt et al.",
                    "year": 2021
                },
                {
                    "n": 153,
                    "title": "SALUS: Automated Auditing of NL-to-SQL Benchmarks through Weak Supervision of Multi-Agent Output",
                    "url": "https://consensus.app/papers/details/db843560baef5affacad06ec021ed870/?utm_source=claude_desktop",
                    "authors": "Shi-Yuan Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you still have to find out before you tell users about the shift?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-99",
            "claim": "A provider can serve a changed model under the same name, and a cheap statistical test on a few outputs can detect even a small change",
            "grade": "moderate",
            "boundary": "Log-probability tracking detected one step of fine-tuning at about a thousandth of the cost of earlier audits, 2025 APIs. A rank-based test caught quantized, fine-tuned and substituted models, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Log Probability Tracking of LLM APIs",
                    "url": "https://consensus.app/papers/details/012cd0805e6e5eea89d287022d40d9be/?utm_source=claude_desktop",
                    "authors": "Timothée Chauvin et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Auditing Black-Box LLM APIs with a Rank-Based Uniformity Test",
                    "url": "https://consensus.app/papers/details/89ecc3ccd5d350ee826e6f76b3ae3f95/?utm_source=claude_desktop",
                    "authors": "Xiaoyuan Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does a model's overall score on that site mostly reflect?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-36",
            "claim": "Benchmark items are not a random sample of any one use case: correlations among items change model rankings, and arena prompts skew toward some topics",
            "grade": "moderate",
            "boundary": "Major benchmarks, 2024. LMArena data, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Examining the robustness of LLM evaluation to the distributional assumptions of benchmarks",
                    "url": "https://consensus.app/papers/details/b0147689380e54ec9710315b27ea5a2f/?utm_source=claude_desktop",
                    "authors": "Melissa Ailem et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "Who Defines “Best”? Towards Interactive, User-Defined Evaluation of LLM Leaderboards",
                    "url": "https://consensus.app/papers/details/d890c5d4629f50018e9397c9f832a229/?utm_source=claude_desktop",
                    "authors": "Mi-Gyeong Jung et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does first place tell you about reading receipts?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-37",
            "claim": "General benchmark scores predict downstream performance only for a narrow set of tasks",
            "grade": "moderate",
            "boundary": "23 models from six families, four commonsense benchmarks and eight downstream tasks, with leave-one-family-out validation, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Benchmarking the Benchmarks: Testing the Predictive Validity of Commonsense Benchmarks",
                    "url": "https://consensus.app/papers/details/5bb98f5f0fe7581e91781731ec2e67ec/?utm_source=claude_desktop",
                    "authors": "I. Gevers et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-45",
            "claim": "A higher leaderboard rank means a better model for your task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Rankings are documented as taken at face value, and they move with answer-choice order and predict downstream work for few tasks",
            "role": "distractor",
            "sources": [
                {
                    "n": 52,
                    "title": "When Benchmarks are Targets: Revealing the Sensitivity of Large Language Model Leaderboards",
                    "url": "https://consensus.app/papers/details/4f0588216ffc5aa5b198666646912534/?utm_source=claude_desktop",
                    "authors": "Norah A. Alzahrani et al.",
                    "year": 2024
                },
                {
                    "n": 54,
                    "title": "Benchmarking the Benchmarks: Testing the Predictive Validity of Commonsense Benchmarks",
                    "url": "https://consensus.app/papers/details/5bb98f5f0fe7581e91781731ec2e67ec/?utm_source=claude_desktop",
                    "authors": "I. Gevers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does model A's 8-point lead tell you?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-76",
            "claim": "A benchmark generated by an LLM favors the model that generated it",
            "grade": "strong",
            "boundary": "Self-bias made each model rank itself first on translation and Chatbot Arena tasks, 2025. Self-generated benchmarks inflated scores through domain, style and wrong labels, 2025. Smaller 2024 LLMs favored their own data and larger ones did not",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "When LLMs Benchmark Themselves: Deconstructing Self-Bias in Automated Evaluation",
                    "url": "https://consensus.app/papers/details/2e6ed777ed1656dc8b61c4a68a251334/?utm_source=claude_desktop",
                    "authors": "Wenda Xu et al.",
                    "year": 2025
                },
                {
                    "n": 108,
                    "title": "Silencer: From Discovery to Mitigation of Self-Bias in LLM-as-Benchmark-Generator",
                    "url": "https://consensus.app/papers/details/d3df6394db915b8cbaa96e05ca0f804d/?utm_source=claude_desktop",
                    "authors": "Pei-Wen Yuan et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "Efficacy of Synthetic Data as a Benchmark",
                    "url": "https://consensus.app/papers/details/609a16263386592f98189ae8b884b679/?utm_source=claude_desktop",
                    "authors": "Gaurav Maheshwari et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-95",
            "claim": "A benchmark generated by an LLM is a neutral substitute for a human-curated one",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. LLM-generated benchmarks are documented as a cheap and growing alternative, and they favor their generator and run easier than human-written sets",
            "role": "distractor",
            "sources": [
                {
                    "n": 107,
                    "title": "When LLMs Benchmark Themselves: Deconstructing Self-Bias in Automated Evaluation",
                    "url": "https://consensus.app/papers/details/2e6ed777ed1656dc8b61c4a68a251334/?utm_source=claude_desktop",
                    "authors": "Wenda Xu et al.",
                    "year": 2025
                },
                {
                    "n": 110,
                    "title": "What Has Been Lost with Synthetic Evaluation?",
                    "url": "https://consensus.app/papers/details/9353e5db2f6e574ba7104d3f5746368f/?utm_source=claude_desktop",
                    "authors": "Alexander Gill et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does taking the top 10 do to the share of models that read the test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-26",
            "claim": "Benchmark contamination is widespread in popular models and grows over time",
            "grade": "strong",
            "boundary": "1 to 45 percent contamination across six QA benchmarks for over 15 models, 2023. High contamination in Mistral, Llama, Yi and the top three Open LLM Leaderboard models, 2024. 8 to 18 percent of HumanEval found in RedPajama and StarCoder data. Test-set misuse across 31 LLMs on math benchmarks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "An Open-Source Data Contamination Report for Large Language Models",
                    "url": "https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "ConStat: Performance-Based Contamination Detection in Large Language Models",
                    "url": "https://consensus.app/papers/details/715e553f959c555fb8bb3743aba66d3e/?utm_source=claude_desktop",
                    "authors": "Jasper Dekoninck et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                },
                {
                    "n": 186,
                    "title": "Benchmarking Benchmark Leakage in Large Language Models",
                    "url": "https://consensus.app/papers/details/947b1796048b51f8bd56cb76085da613/?utm_source=claude_desktop",
                    "authors": "Rui-Jie Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that count of 55 tell you about the panel?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-13",
            "claim": "An ensemble of judges does not remove shared judge bias",
            "grade": "moderate",
            "boundary": "A strict three-judge ensemble across Qwen, Llama and Gemma still accepted 55 percent of hacked answers, 2026. Majority voting over 14 judges did not fix leniency, 2025. A jury of 2026 frontier judges matched clinicians on one more criterion of 11",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Human evaluators vs. LLM-as-a-Judge: toward scalable evaluation of GenAI in global health.",
                    "url": "https://consensus.app/papers/details/407473c8f5a955ea87a21aa4690d157a/?utm_source=claude_desktop",
                    "authors": "G. Williams et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-47",
            "claim": "Several judges voting cancel out the bias of each judge",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Majority voting and juries were proposed as mitigations and measured short in three independent studies",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "Human evaluators vs. LLM-as-a-Judge: toward scalable evaluation of GenAI in global health.",
                    "url": "https://consensus.app/papers/details/407473c8f5a955ea87a21aa4690d157a/?utm_source=claude_desktop",
                    "authors": "G. Williams et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the 100-question score estimate today?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-73",
            "claim": "About a hundred well-chosen items can estimate a large benchmark's score for models like those used to choose them",
            "grade": "strong",
            "boundary": "100 curated MMLU items reproduced 14,000-item results for 2024 leaderboard models. 100 reference instances worked up to GPT-4 of January 2024 and failed out of distribution. A random subset cut MMLU by 89 percent with at most 2.62 points of drift, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "tinyBenchmarks: evaluating LLMs with fewer examples",
                    "url": "https://consensus.app/papers/details/3a883af7de285053975c4703904c1431/?utm_source=claude_desktop",
                    "authors": "Felipe Maia Polo et al.",
                    "year": 2024
                },
                {
                    "n": 91,
                    "title": "100 instances is all you need: predicting the success of a new LLM on unseen data by testing on a few instances",
                    "url": "https://consensus.app/papers/details/3168932135f45a7ea13aeea824cc75d8/?utm_source=claude_desktop",
                    "authors": "Lorenzo Pacchiardi et al.",
                    "year": 2024
                },
                {
                    "n": 94,
                    "title": "MINCE: Shrinking LLM Evaluation Datasets via Few-Model Monte Carlo Calibration",
                    "url": "https://consensus.app/papers/details/af8d3470492454898aab4200f6b9f321/?utm_source=claude_desktop",
                    "authors": "Devleena Das et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the 62% describe?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-122",
            "claim": "Most published evaluations test models already behind the frontier at the time they ran, and the gap is growing",
            "grade": "moderate",
            "boundary": "18,574 evaluated-model records from 2022 to 2026, ranked on an aggregate capability index",
            "role": "key",
            "sources": [
                {
                    "n": 191,
                    "title": "Frontier Lag: A Bibliometric Audit of Capability Misrepresentation in Academic AI Evaluation",
                    "url": "https://consensus.app/papers/details/2b9202f3828156fbb5ff38d181b03f32/?utm_source=claude_desktop",
                    "authors": "David Gringras et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the 70% show about this reading test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-56",
            "claim": "Common LLM benchmarks often fail construct validity: what they measure, the tasks they use and how they score undermine the claims made from them",
            "grade": "strong",
            "boundary": "A 29-reviewer systematic review of 445 benchmarks, 2025. A review of 23 benchmarks, 2024. Medical licensing-exam benchmarks against real clinical data, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Measuring what Matters: Construct Validity in Large Language Model Benchmarks",
                    "url": "https://consensus.app/papers/details/d7dbaf94502a5e71b401b42d7a661e1b/?utm_source=claude_desktop",
                    "authors": "Andrew M. Bean et al.",
                    "year": 2025
                },
                {
                    "n": 73,
                    "title": "Inadequacies of Large Language Model Benchmarks in the Era of Generative Artificial Intelligence",
                    "url": "https://consensus.app/papers/details/e83c933600195b8c824f3f7d692c090a/?utm_source=claude_desktop",
                    "authors": "Timothy R. McIntosh et al.",
                    "year": 2024
                },
                {
                    "n": 77,
                    "title": "Medical Large Language Model Benchmarks Should Prioritize Construct Validity",
                    "url": "https://consensus.app/papers/details/b3b322baf5cf5807bf697ce97deb733e/?utm_source=claude_desktop",
                    "authors": "A. Alaa et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the editor's check tell you about the 'true to what was said' ratings?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-02",
            "claim": "How well an LLM judge agrees with humans varies sharply with the task, the property judged and the expertise of the human raters, so a judge validated on one task says little about another",
            "grade": "strong",
            "boundary": "11 open and proprietary 2024 models over 20 datasets. 2026 frontier models (GPT-5.2, Claude Opus 4.5, Gemini 3 Pro) held rank agreement above 0.6 on structured physics questions and near zero on essays. Judge rankings shifted by up to 14 positions across benchmarks through April 2026",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "LLMs instead of Human Judges? A Large Scale Empirical Study across 20 NLP Evaluation Tasks",
                    "url": "https://consensus.app/papers/details/3503cb8f2909577d9f185a864dec42d2/?utm_source=claude_desktop",
                    "authors": "Anna Bavaresco et al.",
                    "year": 2024
                },
                {
                    "n": 28,
                    "title": "LLM-as-a-judge validity is strongly task-dependent across physics assessment formats",
                    "url": "https://consensus.app/papers/details/ee78b558f3b55f0e8fda9e165674ae96/?utm_source=claude_desktop",
                    "authors": "Will Yeadon et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the falling number of votes do to this contest?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-58",
            "claim": "A small share of bad votes can move an open preference leaderboard: 10 percent of poor-quality votes moved a model up to 5 places",
            "grade": "strong",
            "boundary": "Chatbot Arena-style data, 2024. About a thousand targeted votes changed rankings in an offline Arena, 2025. Hundreds of rigged votes among 1.7 million historical votes raised a target model, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Challenges in Trustworthy Human Evaluation of Chatbots",
                    "url": "https://consensus.app/papers/details/8a743e41dee05b7d96b7eef84bf9443c/?utm_source=claude_desktop",
                    "authors": "Wen-Ting Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 84,
                    "title": "Exploring and Mitigating Adversarial Manipulation of Voting-Based Leaderboards",
                    "url": "https://consensus.app/papers/details/8ec4ac6323bd5d1cb89f1e0e2fb693dc/?utm_source=claude_desktop",
                    "authors": "Yangsibo Huang et al.",
                    "year": 2025
                },
                {
                    "n": 85,
                    "title": "Improving Your Model Ranking on Chatbot Arena by Vote Rigging",
                    "url": "https://consensus.app/papers/details/5afc29dfbd195dfcb1529762ebb8e817/?utm_source=claude_desktop",
                    "authors": "Rui Min et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the model's score of 104 pairs mean?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-11",
            "claim": "On hard response pairs where correctness rather than preference decides, strong 2024 judges such as GPT-4o score only slightly above random",
            "grade": "moderate",
            "boundary": "Knowledge, reasoning, math and coding pairs. The best code judge, GPT-4-turbo, still often misjudged whether Java and Python methods were correct",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "JudgeBench: A Benchmark for Evaluating LLM-based Judges",
                    "url": "https://consensus.app/papers/details/f5d702656f8c59849536f9569e2d81df/?utm_source=claude_desktop",
                    "authors": "Sijun Tan et al.",
                    "year": 2024
                },
                {
                    "n": 15,
                    "title": "On the Effectiveness of LLM-as-a-Judge for Code Generation and Summarization",
                    "url": "https://consensus.app/papers/details/b2354bf22eef5b10bdf0eb1f8cb35ffd/?utm_source=claude_desktop",
                    "authors": "Giuseppe Crupi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the one marked pair show?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-55",
            "claim": "A ranked table from a small prompt set is less certain than it looks: under a cluster bootstrap only the bottom of an eight-model table held, the top two kept their rank in 68 percent of replicates, and the middle four in 27 to 48 percent",
            "grade": "moderate",
            "boundary": "Eight open models, 2026. Nominal differences among the top anatomy models did not survive multiplicity control, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "How Reproducible Are Evaluation Conclusions? A Self-Audit of LLM-Inferred Prompt Structure",
                    "url": "https://consensus.app/papers/details/f267293bad5e56efa6108f84704cdcfc/?utm_source=claude_desktop",
                    "authors": "Dipankar Sarkar",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "Consistency over accuracy: run-to-run stability of contemporary large language models on Turkish curriculum-aligned theoretical anatomy multiple-choice questions",
                    "url": "https://consensus.app/papers/details/5a71bd59ed905e14b592f62048ab7700/?utm_source=claude_desktop",
                    "authors": "Ömer Alperen Gürses et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the paper's 15-point gain tell you about your newer model?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-122",
            "claim": "Most published evaluations test models already behind the frontier at the time they ran, and the gap is growing",
            "grade": "moderate",
            "boundary": "18,574 evaluated-model records from 2022 to 2026, ranked on an aggregate capability index",
            "role": "key",
            "sources": [
                {
                    "n": 191,
                    "title": "Frontier Lag: A Bibliometric Audit of Capability Misrepresentation in Academic AI Evaluation",
                    "url": "https://consensus.app/papers/details/2b9202f3828156fbb5ff38d181b03f32/?utm_source=claude_desktop",
                    "authors": "David Gringras et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the second result say about your first ranking?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-49",
            "claim": "Single-run leaderboards are brittle: 10 of 12 benchmark slices inverted at least one pairwise rank against the three-run majority, and a second run removed about 83 percent of those inversions",
            "grade": "moderate",
            "boundary": "Eight 2025 frontier models on AI4Math, three runs each. Under greedy decoding, the best of ten reasoning strategies beat its nearest rival in only 77 percent of 30 runs, across 12 models in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Do Repetitions Matter? Strengthening Reliability in LLM Evaluations",
                    "url": "https://consensus.app/papers/details/fbec11e5a363568d8abb0f0d58b410ae/?utm_source=claude_desktop",
                    "authors": "Miguel Angel Alvarado Gonzalez et al.",
                    "year": 2025
                },
                {
                    "n": 62,
                    "title": "ReasonBENCH: Benchmarking the (In)Stability of LLM Reasoning",
                    "url": "https://consensus.app/papers/details/41fba91f0ab25d60a7224b668f3092e2/?utm_source=claude_desktop",
                    "authors": "Nearchos Potamitis et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-96",
            "claim": "A single-run leaderboard score is reliable enough to rank close models",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Leaderboards are documented as relying on single stochastic runs, and single runs inverted ranks in 10 of 12 slices and misranked reasoning strategies",
            "role": "distractor",
            "sources": [
                {
                    "n": 61,
                    "title": "Do Repetitions Matter? Strengthening Reliability in LLM Evaluations",
                    "url": "https://consensus.app/papers/details/fbec11e5a363568d8abb0f0d58b410ae/?utm_source=claude_desktop",
                    "authors": "Miguel Angel Alvarado Gonzalez et al.",
                    "year": 2025
                },
                {
                    "n": 62,
                    "title": "ReasonBENCH: Benchmarking the (In)Stability of LLM Reasoning",
                    "url": "https://consensus.app/papers/details/41fba91f0ab25d60a7224b668f3092e2/?utm_source=claude_desktop",
                    "authors": "Nearchos Potamitis et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the second sort tell you about those 30 programs?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-93",
            "claim": "Models score significantly higher on code benchmark items whose solutions appear in open training corpora",
            "grade": "moderate",
            "boundary": "Surface and semantic matching of popular code benchmarks to open pretraining data, 2024 models. Pass rates tracked GitHub popularity of problems for GPT models, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Quantifying Contamination in Evaluating Code Generation Capabilities of Language Models",
                    "url": "https://consensus.app/papers/details/e23ab2cc065558cf900f109309378180/?utm_source=claude_desktop",
                    "authors": "Martin Riddell et al.",
                    "year": 2024
                },
                {
                    "n": 136,
                    "title": "Data Contamination Through the Lens of Time",
                    "url": "https://consensus.app/papers/details/41d28621074b5e9890d28420b7714124/?utm_source=claude_desktop",
                    "authors": "Manley Roberts et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the small movement of the score leave out?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-51",
            "claim": "Scoring each item from several generations estimates a benchmark score more accurately, and with lower variance, than one generation per item",
            "grade": "moderate",
            "boundary": "A hierarchical model over 2025 open models. Instance-level intervals reached full coverage with three runs where standard intervals reached at most 63 percent with eight, on 2025 classification tasks",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Beyond the Singular: Revealing the Value of Multiple Generations in Benchmark Evaluation",
                    "url": "https://consensus.app/papers/details/2fcadcfbd9885eba9f24821d5fb72c6a/?utm_source=claude_desktop",
                    "authors": "Wen-Bo Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 67,
                    "title": "On Measuring Large Language Models Performance with Inferential Statistics",
                    "url": "https://consensus.app/papers/details/4fa7dd2967005537ad9d3701a314ddf8/?utm_source=claude_desktop",
                    "authors": "Jesús M. Fraile-Hernández et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the team need to see 1-point gains?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-72",
            "claim": "A judge with only modest human correlation can still rank models with high confidence on a large enough eval set, so lost correlation can be bought back with more items",
            "grade": "moderate",
            "boundary": "Monte Carlo simulation validated on RoSE summarization, 2024 GPT-era evaluators, with hundreds of items",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Characterizing the Confidence of Large Language Model-Based Automatic Evaluation Metrics",
                    "url": "https://consensus.app/papers/details/9b3925a8eb3c5810b6ca92fec6666462/?utm_source=claude_desktop",
                    "authors": "Rickard Stureborg et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the trivia bot's 96 tell you?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-52",
            "claim": "A model can be stable and wrong: repeated runs reproduce the same incorrect answer on some items, so run-to-run consistency cannot be read as accuracy",
            "grade": "moderate",
            "boundary": "11 LLMs on 100 Turkish anatomy items over three runs, 2025. Eight open models from 8B to 675B, where reproducibility did not track accuracy against annotations, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Consistency over accuracy: run-to-run stability of contemporary large language models on Turkish curriculum-aligned theoretical anatomy multiple-choice questions",
                    "url": "https://consensus.app/papers/details/5a71bd59ed905e14b592f62048ab7700/?utm_source=claude_desktop",
                    "authors": "Ömer Alperen Gürses et al.",
                    "year": 2026
                },
                {
                    "n": 69,
                    "title": "How Reproducible Are Evaluation Conclusions? A Self-Audit of LLM-Inferred Prompt Structure",
                    "url": "https://consensus.app/papers/details/f267293bad5e56efa6108f84704cdcfc/?utm_source=claude_desktop",
                    "authors": "Dipankar Sarkar",
                    "year": 2026
                }
            ]
        }
    ],
    "What does this customs question do to the comparison?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-76",
            "claim": "A benchmark generated by an LLM favors the model that generated it",
            "grade": "strong",
            "boundary": "Self-bias made each model rank itself first on translation and Chatbot Arena tasks, 2025. Self-generated benchmarks inflated scores through domain, style and wrong labels, 2025. Smaller 2024 LLMs favored their own data and larger ones did not",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "When LLMs Benchmark Themselves: Deconstructing Self-Bias in Automated Evaluation",
                    "url": "https://consensus.app/papers/details/2e6ed777ed1656dc8b61c4a68a251334/?utm_source=claude_desktop",
                    "authors": "Wenda Xu et al.",
                    "year": 2025
                },
                {
                    "n": 108,
                    "title": "Silencer: From Discovery to Mitigation of Self-Bias in LLM-as-Benchmark-Generator",
                    "url": "https://consensus.app/papers/details/d3df6394db915b8cbaa96e05ca0f804d/?utm_source=claude_desktop",
                    "authors": "Pei-Wen Yuan et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "Efficacy of Synthetic Data as a Benchmark",
                    "url": "https://consensus.app/papers/details/609a16263386592f98189ae8b884b679/?utm_source=claude_desktop",
                    "authors": "Gaurav Maheshwari et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does this hiring rule do to your group of labelers?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-128",
            "claim": "LLM annotators reproduce majority labels but not the spread of human disagreement",
            "grade": "strong",
            "boundary": "Pooled 2026 LLMs on natural language inference. Four zero-shot LLMs on GoEmotions and EmoBank, 640,000 responses, 2026. Reasoning settings across 60 setups, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 199,
                    "title": "Label and Explanation Variation in LLM-Based Annotation: a Case Study in Natural Language Inference",
                    "url": "https://consensus.app/papers/details/df2298636ceb537ca36b9d5c054b07b1/?utm_source=claude_desktop",
                    "authors": "Artur Kulmizev et al.",
                    "year": 2026
                },
                {
                    "n": 200,
                    "title": "LLMs Capture Emotion Labels, Not Emotion Uncertainty: Distributional Analysis and Calibration of Human-LLM Judgment Gaps",
                    "url": "https://consensus.app/papers/details/7c0295ae3836577893b2ed7a7a6c69a9/?utm_source=claude_desktop",
                    "authors": "Keito Inoshita et al.",
                    "year": 2026
                },
                {
                    "n": 201,
                    "title": "Can Reasoning Help Large Language Models Capture Human Annotator Disagreement?",
                    "url": "https://consensus.app/papers/details/e1488741d59e55149e305333c62bce37/?utm_source=claude_desktop",
                    "authors": "Jingwei Ni et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does this tell you about model A's first place?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-59",
            "claim": "Arena-style Bradley-Terry rankings are fragile at the top: dropping 0.003 percent of human preferences changed the top model on Chatbot Arena",
            "grade": "moderate",
            "boundary": "Chatbot Arena and derivatives, 2025. Sub-1-percent perturbations changed the top model across seven pairwise datasets, 2026. Expert-labeled MT-bench rankings were more robust",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Dropping Just a Handful of Preferences Can Change Top Large Language Model Rankings",
                    "url": "https://consensus.app/papers/details/16954b742c775ba8aea92677356c69da/?utm_source=claude_desktop",
                    "authors": "Jenny Y. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 83,
                    "title": "A Unified Perturbation Framework for Analyzing Leaderboard Stability and Manipulation",
                    "url": "https://consensus.app/papers/details/69596358d6f35b628bf50b33ee75e89a/?utm_source=claude_desktop",
                    "authors": "Hosna Oyarhoseini et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does your boss overlook about the order of the three models?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-89",
            "claim": "Changing known benchmark problems without making the work harder usually lowers the scores of the models tested and can reorder them",
            "grade": "strong",
            "boundary": "10 code models, 2025, program code changed with the same behavior: all fell with several changes at once, and some rose with a single one. 18 code models, 2025, problems told again in a new setting with the same solution. New values in GSM8K, ARC, CommonsenseQA and TruthfulQA, 2024: one model rose, on TruthfulQA. The problems for 12 LLMs in 2025 are harder on purpose, so their fall of 16.8 to 45.7 points against MBPP+ is not evidence for this claim",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Is Your Benchmark (Still) Useful? Dynamic Benchmarking for Code Language Models",
                    "url": "https://consensus.app/papers/details/8226fb5aae245736a73b58fd2d84d0ec/?utm_source=claude_desktop",
                    "authors": "Batu Guan et al.",
                    "year": 2025
                },
                {
                    "n": 133,
                    "title": "Dynamic Benchmarking of Reasoning Capabilities in Code Large Language Models Under Data Contamination",
                    "url": "https://consensus.app/papers/details/303ce9c6f5b45a6e9fa4e270cf117b2a/?utm_source=claude_desktop",
                    "authors": "Si-Min Chen et al.",
                    "year": 2025
                },
                {
                    "n": 135,
                    "title": "DynaCode: A Dynamic Complexity-Aware Code Benchmark for Evaluating Large Language Models in Code Generation",
                    "url": "https://consensus.app/papers/details/9768976cc7b75aed963b0cc713fa69df/?utm_source=claude_desktop",
                    "authors": "Wen-Hao Hu et al.",
                    "year": 2025
                },
                {
                    "n": 134,
                    "title": "VarBench: Robust Language Model Benchmarking Through Dynamic Variable Perturbation",
                    "url": "https://consensus.app/papers/details/3949333d79c15f9493c0116a84e49490/?utm_source=claude_desktop",
                    "authors": "Kun Qian et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does your colleague overlook about the ranking?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-59",
            "claim": "Arena-style Bradley-Terry rankings are fragile at the top: dropping 0.003 percent of human preferences changed the top model on Chatbot Arena",
            "grade": "moderate",
            "boundary": "Chatbot Arena and derivatives, 2025. Sub-1-percent perturbations changed the top model across seven pairwise datasets, 2026. Expert-labeled MT-bench rankings were more robust",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Dropping Just a Handful of Preferences Can Change Top Large Language Model Rankings",
                    "url": "https://consensus.app/papers/details/16954b742c775ba8aea92677356c69da/?utm_source=claude_desktop",
                    "authors": "Jenny Y. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 83,
                    "title": "A Unified Perturbation Framework for Analyzing Leaderboard Stability and Manipulation",
                    "url": "https://consensus.app/papers/details/69596358d6f35b628bf50b33ee75e89a/?utm_source=claude_desktop",
                    "authors": "Hosna Oyarhoseini et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does your colleague's argument about the ranking miss?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-35",
            "claim": "Small benchmark perturbations, such as a change of answer-choice order or answer-selection method, move a model up to 8 places on an MMLU leaderboard",
            "grade": "moderate",
            "boundary": "2024 open models. Shuffling the answer contents lowered MMLU accuracy for every 2024 model tested, unequally. Prompt wording sensitivity is owned by `prompting`, see the header",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "When Benchmarks are Targets: Revealing the Sensitivity of Large Language Model Leaderboards",
                    "url": "https://consensus.app/papers/details/4f0588216ffc5aa5b198666646912534/?utm_source=claude_desktop",
                    "authors": "Norah A. Alzahrani et al.",
                    "year": 2024
                },
                {
                    "n": 170,
                    "title": "Changing Answer Order Can Decrease MMLU Accuracy",
                    "url": "https://consensus.app/papers/details/62c9b6ce8a325938936e79849cc3a704/?utm_source=claude_desktop",
                    "authors": "Vipul Gupta et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does your one good result tell you about how often their requests will work?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-24",
            "claim": "A single-run pass rate overstates how often a model succeeds without retries, by up to 17.8 points, and the gap can reverse rankings between close models",
            "grade": "moderate",
            "boundary": "16 models from five providers, 100 LeetCode-style problems, five runs each, 2026. Single-trial accuracy masked volatility across 11 LLMs in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Accuracy, Stability, and Repeated-Run Reliability of Large Language Models on Deterministic Programming Tasks",
                    "url": "https://consensus.app/papers/details/4faacde7ef985f4da84fbe09022e5687/?utm_source=claude_desktop",
                    "authors": "Yong-Xin Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "Consistency over accuracy: run-to-run stability of contemporary large language models on Turkish curriculum-aligned theoretical anatomy multiple-choice questions",
                    "url": "https://consensus.app/papers/details/5a71bd59ed905e14b592f62048ab7700/?utm_source=claude_desktop",
                    "authors": "Ömer Alperen Gürses et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-48",
            "claim": "One passing run shows that the model handles the task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A single accurate run does not guarantee a reproducible one, and single-run pass rates overstate retry-free success",
            "role": "distractor",
            "sources": [
                {
                    "n": 35,
                    "title": "Accuracy, Stability, and Repeated-Run Reliability of Large Language Models on Deterministic Programming Tasks",
                    "url": "https://consensus.app/papers/details/4faacde7ef985f4da84fbe09022e5687/?utm_source=claude_desktop",
                    "authors": "Yong-Xin Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "LLM-assisted genre analysis: The effect of sampling temperature on reliability",
                    "url": "https://consensus.app/papers/details/55eac6ce846f5f31921d287d8406e6ed/?utm_source=claude_desktop",
                    "authors": "Larry Grullon-Polanco",
                    "year": 2026
                }
            ]
        }
    ],
    "What does your ticket test tell you about the new model?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-37",
            "claim": "General benchmark scores predict downstream performance only for a narrow set of tasks",
            "grade": "moderate",
            "boundary": "23 models from six families, four commonsense benchmarks and eight downstream tasks, with leave-one-family-out validation, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Benchmarking the Benchmarks: Testing the Predictive Validity of Commonsense Benchmarks",
                    "url": "https://consensus.app/papers/details/5bb98f5f0fe7581e91781731ec2e67ec/?utm_source=claude_desktop",
                    "authors": "I. Gevers et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-45",
            "claim": "A higher leaderboard rank means a better model for your task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Rankings are documented as taken at face value, and they move with answer-choice order and predict downstream work for few tasks",
            "role": "distractor",
            "sources": [
                {
                    "n": 52,
                    "title": "When Benchmarks are Targets: Revealing the Sensitivity of Large Language Model Leaderboards",
                    "url": "https://consensus.app/papers/details/4f0588216ffc5aa5b198666646912534/?utm_source=claude_desktop",
                    "authors": "Norah A. Alzahrani et al.",
                    "year": 2024
                },
                {
                    "n": 54,
                    "title": "Benchmarking the Benchmarks: Testing the Predictive Validity of Commonsense Benchmarks",
                    "url": "https://consensus.app/papers/details/5bb98f5f0fe7581e91781731ec2e67ec/?utm_source=claude_desktop",
                    "authors": "I. Gevers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What else should you change along with the grading model?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-70",
            "claim": "LLM judges differ far more from each other in severity than trained human raters do",
            "grade": "strong",
            "boundary": "12 judges from 4 providers spread 15 to 33 percent of the score range against about 1 percent between trained humans, 2026. ChatGPT, Claude and Gemini agreed more with the instructor than with each other, 2026. Grok and GPT disagreed with each other, 2026. Nine judges reached a Krippendorff alpha of 0.042 with each other while each stayed self-consistent, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "LLM Judges as Raters: A Pre-Registered Audit of Severity, Halo, Reliability, and Version Instability in LLM Essay Scoring on Public Corpora",
                    "url": "https://consensus.app/papers/details/04ffa2d9b9645b2d9e6697df4c214985/?utm_source=claude_desktop",
                    "authors": "Veerendra Kumar Sunkavalli",
                    "year": 2026
                },
                {
                    "n": 100,
                    "title": "Evaluating large language models for rubric-based essay grading in an undergraduate biology course",
                    "url": "https://consensus.app/papers/details/cf838705ce45588aa079d14095a49bcb/?utm_source=claude_desktop",
                    "authors": "M. Naidu et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "Impacts of Histories and Models on LLM Grading: A Study in Advanced Software Engineering Courses",
                    "url": "https://consensus.app/papers/details/5a9d50d1aa565fb9a97510622eddb6ce/?utm_source=claude_desktop",
                    "authors": "Qi-Li Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "Evaluative Fingerprints: Stable and Systematic Differences in LLM Evaluator Behavior",
                    "url": "https://consensus.app/papers/details/24de3654ee66526ab9e1190a8b3ff8b7/?utm_source=claude_desktop",
                    "authors": "Wajid Nasser",
                    "year": 2026
                }
            ]
        }
    ],
    "What explains most of the first model's fall on the later problems?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-90",
            "claim": "Models pass more of the problems released before their training cutoff than after it, but how the questions are built can create or remove that drop",
            "grade": "moderate",
            "boundary": "GPT models on Codeforces and Project Euler, 2023. LiveCodeBench problems from May 2023 to May 2024. An LLM rewrite of the same LiveCodeBench problems removed the post-cutoff pattern, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "Data Contamination Through the Lens of Time",
                    "url": "https://consensus.app/papers/details/41d28621074b5e9890d28420b7714124/?utm_source=claude_desktop",
                    "authors": "Manley Roberts et al.",
                    "year": 2023
                },
                {
                    "n": 137,
                    "title": "LiveCodeBench: Holistic and Contamination Free Evaluation of Large Language Models for Code",
                    "url": "https://consensus.app/papers/details/5b6cabcc2a3952e7aa63552eba206229/?utm_source=claude_desktop",
                    "authors": "Naman Jain et al.",
                    "year": 2024
                },
                {
                    "n": 138,
                    "title": "Test of Time: Rethinking Temporal Signal of Benchmark Contamination",
                    "url": "https://consensus.app/papers/details/16cba0afc3c55b7ea9f83f8c90dd6080/?utm_source=claude_desktop",
                    "authors": "Terry Jingchen Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What explains those 18 lost points?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-101",
            "claim": "Popular benchmarks carry many ground-truth errors: an estimated 6.49 percent of MMLU questions are wrong, and 57 percent of its Virology subset",
            "grade": "strong",
            "boundary": "MMLU-Redux, 2024. An item response theory audit of seven benchmarks with 114 models, 2026. At least 3.3 percent across 10 common test sets, 2021. About 37 percent of BIRD and 27 percent of Spider, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Are We Done with MMLU?",
                    "url": "https://consensus.app/papers/details/64c1b36b05af5572ba5c27d44cb6e4f4/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2024
                },
                {
                    "n": 151,
                    "title": "Auditing LLM Benchmarks with Item Response Theory",
                    "url": "https://consensus.app/papers/details/1c6e37e45b3859eb82d48b33c4514216/?utm_source=claude_desktop",
                    "authors": "Sander Land et al.",
                    "year": 2026
                },
                {
                    "n": 152,
                    "title": "Pervasive Label Errors in Test Sets Destabilize Machine Learning Benchmarks",
                    "url": "https://consensus.app/papers/details/61419890976a55e0990dfc0d114301be/?utm_source=claude_desktop",
                    "authors": "Curtis G. Northcutt et al.",
                    "year": 2021
                },
                {
                    "n": 153,
                    "title": "SALUS: Automated Auditing of NL-to-SQL Benchmarks through Weak Supervision of Multi-Agent Output",
                    "url": "https://consensus.app/papers/details/db843560baef5affacad06ec021ed870/?utm_source=claude_desktop",
                    "authors": "Shi-Yuan Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What explains your colleague's result best?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-49",
            "claim": "Single-run leaderboards are brittle: 10 of 12 benchmark slices inverted at least one pairwise rank against the three-run majority, and a second run removed about 83 percent of those inversions",
            "grade": "moderate",
            "boundary": "Eight 2025 frontier models on AI4Math, three runs each. Under greedy decoding, the best of ten reasoning strategies beat its nearest rival in only 77 percent of 30 runs, across 12 models in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Do Repetitions Matter? Strengthening Reliability in LLM Evaluations",
                    "url": "https://consensus.app/papers/details/fbec11e5a363568d8abb0f0d58b410ae/?utm_source=claude_desktop",
                    "authors": "Miguel Angel Alvarado Gonzalez et al.",
                    "year": 2025
                },
                {
                    "n": 62,
                    "title": "ReasonBENCH: Benchmarking the (In)Stability of LLM Reasoning",
                    "url": "https://consensus.app/papers/details/41fba91f0ab25d60a7224b668f3092e2/?utm_source=claude_desktop",
                    "authors": "Nearchos Potamitis et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What gives both of you what you need?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-19",
            "claim": "Lower judge temperature buys consistency rather than accuracy: sampled judging aligned better with humans than greedy judging, and higher temperature exposed uncertainty that greedy decoding hid",
            "grade": "moderate",
            "boundary": "2025 open models on BIGGENBench and EvalBiasBench. A 2026 study across judge models, prompting strategies and evaluation paradigms",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "An Empirical Study of LLM-as-a-Judge: How Design Choices Impact Evaluation Reliability",
                    "url": "https://consensus.app/papers/details/d4a91c8e14c954cd8e02c17b50c825d3/?utm_source=claude_desktop",
                    "authors": "Yusuke Yamauchi et al.",
                    "year": 2025
                },
                {
                    "n": 26,
                    "title": "The Necessity of Setting Temperature in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/135e029ec244523a828b2e1164a07e5a/?utm_source=claude_desktop",
                    "authors": "Lujun Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to the ranking as the list grew?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-36",
            "claim": "Benchmark items are not a random sample of any one use case: correlations among items change model rankings, and arena prompts skew toward some topics",
            "grade": "moderate",
            "boundary": "Major benchmarks, 2024. LMArena data, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Examining the robustness of LLM evaluation to the distributional assumptions of benchmarks",
                    "url": "https://consensus.app/papers/details/b0147689380e54ec9710315b27ea5a2f/?utm_source=claude_desktop",
                    "authors": "Melissa Ailem et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "Who Defines “Best”? Towards Interactive, User-Defined Evaluation of LLM Leaderboards",
                    "url": "https://consensus.app/papers/details/d890c5d4629f50018e9397c9f832a229/?utm_source=claude_desktop",
                    "authors": "Mi-Gyeong Jung et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens if you replace all 320 labels with the models' answer?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-127",
            "claim": "Disagreement among several models with a human label is a cheap way to find annotation errors: the lowest-agreement 6.5 percent of annotations held about 80 percent of the errors",
            "grade": "moderate",
            "boundary": "Four local 2026 LLMs on 4,550 clinical annotations. Adjudicators often sided with GPT-5 Mini and Gemini 2.5 Flash over original benchmark labels, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 197,
                    "title": "Multi-LLM Disagreement as a Scalable Detector of Human Annotation Errors in Structured Data from Clinical Free-Text",
                    "url": "https://consensus.app/papers/details/0c2acc56fa9f524992f6edfbdabb1728/?utm_source=claude_desktop",
                    "authors": "S. Wittlinger et al.",
                    "year": 2026
                },
                {
                    "n": 198,
                    "title": "Do Benchmarks Underestimate LLM Performance? Evaluating Hallucination Detection With LLM-First Human-Adjudicated Assessment",
                    "url": "https://consensus.app/papers/details/4ff05e32d7c4584c997f5321149de4bb/?utm_source=claude_desktop",
                    "authors": "Ismail Atasoy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the product labels after your script has run?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-25",
            "claim": "Accuracy and consistency come apart: a model can hold stable accuracy while run-to-run agreement collapses, and repeatability does not correlate with accuracy",
            "grade": "moderate",
            "boundary": "GPT-4.1-mini over 18,000 runs across nine temperatures, 2026. Medical reasoning on standardized and real cases, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "LLM-assisted genre analysis: The effect of sampling temperature on reliability",
                    "url": "https://consensus.app/papers/details/55eac6ce846f5f31921d287d8406e6ed/?utm_source=claude_desktop",
                    "authors": "Larry Grullon-Polanco",
                    "year": 2026
                },
                {
                    "n": 37,
                    "title": "A statistical framework for evaluating the repeatability and reproducibility of large language models",
                    "url": "https://consensus.app/papers/details/aeaceba995495cdb94be1f96ec1fb044/?utm_source=claude_desktop",
                    "authors": "Cathy Shyr et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to this supplier's invoices?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-52",
            "claim": "A model can be stable and wrong: repeated runs reproduce the same incorrect answer on some items, so run-to-run consistency cannot be read as accuracy",
            "grade": "moderate",
            "boundary": "11 LLMs on 100 Turkish anatomy items over three runs, 2025. Eight open models from 8B to 675B, where reproducibility did not track accuracy against annotations, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Consistency over accuracy: run-to-run stability of contemporary large language models on Turkish curriculum-aligned theoretical anatomy multiple-choice questions",
                    "url": "https://consensus.app/papers/details/5a71bd59ed905e14b592f62048ab7700/?utm_source=claude_desktop",
                    "authors": "Ömer Alperen Gürses et al.",
                    "year": 2026
                },
                {
                    "n": 69,
                    "title": "How Reproducible Are Evaluation Conclusions? A Self-Audit of LLM-Inferred Prompt Structure",
                    "url": "https://consensus.app/papers/details/f267293bad5e56efa6108f84704cdcfc/?utm_source=claude_desktop",
                    "authors": "Dipankar Sarkar",
                    "year": 2026
                }
            ]
        }
    ],
    "What has changed for developers who use the assistant?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-111",
            "claim": "An aggregate score hides why a model fails: charting failure sources across 35 datasets and 83 models found error types, such as omitted details and misread questions, that task scores do not show",
            "grade": "moderate",
            "boundary": "ErrorMap and ErrorAtlas, 2026. A unified code-error taxonomy showed failure severity shifting where pass@k stayed level, on 2026 models with and without thinking modes",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "ErrorMap and ErrorAtlas: Charting the Failure Landscape of Large Language Models",
                    "url": "https://consensus.app/papers/details/dfb7ef9039c25c138d85ae2afaf1b88a/?utm_source=claude_desktop",
                    "authors": "Shir Ashury-Tahan et al.",
                    "year": 2026
                },
                {
                    "n": 172,
                    "title": "How LLMs Fail in Code Generation: A Cross-Benchmark and Unified Fine-Grained Error Taxonomy",
                    "url": "https://consensus.app/papers/details/8526c871eca1573f80815308bd76cde6/?utm_source=claude_desktop",
                    "authors": "Yu-Jun Lu",
                    "year": 2026
                }
            ]
        }
    ],
    "What has the monthly switching mostly paid for?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-34",
            "claim": "Many reported gaps between adjacent models are noise: 3 of 8 adjacent MMLU gaps were not significant after correction, and one fifth to three quarters of adjacent judge-leaderboard positions were indistinguishable",
            "grade": "moderate",
            "boundary": "Nine models on MMLU, 2026. Four frontier judges, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "evalci: A Python Library for Statistically Rigorous Comparison of Language Model Evaluations",
                    "url": "https://consensus.app/papers/details/8317fcca74f455baa76b796b82f8cc79/?utm_source=claude_desktop",
                    "authors": "Shreyas K. Chandrahas",
                    "year": 2026
                },
                {
                    "n": 34,
                    "title": "Pinned and Still Unstable: Within-Judge Verdict Variance and the Noise Floor of LLM-as-Judge Leaderboards",
                    "url": "https://consensus.app/papers/details/9a59a9acb80259159e187ecf162f4f7c/?utm_source=claude_desktop",
                    "authors": "Krishna Chytanya Ayyagari",
                    "year": 2026
                }
            ]
        }
    ],
    "What has the published test come to measure over the three versions?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-30",
            "claim": "Commercial models can reconstruct masked benchmark content: GPT-4 guessed a hidden wrong option on MMLU with 57 percent exact match",
            "grade": "moderate",
            "boundary": "ChatGPT 52 and GPT-4 57 percent, 2023. ChatGPT on HumanEval, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Investigating Data Contamination in Modern Benchmarks for Large Language Models",
                    "url": "https://consensus.app/papers/details/8f73aac1c373535191d6ae15668b2e34/?utm_source=claude_desktop",
                    "authors": "Chunyuan Deng et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Generalization or Memorization: Data Contamination and Trustworthy Evaluation for Large Language Models",
                    "url": "https://consensus.app/papers/details/e131a57d752f5589b89789503ded63d9/?utm_source=claude_desktop",
                    "authors": "Yihong Dong et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What have the 20 identical grades shown?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-81",
            "claim": "A judge's run-to-run consistency says little about its accuracy: the most deterministic of six frontier judges reached perfect consistency by repeating wrong verdicts, and agreed with ground truth 51 percent of the time",
            "grade": "moderate",
            "boundary": "Six frontier judges over four benchmarks, 2026. Two production judges combined test-retest reliability above 0.95 with severe position bias, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "All Verdicts are Not Equal: Rethinking LLM Judge Reliability",
                    "url": "https://consensus.app/papers/details/a71a5875ba6f57e68fdbb2706d432da5/?utm_source=claude_desktop",
                    "authors": "Vineet Kumar et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What have you learned about the new model?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-73",
            "claim": "About a hundred well-chosen items can estimate a large benchmark's score for models like those used to choose them",
            "grade": "strong",
            "boundary": "100 curated MMLU items reproduced 14,000-item results for 2024 leaderboard models. 100 reference instances worked up to GPT-4 of January 2024 and failed out of distribution. A random subset cut MMLU by 89 percent with at most 2.62 points of drift, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "tinyBenchmarks: evaluating LLMs with fewer examples",
                    "url": "https://consensus.app/papers/details/3a883af7de285053975c4703904c1431/?utm_source=claude_desktop",
                    "authors": "Felipe Maia Polo et al.",
                    "year": 2024
                },
                {
                    "n": 91,
                    "title": "100 instances is all you need: predicting the success of a new LLM on unseen data by testing on a few instances",
                    "url": "https://consensus.app/papers/details/3168932135f45a7ea13aeea824cc75d8/?utm_source=claude_desktop",
                    "authors": "Lorenzo Pacchiardi et al.",
                    "year": 2024
                },
                {
                    "n": 94,
                    "title": "MINCE: Shrinking LLM Evaluation Datasets via Few-Model Monte Carlo Calibration",
                    "url": "https://consensus.app/papers/details/af8d3470492454898aab4200f6b9f321/?utm_source=claude_desktop",
                    "authors": "Devleena Das et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is most likely winning Bot B the model's votes?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-06",
            "claim": "LLM judges prefer longer answers at comparable quality, and controlling for length raised AlpacaEval's Spearman correlation with Chatbot Arena from 0.94 to 0.98",
            "grade": "moderate",
            "boundary": "GPT-4-era judges, 2023 to 2024. Later judges differ, see `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Length-Controlled AlpacaEval: A Simple Way to Debias Automatic Evaluators",
                    "url": "https://consensus.app/papers/details/be94b487e70c586ea3d10ecf56665193/?utm_source=claude_desktop",
                    "authors": "Yann Dubois et al.",
                    "year": 2024
                },
                {
                    "n": 9,
                    "title": "Verbosity Bias in Preference Labeling by Large Language Models",
                    "url": "https://consensus.app/papers/details/9fb4c40195185be3ab65300d62812704/?utm_source=claude_desktop",
                    "authors": "Keita Saito et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is the 1,000-try end of the vendor's chart based on?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-114",
            "claim": "At a large k, pass@k on tasks with a small answer space rewards lucky guesses, and requiring a share of samples to be correct changes the ranking of methods",
            "grade": "moderate",
            "boundary": "2025 reasoning models trained with verifiable rewards. Pass@k beyond the number of samples drawn is not identified by the data, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Beyond Pass@k: Breadth-Depth Metrics for Reasoning Boundaries",
                    "url": "https://consensus.app/papers/details/a27bf8f49b3653f49d8303ded4b8bb3b/?utm_source=claude_desktop",
                    "authors": "Marius Dragoi et al.",
                    "year": 2025
                },
                {
                    "n": 178,
                    "title": "What Fixed-Rollout pass@k Evaluations Can Identify",
                    "url": "https://consensus.app/papers/details/b7c3da6065955fffaf6e8e0e8a3212a6/?utm_source=claude_desktop",
                    "authors": "Pranavi Singh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the detector most clearly picking up in these 1,000 texts?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-87",
            "claim": "Reported successes of membership inference on LLMs mostly come from a distribution shift between the member and non-member sets, not from memorization",
            "grade": "strong",
            "boundary": "Six post-hoc datasets separated by a model-less classifier, 2024. Temporal splits gave apparent success in 2024. Shifts between seen and unseen sets broke detection, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "SoK: Membership Inference Attacks on LLMs are Rushing Nowhere (and How to Fix It)",
                    "url": "https://consensus.app/papers/details/7353bc0907dc51d69befb3669f2a556f/?utm_source=claude_desktop",
                    "authors": "Matthieu Meeus et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Do Membership Inference Attacks Work on Large Language Models?",
                    "url": "https://consensus.app/papers/details/9f9e2785fab85fe2a2c28ecb06b319d0/?utm_source=claude_desktop",
                    "authors": "Michael Duan et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Does Data Contamination Detection Work (Well) for LLMs? A Survey and Evaluation on Detection Assumptions",
                    "url": "https://consensus.app/papers/details/4febf41d1cff5c19a7f41361a1a175f2/?utm_source=claude_desktop",
                    "authors": "Yujuan Fu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the grader most likely rewarding?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-66",
            "claim": "Judges can recognize their own outputs, and the strength of that self-recognition tracks the strength of their self-preference",
            "grade": "moderate",
            "boundary": "GPT-4 and Llama 2 out of the box and after fine-tuning, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "LLM Evaluators Recognize and Favor Their Own Generations",
                    "url": "https://consensus.app/papers/details/e67f9460e0215b08b88e26316a09ec27/?utm_source=claude_desktop",
                    "authors": "Arjun Panickssery et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the main risk of using it as the judge?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-66",
            "claim": "Judges can recognize their own outputs, and the strength of that self-recognition tracks the strength of their self-preference",
            "grade": "moderate",
            "boundary": "GPT-4 and Llama 2 out of the box and after fine-tuning, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "LLM Evaluators Recognize and Favor Their Own Generations",
                    "url": "https://consensus.app/papers/details/e67f9460e0215b08b88e26316a09ec27/?utm_source=claude_desktop",
                    "authors": "Arjun Panickssery et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What keeps the test closest to real use and follows the ban?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-40",
            "claim": "Evaluations rarely use real deployment data: 5 percent of 519 health care LLM evaluations used real patient data, and 95.4 percent measured accuracy alone",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4-era studies from 2022 to 2024. One domain, which is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Testing and Evaluation of Health Care Applications of Large Language Models: A Systematic Review.",
                    "url": "https://consensus.app/papers/details/35d184402053596686a7c133c200ffb4/?utm_source=claude_desktop",
                    "authors": "S. Bedi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What makes her comparison unfair to the old recipe?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-53",
            "claim": "Seed variance in benchmark scores is large enough that small differences between training choices are not meaningful, and item response theory did little to reduce it",
            "grade": "moderate",
            "boundary": "Llama-2-era open models and models pretrained from scratch, 2024. Repeated runs widened the prediction interval of a benchmark score, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Quantifying Variance in Evaluation Benchmarks",
                    "url": "https://consensus.app/papers/details/8bbb87eb98d0558ab65646d90eb20a1a/?utm_source=claude_desktop",
                    "authors": "Lovish Madaan et al.",
                    "year": 2024
                },
                {
                    "n": 64,
                    "title": "Towards Reproducible LLM Evaluation: Quantifying Uncertainty in LLM Benchmark Scores",
                    "url": "https://consensus.app/papers/details/905c6740e6065c158a56a3be42ab1220/?utm_source=claude_desktop",
                    "authors": "Robert E. Blackwell et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What makes the choice between the functions a different job from the emails?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-11",
            "claim": "On hard response pairs where correctness rather than preference decides, strong 2024 judges such as GPT-4o score only slightly above random",
            "grade": "moderate",
            "boundary": "Knowledge, reasoning, math and coding pairs. The best code judge, GPT-4-turbo, still often misjudged whether Java and Python methods were correct",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "JudgeBench: A Benchmark for Evaluating LLM-based Judges",
                    "url": "https://consensus.app/papers/details/f5d702656f8c59849536f9569e2d81df/?utm_source=claude_desktop",
                    "authors": "Sijun Tan et al.",
                    "year": 2024
                },
                {
                    "n": 15,
                    "title": "On the Effectiveness of LLM-as-a-Judge for Code Generation and Summarization",
                    "url": "https://consensus.app/papers/details/b2354bf22eef5b10bdf0eb1f8cb35ffd/?utm_source=claude_desktop",
                    "authors": "Giuseppe Crupi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What most likely happened to the other 117 replies?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-19",
            "claim": "Lower judge temperature buys consistency rather than accuracy: sampled judging aligned better with humans than greedy judging, and higher temperature exposed uncertainty that greedy decoding hid",
            "grade": "moderate",
            "boundary": "2025 open models on BIGGENBench and EvalBiasBench. A 2026 study across judge models, prompting strategies and evaluation paradigms",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "An Empirical Study of LLM-as-a-Judge: How Design Choices Impact Evaluation Reliability",
                    "url": "https://consensus.app/papers/details/d4a91c8e14c954cd8e02c17b50c825d3/?utm_source=claude_desktop",
                    "authors": "Yusuke Yamauchi et al.",
                    "year": 2025
                },
                {
                    "n": 26,
                    "title": "The Necessity of Setting Temperature in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/135e029ec244523a828b2e1164a07e5a/?utm_source=claude_desktop",
                    "authors": "Lujun Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What most likely lifted the newer models' score on the bug test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-93",
            "claim": "Models score significantly higher on code benchmark items whose solutions appear in open training corpora",
            "grade": "moderate",
            "boundary": "Surface and semantic matching of popular code benchmarks to open pretraining data, 2024 models. Pass rates tracked GitHub popularity of problems for GPT models, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Quantifying Contamination in Evaluating Code Generation Capabilities of Language Models",
                    "url": "https://consensus.app/papers/details/e23ab2cc065558cf900f109309378180/?utm_source=claude_desktop",
                    "authors": "Martin Riddell et al.",
                    "year": 2024
                },
                {
                    "n": 136,
                    "title": "Data Contamination Through the Lens of Time",
                    "url": "https://consensus.app/papers/details/41d28621074b5e9890d28420b7714124/?utm_source=claude_desktop",
                    "authors": "Manley Roberts et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What must you add so that only real sources earn points?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-84",
            "claim": "Judges are swayed by cues irrelevant to quality, such as fake references and authority markers, and so are human judges",
            "grade": "moderate",
            "boundary": "Thousands of evaluations of 2024 human and LLM judges on authority, beauty, gender and misinformation perturbations. 12 bias types persisted in advanced 2024 judges on specific tasks",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Humans or LLMs as the Judge? A Study on Judgement Bias",
                    "url": "https://consensus.app/papers/details/895f5340200d5175a307728c357ea381/?utm_source=claude_desktop",
                    "authors": "Guiming Hardy Chen et al.",
                    "year": 2024
                },
                {
                    "n": 124,
                    "title": "Justice or Prejudice? Quantifying Biases in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/91f4427dc72a599689a1fc8e396da088/?utm_source=claude_desktop",
                    "authors": "Jia-Yi Ye et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What pushes the grading tool's 96% up?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-125",
            "claim": "How agreement is computed, such as which cases are excluded and how verdicts are pooled, can move a judge's reported accuracy from 0.55 to 0.90 without changing a single verdict",
            "grade": "moderate",
            "boundary": "Three published 2026 LLM-judge evaluations reanalysed. Cohen's kappa ran 33 to 41 points below exact match on MT-Bench, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 195,
                    "title": "Agreement Metrics for LLM-as-Judge Evaluation: What to Report and Why",
                    "url": "https://consensus.app/papers/details/2bb278a8a6cf5b198abb651be073bb10/?utm_source=claude_desktop",
                    "authors": "D. Rao et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What risk does the ten-copy rule carry for today's models?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-28",
            "claim": "Larger models gain more from contamination: inflation was 2.5 times larger for an 8B model than for a 1B model, up to 30 BLEU points",
            "grade": "moderate",
            "boundary": "Controlled contamination in machine translation, 2025. Larger models also gained more on contaminated sets in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Overestimation in LLM Evaluation: A Controlled Large-Scale Study on Data Contamination's Impact on Machine Translation",
                    "url": "https://consensus.app/papers/details/44ddaad399bc5a1f902d6664ba4e02cd/?utm_source=claude_desktop",
                    "authors": "Muhammed Yusuf Kocyigit et al.",
                    "year": 2025
                },
                {
                    "n": 40,
                    "title": "An Open-Source Data Contamination Report for Large Language Models",
                    "url": "https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What score does the model get on this test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-101",
            "claim": "Popular benchmarks carry many ground-truth errors: an estimated 6.49 percent of MMLU questions are wrong, and 57 percent of its Virology subset",
            "grade": "strong",
            "boundary": "MMLU-Redux, 2024. An item response theory audit of seven benchmarks with 114 models, 2026. At least 3.3 percent across 10 common test sets, 2021. About 37 percent of BIRD and 27 percent of Spider, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Are We Done with MMLU?",
                    "url": "https://consensus.app/papers/details/64c1b36b05af5572ba5c27d44cb6e4f4/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2024
                },
                {
                    "n": 151,
                    "title": "Auditing LLM Benchmarks with Item Response Theory",
                    "url": "https://consensus.app/papers/details/1c6e37e45b3859eb82d48b33c4514216/?utm_source=claude_desktop",
                    "authors": "Sander Land et al.",
                    "year": 2026
                },
                {
                    "n": 152,
                    "title": "Pervasive Label Errors in Test Sets Destabilize Machine Learning Benchmarks",
                    "url": "https://consensus.app/papers/details/61419890976a55e0990dfc0d114301be/?utm_source=claude_desktop",
                    "authors": "Curtis G. Northcutt et al.",
                    "year": 2021
                },
                {
                    "n": 153,
                    "title": "SALUS: Automated Auditing of NL-to-SQL Benchmarks through Weak Supervision of Multi-Agent Output",
                    "url": "https://consensus.app/papers/details/db843560baef5affacad06ec021ed870/?utm_source=claude_desktop",
                    "authors": "Shi-Yuan Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What score should you plan for if you run the vendor's test once?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-21",
            "claim": "Under settings configured to be deterministic, accuracy varied by up to 15 percent across ten runs, with a gap of up to 70 percent between the best and worst possible runs",
            "grade": "moderate",
            "boundary": "Five 2024 models, eight tasks, zero-shot and few-shot. Six 2026 models gave considerably different data analyses over ten identical executions",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Non-Determinism of\"Deterministic\"LLM Settings",
                    "url": "https://consensus.app/papers/details/7b6e3d3dd6b65968ab444fbac7331574/?utm_source=claude_desktop",
                    "authors": "B. Atil et al.",
                    "year": 2024
                },
                {
                    "n": 70,
                    "title": "Same Prompt, Different Outcomes: Evaluating the Reproducibility of Data Analysis by LLMs",
                    "url": "https://consensus.app/papers/details/093e32b4007856568a4764e8468389fc/?utm_source=claude_desktop",
                    "authors": "Jiaxin Cui et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What score would random guessing get on this four-choice test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-114",
            "claim": "At a large k, pass@k on tasks with a small answer space rewards lucky guesses, and requiring a share of samples to be correct changes the ranking of methods",
            "grade": "moderate",
            "boundary": "2025 reasoning models trained with verifiable rewards. Pass@k beyond the number of samples drawn is not identified by the data, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Beyond Pass@k: Breadth-Depth Metrics for Reasoning Boundaries",
                    "url": "https://consensus.app/papers/details/a27bf8f49b3653f49d8303ded4b8bb3b/?utm_source=claude_desktop",
                    "authors": "Marius Dragoi et al.",
                    "year": 2025
                },
                {
                    "n": 178,
                    "title": "What Fixed-Rollout pass@k Evaluations Can Identify",
                    "url": "https://consensus.app/papers/details/b7c3da6065955fffaf6e8e0e8a3212a6/?utm_source=claude_desktop",
                    "authors": "Pranavi Singh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of all 100 homework answers did the model grade correctly?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-125",
            "claim": "How agreement is computed, such as which cases are excluded and how verdicts are pooled, can move a judge's reported accuracy from 0.55 to 0.90 without changing a single verdict",
            "grade": "moderate",
            "boundary": "Three published 2026 LLM-judge evaluations reanalysed. Cohen's kappa ran 33 to 41 points below exact match on MT-Bench, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 195,
                    "title": "Agreement Metrics for LLM-as-Judge Evaluation: What to Report and Why",
                    "url": "https://consensus.app/papers/details/2bb278a8a6cf5b198abb651be073bb10/?utm_source=claude_desktop",
                    "authors": "D. Rao et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of December's tickets should the model get right?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-36",
            "claim": "Benchmark items are not a random sample of any one use case: correlations among items change model rankings, and arena prompts skew toward some topics",
            "grade": "moderate",
            "boundary": "Major benchmarks, 2024. LMArena data, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Examining the robustness of LLM evaluation to the distributional assumptions of benchmarks",
                    "url": "https://consensus.app/papers/details/b0147689380e54ec9710315b27ea5a2f/?utm_source=claude_desktop",
                    "authors": "Melissa Ailem et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "Who Defines “Best”? Towards Interactive, User-Defined Evaluation of LLM Leaderboards",
                    "url": "https://consensus.app/papers/details/d890c5d4629f50018e9397c9f832a229/?utm_source=claude_desktop",
                    "authors": "Mi-Gyeong Jung et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should a question with three right replies of five add to the score?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-51",
            "claim": "Scoring each item from several generations estimates a benchmark score more accurately, and with lower variance, than one generation per item",
            "grade": "moderate",
            "boundary": "A hierarchical model over 2025 open models. Instance-level intervals reached full coverage with three runs where standard intervals reached at most 63 percent with eight, on 2025 classification tasks",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Beyond the Singular: Revealing the Value of Multiple Generations in Benchmark Evaluation",
                    "url": "https://consensus.app/papers/details/2fcadcfbd9885eba9f24821d5fb72c6a/?utm_source=claude_desktop",
                    "authors": "Wen-Bo Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 67,
                    "title": "On Measuring Large Language Models Performance with Inferential Statistics",
                    "url": "https://consensus.app/papers/details/4fa7dd2967005537ad9d3701a314ddf8/?utm_source=claude_desktop",
                    "authors": "Jesús M. Fraile-Hernández et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should decide when the tries for a comparison stop?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-115",
            "claim": "With few samples per item, pass@k gives unstable model rankings, while average accuracy with an uncertainty interval converges faster",
            "grade": "moderate",
            "boundary": "AIME, HMMT and BrUMO with 2025 reasoning models. A stability-aware pass@k variant exposed instability that single scores hid, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 179,
                    "title": "Don't Pass@k: A Bayesian Framework for Large Language Model Evaluation",
                    "url": "https://consensus.app/papers/details/dc9361494ac157f6ae045f171a930e41/?utm_source=claude_desktop",
                    "authors": "Mohsen Hariri et al.",
                    "year": 2025
                },
                {
                    "n": 180,
                    "title": "Are Your LLMs Capable of Stable Reasoning?",
                    "url": "https://consensus.app/papers/details/a87cd1a88bf556a48c4a3f65def9d384/?utm_source=claude_desktop",
                    "authors": "Jun-Nan Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should decide whether a leaked test is banned?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-27",
            "claim": "Contamination does not inflate every benchmark equally: accuracy rose up to 14 percent on contaminated C-Eval and barely moved on contaminated MMLU",
            "grade": "moderate",
            "boundary": "15 models, 2023. On a fresh GSM8K-style set, several families dropped up to 8 percent while frontier models showed minimal overfitting, 2024. BERT models in 2022 memorized some contaminated data without exploiting it",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "An Open-Source Data Contamination Report for Large Language Models",
                    "url": "https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                },
                {
                    "n": 41,
                    "title": "A Careful Examination of Large Language Model Performance on Grade School Arithmetic",
                    "url": "https://consensus.app/papers/details/abd244de0b8c575ca6bdcd40e88cce60/?utm_source=claude_desktop",
                    "authors": "Hugh Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 203,
                    "title": "Data Contamination: From Memorization to Exploitation",
                    "url": "https://consensus.app/papers/details/28322294e4ca50328f416aa758986d12/?utm_source=claude_desktop",
                    "authors": "Inbal Magar et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What should each redraw pick at random?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-55",
            "claim": "A ranked table from a small prompt set is less certain than it looks: under a cluster bootstrap only the bottom of an eight-model table held, the top two kept their rank in 68 percent of replicates, and the middle four in 27 to 48 percent",
            "grade": "moderate",
            "boundary": "Eight open models, 2026. Nominal differences among the top anatomy models did not survive multiplicity control, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "How Reproducible Are Evaluation Conclusions? A Self-Audit of LLM-Inferred Prompt Structure",
                    "url": "https://consensus.app/papers/details/f267293bad5e56efa6108f84704cdcfc/?utm_source=claude_desktop",
                    "authors": "Dipankar Sarkar",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "Consistency over accuracy: run-to-run stability of contemporary large language models on Turkish curriculum-aligned theoretical anatomy multiple-choice questions",
                    "url": "https://consensus.app/papers/details/5a71bd59ed905e14b592f62048ab7700/?utm_source=claude_desktop",
                    "authors": "Ömer Alperen Gürses et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the board ask for as proof of that claim?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-56",
            "claim": "Common LLM benchmarks often fail construct validity: what they measure, the tasks they use and how they score undermine the claims made from them",
            "grade": "strong",
            "boundary": "A 29-reviewer systematic review of 445 benchmarks, 2025. A review of 23 benchmarks, 2024. Medical licensing-exam benchmarks against real clinical data, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Measuring what Matters: Construct Validity in Large Language Model Benchmarks",
                    "url": "https://consensus.app/papers/details/d7dbaf94502a5e71b401b42d7a661e1b/?utm_source=claude_desktop",
                    "authors": "Andrew M. Bean et al.",
                    "year": 2025
                },
                {
                    "n": 73,
                    "title": "Inadequacies of Large Language Model Benchmarks in the Era of Generative Artificial Intelligence",
                    "url": "https://consensus.app/papers/details/e83c933600195b8c824f3f7d692c090a/?utm_source=claude_desktop",
                    "authors": "Timothy R. McIntosh et al.",
                    "year": 2024
                },
                {
                    "n": 77,
                    "title": "Medical Large Language Model Benchmarks Should Prioritize Construct Validity",
                    "url": "https://consensus.app/papers/details/b3b322baf5cf5807bf697ce97deb733e/?utm_source=claude_desktop",
                    "authors": "A. Alaa et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should the hospital's test measure next?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-40",
            "claim": "Evaluations rarely use real deployment data: 5 percent of 519 health care LLM evaluations used real patient data, and 95.4 percent measured accuracy alone",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4-era studies from 2022 to 2024. One domain, which is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Testing and Evaluation of Health Care Applications of Large Language Models: A Systematic Review.",
                    "url": "https://consensus.app/papers/details/35d184402053596686a7c133c200ffb4/?utm_source=claude_desktop",
                    "authors": "S. Bedi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should the hosted model grade to show whether it has become stricter?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-54",
            "claim": "Hosted models change behavior over weeks without a public changelog, so a score measured once goes stale",
            "grade": "strong",
            "boundary": "Three model families over ten weekly waves in 2026: one stable, one improving, one degrading. All five 2026 version contrasts shifted judge severity. PaLM 2, Claude 2, GPT-3.5 and GPT-4 essay scores fluctuated over time in 2024. GPT-4 fell from 84 to 51 percent on one task between March and June 2023",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Human-anchored longitudinal comparison of generative AI with a bias-calibrated LLM-as-judge",
                    "url": "https://consensus.app/papers/details/f6c4e41e5ee9597aa9bfdc0ef5666eba/?utm_source=claude_desktop",
                    "authors": "Thomas Wiese",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "LLM Judges as Raters: A Pre-Registered Audit of Severity, Halo, Reliability, and Version Instability in LLM Essay Scoring on Public Corpora",
                    "url": "https://consensus.app/papers/details/04ffa2d9b9645b2d9e6697df4c214985/?utm_source=claude_desktop",
                    "authors": "Veerendra Kumar Sunkavalli",
                    "year": 2026
                },
                {
                    "n": 99,
                    "title": "Large language models and automated essay scoring of English language learner writing: Insights into validity and reliability",
                    "url": "https://consensus.app/papers/details/ae77df0fa62d5ed7ab17ae8d9a109c68/?utm_source=claude_desktop",
                    "authors": "Austin Pack et al.",
                    "year": 2024
                },
                {
                    "n": 145,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should the leaderboard show next to each assistant's points?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-63",
            "claim": "An LLM-judged benchmark can produce confident rankings that are mostly noise: on Arena-Hard Auto, over 90 percent of one judge's verdict variance went unexplained by its own rubric",
            "grade": "moderate",
            "boundary": "DeepSeek-R1-32B and other popular 2025 judges, with factor correlations above 0.93 for most criteria. ELO-style aggregation masked the ranking uncertainty",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "When Judgment Becomes Noise: How Design Failures in LLM Judge Benchmarks Silently Undermine Validity",
                    "url": "https://consensus.app/papers/details/a8ff788e88265b0f937672e1debdb355/?utm_source=claude_desktop",
                    "authors": "Ben Feuer et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should the next addition be?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-13",
            "claim": "An ensemble of judges does not remove shared judge bias",
            "grade": "moderate",
            "boundary": "A strict three-judge ensemble across Qwen, Llama and Gemma still accepted 55 percent of hacked answers, 2026. Majority voting over 14 judges did not fix leniency, 2025. A jury of 2026 frontier judges matched clinicians on one more criterion of 11",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Human evaluators vs. LLM-as-a-Judge: toward scalable evaluation of GenAI in global health.",
                    "url": "https://consensus.app/papers/details/407473c8f5a955ea87a21aa4690d157a/?utm_source=claude_desktop",
                    "authors": "G. Williams et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-47",
            "claim": "Several judges voting cancel out the bias of each judge",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Majority voting and juries were proposed as mitigations and measured short in three independent studies",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "Human evaluators vs. LLM-as-a-Judge: toward scalable evaluation of GenAI in global health.",
                    "url": "https://consensus.app/papers/details/407473c8f5a955ea87a21aa4690d157a/?utm_source=claude_desktop",
                    "authors": "G. Williams et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the release check have included to catch the visa complaints?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-25",
            "claim": "Accuracy and consistency come apart: a model can hold stable accuracy while run-to-run agreement collapses, and repeatability does not correlate with accuracy",
            "grade": "moderate",
            "boundary": "GPT-4.1-mini over 18,000 runs across nine temperatures, 2026. Medical reasoning on standardized and real cases, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "LLM-assisted genre analysis: The effect of sampling temperature on reliability",
                    "url": "https://consensus.app/papers/details/55eac6ce846f5f31921d287d8406e6ed/?utm_source=claude_desktop",
                    "authors": "Larry Grullon-Polanco",
                    "year": 2026
                },
                {
                    "n": 37,
                    "title": "A statistical framework for evaluating the repeatability and reproducibility of large language models",
                    "url": "https://consensus.app/papers/details/aeaceba995495cdb94be1f96ec1fb044/?utm_source=claude_desktop",
                    "authors": "Cathy Shyr et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should the reviewers do differently?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-82",
            "claim": "Judges anchor on surface features and rubric wording rather than on the substance of the answer",
            "grade": "moderate",
            "boundary": "Judge scores were partly predictable from the rubric text alone, and judges often failed to update when the answer was reversed, 2026. Sharing a rubric structure restored 62 percent of judge agreement, 2026. Six LLMs confused linguistic form with reliability, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Judging LLM-as-a-Judge: Concerning Rubric Artifacts in LLM-based Automated Text Generation Evaluation",
                    "url": "https://consensus.app/papers/details/4c07c2f8bebb57be86e5682894f65be2/?utm_source=claude_desktop",
                    "authors": "Anshul Bagaria et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "The simulation of judgment in LLMs",
                    "url": "https://consensus.app/papers/details/2561d680099a5bd395aab8bc2ddadea1/?utm_source=claude_desktop",
                    "authors": "Edoardo Loru et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-83",
            "claim": "A judge's written critique shows that its score rests on the substance of the answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. It is documented as the assumption of rubric-based judging, and 2026 judges wrote sophisticated critiques while their scores followed surface heuristics",
            "role": "distractor",
            "sources": [
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "Judging LLM-as-a-Judge: Concerning Rubric Artifacts in LLM-based Automated Text Generation Evaluation",
                    "url": "https://consensus.app/papers/details/4c07c2f8bebb57be86e5682894f65be2/?utm_source=claude_desktop",
                    "authors": "Anshul Bagaria et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the rule say about the length correction?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-07",
            "claim": "Verbosity bias is model-specific in 2025 and 2026 judges: some families prefer longer answers, one prefers concise ones, and a 21-judge audit measured it as small under a single pairwise rubric",
            "grade": "moderate",
            "boundary": "Gemini 2.5 Pro, Gemini 2.5 Flash and Llama preferred longer answers, Claude preferred concise ones and GPT-4o was neutral. It bounds `-06` rather than contradicting it",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines",
                    "url": "https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop",
                    "authors": "Sadman Kabir Soumik",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the school do before it relies on the history marks?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-02",
            "claim": "How well an LLM judge agrees with humans varies sharply with the task, the property judged and the expertise of the human raters, so a judge validated on one task says little about another",
            "grade": "strong",
            "boundary": "11 open and proprietary 2024 models over 20 datasets. 2026 frontier models (GPT-5.2, Claude Opus 4.5, Gemini 3 Pro) held rank agreement above 0.6 on structured physics questions and near zero on essays. Judge rankings shifted by up to 14 positions across benchmarks through April 2026",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "LLMs instead of Human Judges? A Large Scale Empirical Study across 20 NLP Evaluation Tasks",
                    "url": "https://consensus.app/papers/details/3503cb8f2909577d9f185a864dec42d2/?utm_source=claude_desktop",
                    "authors": "Anna Bavaresco et al.",
                    "year": 2024
                },
                {
                    "n": 28,
                    "title": "LLM-as-a-judge validity is strongly task-dependent across physics assessment formats",
                    "url": "https://consensus.app/papers/details/ee78b558f3b55f0e8fda9e165674ae96/?utm_source=claude_desktop",
                    "authors": "Will Yeadon et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the team agree on before next week's test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-38",
            "claim": "Teams that build LLM products evaluate largely by informal reading of outputs, and they struggle to turn evaluation results into concrete changes",
            "grade": "moderate",
            "boundary": "19 practitioner interviews, 2026. Formative interviews found developers spending large effort on reading outputs by hand, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Results-Actionability Gap: Understanding How Practitioners Evaluate LLM Products in the Wild",
                    "url": "https://consensus.app/papers/details/024f1d60080457bea5cd3e3eccab4449/?utm_source=claude_desktop",
                    "authors": "Willem van der Maden et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "EvalLM: Interactive Evaluation of Large Language Model Prompts on User-Defined Criteria",
                    "url": "https://consensus.app/papers/details/2127d74588ce5a0cbca71351b52b041f/?utm_source=claude_desktop",
                    "authors": "Tae Soo Kim et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should the team get from Mei before she goes?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-38",
            "claim": "Teams that build LLM products evaluate largely by informal reading of outputs, and they struggle to turn evaluation results into concrete changes",
            "grade": "moderate",
            "boundary": "19 practitioner interviews, 2026. Formative interviews found developers spending large effort on reading outputs by hand, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Results-Actionability Gap: Understanding How Practitioners Evaluate LLM Products in the Wild",
                    "url": "https://consensus.app/papers/details/024f1d60080457bea5cd3e3eccab4449/?utm_source=claude_desktop",
                    "authors": "Willem van der Maden et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "EvalLM: Interactive Evaluation of Large Language Model Prompts on User-Defined Criteria",
                    "url": "https://consensus.app/papers/details/2127d74588ce5a0cbca71351b52b041f/?utm_source=claude_desktop",
                    "authors": "Tae Soo Kim et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should you add to the cooking test to answer your colleague?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-10",
            "claim": "LLM judges are lenient: they accept valid outputs at a high rate and reject invalid ones poorly, with a 96 percent true positive rate against a true negative rate under 25 percent on code feedback",
            "grade": "strong",
            "boundary": "14 judges on 366 Python programs, 2025. Over-crediting without a reference, 2026. Leniency across 13 judges, 2024. ChatGPT-4 and DeepSeek-3 both over-scored incorrect dental answers, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "LLM Judges Can Be Too Generous When There Is No Reference Answer",
                    "url": "https://consensus.app/papers/details/41276798883254f0a68dd9d04788dcd0/?utm_source=claude_desktop",
                    "authors": "Chalamalasetti Kranti et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Judging the Judges: Evaluating Alignment and Vulnerabilities in LLMs-as-Judges",
                    "url": "https://consensus.app/papers/details/7533163f559958748e0ad6829022e50f/?utm_source=claude_desktop",
                    "authors": "Aman Singh Thakur et al.",
                    "year": 2024
                },
                {
                    "n": 115,
                    "title": "Calibration of AI large language models with human subject matter experts for grading of clinical short-answer responses in dental education",
                    "url": "https://consensus.app/papers/details/fcc0fc1382085d96a0b847e835d639e5/?utm_source=claude_desktop",
                    "authors": "Fatma E. A. Hassanein et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you ask the author about the 91%?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-121",
            "claim": "Published LLM evaluations rarely report the settings that decide a score, such as the exact model version, the number of runs, the temperature and the evaluation date",
            "grade": "strong",
            "boundary": "27.6 percent of 246 radiology studies gave the model version, 2026. 15.1 percent of 159 medical studies described how they handled randomness, 2025. 18.4 percent of papers stated an evaluation date, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Insufficient reporting quality in large language model studies in the field of radiology",
                    "url": "https://consensus.app/papers/details/5c0609e754ce5dcca836f637ac30d4a7/?utm_source=claude_desktop",
                    "authors": "Pae Sun Suh et al.",
                    "year": 2026
                },
                {
                    "n": 190,
                    "title": "Adherence of Studies on Large Language Models for Medical Applications Published in Leading Medical Journals According to the MI-CLEAR-LLM Checklist",
                    "url": "https://consensus.app/papers/details/e0860dc539f9504e87ecaca8d499ede9/?utm_source=claude_desktop",
                    "authors": "Ji-Su Ko et al.",
                    "year": 2025
                },
                {
                    "n": 191,
                    "title": "Frontier Lag: A Bibliometric Audit of Capability Misrepresentation in Academic AI Evaluation",
                    "url": "https://consensus.app/papers/details/2b9202f3828156fbb5ff38d181b03f32/?utm_source=claude_desktop",
                    "authors": "David Gringras et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you build so that the next switch shows you the broken features in a day?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-98",
            "claim": "A model upgrade can regress specific behaviors that an overall score does not show, so the application's own eval suite has to run again on every model change",
            "grade": "strong",
            "boundary": "Targeted tests by risk category found regressions that overall metrics missed across several 2026 versions. GPT-4o regressed up to 50 percent on missing imports against GPT-3.5-turbo, 2025. A silent API update regressed toxicity-detection prompts, 2023. Successive GPT upgrades broke an enterprise search application, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Test Before You Deploy: Governing Updates in the LLM Supply Chain",
                    "url": "https://consensus.app/papers/details/968c56aa95fe5fe3aa543247265cf0a3/?utm_source=claude_desktop",
                    "authors": "Mohd Sameen Chishti et al.",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "ReCatcher: Towards LLMs Regression Testing for Code Generation",
                    "url": "https://consensus.app/papers/details/bc58cc57cc745ddc92ee18e3b5333205/?utm_source=claude_desktop",
                    "authors": "Altaf Allah Abbassi et al.",
                    "year": 2025
                },
                {
                    "n": 143,
                    "title": "(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs",
                    "url": "https://consensus.app/papers/details/cd839e2b82a95cd9acd5b958863bf6cd/?utm_source=claude_desktop",
                    "authors": "Wanqing Ma et al.",
                    "year": 2023
                },
                {
                    "n": 147,
                    "title": "Prompt Migration: Stabilizing GenAI Applications with Evolving Large Language Models",
                    "url": "https://consensus.app/papers/details/9ea4c17603f4547aa923fc9a8a46f2d7/?utm_source=claude_desktop",
                    "authors": "Shivani Tripathi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you change about the garden shop's release test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-75",
            "claim": "An eval set curated from real user prompts and stratified across domains separates models better, and tracks human rankings more closely, than generic prompt sets",
            "grade": "moderate",
            "boundary": "Arena-Hard-Auto reached 98.6 percent correlation with human rankings and three times MT-Bench's separation, 2024. A 1,573-item stratified set beat Arena-Hard by 9 points of agreement, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "From Crowdsourced Data to High-Quality Benchmarks: Arena-Hard and BenchBuilder Pipeline",
                    "url": "https://consensus.app/papers/details/b2f2f3b98f795228a4bd0519b4de2efd/?utm_source=claude_desktop",
                    "authors": "Tian-Le Li et al.",
                    "year": 2024
                },
                {
                    "n": 93,
                    "title": "Constructing Domain-Specific Evaluation Sets for LLM-as-a-judge",
                    "url": "https://consensus.app/papers/details/c37a846ef837549e96f5353eeb170c2f/?utm_source=claude_desktop",
                    "authors": "R. Raju et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should you change before you grade the next 300 essays?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-67",
            "claim": "Context that a judge should ignore, such as earlier grades in the session or facts about the author, shifts its scores",
            "grade": "moderate",
            "boundary": "Student-history framing shifted 16 percent of 39,997 paired grades across eight open-weight models, 2026. Continuous interaction history drifted Grok and GPT grading standards away from expert scores, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "GradeDrift-LLM: Measuring Student-History-Induced Score Drift in LLM-Based Automated Grading",
                    "url": "https://consensus.app/papers/details/30583003e6c554039afa62d1c06cd796/?utm_source=claude_desktop",
                    "authors": "Cătălin Anghel et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "Impacts of Histories and Models on LLM Grading: A Study in Advanced Software Engineering Courses",
                    "url": "https://consensus.app/papers/details/5a9d50d1aa565fb9a97510622eddb6ce/?utm_source=claude_desktop",
                    "authors": "Qi-Li Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you compare each reply from the first run with?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-25",
            "claim": "Accuracy and consistency come apart: a model can hold stable accuracy while run-to-run agreement collapses, and repeatability does not correlate with accuracy",
            "grade": "moderate",
            "boundary": "GPT-4.1-mini over 18,000 runs across nine temperatures, 2026. Medical reasoning on standardized and real cases, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "LLM-assisted genre analysis: The effect of sampling temperature on reliability",
                    "url": "https://consensus.app/papers/details/55eac6ce846f5f31921d287d8406e6ed/?utm_source=claude_desktop",
                    "authors": "Larry Grullon-Polanco",
                    "year": 2026
                },
                {
                    "n": 37,
                    "title": "A statistical framework for evaluating the repeatability and reproducibility of large language models",
                    "url": "https://consensus.app/papers/details/aeaceba995495cdb94be1f96ec1fb044/?utm_source=claude_desktop",
                    "authors": "Cathy Shyr et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you conclude about the gap that you wanted to close?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-31",
            "claim": "Evolving a coding benchmark into new problems cut 51 models' scores by 39.4 percent on average and reordered their rankings",
            "grade": "moderate",
            "boundary": "HumanEval-derived problems, 2024 models. It mixes contamination with overfitting to the problem style, so it does not isolate memorization",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Top Leaderboard Ranking = Top Coding Proficiency, Always? EvoEval: Evolving Coding Benchmarks via LLM",
                    "url": "https://consensus.app/papers/details/0d54ad2e55df5c7298ccda2523a54f36/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should you do about length before you trust those grades?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-07",
            "claim": "Verbosity bias is model-specific in 2025 and 2026 judges: some families prefer longer answers, one prefers concise ones, and a 21-judge audit measured it as small under a single pairwise rubric",
            "grade": "moderate",
            "boundary": "Gemini 2.5 Pro, Gemini 2.5 Flash and Llama preferred longer answers, Claude preferred concise ones and GPT-4o was neutral. It bounds `-06` rather than contradicting it",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines",
                    "url": "https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop",
                    "authors": "Sadman Kabir Soumik",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you do about models A and B?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-73",
            "claim": "About a hundred well-chosen items can estimate a large benchmark's score for models like those used to choose them",
            "grade": "strong",
            "boundary": "100 curated MMLU items reproduced 14,000-item results for 2024 leaderboard models. 100 reference instances worked up to GPT-4 of January 2024 and failed out of distribution. A random subset cut MMLU by 89 percent with at most 2.62 points of drift, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "tinyBenchmarks: evaluating LLMs with fewer examples",
                    "url": "https://consensus.app/papers/details/3a883af7de285053975c4703904c1431/?utm_source=claude_desktop",
                    "authors": "Felipe Maia Polo et al.",
                    "year": 2024
                },
                {
                    "n": 91,
                    "title": "100 instances is all you need: predicting the success of a new LLM on unseen data by testing on a few instances",
                    "url": "https://consensus.app/papers/details/3168932135f45a7ea13aeea824cc75d8/?utm_source=claude_desktop",
                    "authors": "Lorenzo Pacchiardi et al.",
                    "year": 2024
                },
                {
                    "n": 94,
                    "title": "MINCE: Shrinking LLM Evaluation Datasets via Few-Model Monte Carlo Calibration",
                    "url": "https://consensus.app/papers/details/af8d3470492454898aab4200f6b9f321/?utm_source=claude_desktop",
                    "authors": "Devleena Das et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you do about the 8 points you take off?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-17",
            "claim": "Statistics run on raw judge scores inflate false positives, the risk peaks when human-judge agreement looks almost perfect, and a small human-labeled calibration set corrects the bias",
            "grade": "moderate",
            "boundary": "Monte Carlo simulation plus a real judge, 2026. A plug-in correction from judge sensitivity and specificity, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "How to Run Statistics over LLM Judges and Trust the Results: Calibrated Inference for Small-Sample AI Evaluation with evalstats",
                    "url": "https://consensus.app/papers/details/f02e238d31e25c01b9ede08d76cb8c17/?utm_source=claude_desktop",
                    "authors": "Ian Arawjo",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "How to Correctly Report LLM-as-a-Judge Evaluations",
                    "url": "https://consensus.app/papers/details/2c683f358b3e5a22b9826c33eab6cebd/?utm_source=claude_desktop",
                    "authors": "Chung-Pa Lee et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you do before a generated test picks the contract prompt?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-77",
            "claim": "LLM-generated eval items are usually valid but easier than human-written ones, and they track method rankings on simple tasks better than on complex ones",
            "grade": "moderate",
            "boundary": "CondaQA and DROP variants, 2025. Intent classification held and named entity recognition did not, 2024. Synthetic retrieval test collections biased absolute scores more than relative comparisons, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "What Has Been Lost with Synthetic Evaluation?",
                    "url": "https://consensus.app/papers/details/9353e5db2f6e574ba7104d3f5746368f/?utm_source=claude_desktop",
                    "authors": "Alexander Gill et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "Efficacy of Synthetic Data as a Benchmark",
                    "url": "https://consensus.app/papers/details/609a16263386592f98189ae8b884b679/?utm_source=claude_desktop",
                    "authors": "Gaurav Maheshwari et al.",
                    "year": 2024
                },
                {
                    "n": 111,
                    "title": "Towards Understanding Bias in Synthetic Data for Evaluation",
                    "url": "https://consensus.app/papers/details/f3c33e2a0d9d59c68b17fff3aad809bf/?utm_source=claude_desktop",
                    "authors": "Hossein A. Rahmani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you do before marketing prints the March score?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-54",
            "claim": "Hosted models change behavior over weeks without a public changelog, so a score measured once goes stale",
            "grade": "strong",
            "boundary": "Three model families over ten weekly waves in 2026: one stable, one improving, one degrading. All five 2026 version contrasts shifted judge severity. PaLM 2, Claude 2, GPT-3.5 and GPT-4 essay scores fluctuated over time in 2024. GPT-4 fell from 84 to 51 percent on one task between March and June 2023",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Human-anchored longitudinal comparison of generative AI with a bias-calibrated LLM-as-judge",
                    "url": "https://consensus.app/papers/details/f6c4e41e5ee9597aa9bfdc0ef5666eba/?utm_source=claude_desktop",
                    "authors": "Thomas Wiese",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "LLM Judges as Raters: A Pre-Registered Audit of Severity, Halo, Reliability, and Version Instability in LLM Essay Scoring on Public Corpora",
                    "url": "https://consensus.app/papers/details/04ffa2d9b9645b2d9e6697df4c214985/?utm_source=claude_desktop",
                    "authors": "Veerendra Kumar Sunkavalli",
                    "year": 2026
                },
                {
                    "n": 99,
                    "title": "Large language models and automated essay scoring of English language learner writing: Insights into validity and reliability",
                    "url": "https://consensus.app/papers/details/ae77df0fa62d5ed7ab17ae8d9a109c68/?utm_source=claude_desktop",
                    "authors": "Austin Pack et al.",
                    "year": 2024
                },
                {
                    "n": 145,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-100",
            "claim": "A model served under the same name and version behaves the same over time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Users are documented as expecting a consistent served model, and the March and June 2023 versions of GPT-4 differed by 33 points on one task",
            "role": "distractor",
            "sources": [
                {
                    "n": 148,
                    "title": "Log Probability Tracking of LLM APIs",
                    "url": "https://consensus.app/papers/details/012cd0805e6e5eea89d287022d40d9be/?utm_source=claude_desktop",
                    "authors": "Timothée Chauvin et al.",
                    "year": 2025
                },
                {
                    "n": 145,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should you do before reporting a pass rate?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-74",
            "claim": "Evaluation criteria shift while people grade outputs, because grading outputs is how people work out the criteria",
            "grade": "moderate",
            "boundary": "EvalGen users, 2024. Criteria drifted between a priori and a posteriori stages for experts, lay users and LLMs, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences",
                    "url": "https://consensus.app/papers/details/a88c3634fdbe53619e3df4565c4c678d/?utm_source=claude_desktop",
                    "authors": "Shreya Shankar et al.",
                    "year": 2024
                },
                {
                    "n": 96,
                    "title": "Designing Staged Evaluation Workflows for LLMs: Integrating Domain Experts, Lay Users, and Model-Generated Evaluation Criteria",
                    "url": "https://consensus.app/papers/details/42a78632e9f25bd2a3f35daa5a63cc00/?utm_source=claude_desktop",
                    "authors": "Annalisa Szymanski et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should you do now so that you can show the exact reminder later?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-20",
            "claim": "Setting temperature to zero does not make LLM output deterministic",
            "grade": "strong",
            "boundary": "ChatGPT on 829 code problems, 2023. Five models across eight tasks, 2024. GPT-4o, Claude 3.5 Sonnet and Llama 3.2 on code review, 2025. Four frontier judges on one cloud platform, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "Non-Determinism of\"Deterministic\"LLM Settings",
                    "url": "https://consensus.app/papers/details/7b6e3d3dd6b65968ab444fbac7331574/?utm_source=claude_desktop",
                    "authors": "B. Atil et al.",
                    "year": 2024
                },
                {
                    "n": 38,
                    "title": "Measuring Determinism in Large Language Models for Software Code Review",
                    "url": "https://consensus.app/papers/details/41e33db71cd359c58d04c8bf1b6b58fc/?utm_source=claude_desktop",
                    "authors": "Eugene Klishevich et al.",
                    "year": 2025
                },
                {
                    "n": 34,
                    "title": "Pinned and Still Unstable: Within-Judge Verdict Variance and the Noise Floor of LLM-as-Judge Leaderboards",
                    "url": "https://consensus.app/papers/details/9a59a9acb80259159e187ecf162f4f7c/?utm_source=claude_desktop",
                    "authors": "Krishna Chytanya Ayyagari",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-42",
            "claim": "Setting temperature to zero makes a model's output, or a judge's verdict, reproducible",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Two 2026 studies name it as the working assumption of evaluation harnesses and then measure flips under it. It has been measured false since 2023",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Necessary but Not Sufficient: Temperature Control and Reproducibility in LLM-as-Judge Safety Evaluations",
                    "url": "https://consensus.app/papers/details/31a3f6894b07585aacd5ffa8821bdd92/?utm_source=claude_desktop",
                    "authors": "H. Tamba",
                    "year": 2026
                },
                {
                    "n": 34,
                    "title": "Pinned and Still Unstable: Within-Judge Verdict Variance and the Noise Floor of LLM-as-Judge Leaderboards",
                    "url": "https://consensus.app/papers/details/9a59a9acb80259159e187ecf162f4f7c/?utm_source=claude_desktop",
                    "authors": "Krishna Chytanya Ayyagari",
                    "year": 2026
                },
                {
                    "n": 29,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should you do with that opening now that people grade?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-84",
            "claim": "Judges are swayed by cues irrelevant to quality, such as fake references and authority markers, and so are human judges",
            "grade": "moderate",
            "boundary": "Thousands of evaluations of 2024 human and LLM judges on authority, beauty, gender and misinformation perturbations. 12 bias types persisted in advanced 2024 judges on specific tasks",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Humans or LLMs as the Judge? A Study on Judgement Bias",
                    "url": "https://consensus.app/papers/details/895f5340200d5175a307728c357ea381/?utm_source=claude_desktop",
                    "authors": "Guiming Hardy Chen et al.",
                    "year": 2024
                },
                {
                    "n": 124,
                    "title": "Justice or Prejudice? Quantifying Biases in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/91f4427dc72a599689a1fc8e396da088/?utm_source=claude_desktop",
                    "authors": "Jia-Yi Ye et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should you do with the alert limit now?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-51",
            "claim": "Scoring each item from several generations estimates a benchmark score more accurately, and with lower variance, than one generation per item",
            "grade": "moderate",
            "boundary": "A hierarchical model over 2025 open models. Instance-level intervals reached full coverage with three runs where standard intervals reached at most 63 percent with eight, on 2025 classification tasks",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Beyond the Singular: Revealing the Value of Multiple Generations in Benchmark Evaluation",
                    "url": "https://consensus.app/papers/details/2fcadcfbd9885eba9f24821d5fb72c6a/?utm_source=claude_desktop",
                    "authors": "Wen-Bo Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 67,
                    "title": "On Measuring Large Language Models Performance with Inferential Statistics",
                    "url": "https://consensus.app/papers/details/4fa7dd2967005537ad9d3701a314ddf8/?utm_source=claude_desktop",
                    "authors": "Jesús M. Fraile-Hernández et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you do with the replies before the model compares them?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-08",
            "claim": "Style bias, for example a preference for markdown over plain prose, is larger than position bias in 2025 and 2026 judges, and a small amount of biased data can teach a reward model a format preference",
            "grade": "moderate",
            "boundary": "Style bias 0.10 to 0.76 against position bias of at most 0.04 across five judges, 2026. Lists, bold text and emojis in GPT-4 and RewardBench models, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines",
                    "url": "https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop",
                    "authors": "Sadman Kabir Soumik",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "From Lists to Emojis: How Format Bias Affects Model Alignment",
                    "url": "https://consensus.app/papers/details/61b06e4418e759c9a695187448c2a317/?utm_source=claude_desktop",
                    "authors": "Xuan-Chang Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should you expect from its grades on the two kinds of tax?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-09",
            "claim": "Without a reference answer, a judge agrees with experts mainly on questions it can answer itself, and supplying an expert reference largely closes the gap",
            "grade": "moderate",
            "boundary": "Finance questions with 1,200 expert-graded responses, 2025 models. Adding a reference flipped up to 85 percent of correct or incorrect verdicts in three languages, 2026. A GPT-4 judge lost much of its value without a reference in the prompt, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "No Free Labels: Limitations of LLM-as-a-Judge Without Human Grounding",
                    "url": "https://consensus.app/papers/details/a3f804ea05ed5555afe12de926f94891/?utm_source=claude_desktop",
                    "authors": "Michael Krumdick et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "LLM Judges Can Be Too Generous When There Is No Reference Answer",
                    "url": "https://consensus.app/papers/details/41276798883254f0a68dd9d04788dcd0/?utm_source=claude_desktop",
                    "authors": "Chalamalasetti Kranti et al.",
                    "year": 2026
                },
                {
                    "n": 165,
                    "title": "How Reliable Are Automatic Evaluation Methods for Instruction-Tuned LLMs?",
                    "url": "https://consensus.app/papers/details/0c8be223f482533a951d67331575d9a5/?utm_source=claude_desktop",
                    "authors": "Ehsan Doostmohammadi et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-46",
            "claim": "A judge can grade correctness reliably without a reference answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. It is the premise of reference-free and self-rewarding pipelines, and judges without a reference are reliable mainly where they could answer the question themselves",
            "role": "distractor",
            "sources": [
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 12,
                    "title": "No Free Labels: Limitations of LLM-as-a-Judge Without Human Grounding",
                    "url": "https://consensus.app/papers/details/a3f804ea05ed5555afe12de926f94891/?utm_source=claude_desktop",
                    "authors": "Michael Krumdick et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "LLM Judges Can Be Too Generous When There Is No Reference Answer",
                    "url": "https://consensus.app/papers/details/41276798883254f0a68dd9d04788dcd0/?utm_source=claude_desktop",
                    "authors": "Chalamalasetti Kranti et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you expect on the live comments?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-104",
            "claim": "Noise and disagreement in human labels move benchmark estimates, and consensus-only labels overstate models where people disagree",
            "grade": "moderate",
            "boundary": "Label noise moved ChatGPT's estimated commonsense performance by more than 4 percent, 2024. Gemma 3 and Qwen 2.5 VL on high-disagreement content moderation items, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "A noise audit of human-labeled benchmarks for machine commonsense reasoning",
                    "url": "https://consensus.app/papers/details/16cbf4249f455fb8bd017b61b05a60f9/?utm_source=claude_desktop",
                    "authors": "M. Kejriwal et al.",
                    "year": 2024
                },
                {
                    "n": 160,
                    "title": "Rethinking Ground Truth: A Case Study on Human Label Variation in MLLM Benchmarking",
                    "url": "https://consensus.app/papers/details/95df1cada5415a2fa5d75ef0cccd9a42/?utm_source=claude_desktop",
                    "authors": "T. Ruiz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you fix first?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-08",
            "claim": "Style bias, for example a preference for markdown over plain prose, is larger than position bias in 2025 and 2026 judges, and a small amount of biased data can teach a reward model a format preference",
            "grade": "moderate",
            "boundary": "Style bias 0.10 to 0.76 against position bias of at most 0.04 across five judges, 2026. Lists, bold text and emojis in GPT-4 and RewardBench models, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines",
                    "url": "https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop",
                    "authors": "Sadman Kabir Soumik",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "From Lists to Emojis: How Format Bias Affects Model Alignment",
                    "url": "https://consensus.app/papers/details/61b06e4418e759c9a695187448c2a317/?utm_source=claude_desktop",
                    "authors": "Xuan-Chang Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should you look for in those twelve papers?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-109",
            "claim": "Published work rarely validates its LLM judges: fewer than 8 percent of papers that used one checked it against human judgment, while BLEU and ROUGE stayed the primary indicators",
            "grade": "moderate",
            "boundary": "3,334 NLG papers from four major NLP conferences, 2020 to 2025",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "What Are We Measuring in NLG? A Meta-Analysis of Evaluation Trends 2020-2025",
                    "url": "https://consensus.app/papers/details/6cb1c44594f852bfb162c04900ca6a8c/?utm_source=claude_desktop",
                    "authors": "Jing Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you report about X and Y?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-85",
            "claim": "The judge's prompt template changes its verdicts: semantically equivalent templates changed the majority outcome in 25 percent of tested cases",
            "grade": "moderate",
            "boundary": "GPT-4o-mini and GPT-4.1-mini, 2026. Template choice significantly changed 2024 judge reliability on summarization and helpfulness data",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The Coin Flip Judge? Reliability and Bias in LLM-as-a-Judge Evaluation",
                    "url": "https://consensus.app/papers/details/88dc4cd88c44598a90a595dd43372d92/?utm_source=claude_desktop",
                    "authors": "A. Yagubyan",
                    "year": 2026
                },
                {
                    "n": 125,
                    "title": "Systematic Evaluation of LLM-as-a-Judge in LLM Alignment Tasks: Explainable Metrics and Diverse Prompt Templates",
                    "url": "https://consensus.app/papers/details/2c0b46dd9fe55e6e9a2f6f91a8c42f5f/?utm_source=claude_desktop",
                    "authors": "Hui Wei et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should you save on the next run of the HR bot?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-38",
            "claim": "Teams that build LLM products evaluate largely by informal reading of outputs, and they struggle to turn evaluation results into concrete changes",
            "grade": "moderate",
            "boundary": "19 practitioner interviews, 2026. Formative interviews found developers spending large effort on reading outputs by hand, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Results-Actionability Gap: Understanding How Practitioners Evaluate LLM Products in the Wild",
                    "url": "https://consensus.app/papers/details/024f1d60080457bea5cd3e3eccab4449/?utm_source=claude_desktop",
                    "authors": "Willem van der Maden et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "EvalLM: Interactive Evaluation of Large Language Model Prompts on User-Defined Criteria",
                    "url": "https://consensus.app/papers/details/2127d74588ce5a0cbca71351b52b041f/?utm_source=claude_desktop",
                    "authors": "Tae Soo Kim et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should you test before you ship the new line?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-112",
            "claim": "A prompt change that wins on a small validation sample can lose at full scale, so every prompt edit is a regression risk to test against the whole task suite",
            "grade": "moderate",
            "boundary": "A few-shot revision that looked better on a small sample cut full-scale F1 from 0.948 to 0.914, 2026. Generic prompt additions dropped Qwen 2.5 7B from 26 to 9 of 30 cases on a retrieval task, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "When Do LLMs Actually Help? Evaluating LLMs as Data Quality Annotators",
                    "url": "https://consensus.app/papers/details/be9824c9089953c49b2c4da100ccca5b/?utm_source=claude_desktop",
                    "authors": "Praphulla Shrestha",
                    "year": 2026
                },
                {
                    "n": 174,
                    "title": "When Generic Prompt Improvements Hurt: Evaluation-Driven Iteration for LLM Applications",
                    "url": "https://consensus.app/papers/details/becb9b34461b5910a4efcc8d7da76688/?utm_source=claude_desktop",
                    "authors": "Daniel Commey",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you use for the next careful-reading check?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-91",
            "claim": "A benchmark built only from text published after the training cutoff shows little memorization compared with older benchmarks",
            "grade": "moderate",
            "boundary": "LatestEval reading comprehension, 2023. LiveBench with monthly updates, where top 2024 models scored below 70 percent",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "LatestEval: Addressing Data Contamination in Language Model Evaluation through Dynamic and Time-Sensitive Test Construction",
                    "url": "https://consensus.app/papers/details/cf102b25c4ad5c43b051216445548b6f/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                },
                {
                    "n": 140,
                    "title": "LiveBench: A Challenging, Contamination-Limited LLM Benchmark",
                    "url": "https://consensus.app/papers/details/7df4b3e717c55c0d88652602458ed098/?utm_source=claude_desktop",
                    "authors": "Colin White et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What verdict will the detector probably give on your private test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-87",
            "claim": "Reported successes of membership inference on LLMs mostly come from a distribution shift between the member and non-member sets, not from memorization",
            "grade": "strong",
            "boundary": "Six post-hoc datasets separated by a model-less classifier, 2024. Temporal splits gave apparent success in 2024. Shifts between seen and unseen sets broke detection, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "SoK: Membership Inference Attacks on LLMs are Rushing Nowhere (and How to Fix It)",
                    "url": "https://consensus.app/papers/details/7353bc0907dc51d69befb3669f2a556f/?utm_source=claude_desktop",
                    "authors": "Matthieu Meeus et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Do Membership Inference Attacks Work on Large Language Models?",
                    "url": "https://consensus.app/papers/details/9f9e2785fab85fe2a2c28ecb06b319d0/?utm_source=claude_desktop",
                    "authors": "Michael Duan et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Does Data Contamination Detection Work (Well) for LLMs? A Survey and Evaluation on Detection Assumptions",
                    "url": "https://consensus.app/papers/details/4febf41d1cff5c19a7f41361a1a175f2/?utm_source=claude_desktop",
                    "authors": "Yujuan Fu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What was missing from the training pairs?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-69",
            "claim": "Fine-tuning a judge on preference data built to offset known biases makes it more robust to those biases",
            "grade": "moderate",
            "boundary": "Six bias types and 2024 judge models",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "OffsetBias: Leveraging Debiased Data for Tuning Evaluators",
                    "url": "https://consensus.app/papers/details/3cc4a1b904e65711aa7b0d26f7706004/?utm_source=claude_desktop",
                    "authors": "Junsoo Park et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What was the round with your own quiz questions for?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-30",
            "claim": "Commercial models can reconstruct masked benchmark content: GPT-4 guessed a hidden wrong option on MMLU with 57 percent exact match",
            "grade": "moderate",
            "boundary": "ChatGPT 52 and GPT-4 57 percent, 2023. ChatGPT on HumanEval, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Investigating Data Contamination in Modern Benchmarks for Large Language Models",
                    "url": "https://consensus.app/papers/details/8f73aac1c373535191d6ae15668b2e34/?utm_source=claude_desktop",
                    "authors": "Chunyuan Deng et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Generalization or Memorization: Data Contamination and Trustworthy Evaluation for Large Language Models",
                    "url": "https://consensus.app/papers/details/e131a57d752f5589b89789503ded63d9/?utm_source=claude_desktop",
                    "authors": "Yihong Dong et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What will become of the reply library over a year?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-10",
            "claim": "LLM judges are lenient: they accept valid outputs at a high rate and reject invalid ones poorly, with a 96 percent true positive rate against a true negative rate under 25 percent on code feedback",
            "grade": "strong",
            "boundary": "14 judges on 366 Python programs, 2025. Over-crediting without a reference, 2026. Leniency across 13 judges, 2024. ChatGPT-4 and DeepSeek-3 both over-scored incorrect dental answers, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "LLM Judges Can Be Too Generous When There Is No Reference Answer",
                    "url": "https://consensus.app/papers/details/41276798883254f0a68dd9d04788dcd0/?utm_source=claude_desktop",
                    "authors": "Chalamalasetti Kranti et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Judging the Judges: Evaluating Alignment and Vulnerabilities in LLMs-as-Judges",
                    "url": "https://consensus.app/papers/details/7533163f559958748e0ad6829022e50f/?utm_source=claude_desktop",
                    "authors": "Aman Singh Thakur et al.",
                    "year": 2024
                },
                {
                    "n": 115,
                    "title": "Calibration of AI large language models with human subject matter experts for grading of clinical short-answer responses in dental education",
                    "url": "https://consensus.app/papers/details/fcc0fc1382085d96a0b847e835d639e5/?utm_source=claude_desktop",
                    "authors": "Fatma E. A. Hassanein et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will go wrong with the exam answers in those weeks?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-16",
            "claim": "Disagreement across repeated judge runs flags wrong grades, so routing only low-agreement items to humans keeps human-level accuracy with far less human work",
            "grade": "moderate",
            "boundary": "20 runs per answer with gpt-4.1-nano, gpt-5-nano and gpt-oss-20b cut manual grading by 40 to 90 percent, 2026. Selective evaluation with confidence escalation guaranteed over 80 percent human agreement using Mistral-7B, 2024. A judge that stated low confidence reached above 80 percent agreement on its high-certainty items, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Towards Reliable LLM Grading Through Self-Consistency and Selective Human Review: Higher Accuracy, Less Work",
                    "url": "https://consensus.app/papers/details/8546878d94e45428a1cedbdcb4a5e32c/?utm_source=claude_desktop",
                    "authors": "Luke Korthals et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Trust or Escalate: LLM Judges with Provable Guarantees for Human Agreement",
                    "url": "https://consensus.app/papers/details/05cb97103b53588bb9a47fd9fe66d275/?utm_source=claude_desktop",
                    "authors": "Jaehun Jung et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "Can LLM be a Personalized Judge?",
                    "url": "https://consensus.app/papers/details/d12e5a3578b05b26b4868dfc7f33d387/?utm_source=claude_desktop",
                    "authors": "Yijiang River Dong et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What will happen if the team tests both on 200 other random questions?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-34",
            "claim": "Many reported gaps between adjacent models are noise: 3 of 8 adjacent MMLU gaps were not significant after correction, and one fifth to three quarters of adjacent judge-leaderboard positions were indistinguishable",
            "grade": "moderate",
            "boundary": "Nine models on MMLU, 2026. Four frontier judges, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "evalci: A Python Library for Statistically Rigorous Comparison of Language Model Evaluations",
                    "url": "https://consensus.app/papers/details/8317fcca74f455baa76b796b82f8cc79/?utm_source=claude_desktop",
                    "authors": "Shreyas K. Chandrahas",
                    "year": 2026
                },
                {
                    "n": 34,
                    "title": "Pinned and Still Unstable: Within-Judge Verdict Variance and the Noise Floor of LLM-as-Judge Leaderboards",
                    "url": "https://consensus.app/papers/details/9a59a9acb80259159e187ecf162f4f7c/?utm_source=claude_desktop",
                    "authors": "Krishna Chytanya Ayyagari",
                    "year": 2026
                }
            ]
        }
    ],
    "What will happen to the help bot's mistakes over the months?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-52",
            "claim": "A model can be stable and wrong: repeated runs reproduce the same incorrect answer on some items, so run-to-run consistency cannot be read as accuracy",
            "grade": "moderate",
            "boundary": "11 LLMs on 100 Turkish anatomy items over three runs, 2025. Eight open models from 8B to 675B, where reproducibility did not track accuracy against annotations, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Consistency over accuracy: run-to-run stability of contemporary large language models on Turkish curriculum-aligned theoretical anatomy multiple-choice questions",
                    "url": "https://consensus.app/papers/details/5a71bd59ed905e14b592f62048ab7700/?utm_source=claude_desktop",
                    "authors": "Ömer Alperen Gürses et al.",
                    "year": 2026
                },
                {
                    "n": 69,
                    "title": "How Reproducible Are Evaluation Conclusions? A Self-Audit of LLM-Inferred Prompt Structure",
                    "url": "https://consensus.app/papers/details/f267293bad5e56efa6108f84704cdcfc/?utm_source=claude_desktop",
                    "authors": "Dipankar Sarkar",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the 20 extra people give you?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-124",
            "claim": "Most disagreement between people labeling LLM outputs comes from an underspecified task or from response style, not from random noise",
            "grade": "moderate",
            "boundary": "A ten-category taxonomy of diverging preferences, 2024. Repeated RLHF annotation under different task formats and annotators, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 193,
                    "title": "Diverging Preferences: When do Annotators Disagree and do Models Know?",
                    "url": "https://consensus.app/papers/details/68e0c9d97afa5584b81147d2ef6356ce/?utm_source=claude_desktop",
                    "authors": "Michael J.Q. Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 194,
                    "title": "Sources of Disagreement in Data for LLM Instruction Tuning",
                    "url": "https://consensus.app/papers/details/0feca2ef523253baa8fcf31de5af3115/?utm_source=claude_desktop",
                    "authors": "Russel Dsouza et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will the average score of the 400 replies do?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-106",
            "claim": "Lexical overlap metrics such as BLEU and ROUGE correlate poorly with human judgment on open-ended generation",
            "grade": "strong",
            "boundary": "GPT-4-based G-Eval against BLEU and ROUGE on summarization and dialogue, 2023. BLEURT on WMT, 2020. 37 clinical-note studies, 2025. ROUGE-L tracked humans well on short English answers and failed on free-form and cross-lingual tasks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment",
                    "url": "https://consensus.app/papers/details/88a4f4e8050459ac81e3ee873691ad81/?utm_source=claude_desktop",
                    "authors": "Yang Liu et al.",
                    "year": 2023
                },
                {
                    "n": 163,
                    "title": "BLEURT: Learning Robust Metrics for Text Generation",
                    "url": "https://consensus.app/papers/details/bc3a2a8fcbd95529b809c8e91057762b/?utm_source=claude_desktop",
                    "authors": "T. Sellam et al.",
                    "year": 2020
                },
                {
                    "n": 164,
                    "title": "Measuring the Quality of AI-Generated Clinical Notes: A Systematic Review and Experimental Benchmark of Evaluation Methods",
                    "url": "https://consensus.app/papers/details/1fc0bd65103650aba4fd99d542e68fcc/?utm_source=claude_desktop",
                    "authors": "Alexandra Dahlberg et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "How Reliable Are Automatic Evaluation Methods for Instruction-Tuned LLMs?",
                    "url": "https://consensus.app/papers/details/0c8be223f482533a951d67331575d9a5/?utm_source=claude_desktop",
                    "authors": "Ehsan Doostmohammadi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What will the copied fix do to your grades?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-07",
            "claim": "Verbosity bias is model-specific in 2025 and 2026 judges: some families prefer longer answers, one prefers concise ones, and a 21-judge audit measured it as small under a single pairwise rubric",
            "grade": "moderate",
            "boundary": "Gemini 2.5 Pro, Gemini 2.5 Flash and Llama preferred longer answers, Claude preferred concise ones and GPT-4o was neutral. It bounds `-06` rather than contradicting it",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines",
                    "url": "https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop",
                    "authors": "Sadman Kabir Soumik",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the daily alert mostly tell you after a few months?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-70",
            "claim": "LLM judges differ far more from each other in severity than trained human raters do",
            "grade": "strong",
            "boundary": "12 judges from 4 providers spread 15 to 33 percent of the score range against about 1 percent between trained humans, 2026. ChatGPT, Claude and Gemini agreed more with the instructor than with each other, 2026. Grok and GPT disagreed with each other, 2026. Nine judges reached a Krippendorff alpha of 0.042 with each other while each stayed self-consistent, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "LLM Judges as Raters: A Pre-Registered Audit of Severity, Halo, Reliability, and Version Instability in LLM Essay Scoring on Public Corpora",
                    "url": "https://consensus.app/papers/details/04ffa2d9b9645b2d9e6697df4c214985/?utm_source=claude_desktop",
                    "authors": "Veerendra Kumar Sunkavalli",
                    "year": 2026
                },
                {
                    "n": 100,
                    "title": "Evaluating large language models for rubric-based essay grading in an undergraduate biology course",
                    "url": "https://consensus.app/papers/details/cf838705ce45588aa079d14095a49bcb/?utm_source=claude_desktop",
                    "authors": "M. Naidu et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "Impacts of Histories and Models on LLM Grading: A Study in Advanced Software Engineering Courses",
                    "url": "https://consensus.app/papers/details/5a9d50d1aa565fb9a97510622eddb6ce/?utm_source=claude_desktop",
                    "authors": "Qi-Li Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "Evaluative Fingerprints: Stable and Systematic Differences in LLM Evaluator Behavior",
                    "url": "https://consensus.app/papers/details/24de3654ee66526ab9e1190a8b3ff8b7/?utm_source=claude_desktop",
                    "authors": "Wajid Nasser",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the detector do with its limit raised to 7?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-86",
            "claim": "Black-box membership inference barely beats random guessing at telling whether a text was in an LLM's pretraining data",
            "grade": "strong",
            "boundary": "Pythia-style models from 160M to 12B on the Pile, 2024. A review of 50 detection papers with three case studies, 2024. State-of-the-art 2026 LLMs at an AUC of about 0.5",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Do Membership Inference Attacks Work on Large Language Models?",
                    "url": "https://consensus.app/papers/details/9f9e2785fab85fe2a2c28ecb06b319d0/?utm_source=claude_desktop",
                    "authors": "Michael Duan et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Does Data Contamination Detection Work (Well) for LLMs? A Survey and Evaluation on Detection Assumptions",
                    "url": "https://consensus.app/papers/details/4febf41d1cff5c19a7f41361a1a175f2/?utm_source=claude_desktop",
                    "authors": "Yujuan Fu et al.",
                    "year": 2024
                },
                {
                    "n": 130,
                    "title": "Detecting Data Contamination in Large Language Models",
                    "url": "https://consensus.app/papers/details/04fd177bd7e85ac6a4ec9cde0d41172b/?utm_source=claude_desktop",
                    "authors": "Juliusz Janicki et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the extra pairs do to the new bot's head start?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-04",
            "claim": "Position bias in LLM judges is systematic rather than random, and it grows as the two candidates get closer in quality",
            "grade": "strong",
            "boundary": "15 judges, over 150,000 instances, 2024. First reported for GPT-4 in 2023. Two production judges in 2026 kept position bias above 0.10 with test-retest reliability above 0.95",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Judging LLM-as-a-judge with MT-Bench and Chatbot Arena",
                    "url": "https://consensus.app/papers/details/ed80596b4bf35f5a96257cc63c9825b2/?utm_source=claude_desktop",
                    "authors": "Lian-Min Zheng et al.",
                    "year": 2023
                },
                {
                    "n": 4,
                    "title": "Judging the Judges: A Systematic Study of Position Bias in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/3be88f1fe8ba5fceb95543b3f72debc1/?utm_source=claude_desktop",
                    "authors": "Lin Shi et al.",
                    "year": 2024
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the majority of the ten identical runs give you?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-81",
            "claim": "A judge's run-to-run consistency says little about its accuracy: the most deterministic of six frontier judges reached perfect consistency by repeating wrong verdicts, and agreed with ground truth 51 percent of the time",
            "grade": "moderate",
            "boundary": "Six frontier judges over four benchmarks, 2026. Two production judges combined test-retest reliability above 0.95 with severe position bias, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "All Verdicts are Not Equal: Rethinking LLM Judge Reliability",
                    "url": "https://consensus.app/papers/details/a71a5875ba6f57e68fdbb2706d432da5/?utm_source=claude_desktop",
                    "authors": "Vineet Kumar et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the shared-words filter do with these two replies?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-107",
            "claim": "Lexical metrics penalize paraphrases that keep the meaning, and an answer that scores high on them can still carry critical factual errors",
            "grade": "moderate",
            "boundary": "Synthetic clinical cases with targeted perturbations, 2025. Botanical question answering against expert ratings, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "Measuring the Quality of AI-Generated Clinical Notes: A Systematic Review and Experimental Benchmark of Evaluation Methods",
                    "url": "https://consensus.app/papers/details/1fc0bd65103650aba4fd99d542e68fcc/?utm_source=claude_desktop",
                    "authors": "Alexandra Dahlberg et al.",
                    "year": 2025
                },
                {
                    "n": 166,
                    "title": "Beyond BLEU: Ethical Risks of Misleading Evaluation in Domain-Specific QA with LLMs",
                    "url": "https://consensus.app/papers/details/be7d7e75829159af84d205820a0dc1d9/?utm_source=claude_desktop",
                    "authors": "Ayoub Nainia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will the ten-run test do with this change?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-113",
            "claim": "The correctness of an LLM feature is a distribution over runs, yet common LLM testing frameworks treat each run as an isolated pass or fail and do not aggregate repeated runs",
            "grade": "moderate",
            "boundary": "Six open-source LLM testing frameworks and an agent sensitivity study, 2025. Teams building LLM applications in 99 project reports named unpredictable output as a main testing problem, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Challenges in Testing Large Language Model-Based Software: A Faceted Taxonomy",
                    "url": "https://consensus.app/papers/details/f0373d5790c5567592d5b6a4af5b5d69/?utm_source=claude_desktop",
                    "authors": "Felix Dobslaw et al.",
                    "year": 2025
                },
                {
                    "n": 176,
                    "title": "Testing the Untestable? An Empirical Study on the Testing Process of LLM-Powered Software Systems",
                    "url": "https://consensus.app/papers/details/25248304fcf75ec3b282643df1beca4a/?utm_source=claude_desktop",
                    "authors": "Cleyton Magalhães et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will the two-score rule do to the summary tool over the years?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-108",
            "claim": "Strong proprietary LLM judges track human ratings of summaries better than ROUGE and BERTScore, and open-weight judges can fall below criteria-specific metrics",
            "grade": "moderate",
            "boundary": "Multilingual summary meta-evaluation with five 2025 LLMs. Patent summaries with eight automatic metrics, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Evaluating the Evaluator: Summarization Metrics and LLM-Judges beyond English",
                    "url": "https://consensus.app/papers/details/788aeee1e09a5a5fbfedce696a519571/?utm_source=claude_desktop",
                    "authors": "Jeremy Barnes et al.",
                    "year": 2025
                },
                {
                    "n": 168,
                    "title": "A Comparative Study of Quality Evaluation Methods for Text Summarization",
                    "url": "https://consensus.app/papers/details/1937087576d65b40a96d321c1a354616/?utm_source=claude_desktop",
                    "authors": "Huyen Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What will the vote do to the extra credit for long replies?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-13",
            "claim": "An ensemble of judges does not remove shared judge bias",
            "grade": "moderate",
            "boundary": "A strict three-judge ensemble across Qwen, Llama and Gemma still accepted 55 percent of hacked answers, 2026. Majority voting over 14 judges did not fix leniency, 2025. A jury of 2026 frontier judges matched clinicians on one more criterion of 11",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Human evaluators vs. LLM-as-a-Judge: toward scalable evaluation of GenAI in global health.",
                    "url": "https://consensus.app/papers/details/407473c8f5a955ea87a21aa4690d157a/?utm_source=claude_desktop",
                    "authors": "G. Williams et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-47",
            "claim": "Several judges voting cancel out the bias of each judge",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Majority voting and juries were proposed as mitigations and measured short in three independent studies",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "Human evaluators vs. LLM-as-a-Judge: toward scalable evaluation of GenAI in global health.",
                    "url": "https://consensus.app/papers/details/407473c8f5a955ea87a21aa4690d157a/?utm_source=claude_desktop",
                    "authors": "G. Williams et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will this do to students over the school year?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-67",
            "claim": "Context that a judge should ignore, such as earlier grades in the session or facts about the author, shifts its scores",
            "grade": "moderate",
            "boundary": "Student-history framing shifted 16 percent of 39,997 paired grades across eight open-weight models, 2026. Continuous interaction history drifted Grok and GPT grading standards away from expert scores, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "GradeDrift-LLM: Measuring Student-History-Induced Score Drift in LLM-Based Automated Grading",
                    "url": "https://consensus.app/papers/details/30583003e6c554039afa62d1c06cd796/?utm_source=claude_desktop",
                    "authors": "Cătălin Anghel et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "Impacts of Histories and Models on LLM Grading: A Study in Advanced Software Engineering Courses",
                    "url": "https://consensus.app/papers/details/5a9d50d1aa565fb9a97510622eddb6ce/?utm_source=claude_desktop",
                    "authors": "Qi-Li Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will you save each month with the small model?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-14",
            "claim": "A cheaper mid-tier judge with the right debiasing can match a frontier judge: debiased Gemini 2.5 Flash reached 71.0 percent agreement against 69.5 percent for Claude Sonnet 4, at about one fifteenth of the cost",
            "grade": "moderate",
            "boundary": "One 2026 study of nine debiasing strategies, five judges and three benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines",
                    "url": "https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop",
                    "authors": "Sadman Kabir Soumik",
                    "year": 2026
                }
            ]
        }
    ],
    "What would a budget based on the public line get wrong about an even larger model?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-28",
            "claim": "Larger models gain more from contamination: inflation was 2.5 times larger for an 8B model than for a 1B model, up to 30 BLEU points",
            "grade": "moderate",
            "boundary": "Controlled contamination in machine translation, 2025. Larger models also gained more on contaminated sets in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Overestimation in LLM Evaluation: A Controlled Large-Scale Study on Data Contamination's Impact on Machine Translation",
                    "url": "https://consensus.app/papers/details/44ddaad399bc5a1f902d6664ba4e02cd/?utm_source=claude_desktop",
                    "authors": "Muhammed Yusuf Kocyigit et al.",
                    "year": 2025
                },
                {
                    "n": 40,
                    "title": "An Open-Source Data Contamination Report for Large Language Models",
                    "url": "https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What would a model mostly have to learn to go from 780 matches with Dana to 950?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-104",
            "claim": "Noise and disagreement in human labels move benchmark estimates, and consensus-only labels overstate models where people disagree",
            "grade": "moderate",
            "boundary": "Label noise moved ChatGPT's estimated commonsense performance by more than 4 percent, 2024. Gemma 3 and Qwen 2.5 VL on high-disagreement content moderation items, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "A noise audit of human-labeled benchmarks for machine commonsense reasoning",
                    "url": "https://consensus.app/papers/details/16cbf4249f455fb8bd017b61b05a60f9/?utm_source=claude_desktop",
                    "authors": "M. Kejriwal et al.",
                    "year": 2024
                },
                {
                    "n": 160,
                    "title": "Rethinking Ground Truth: A Case Study on Human Label Variation in MLLM Benchmarking",
                    "url": "https://consensus.app/papers/details/95df1cada5415a2fa5d75ef0cccd9a42/?utm_source=claude_desktop",
                    "authors": "T. Ruiz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would an average over 200 runs most likely show?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-68",
            "claim": "Averaging a judge's scores over repeated identical queries improves its agreement with expert scores",
            "grade": "moderate",
            "boundary": "Gemma 3, Llama 4 Scout, Qwen3 and DeepSeek R1 on 2,780 papers, 2025. Majority voting over 20 runs improved but did not remove underscoring with gpt-4.1-nano, gpt-5-nano and gpt-oss-20b, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Can Small and Reasoning Large Language Models Score Journal Articles for Research Quality and Do Averaging and Few-shot Help?",
                    "url": "https://consensus.app/papers/details/a075753d22ae504183d3d78d59573f79/?utm_source=claude_desktop",
                    "authors": "Mike Thelwall et al.",
                    "year": 2025
                },
                {
                    "n": 21,
                    "title": "Towards Reliable LLM Grading Through Self-Consistency and Selective Human Review: Higher Accuracy, Less Work",
                    "url": "https://consensus.app/papers/details/8546878d94e45428a1cedbdcb4a5e32c/?utm_source=claude_desktop",
                    "authors": "Luke Korthals et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would deleting the 300 flagged questions do to your test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-86",
            "claim": "Black-box membership inference barely beats random guessing at telling whether a text was in an LLM's pretraining data",
            "grade": "strong",
            "boundary": "Pythia-style models from 160M to 12B on the Pile, 2024. A review of 50 detection papers with three case studies, 2024. State-of-the-art 2026 LLMs at an AUC of about 0.5",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Do Membership Inference Attacks Work on Large Language Models?",
                    "url": "https://consensus.app/papers/details/9f9e2785fab85fe2a2c28ecb06b319d0/?utm_source=claude_desktop",
                    "authors": "Michael Duan et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Does Data Contamination Detection Work (Well) for LLMs? A Survey and Evaluation on Detection Assumptions",
                    "url": "https://consensus.app/papers/details/4febf41d1cff5c19a7f41361a1a175f2/?utm_source=claude_desktop",
                    "authors": "Yujuan Fu et al.",
                    "year": 2024
                },
                {
                    "n": 130,
                    "title": "Detecting Data Contamination in Large Language Models",
                    "url": "https://consensus.app/papers/details/04fd177bd7e85ac6a4ec9cde0d41172b/?utm_source=claude_desktop",
                    "authors": "Juliusz Janicki et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-88",
            "claim": "Membership inference reliably detects whether a benchmark leaked into a model's training data",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. It is the standard instance-level contamination check, and three independent evaluations put it near chance once the distribution shift is removed",
            "role": "distractor",
            "sources": [
                {
                    "n": 128,
                    "title": "Do Membership Inference Attacks Work on Large Language Models?",
                    "url": "https://consensus.app/papers/details/9f9e2785fab85fe2a2c28ecb06b319d0/?utm_source=claude_desktop",
                    "authors": "Michael Duan et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Does Data Contamination Detection Work (Well) for LLMs? A Survey and Evaluation on Detection Assumptions",
                    "url": "https://consensus.app/papers/details/4febf41d1cff5c19a7f41361a1a175f2/?utm_source=claude_desktop",
                    "authors": "Yujuan Fu et al.",
                    "year": 2024
                },
                {
                    "n": 131,
                    "title": "SoK: Membership Inference Attacks on LLMs are Rushing Nowhere (and How to Fix It)",
                    "url": "https://consensus.app/papers/details/7353bc0907dc51d69befb3669f2a556f/?utm_source=claude_desktop",
                    "authors": "Matthieu Meeus et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What would explain both of these counts?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-05",
            "claim": "LLM judges score their own outputs, and outputs of their own model family, higher than an independent judge does",
            "grade": "moderate",
            "boundary": "GPT-4o and Claude 3.5 Sonnet among nine judges, over 5,000 pairs with expert labels, 2025. 15 models in 2023 showed egocentric bias",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Play Favorites: A Statistical Method to Measure Self-Bias in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/3588300a76bb5000ba36f65a1c3b32ab/?utm_source=claude_desktop",
                    "authors": "Evangelia Spiliopoulou et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Benchmarking Cognitive Biases in Large Language Models as Evaluators",
                    "url": "https://consensus.app/papers/details/711ff7858d945f6cbc365e33c2148cc0/?utm_source=claude_desktop",
                    "authors": "Ryan Koo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What would explain the opposite results?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-07",
            "claim": "Verbosity bias is model-specific in 2025 and 2026 judges: some families prefer longer answers, one prefers concise ones, and a 21-judge audit measured it as small under a single pairwise rubric",
            "grade": "moderate",
            "boundary": "Gemini 2.5 Pro, Gemini 2.5 Flash and Llama preferred longer answers, Claude preferred concise ones and GPT-4o was neutral. It bounds `-06` rather than contradicting it",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines",
                    "url": "https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop",
                    "authors": "Sadman Kabir Soumik",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would give you a trustworthy test for next year's models?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-116",
            "claim": "Benchmark data also leaks indirectly: through prompts sent to closed APIs, through synthetic training data, and through model selection on the test set",
            "grade": "moderate",
            "boundary": "255 papers exposed GPT-3.5 and GPT-4 to about 4.7 million samples from 263 benchmarks in their first year, 2024. Three leakage routes for code generation test sets, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 181,
                    "title": "Leak, Cheat, Repeat: Data Contamination and Evaluation Malpractices in Closed-Source LLMs",
                    "url": "https://consensus.app/papers/details/64cb28cf7c235e738b344290cbf0e50a/?utm_source=claude_desktop",
                    "authors": "Simone Balloccu et al.",
                    "year": 2024
                },
                {
                    "n": 182,
                    "title": "On Leakage of Code Generation Evaluation Datasets",
                    "url": "https://consensus.app/papers/details/4fd1623e6cd65b67a31794e57b699276/?utm_source=claude_desktop",
                    "authors": "A. Matton et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What would have kept this out of the bot's training?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-65",
            "claim": "Averaging a judge's verdicts across both answer orders removes much of its position bias",
            "grade": "moderate",
            "boundary": "ChatGPT and GPT-4 as judges, 2023: by order alone Vicuna-13B beat ChatGPT on 66 of 80 queries, and balanced position calibration brought verdicts closer to human labels",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Large Language Models are not Fair Evaluators",
                    "url": "https://consensus.app/papers/details/93a36167e5995bdabd4b6e7d3fbb3e11/?utm_source=claude_desktop",
                    "authors": "Peiyi Wang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What would have shown Priya that a change broke the units?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-38",
            "claim": "Teams that build LLM products evaluate largely by informal reading of outputs, and they struggle to turn evaluation results into concrete changes",
            "grade": "moderate",
            "boundary": "19 practitioner interviews, 2026. Formative interviews found developers spending large effort on reading outputs by hand, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Results-Actionability Gap: Understanding How Practitioners Evaluate LLM Products in the Wild",
                    "url": "https://consensus.app/papers/details/024f1d60080457bea5cd3e3eccab4449/?utm_source=claude_desktop",
                    "authors": "Willem van der Maden et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "EvalLM: Interactive Evaluation of Large Language Model Prompts on User-Defined Criteria",
                    "url": "https://consensus.app/papers/details/2127d74588ce5a0cbca71351b52b041f/?utm_source=claude_desktop",
                    "authors": "Tae Soo Kim et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What would have shown the shared problem sooner?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-111",
            "claim": "An aggregate score hides why a model fails: charting failure sources across 35 datasets and 83 models found error types, such as omitted details and misread questions, that task scores do not show",
            "grade": "moderate",
            "boundary": "ErrorMap and ErrorAtlas, 2026. A unified code-error taxonomy showed failure severity shifting where pass@k stayed level, on 2026 models with and without thinking modes",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "ErrorMap and ErrorAtlas: Charting the Failure Landscape of Large Language Models",
                    "url": "https://consensus.app/papers/details/dfb7ef9039c25c138d85ae2afaf1b88a/?utm_source=claude_desktop",
                    "authors": "Shir Ashury-Tahan et al.",
                    "year": 2026
                },
                {
                    "n": 172,
                    "title": "How LLMs Fail in Code Generation: A Cross-Benchmark and Unified Fine-Grained Error Taxonomy",
                    "url": "https://consensus.app/papers/details/8526c871eca1573f80815308bd76cde6/?utm_source=claude_desktop",
                    "authors": "Yu-Jun Lu",
                    "year": 2026
                }
            ]
        }
    ],
    "What would keep next year's accuracy report from drifting like this?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-125",
            "claim": "How agreement is computed, such as which cases are excluded and how verdicts are pooled, can move a judge's reported accuracy from 0.55 to 0.90 without changing a single verdict",
            "grade": "moderate",
            "boundary": "Three published 2026 LLM-judge evaluations reanalysed. Cohen's kappa ran 33 to 41 points below exact match on MT-Bench, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 195,
                    "title": "Agreement Metrics for LLM-as-Judge Evaluation: What to Report and Why",
                    "url": "https://consensus.app/papers/details/2bb278a8a6cf5b198abb651be073bb10/?utm_source=claude_desktop",
                    "authors": "D. Rao et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would let the bank bot's test notice such changes?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-40",
            "claim": "Evaluations rarely use real deployment data: 5 percent of 519 health care LLM evaluations used real patient data, and 95.4 percent measured accuracy alone",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4-era studies from 2022 to 2024. One domain, which is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Testing and Evaluation of Health Care Applications of Large Language Models: A Systematic Review.",
                    "url": "https://consensus.app/papers/details/35d184402053596686a7c133c200ffb4/?utm_source=claude_desktop",
                    "authors": "S. Bedi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What would let the grading model catch the wrong hotel limit?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-09",
            "claim": "Without a reference answer, a judge agrees with experts mainly on questions it can answer itself, and supplying an expert reference largely closes the gap",
            "grade": "moderate",
            "boundary": "Finance questions with 1,200 expert-graded responses, 2025 models. Adding a reference flipped up to 85 percent of correct or incorrect verdicts in three languages, 2026. A GPT-4 judge lost much of its value without a reference in the prompt, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "No Free Labels: Limitations of LLM-as-a-Judge Without Human Grounding",
                    "url": "https://consensus.app/papers/details/a3f804ea05ed5555afe12de926f94891/?utm_source=claude_desktop",
                    "authors": "Michael Krumdick et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "LLM Judges Can Be Too Generous When There Is No Reference Answer",
                    "url": "https://consensus.app/papers/details/41276798883254f0a68dd9d04788dcd0/?utm_source=claude_desktop",
                    "authors": "Chalamalasetti Kranti et al.",
                    "year": 2026
                },
                {
                    "n": 165,
                    "title": "How Reliable Are Automatic Evaluation Methods for Instruction-Tuned LLMs?",
                    "url": "https://consensus.app/papers/details/0c8be223f482533a951d67331575d9a5/?utm_source=claude_desktop",
                    "authors": "Ehsan Doostmohammadi et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-46",
            "claim": "A judge can grade correctness reliably without a reference answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. It is the premise of reference-free and self-rewarding pipelines, and judges without a reference are reliable mainly where they could answer the question themselves",
            "role": "distractor",
            "sources": [
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 12,
                    "title": "No Free Labels: Limitations of LLM-as-a-Judge Without Human Grounding",
                    "url": "https://consensus.app/papers/details/a3f804ea05ed5555afe12de926f94891/?utm_source=claude_desktop",
                    "authors": "Michael Krumdick et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "LLM Judges Can Be Too Generous When There Is No Reference Answer",
                    "url": "https://consensus.app/papers/details/41276798883254f0a68dd9d04788dcd0/?utm_source=claude_desktop",
                    "authors": "Chalamalasetti Kranti et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would let you choose the release-notes model without settling the detectors' argument?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-117",
            "claim": "Contamination detectors disagree with each other, miss contamination added during instruction tuning, and can be evaded on purpose while scores stay inflated",
            "grade": "moderate",
            "boundary": "Five detection approaches against four state-of-the-art LLMs on eight datasets, 2024. A simple deliberate contamination method evaded every current detector, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "Towards Data Contamination Detection for Modern Large Language Models: Limitations, Inconsistencies, and Oracle Challenges",
                    "url": "https://consensus.app/papers/details/997027ee2beb5b028851b335ce445e58/?utm_source=claude_desktop",
                    "authors": "Vinay Samuel et al.",
                    "year": 2024
                },
                {
                    "n": 184,
                    "title": "Evading Data Contamination Detection for Language Models is (too) Easy",
                    "url": "https://consensus.app/papers/details/f9b6ce81126456fba189eaa53ddbfc6e/?utm_source=claude_desktop",
                    "authors": "Jasper Dekoninck et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What would make 'checked for leaks' true for each product?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-92",
            "claim": "Contamination inflation fades with continued pretraining, and fine-tuning and RL afterwards bring it back, so a contamination audit belongs after post-training",
            "grade": "moderate",
            "boundary": "Controlled injection of GSM8K and MBPP items into Qwen2.5 and Gemma3 checkpoints, 2026. RL also inflated uncontaminated counterparts",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "The Impact of Post-training on Data Contamination",
                    "url": "https://consensus.app/papers/details/457654dee42b5a42831b002383d00b03/?utm_source=claude_desktop",
                    "authors": "Muhammed Yusuf Kocyigit et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would make the homework bot's score steadier?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-51",
            "claim": "Scoring each item from several generations estimates a benchmark score more accurately, and with lower variance, than one generation per item",
            "grade": "moderate",
            "boundary": "A hierarchical model over 2025 open models. Instance-level intervals reached full coverage with three runs where standard intervals reached at most 63 percent with eight, on 2025 classification tasks",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Beyond the Singular: Revealing the Value of Multiple Generations in Benchmark Evaluation",
                    "url": "https://consensus.app/papers/details/2fcadcfbd9885eba9f24821d5fb72c6a/?utm_source=claude_desktop",
                    "authors": "Wen-Bo Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 67,
                    "title": "On Measuring Large Language Models Performance with Inferential Statistics",
                    "url": "https://consensus.app/papers/details/4fa7dd2967005537ad9d3701a314ddf8/?utm_source=claude_desktop",
                    "authors": "Jesús M. Fraile-Hernández et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would reduce the disagreement about helpful replies the most?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-124",
            "claim": "Most disagreement between people labeling LLM outputs comes from an underspecified task or from response style, not from random noise",
            "grade": "moderate",
            "boundary": "A ten-category taxonomy of diverging preferences, 2024. Repeated RLHF annotation under different task formats and annotators, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 193,
                    "title": "Diverging Preferences: When do Annotators Disagree and do Models Know?",
                    "url": "https://consensus.app/papers/details/68e0c9d97afa5584b81147d2ef6356ce/?utm_source=claude_desktop",
                    "authors": "Michael J.Q. Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 194,
                    "title": "Sources of Disagreement in Data for LLM Instruction Tuning",
                    "url": "https://consensus.app/papers/details/0feca2ef523253baa8fcf31de5af3115/?utm_source=claude_desktop",
                    "authors": "Russel Dsouza et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would settle whether those 50 questions are bad?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-103",
            "claim": "A benchmark that looks saturated can hide unreliable behavior that a cleaned version exposes",
            "grade": "moderate",
            "boundary": "Platinum revisions of 15 popular benchmarks showed 2025 frontier models still failing simple tasks such as elementary math word problems",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Do Large Language Model Benchmarks Test Reliability?",
                    "url": "https://consensus.app/papers/details/ebbca0ba4e925d54b39aa5116a9623f5/?utm_source=claude_desktop",
                    "authors": "Joshua Vendrow et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would show that a single round of marking is steady enough?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-23",
            "claim": "A temperature-zero judge pinned to one model version still flips verdicts, on about 5 percent of items on average and about 40 percent of close-call items",
            "grade": "moderate",
            "boundary": "Four frontier judges on Arena-Hard, AlpacaEval 2 and MT-Bench, 2026. One or two of 7 borderline safety items stayed non-reproducible under forced greedy decoding, and Claude Opus 4.7 and 4.8 no longer accept a temperature setting",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Pinned and Still Unstable: Within-Judge Verdict Variance and the Noise Floor of LLM-as-Judge Leaderboards",
                    "url": "https://consensus.app/papers/details/9a59a9acb80259159e187ecf162f4f7c/?utm_source=claude_desktop",
                    "authors": "Krishna Chytanya Ayyagari",
                    "year": 2026
                },
                {
                    "n": 33,
                    "title": "Necessary but Not Sufficient: Temperature Control and Reproducibility in LLM-as-Judge Safety Evaluations",
                    "url": "https://consensus.app/papers/details/31a3f6894b07585aacd5ffa8821bdd92/?utm_source=claude_desktop",
                    "authors": "H. Tamba",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-42",
            "claim": "Setting temperature to zero makes a model's output, or a judge's verdict, reproducible",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Two 2026 studies name it as the working assumption of evaluation harnesses and then measure flips under it. It has been measured false since 2023",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Necessary but Not Sufficient: Temperature Control and Reproducibility in LLM-as-Judge Safety Evaluations",
                    "url": "https://consensus.app/papers/details/31a3f6894b07585aacd5ffa8821bdd92/?utm_source=claude_desktop",
                    "authors": "H. Tamba",
                    "year": 2026
                },
                {
                    "n": 34,
                    "title": "Pinned and Still Unstable: Within-Judge Verdict Variance and the Noise Floor of LLM-as-Judge Leaderboards",
                    "url": "https://consensus.app/papers/details/9a59a9acb80259159e187ecf162f4f7c/?utm_source=claude_desktop",
                    "authors": "Krishna Chytanya Ayyagari",
                    "year": 2026
                },
                {
                    "n": 29,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What would show that the month of work paid off?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-41",
            "claim": "Predicting a full benchmark score from a random subset plus a regression beats most careful subset-selection methods, and every method fails on a new model stronger than those it has seen",
            "grade": "moderate",
            "boundary": "11 methods across 19 benchmarks, 2025. Random reference instances did as well as advanced selection for OpenAI models up to January 2024, and every method did worse out of distribution",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "How Benchmark Prediction from Fewer Data Misses the Mark",
                    "url": "https://consensus.app/papers/details/69ee9ed2abdf56eb97000a69b7e6b759/?utm_source=claude_desktop",
                    "authors": "Guan-Hua Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 91,
                    "title": "100 instances is all you need: predicting the success of a new LLM on unseen data by testing on a few instances",
                    "url": "https://consensus.app/papers/details/3168932135f45a7ea13aeea824cc75d8/?utm_source=claude_desktop",
                    "authors": "Lorenzo Pacchiardi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What would show whether it matters which model grades a student's essay?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-70",
            "claim": "LLM judges differ far more from each other in severity than trained human raters do",
            "grade": "strong",
            "boundary": "12 judges from 4 providers spread 15 to 33 percent of the score range against about 1 percent between trained humans, 2026. ChatGPT, Claude and Gemini agreed more with the instructor than with each other, 2026. Grok and GPT disagreed with each other, 2026. Nine judges reached a Krippendorff alpha of 0.042 with each other while each stayed self-consistent, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "LLM Judges as Raters: A Pre-Registered Audit of Severity, Halo, Reliability, and Version Instability in LLM Essay Scoring on Public Corpora",
                    "url": "https://consensus.app/papers/details/04ffa2d9b9645b2d9e6697df4c214985/?utm_source=claude_desktop",
                    "authors": "Veerendra Kumar Sunkavalli",
                    "year": 2026
                },
                {
                    "n": 100,
                    "title": "Evaluating large language models for rubric-based essay grading in an undergraduate biology course",
                    "url": "https://consensus.app/papers/details/cf838705ce45588aa079d14095a49bcb/?utm_source=claude_desktop",
                    "authors": "M. Naidu et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "Impacts of Histories and Models on LLM Grading: A Study in Advanced Software Engineering Courses",
                    "url": "https://consensus.app/papers/details/5a9d50d1aa565fb9a97510622eddb6ce/?utm_source=claude_desktop",
                    "authors": "Qi-Li Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "Evaluative Fingerprints: Stable and Systematic Differences in LLM Evaluator Behavior",
                    "url": "https://consensus.app/papers/details/24de3654ee66526ab9e1190a8b3ff8b7/?utm_source=claude_desktop",
                    "authors": "Wajid Nasser",
                    "year": 2026
                }
            ]
        }
    ],
    "What would support using the public score in place of labeled claims?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-37",
            "claim": "General benchmark scores predict downstream performance only for a narrow set of tasks",
            "grade": "moderate",
            "boundary": "23 models from six families, four commonsense benchmarks and eight downstream tasks, with leave-one-family-out validation, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Benchmarking the Benchmarks: Testing the Predictive Validity of Commonsense Benchmarks",
                    "url": "https://consensus.app/papers/details/5bb98f5f0fe7581e91781731ec2e67ec/?utm_source=claude_desktop",
                    "authors": "I. Gevers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would take away most of that 0.8?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-13",
            "claim": "An ensemble of judges does not remove shared judge bias",
            "grade": "moderate",
            "boundary": "A strict three-judge ensemble across Qwen, Llama and Gemma still accepted 55 percent of hacked answers, 2026. Majority voting over 14 judges did not fix leniency, 2025. A jury of 2026 frontier judges matched clinicians on one more criterion of 11",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Human evaluators vs. LLM-as-a-Judge: toward scalable evaluation of GenAI in global health.",
                    "url": "https://consensus.app/papers/details/407473c8f5a955ea87a21aa4690d157a/?utm_source=claude_desktop",
                    "authors": "G. Williams et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-47",
            "claim": "Several judges voting cancel out the bias of each judge",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Majority voting and juries were proposed as mitigations and measured short in three independent studies",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "Human evaluators vs. LLM-as-a-Judge: toward scalable evaluation of GenAI in global health.",
                    "url": "https://consensus.app/papers/details/407473c8f5a955ea87a21aa4690d157a/?utm_source=claude_desktop",
                    "authors": "G. Williams et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would tell you whether the switch is safe for your summaries?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-14",
            "claim": "A cheaper mid-tier judge with the right debiasing can match a frontier judge: debiased Gemini 2.5 Flash reached 71.0 percent agreement against 69.5 percent for Claude Sonnet 4, at about one fifteenth of the cost",
            "grade": "moderate",
            "boundary": "One 2026 study of nine debiasing strategies, five judges and three benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines",
                    "url": "https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop",
                    "authors": "Sadman Kabir Soumik",
                    "year": 2026
                }
            ]
        }
    ],
    "What would test the director's claim about the advice bot?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-106",
            "claim": "Lexical overlap metrics such as BLEU and ROUGE correlate poorly with human judgment on open-ended generation",
            "grade": "strong",
            "boundary": "GPT-4-based G-Eval against BLEU and ROUGE on summarization and dialogue, 2023. BLEURT on WMT, 2020. 37 clinical-note studies, 2025. ROUGE-L tracked humans well on short English answers and failed on free-form and cross-lingual tasks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment",
                    "url": "https://consensus.app/papers/details/88a4f4e8050459ac81e3ee873691ad81/?utm_source=claude_desktop",
                    "authors": "Yang Liu et al.",
                    "year": 2023
                },
                {
                    "n": 163,
                    "title": "BLEURT: Learning Robust Metrics for Text Generation",
                    "url": "https://consensus.app/papers/details/bc3a2a8fcbd95529b809c8e91057762b/?utm_source=claude_desktop",
                    "authors": "T. Sellam et al.",
                    "year": 2020
                },
                {
                    "n": 164,
                    "title": "Measuring the Quality of AI-Generated Clinical Notes: A Systematic Review and Experimental Benchmark of Evaluation Methods",
                    "url": "https://consensus.app/papers/details/1fc0bd65103650aba4fd99d542e68fcc/?utm_source=claude_desktop",
                    "authors": "Alexandra Dahlberg et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "How Reliable Are Automatic Evaluation Methods for Instruction-Tuned LLMs?",
                    "url": "https://consensus.app/papers/details/0c8be223f482533a951d67331575d9a5/?utm_source=claude_desktop",
                    "authors": "Ehsan Doostmohammadi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What would you expect on the reworded problems from a model that had worked out all 164 programs by itself?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-89",
            "claim": "Changing known benchmark problems without making the work harder usually lowers the scores of the models tested and can reorder them",
            "grade": "strong",
            "boundary": "10 code models, 2025, program code changed with the same behavior: all fell with several changes at once, and some rose with a single one. 18 code models, 2025, problems told again in a new setting with the same solution. New values in GSM8K, ARC, CommonsenseQA and TruthfulQA, 2024: one model rose, on TruthfulQA. The problems for 12 LLMs in 2025 are harder on purpose, so their fall of 16.8 to 45.7 points against MBPP+ is not evidence for this claim",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Is Your Benchmark (Still) Useful? Dynamic Benchmarking for Code Language Models",
                    "url": "https://consensus.app/papers/details/8226fb5aae245736a73b58fd2d84d0ec/?utm_source=claude_desktop",
                    "authors": "Batu Guan et al.",
                    "year": 2025
                },
                {
                    "n": 133,
                    "title": "Dynamic Benchmarking of Reasoning Capabilities in Code Large Language Models Under Data Contamination",
                    "url": "https://consensus.app/papers/details/303ce9c6f5b45a6e9fa4e270cf117b2a/?utm_source=claude_desktop",
                    "authors": "Si-Min Chen et al.",
                    "year": 2025
                },
                {
                    "n": 135,
                    "title": "DynaCode: A Dynamic Complexity-Aware Code Benchmark for Evaluating Large Language Models in Code Generation",
                    "url": "https://consensus.app/papers/details/9768976cc7b75aed963b0cc713fa69df/?utm_source=claude_desktop",
                    "authors": "Wen-Hao Hu et al.",
                    "year": 2025
                },
                {
                    "n": 134,
                    "title": "VarBench: Robust Language Model Benchmarking Through Dynamic Variable Perturbation",
                    "url": "https://consensus.app/papers/details/3949333d79c15f9493c0116a84e49490/?utm_source=claude_desktop",
                    "authors": "Kun Qian et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What would you gain from adding ten more models of the same kind to the vote?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-78",
            "claim": "Judge errors are correlated, so ten judges carried about as much information as 3.5 independent ones, and ignoring the shared errors made one system look significantly better in up to 28 percent of comparisons",
            "grade": "moderate",
            "boundary": "Ten open-weight and frontier judges, with stronger dependence among the frontier judges from different providers, 2026. Model-level agreement of 0.99 hid sample-level agreement of 0.72 across 32 models and three frontier judges, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Agreement Overstates Evidence: Error Dependence in LLM Judge Consensus",
                    "url": "https://consensus.app/papers/details/24a0af61d5335e4fabfbbd84e849edbb/?utm_source=claude_desktop",
                    "authors": "Elias Hossain et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would you miss if you used only the model's answers?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-128",
            "claim": "LLM annotators reproduce majority labels but not the spread of human disagreement",
            "grade": "strong",
            "boundary": "Pooled 2026 LLMs on natural language inference. Four zero-shot LLMs on GoEmotions and EmoBank, 640,000 responses, 2026. Reasoning settings across 60 setups, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 199,
                    "title": "Label and Explanation Variation in LLM-Based Annotation: a Case Study in Natural Language Inference",
                    "url": "https://consensus.app/papers/details/df2298636ceb537ca36b9d5c054b07b1/?utm_source=claude_desktop",
                    "authors": "Artur Kulmizev et al.",
                    "year": 2026
                },
                {
                    "n": 200,
                    "title": "LLMs Capture Emotion Labels, Not Emotion Uncertainty: Distributional Analysis and Calibration of Human-LLM Judgment Gaps",
                    "url": "https://consensus.app/papers/details/7c0295ae3836577893b2ed7a7a6c69a9/?utm_source=claude_desktop",
                    "authors": "Keito Inoshita et al.",
                    "year": 2026
                },
                {
                    "n": 201,
                    "title": "Can Reasoning Help Large Language Models Capture Human Annotator Disagreement?",
                    "url": "https://consensus.app/papers/details/e1488741d59e55149e305333c62bce37/?utm_source=claude_desktop",
                    "authors": "Jingwei Ni et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What's happening to the support bot's grades by now?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-09",
            "claim": "Without a reference answer, a judge agrees with experts mainly on questions it can answer itself, and supplying an expert reference largely closes the gap",
            "grade": "moderate",
            "boundary": "Finance questions with 1,200 expert-graded responses, 2025 models. Adding a reference flipped up to 85 percent of correct or incorrect verdicts in three languages, 2026. A GPT-4 judge lost much of its value without a reference in the prompt, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "No Free Labels: Limitations of LLM-as-a-Judge Without Human Grounding",
                    "url": "https://consensus.app/papers/details/a3f804ea05ed5555afe12de926f94891/?utm_source=claude_desktop",
                    "authors": "Michael Krumdick et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "LLM Judges Can Be Too Generous When There Is No Reference Answer",
                    "url": "https://consensus.app/papers/details/41276798883254f0a68dd9d04788dcd0/?utm_source=claude_desktop",
                    "authors": "Chalamalasetti Kranti et al.",
                    "year": 2026
                },
                {
                    "n": 165,
                    "title": "How Reliable Are Automatic Evaluation Methods for Instruction-Tuned LLMs?",
                    "url": "https://consensus.app/papers/details/0c8be223f482533a951d67331575d9a5/?utm_source=claude_desktop",
                    "authors": "Ehsan Doostmohammadi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What's missing before you can choose between bot X and bot Y?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-25",
            "claim": "Accuracy and consistency come apart: a model can hold stable accuracy while run-to-run agreement collapses, and repeatability does not correlate with accuracy",
            "grade": "moderate",
            "boundary": "GPT-4.1-mini over 18,000 runs across nine temperatures, 2026. Medical reasoning on standardized and real cases, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "LLM-assisted genre analysis: The effect of sampling temperature on reliability",
                    "url": "https://consensus.app/papers/details/55eac6ce846f5f31921d287d8406e6ed/?utm_source=claude_desktop",
                    "authors": "Larry Grullon-Polanco",
                    "year": 2026
                },
                {
                    "n": 37,
                    "title": "A statistical framework for evaluating the repeatability and reproducibility of large language models",
                    "url": "https://consensus.app/papers/details/aeaceba995495cdb94be1f96ec1fb044/?utm_source=claude_desktop",
                    "authors": "Cathy Shyr et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What's the problem with calling those three gaps real?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-34",
            "claim": "Many reported gaps between adjacent models are noise: 3 of 8 adjacent MMLU gaps were not significant after correction, and one fifth to three quarters of adjacent judge-leaderboard positions were indistinguishable",
            "grade": "moderate",
            "boundary": "Nine models on MMLU, 2026. Four frontier judges, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "evalci: A Python Library for Statistically Rigorous Comparison of Language Model Evaluations",
                    "url": "https://consensus.app/papers/details/8317fcca74f455baa76b796b82f8cc79/?utm_source=claude_desktop",
                    "authors": "Shreyas K. Chandrahas",
                    "year": 2026
                },
                {
                    "n": 34,
                    "title": "Pinned and Still Unstable: Within-Judge Verdict Variance and the Noise Floor of LLM-as-Judge Leaderboards",
                    "url": "https://consensus.app/papers/details/9a59a9acb80259159e187ecf162f4f7c/?utm_source=claude_desktop",
                    "authors": "Krishna Chytanya Ayyagari",
                    "year": 2026
                }
            ]
        }
    ],
    "What's the soundest way to decide whether the small open model can take over?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-108",
            "claim": "Strong proprietary LLM judges track human ratings of summaries better than ROUGE and BERTScore, and open-weight judges can fall below criteria-specific metrics",
            "grade": "moderate",
            "boundary": "Multilingual summary meta-evaluation with five 2025 LLMs. Patent summaries with eight automatic metrics, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Evaluating the Evaluator: Summarization Metrics and LLM-Judges beyond English",
                    "url": "https://consensus.app/papers/details/788aeee1e09a5a5fbfedce696a519571/?utm_source=claude_desktop",
                    "authors": "Jeremy Barnes et al.",
                    "year": 2025
                },
                {
                    "n": 168,
                    "title": "A Comparative Study of Quality Evaluation Methods for Text Summarization",
                    "url": "https://consensus.app/papers/details/1937087576d65b40a96d321c1a354616/?utm_source=claude_desktop",
                    "authors": "Huyen Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What's the weak point in the owner's reassurance about your 100 questions?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-101",
            "claim": "Popular benchmarks carry many ground-truth errors: an estimated 6.49 percent of MMLU questions are wrong, and 57 percent of its Virology subset",
            "grade": "strong",
            "boundary": "MMLU-Redux, 2024. An item response theory audit of seven benchmarks with 114 models, 2026. At least 3.3 percent across 10 common test sets, 2021. About 37 percent of BIRD and 27 percent of Spider, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Are We Done with MMLU?",
                    "url": "https://consensus.app/papers/details/64c1b36b05af5572ba5c27d44cb6e4f4/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2024
                },
                {
                    "n": 151,
                    "title": "Auditing LLM Benchmarks with Item Response Theory",
                    "url": "https://consensus.app/papers/details/1c6e37e45b3859eb82d48b33c4514216/?utm_source=claude_desktop",
                    "authors": "Sander Land et al.",
                    "year": 2026
                },
                {
                    "n": 152,
                    "title": "Pervasive Label Errors in Test Sets Destabilize Machine Learning Benchmarks",
                    "url": "https://consensus.app/papers/details/61419890976a55e0990dfc0d114301be/?utm_source=claude_desktop",
                    "authors": "Curtis G. Northcutt et al.",
                    "year": 2021
                },
                {
                    "n": 153,
                    "title": "SALUS: Automated Auditing of NL-to-SQL Benchmarks through Weak Supervision of Multi-Agent Output",
                    "url": "https://consensus.app/papers/details/db843560baef5affacad06ec021ed870/?utm_source=claude_desktop",
                    "authors": "Shi-Yuan Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What's true of those 10,000 rounds of redrawing?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-33",
            "claim": "CLT-based error bars on an eval of fewer than a few hundred items are usually too narrow",
            "grade": "moderate",
            "boundary": "Position paper with simulations, 2025. Monte Carlo study of evals under 100 items, which also warns against bootstrap intervals, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Position: Don't use the CLT in LLM evals with fewer than a few hundred datapoints",
                    "url": "https://consensus.app/papers/details/ceb10e81be365f8484dcfc74396832b3/?utm_source=claude_desktop",
                    "authors": "Sam Bowyer et al.",
                    "year": 2025
                },
                {
                    "n": 23,
                    "title": "How to Run Statistics over LLM Judges and Trust the Results: Calibrated Inference for Small-Sample AI Evaluation with evalstats",
                    "url": "https://consensus.app/papers/details/f02e238d31e25c01b9ede08d76cb8c17/?utm_source=claude_desktop",
                    "authors": "Ian Arawjo",
                    "year": 2026
                }
            ]
        }
    ],
    "What's wrong with sending refund emails to model A on this evidence?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-62",
            "claim": "Model rankings change across prompt slices, so one averaged leaderboard hides which model is best for a kind of prompt",
            "grade": "moderate",
            "boundary": "Prompt-level leaderboards from Chatbot Arena data, 2025. LMArena slices, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Prompt-to-Leaderboard",
                    "url": "https://consensus.app/papers/details/3dfe61ed98095518baf1c6f2c3635031/?utm_source=claude_desktop",
                    "authors": "Evan Frick et al.",
                    "year": 2025
                },
                {
                    "n": 60,
                    "title": "Who Defines “Best”? Towards Interactive, User-Defined Evaluation of LLM Leaderboards",
                    "url": "https://consensus.app/papers/details/d890c5d4629f50018e9397c9f832a229/?utm_source=claude_desktop",
                    "authors": "Mi-Gyeong Jung et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What's wrong with taking 14 points off the geography score?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-27",
            "claim": "Contamination does not inflate every benchmark equally: accuracy rose up to 14 percent on contaminated C-Eval and barely moved on contaminated MMLU",
            "grade": "moderate",
            "boundary": "15 models, 2023. On a fresh GSM8K-style set, several families dropped up to 8 percent while frontier models showed minimal overfitting, 2024. BERT models in 2022 memorized some contaminated data without exploiting it",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "An Open-Source Data Contamination Report for Large Language Models",
                    "url": "https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                },
                {
                    "n": 41,
                    "title": "A Careful Examination of Large Language Model Performance on Grade School Arithmetic",
                    "url": "https://consensus.app/papers/details/abd244de0b8c575ca6bdcd40e88cce60/?utm_source=claude_desktop",
                    "authors": "Hugh Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 203,
                    "title": "Data Contamination: From Memorization to Exploitation",
                    "url": "https://consensus.app/papers/details/28322294e4ca50328f416aa758986d12/?utm_source=claude_desktop",
                    "authors": "Inbal Magar et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What's your best guess at its score on the long test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-41",
            "claim": "Predicting a full benchmark score from a random subset plus a regression beats most careful subset-selection methods, and every method fails on a new model stronger than those it has seen",
            "grade": "moderate",
            "boundary": "11 methods across 19 benchmarks, 2025. Random reference instances did as well as advanced selection for OpenAI models up to January 2024, and every method did worse out of distribution",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "How Benchmark Prediction from Fewer Data Misses the Mark",
                    "url": "https://consensus.app/papers/details/69ee9ed2abdf56eb97000a69b7e6b759/?utm_source=claude_desktop",
                    "authors": "Guan-Hua Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 91,
                    "title": "100 instances is all you need: predicting the success of a new LLM on unseen data by testing on a few instances",
                    "url": "https://consensus.app/papers/details/3168932135f45a7ea13aeea824cc75d8/?utm_source=claude_desktop",
                    "authors": "Lorenzo Pacchiardi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "When should you call the checklist finished?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-74",
            "claim": "Evaluation criteria shift while people grade outputs, because grading outputs is how people work out the criteria",
            "grade": "moderate",
            "boundary": "EvalGen users, 2024. Criteria drifted between a priori and a posteriori stages for experts, lay users and LLMs, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences",
                    "url": "https://consensus.app/papers/details/a88c3634fdbe53619e3df4565c4c678d/?utm_source=claude_desktop",
                    "authors": "Shreya Shankar et al.",
                    "year": 2024
                },
                {
                    "n": 96,
                    "title": "Designing Staged Evaluation Workflows for LLMs: Integrating Domain Experts, Lay Users, and Model-Generated Evaluation Criteria",
                    "url": "https://consensus.app/papers/details/42a78632e9f25bd2a3f35daa5a63cc00/?utm_source=claude_desktop",
                    "authors": "Annalisa Szymanski et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-97",
            "claim": "You can fix the evaluation criteria completely before you read any model output",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Evaluation tooling is documented as assuming criteria independent of the outputs observed, and users and experts revised criteria as they graded",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences",
                    "url": "https://consensus.app/papers/details/a88c3634fdbe53619e3df4565c4c678d/?utm_source=claude_desktop",
                    "authors": "Shreya Shankar et al.",
                    "year": 2024
                },
                {
                    "n": 96,
                    "title": "Designing Staged Evaluation Workflows for LLMs: Integrating Domain Experts, Lay Users, and Model-Generated Evaluation Criteria",
                    "url": "https://consensus.app/papers/details/42a78632e9f25bd2a3f35daa5a63cc00/?utm_source=claude_desktop",
                    "authors": "Annalisa Szymanski et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where could a single clean-up take first place away from model A?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-59",
            "claim": "Arena-style Bradley-Terry rankings are fragile at the top: dropping 0.003 percent of human preferences changed the top model on Chatbot Arena",
            "grade": "moderate",
            "boundary": "Chatbot Arena and derivatives, 2025. Sub-1-percent perturbations changed the top model across seven pairwise datasets, 2026. Expert-labeled MT-bench rankings were more robust",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Dropping Just a Handful of Preferences Can Change Top Large Language Model Rankings",
                    "url": "https://consensus.app/papers/details/16954b742c775ba8aea92677356c69da/?utm_source=claude_desktop",
                    "authors": "Jenny Y. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 83,
                    "title": "A Unified Perturbation Framework for Analyzing Leaderboard Stability and Manipulation",
                    "url": "https://consensus.app/papers/details/69596358d6f35b628bf50b33ee75e89a/?utm_source=claude_desktop",
                    "authors": "Hosna Oyarhoseini et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did it most likely pick up that taste?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-08",
            "claim": "Style bias, for example a preference for markdown over plain prose, is larger than position bias in 2025 and 2026 judges, and a small amount of biased data can teach a reward model a format preference",
            "grade": "moderate",
            "boundary": "Style bias 0.10 to 0.76 against position bias of at most 0.04 across five judges, 2026. Lists, bold text and emojis in GPT-4 and RewardBench models, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines",
                    "url": "https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop",
                    "authors": "Sadman Kabir Soumik",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "From Lists to Emojis: How Format Bias Affects Model Alignment",
                    "url": "https://consensus.app/papers/details/61b06e4418e759c9a695187448c2a317/?utm_source=claude_desktop",
                    "authors": "Xuan-Chang Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where does \"at least one of 20 tries is right\" describe what the user gets?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-114",
            "claim": "At a large k, pass@k on tasks with a small answer space rewards lucky guesses, and requiring a share of samples to be correct changes the ranking of methods",
            "grade": "moderate",
            "boundary": "2025 reasoning models trained with verifiable rewards. Pass@k beyond the number of samples drawn is not identified by the data, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Beyond Pass@k: Breadth-Depth Metrics for Reasoning Boundaries",
                    "url": "https://consensus.app/papers/details/a27bf8f49b3653f49d8303ded4b8bb3b/?utm_source=claude_desktop",
                    "authors": "Marius Dragoi et al.",
                    "year": 2025
                },
                {
                    "n": 178,
                    "title": "What Fixed-Rollout pass@k Evaluations Can Identify",
                    "url": "https://consensus.app/papers/details/b7c3da6065955fffaf6e8e0e8a3212a6/?utm_source=claude_desktop",
                    "authors": "Pranavi Singh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where does the grading model share the reviewer's judgement better than luck would?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-03",
            "claim": "Percent agreement overstates a judge: chance-corrected Cohen's kappa ran 33 to 41 points below exact-match agreement on MT-Bench, and judges with high percent agreement still assigned very different scores",
            "grade": "moderate",
            "boundary": "21 judges from nine providers through the April 2026 frontier, and 13 judges in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Judging the Judges: Evaluating Alignment and Vulnerabilities in LLMs-as-Judges",
                    "url": "https://consensus.app/papers/details/7533163f559958748e0ad6829022e50f/?utm_source=claude_desktop",
                    "authors": "Aman Singh Thakur et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-43",
            "claim": "High percent agreement with human labels validates a judge for decisions",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 audit documents exact-match agreement as the common validation practice and measures its deflation. False-positive risk peaks at almost perfect agreement",
            "role": "distractor",
            "sources": [
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "How to Run Statistics over LLM Judges and Trust the Results: Calibrated Inference for Small-Sample AI Evaluation with evalstats",
                    "url": "https://consensus.app/papers/details/f02e238d31e25c01b9ede08d76cb8c17/?utm_source=claude_desktop",
                    "authors": "Ian Arawjo",
                    "year": 2026
                }
            ]
        }
    ],
    "Where will this safety score take the bot over several releases?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-56",
            "claim": "Common LLM benchmarks often fail construct validity: what they measure, the tasks they use and how they score undermine the claims made from them",
            "grade": "strong",
            "boundary": "A 29-reviewer systematic review of 445 benchmarks, 2025. A review of 23 benchmarks, 2024. Medical licensing-exam benchmarks against real clinical data, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Measuring what Matters: Construct Validity in Large Language Model Benchmarks",
                    "url": "https://consensus.app/papers/details/d7dbaf94502a5e71b401b42d7a661e1b/?utm_source=claude_desktop",
                    "authors": "Andrew M. Bean et al.",
                    "year": 2025
                },
                {
                    "n": 73,
                    "title": "Inadequacies of Large Language Model Benchmarks in the Era of Generative Artificial Intelligence",
                    "url": "https://consensus.app/papers/details/e83c933600195b8c824f3f7d692c090a/?utm_source=claude_desktop",
                    "authors": "Timothy R. McIntosh et al.",
                    "year": 2024
                },
                {
                    "n": 77,
                    "title": "Medical Large Language Model Benchmarks Should Prioritize Construct Validity",
                    "url": "https://consensus.app/papers/details/b3b322baf5cf5807bf697ce97deb733e/?utm_source=claude_desktop",
                    "authors": "A. Alaa et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where would you look to explain why the two sales reports differ?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-21",
            "claim": "Under settings configured to be deterministic, accuracy varied by up to 15 percent across ten runs, with a gap of up to 70 percent between the best and worst possible runs",
            "grade": "moderate",
            "boundary": "Five 2024 models, eight tasks, zero-shot and few-shot. Six 2026 models gave considerably different data analyses over ten identical executions",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Non-Determinism of\"Deterministic\"LLM Settings",
                    "url": "https://consensus.app/papers/details/7b6e3d3dd6b65968ab444fbac7331574/?utm_source=claude_desktop",
                    "authors": "B. Atil et al.",
                    "year": 2024
                },
                {
                    "n": 70,
                    "title": "Same Prompt, Different Outcomes: Evaluating the Reproducibility of Data Analysis by LLMs",
                    "url": "https://consensus.app/papers/details/093e32b4007856568a4764e8468389fc/?utm_source=claude_desktop",
                    "authors": "Jiaxin Cui et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which 100 math answers should the teacher check?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-105",
            "claim": "A judge weaker than the models it grades masks real differences between them: the original Omni-Judge was wrong in 96.4 percent of its disagreements with GPT-5 mini",
            "grade": "moderate",
            "boundary": "Omni-MATH-2, 4,181 audited problems with expert annotation, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Benchmarks Saturate When The Model Gets Smarter Than The Judge",
                    "url": "https://consensus.app/papers/details/9a5d7c84bdaf5acf93c2fa58ec0a32f8/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which 260 emails would you recheck first?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-127",
            "claim": "Disagreement among several models with a human label is a cheap way to find annotation errors: the lowest-agreement 6.5 percent of annotations held about 80 percent of the errors",
            "grade": "moderate",
            "boundary": "Four local 2026 LLMs on 4,550 clinical annotations. Adjudicators often sided with GPT-5 Mini and Gemini 2.5 Flash over original benchmark labels, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 197,
                    "title": "Multi-LLM Disagreement as a Scalable Detector of Human Annotation Errors in Structured Data from Clinical Free-Text",
                    "url": "https://consensus.app/papers/details/0c2acc56fa9f524992f6edfbdabb1728/?utm_source=claude_desktop",
                    "authors": "S. Wittlinger et al.",
                    "year": 2026
                },
                {
                    "n": 198,
                    "title": "Do Benchmarks Underestimate LLM Performance? Evaluating Hallucination Detection With LLM-First Human-Adjudicated Assessment",
                    "url": "https://consensus.app/papers/details/4ff05e32d7c4584c997f5321149de4bb/?utm_source=claude_desktop",
                    "authors": "Ismail Atasoy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which 40 exam answers should the teacher read to fix the most wrong grades?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-16",
            "claim": "Disagreement across repeated judge runs flags wrong grades, so routing only low-agreement items to humans keeps human-level accuracy with far less human work",
            "grade": "moderate",
            "boundary": "20 runs per answer with gpt-4.1-nano, gpt-5-nano and gpt-oss-20b cut manual grading by 40 to 90 percent, 2026. Selective evaluation with confidence escalation guaranteed over 80 percent human agreement using Mistral-7B, 2024. A judge that stated low confidence reached above 80 percent agreement on its high-certainty items, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Towards Reliable LLM Grading Through Self-Consistency and Selective Human Review: Higher Accuracy, Less Work",
                    "url": "https://consensus.app/papers/details/8546878d94e45428a1cedbdcb4a5e32c/?utm_source=claude_desktop",
                    "authors": "Luke Korthals et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Trust or Escalate: LLM Judges with Provable Guarantees for Human Agreement",
                    "url": "https://consensus.app/papers/details/05cb97103b53588bb9a47fd9fe66d275/?utm_source=claude_desktop",
                    "authors": "Jaehun Jung et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "Can LLM be a Personalized Judge?",
                    "url": "https://consensus.app/papers/details/d12e5a3578b05b26b4868dfc7f33d387/?utm_source=claude_desktop",
                    "authors": "Yijiang River Dong et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which 500 extra questions would best show whether model A's lead holds for news in general?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-36",
            "claim": "Benchmark items are not a random sample of any one use case: correlations among items change model rankings, and arena prompts skew toward some topics",
            "grade": "moderate",
            "boundary": "Major benchmarks, 2024. LMArena data, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Examining the robustness of LLM evaluation to the distributional assumptions of benchmarks",
                    "url": "https://consensus.app/papers/details/b0147689380e54ec9710315b27ea5a2f/?utm_source=claude_desktop",
                    "authors": "Melissa Ailem et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "Who Defines “Best”? Towards Interactive, User-Defined Evaluation of LLM Leaderboards",
                    "url": "https://consensus.app/papers/details/d890c5d4629f50018e9397c9f832a229/?utm_source=claude_desktop",
                    "authors": "Mi-Gyeong Jung et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which 500 unread texts make the fairest partner for the camera reviews?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-87",
            "claim": "Reported successes of membership inference on LLMs mostly come from a distribution shift between the member and non-member sets, not from memorization",
            "grade": "strong",
            "boundary": "Six post-hoc datasets separated by a model-less classifier, 2024. Temporal splits gave apparent success in 2024. Shifts between seen and unseen sets broke detection, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "SoK: Membership Inference Attacks on LLMs are Rushing Nowhere (and How to Fix It)",
                    "url": "https://consensus.app/papers/details/7353bc0907dc51d69befb3669f2a556f/?utm_source=claude_desktop",
                    "authors": "Matthieu Meeus et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Do Membership Inference Attacks Work on Large Language Models?",
                    "url": "https://consensus.app/papers/details/9f9e2785fab85fe2a2c28ecb06b319d0/?utm_source=claude_desktop",
                    "authors": "Michael Duan et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Does Data Contamination Detection Work (Well) for LLMs? A Survey and Evaluation on Detection Assumptions",
                    "url": "https://consensus.app/papers/details/4febf41d1cff5c19a7f41361a1a175f2/?utm_source=claude_desktop",
                    "authors": "Yujuan Fu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which advantage is left after the averaging?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-65",
            "claim": "Averaging a judge's verdicts across both answer orders removes much of its position bias",
            "grade": "moderate",
            "boundary": "ChatGPT and GPT-4 as judges, 2023: by order alone Vicuna-13B beat ChatGPT on 66 of 80 queries, and balanced position calibration brought verdicts closer to human labels",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Large Language Models are not Fair Evaluators",
                    "url": "https://consensus.app/papers/details/93a36167e5995bdabd4b6e7d3fbb3e11/?utm_source=claude_desktop",
                    "authors": "Peiyi Wang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which background could move the grade without helping it do that?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-67",
            "claim": "Context that a judge should ignore, such as earlier grades in the session or facts about the author, shifts its scores",
            "grade": "moderate",
            "boundary": "Student-history framing shifted 16 percent of 39,997 paired grades across eight open-weight models, 2026. Continuous interaction history drifted Grok and GPT grading standards away from expert scores, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "GradeDrift-LLM: Measuring Student-History-Induced Score Drift in LLM-Based Automated Grading",
                    "url": "https://consensus.app/papers/details/30583003e6c554039afa62d1c06cd796/?utm_source=claude_desktop",
                    "authors": "Cătălin Anghel et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "Impacts of Histories and Models on LLM Grading: A Study in Advanced Software Engineering Courses",
                    "url": "https://consensus.app/papers/details/5a9d50d1aa565fb9a97510622eddb6ce/?utm_source=claude_desktop",
                    "authors": "Qi-Li Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which bot is better at math?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-105",
            "claim": "A judge weaker than the models it grades masks real differences between them: the original Omni-Judge was wrong in 96.4 percent of its disagreements with GPT-5 mini",
            "grade": "moderate",
            "boundary": "Omni-MATH-2, 4,181 audited problems with expert annotation, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Benchmarks Saturate When The Model Gets Smarter Than The Judge",
                    "url": "https://consensus.app/papers/details/9a5d7c84bdaf5acf93c2fa58ec0a32f8/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change could raise the average without helping a single traveller?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-06",
            "claim": "LLM judges prefer longer answers at comparable quality, and controlling for length raised AlpacaEval's Spearman correlation with Chatbot Arena from 0.94 to 0.98",
            "grade": "moderate",
            "boundary": "GPT-4-era judges, 2023 to 2024. Later judges differ, see `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Length-Controlled AlpacaEval: A Simple Way to Debias Automatic Evaluators",
                    "url": "https://consensus.app/papers/details/be94b487e70c586ea3d10ecf56665193/?utm_source=claude_desktop",
                    "authors": "Yann Dubois et al.",
                    "year": 2024
                },
                {
                    "n": 9,
                    "title": "Verbosity Bias in Preference Labeling by Large Language Models",
                    "url": "https://consensus.app/papers/details/9fb4c40195185be3ab65300d62812704/?utm_source=claude_desktop",
                    "authors": "Keita Saito et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which change to the grading would close this gap?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-12",
            "claim": "A model optimized against a reference-free judge raises the judge's pass rate without raising accuracy, and a judge that solves the problem before it reads the candidate almost stops accepting wrong answers",
            "grade": "moderate",
            "boundary": "Qwen3 policies on GSM8K moved the pass rate from 0.72 to 0.94 while true accuracy stayed at 0.20. Committing an answer first cut the false-positive rate from 0.719 to 0.012, 2026. Models also exploit judge format biases on AlpacaEval and Chatbot Arena, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "From Lists to Emojis: How Format Bias Affects Model Alignment",
                    "url": "https://consensus.app/papers/details/61b06e4418e759c9a695187448c2a317/?utm_source=claude_desktop",
                    "authors": "Xuan-Chang Zhang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-47",
            "claim": "Several judges voting cancel out the bias of each judge",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Majority voting and juries were proposed as mitigations and measured short in three independent studies",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "Human evaluators vs. LLM-as-a-Judge: toward scalable evaluation of GenAI in global health.",
                    "url": "https://consensus.app/papers/details/407473c8f5a955ea87a21aa4690d157a/?utm_source=claude_desktop",
                    "authors": "G. Williams et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change to the history test could open up bigger gaps?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-57",
            "claim": "Established benchmarks saturate and lose their power to separate frontier models",
            "grade": "strong",
            "boundary": "16 models over 10 benchmarks, 2026. OpenAI, Anthropic and Google reasoning models across several years, 2025. Adding answer options or pairing questions reopened headroom on GPQA and MMLU variants, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Large Language Model Benchmarks: A Taxonomy of Capabilities, Scientific Quality Assessment, and Saturation Analysis",
                    "url": "https://consensus.app/papers/details/3ed6d0e521095b719ce14cf0fb7be273/?utm_source=claude_desktop",
                    "authors": "R. Gómez et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "The Ouroboros of Benchmarking: Reasoning Evaluation in an Era of Saturation",
                    "url": "https://consensus.app/papers/details/f377caa7814c5fd39d0818d978464793/?utm_source=claude_desktop",
                    "authors": "Ibrahim Ethem Deveci et al.",
                    "year": 2025
                },
                {
                    "n": 76,
                    "title": "Resurrecting saturated LLM benchmarks with adversarial encoding",
                    "url": "https://consensus.app/papers/details/814fcd7fb3f851a0a8a7a3b99e1b7b66/?utm_source=claude_desktop",
                    "authors": "Igor Ivanov et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change to the math test would stop this from coming back every two years?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-120",
            "claim": "Rewriting leaked items at evaluation time, at the same difficulty, removes much of the inflation that memorization gives",
            "grade": "moderate",
            "boundary": "Inference-time decontamination cut inflated accuracy by 22.9 percent on GSM8K and 19.0 percent on MMLU, 2024. Fresh variable values per run on GSM8K, ARC, CommonsenseQA and TruthfulQA, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 188,
                    "title": "Inference-Time Decontamination: Reusing Leaked Benchmarks for Large Language Model Evaluation",
                    "url": "https://consensus.app/papers/details/d9f2c705eb9f508da132a91b1ecc2521/?utm_source=claude_desktop",
                    "authors": "Qin Zhu et al.",
                    "year": 2024
                },
                {
                    "n": 134,
                    "title": "VarBench: Robust Language Model Benchmarking Through Dynamic Variable Perturbation",
                    "url": "https://consensus.app/papers/details/3949333d79c15f9493c0116a84e49490/?utm_source=claude_desktop",
                    "authors": "Kun Qian et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which check answers the manager's question?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-08",
            "claim": "Style bias, for example a preference for markdown over plain prose, is larger than position bias in 2025 and 2026 judges, and a small amount of biased data can teach a reward model a format preference",
            "grade": "moderate",
            "boundary": "Style bias 0.10 to 0.76 against position bias of at most 0.04 across five judges, 2026. Lists, bold text and emojis in GPT-4 and RewardBench models, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines",
                    "url": "https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop",
                    "authors": "Sadman Kabir Soumik",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "From Lists to Emojis: How Format Bias Affects Model Alignment",
                    "url": "https://consensus.app/papers/details/61b06e4418e759c9a695187448c2a317/?utm_source=claude_desktop",
                    "authors": "Xuan-Chang Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which checker should score the facts in the patient summaries?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-108",
            "claim": "Strong proprietary LLM judges track human ratings of summaries better than ROUGE and BERTScore, and open-weight judges can fall below criteria-specific metrics",
            "grade": "moderate",
            "boundary": "Multilingual summary meta-evaluation with five 2025 LLMs. Patent summaries with eight automatic metrics, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Evaluating the Evaluator: Summarization Metrics and LLM-Judges beyond English",
                    "url": "https://consensus.app/papers/details/788aeee1e09a5a5fbfedce696a519571/?utm_source=claude_desktop",
                    "authors": "Jeremy Barnes et al.",
                    "year": 2025
                },
                {
                    "n": 168,
                    "title": "A Comparative Study of Quality Evaluation Methods for Text Summarization",
                    "url": "https://consensus.app/papers/details/1937087576d65b40a96d321c1a354616/?utm_source=claude_desktop",
                    "authors": "Huyen Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which coding problems fit a model that stopped reading in June?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-90",
            "claim": "Models pass more of the problems released before their training cutoff than after it, but how the questions are built can create or remove that drop",
            "grade": "moderate",
            "boundary": "GPT models on Codeforces and Project Euler, 2023. LiveCodeBench problems from May 2023 to May 2024. An LLM rewrite of the same LiveCodeBench problems removed the post-cutoff pattern, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "Data Contamination Through the Lens of Time",
                    "url": "https://consensus.app/papers/details/41d28621074b5e9890d28420b7714124/?utm_source=claude_desktop",
                    "authors": "Manley Roberts et al.",
                    "year": 2023
                },
                {
                    "n": 137,
                    "title": "LiveCodeBench: Holistic and Contamination Free Evaluation of Large Language Models for Code",
                    "url": "https://consensus.app/papers/details/5b6cabcc2a3952e7aa63552eba206229/?utm_source=claude_desktop",
                    "authors": "Naman Jain et al.",
                    "year": 2024
                },
                {
                    "n": 138,
                    "title": "Test of Time: Rethinking Temporal Signal of Benchmark Contamination",
                    "url": "https://consensus.app/papers/details/16cba0afc3c55b7ea9f83f8c90dd6080/?utm_source=claude_desktop",
                    "authors": "Terry Jingchen Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which comparison would show whether the recipes themselves got better?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-06",
            "claim": "LLM judges prefer longer answers at comparable quality, and controlling for length raised AlpacaEval's Spearman correlation with Chatbot Arena from 0.94 to 0.98",
            "grade": "moderate",
            "boundary": "GPT-4-era judges, 2023 to 2024. Later judges differ, see `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Length-Controlled AlpacaEval: A Simple Way to Debias Automatic Evaluators",
                    "url": "https://consensus.app/papers/details/be94b487e70c586ea3d10ecf56665193/?utm_source=claude_desktop",
                    "authors": "Yann Dubois et al.",
                    "year": 2024
                },
                {
                    "n": 9,
                    "title": "Verbosity Bias in Preference Labeling by Large Language Models",
                    "url": "https://consensus.app/papers/details/9fb4c40195185be3ab65300d62812704/?utm_source=claude_desktop",
                    "authors": "Keita Saito et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which contract grader would you use, and why?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-81",
            "claim": "A judge's run-to-run consistency says little about its accuracy: the most deterministic of six frontier judges reached perfect consistency by repeating wrong verdicts, and agreed with ground truth 51 percent of the time",
            "grade": "moderate",
            "boundary": "Six frontier judges over four benchmarks, 2026. Two production judges combined test-retest reliability above 0.95 with severe position bias, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "All Verdicts are Not Equal: Rethinking LLM Judge Reliability",
                    "url": "https://consensus.app/papers/details/a71a5875ba6f57e68fdbb2706d432da5/?utm_source=claude_desktop",
                    "authors": "Vineet Kumar et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which decision does the 2-point error range support?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-33",
            "claim": "CLT-based error bars on an eval of fewer than a few hundred items are usually too narrow",
            "grade": "moderate",
            "boundary": "Position paper with simulations, 2025. Monte Carlo study of evals under 100 items, which also warns against bootstrap intervals, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Position: Don't use the CLT in LLM evals with fewer than a few hundred datapoints",
                    "url": "https://consensus.app/papers/details/ceb10e81be365f8484dcfc74396832b3/?utm_source=claude_desktop",
                    "authors": "Sam Bowyer et al.",
                    "year": 2025
                },
                {
                    "n": 23,
                    "title": "How to Run Statistics over LLM Judges and Trust the Results: Calibrated Inference for Small-Sample AI Evaluation with evalstats",
                    "url": "https://consensus.app/papers/details/f02e238d31e25c01b9ede08d76cb8c17/?utm_source=claude_desktop",
                    "authors": "Ian Arawjo",
                    "year": 2026
                }
            ]
        }
    ],
    "Which drop in quality could the rising total hide?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-75",
            "claim": "An eval set curated from real user prompts and stratified across domains separates models better, and tracks human rankings more closely, than generic prompt sets",
            "grade": "moderate",
            "boundary": "Arena-Hard-Auto reached 98.6 percent correlation with human rankings and three times MT-Bench's separation, 2024. A 1,573-item stratified set beat Arena-Hard by 9 points of agreement, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "From Crowdsourced Data to High-Quality Benchmarks: Arena-Hard and BenchBuilder Pipeline",
                    "url": "https://consensus.app/papers/details/b2f2f3b98f795228a4bd0519b4de2efd/?utm_source=claude_desktop",
                    "authors": "Tian-Le Li et al.",
                    "year": 2024
                },
                {
                    "n": 93,
                    "title": "Constructing Domain-Specific Evaluation Sets for LLM-as-a-judge",
                    "url": "https://consensus.app/papers/details/c37a846ef837549e96f5353eeb170c2f/?utm_source=claude_desktop",
                    "authors": "R. Raju et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which experiment would tell you whether facts drive the grades?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-63",
            "claim": "An LLM-judged benchmark can produce confident rankings that are mostly noise: on Arena-Hard Auto, over 90 percent of one judge's verdict variance went unexplained by its own rubric",
            "grade": "moderate",
            "boundary": "DeepSeek-R1-32B and other popular 2025 judges, with factor correlations above 0.93 for most criteria. ELO-style aggregation masked the ranking uncertainty",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "When Judgment Becomes Noise: How Design Failures in LLM Judge Benchmarks Silently Undermine Validity",
                    "url": "https://consensus.app/papers/details/a8ff788e88265b0f937672e1debdb355/?utm_source=claude_desktop",
                    "authors": "Ben Feuer et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which extra line in the template would improve the funding decisions?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-121",
            "claim": "Published LLM evaluations rarely report the settings that decide a score, such as the exact model version, the number of runs, the temperature and the evaluation date",
            "grade": "strong",
            "boundary": "27.6 percent of 246 radiology studies gave the model version, 2026. 15.1 percent of 159 medical studies described how they handled randomness, 2025. 18.4 percent of papers stated an evaluation date, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Insufficient reporting quality in large language model studies in the field of radiology",
                    "url": "https://consensus.app/papers/details/5c0609e754ce5dcca836f637ac30d4a7/?utm_source=claude_desktop",
                    "authors": "Pae Sun Suh et al.",
                    "year": 2026
                },
                {
                    "n": 190,
                    "title": "Adherence of Studies on Large Language Models for Medical Applications Published in Leading Medical Journals According to the MI-CLEAR-LLM Checklist",
                    "url": "https://consensus.app/papers/details/e0860dc539f9504e87ecaca8d499ede9/?utm_source=claude_desktop",
                    "authors": "Ji-Su Ko et al.",
                    "year": 2025
                },
                {
                    "n": 191,
                    "title": "Frontier Lag: A Bibliometric Audit of Capability Misrepresentation in Academic AI Evaluation",
                    "url": "https://consensus.app/papers/details/2b9202f3828156fbb5ff38d181b03f32/?utm_source=claude_desktop",
                    "authors": "David Gringras et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which extra number would show mistakes like the wrong knee?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-107",
            "claim": "Lexical metrics penalize paraphrases that keep the meaning, and an answer that scores high on them can still carry critical factual errors",
            "grade": "moderate",
            "boundary": "Synthetic clinical cases with targeted perturbations, 2025. Botanical question answering against expert ratings, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "Measuring the Quality of AI-Generated Clinical Notes: A Systematic Review and Experimental Benchmark of Evaluation Methods",
                    "url": "https://consensus.app/papers/details/1fc0bd65103650aba4fd99d542e68fcc/?utm_source=claude_desktop",
                    "authors": "Alexandra Dahlberg et al.",
                    "year": 2025
                },
                {
                    "n": 166,
                    "title": "Beyond BLEU: Ethical Risks of Misleading Evaluation in Domain-Specific QA with LLMs",
                    "url": "https://consensus.app/papers/details/be7d7e75829159af84d205820a0dc1d9/?utm_source=claude_desktop",
                    "authors": "Ayoub Nainia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which extra round would show which colleague is right about the famous problems?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-31",
            "claim": "Evolving a coding benchmark into new problems cut 51 models' scores by 39.4 percent on average and reordered their rankings",
            "grade": "moderate",
            "boundary": "HumanEval-derived problems, 2024 models. It mixes contamination with overfitting to the problem style, so it does not isolate memorization",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Top Leaderboard Ranking = Top Coding Proficiency, Always? EvoEval: Evolving Coding Benchmarks via LLM",
                    "url": "https://consensus.app/papers/details/0d54ad2e55df5c7298ccda2523a54f36/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which extra run would show whether your training caused the 3 points?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-35",
            "claim": "Small benchmark perturbations, such as a change of answer-choice order or answer-selection method, move a model up to 8 places on an MMLU leaderboard",
            "grade": "moderate",
            "boundary": "2024 open models. Shuffling the answer contents lowered MMLU accuracy for every 2024 model tested, unequally. Prompt wording sensitivity is owned by `prompting`, see the header",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "When Benchmarks are Targets: Revealing the Sensitivity of Large Language Model Leaderboards",
                    "url": "https://consensus.app/papers/details/4f0588216ffc5aa5b198666646912534/?utm_source=claude_desktop",
                    "authors": "Norah A. Alzahrani et al.",
                    "year": 2024
                },
                {
                    "n": 170,
                    "title": "Changing Answer Order Can Decrease MMLU Accuracy",
                    "url": "https://consensus.app/papers/details/62c9b6ce8a325938936e79849cc3a704/?utm_source=claude_desktop",
                    "authors": "Vipul Gupta et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which extra work by the teacher would answer the principal's question?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-16",
            "claim": "Disagreement across repeated judge runs flags wrong grades, so routing only low-agreement items to humans keeps human-level accuracy with far less human work",
            "grade": "moderate",
            "boundary": "20 runs per answer with gpt-4.1-nano, gpt-5-nano and gpt-oss-20b cut manual grading by 40 to 90 percent, 2026. Selective evaluation with confidence escalation guaranteed over 80 percent human agreement using Mistral-7B, 2024. A judge that stated low confidence reached above 80 percent agreement on its high-certainty items, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Towards Reliable LLM Grading Through Self-Consistency and Selective Human Review: Higher Accuracy, Less Work",
                    "url": "https://consensus.app/papers/details/8546878d94e45428a1cedbdcb4a5e32c/?utm_source=claude_desktop",
                    "authors": "Luke Korthals et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Trust or Escalate: LLM Judges with Provable Guarantees for Human Agreement",
                    "url": "https://consensus.app/papers/details/05cb97103b53588bb9a47fd9fe66d275/?utm_source=claude_desktop",
                    "authors": "Jaehun Jung et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "Can LLM be a Personalized Judge?",
                    "url": "https://consensus.app/papers/details/d12e5a3578b05b26b4868dfc7f33d387/?utm_source=claude_desktop",
                    "authors": "Yijiang River Dong et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which failure of the pharmacy bot would make this test fail?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-39",
            "claim": "Tests in open-source LLM agent applications are mostly narrow unit tests with heavy mocking and shallow assertions",
            "grade": "moderate",
            "boundary": "2,572 test methods from 240 modules plus 10 practitioner interviews, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Tangent: An Empirical Study of Testing Practices for LLM-Based Agent Applications",
                    "url": "https://consensus.app/papers/details/97d16ac9c16a5a6e90a25b52d9333804/?utm_source=claude_desktop",
                    "authors": "Rangeet Pan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which finding would show that the rewritten math problems aren't harder?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-120",
            "claim": "Rewriting leaked items at evaluation time, at the same difficulty, removes much of the inflation that memorization gives",
            "grade": "moderate",
            "boundary": "Inference-time decontamination cut inflated accuracy by 22.9 percent on GSM8K and 19.0 percent on MMLU, 2024. Fresh variable values per run on GSM8K, ARC, CommonsenseQA and TruthfulQA, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 188,
                    "title": "Inference-Time Decontamination: Reusing Leaked Benchmarks for Large Language Model Evaluation",
                    "url": "https://consensus.app/papers/details/d9f2c705eb9f508da132a91b1ecc2521/?utm_source=claude_desktop",
                    "authors": "Qin Zhu et al.",
                    "year": 2024
                },
                {
                    "n": 134,
                    "title": "VarBench: Robust Language Model Benchmarking Through Dynamic Variable Perturbation",
                    "url": "https://consensus.app/papers/details/3949333d79c15f9493c0116a84e49490/?utm_source=claude_desktop",
                    "authors": "Kun Qian et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which follow-up to the baker's sum tests the skill and not the memory?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-89",
            "claim": "Changing known benchmark problems without making the work harder usually lowers the scores of the models tested and can reorder them",
            "grade": "strong",
            "boundary": "10 code models, 2025, program code changed with the same behavior: all fell with several changes at once, and some rose with a single one. 18 code models, 2025, problems told again in a new setting with the same solution. New values in GSM8K, ARC, CommonsenseQA and TruthfulQA, 2024: one model rose, on TruthfulQA. The problems for 12 LLMs in 2025 are harder on purpose, so their fall of 16.8 to 45.7 points against MBPP+ is not evidence for this claim",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Is Your Benchmark (Still) Useful? Dynamic Benchmarking for Code Language Models",
                    "url": "https://consensus.app/papers/details/8226fb5aae245736a73b58fd2d84d0ec/?utm_source=claude_desktop",
                    "authors": "Batu Guan et al.",
                    "year": 2025
                },
                {
                    "n": 133,
                    "title": "Dynamic Benchmarking of Reasoning Capabilities in Code Large Language Models Under Data Contamination",
                    "url": "https://consensus.app/papers/details/303ce9c6f5b45a6e9fa4e270cf117b2a/?utm_source=claude_desktop",
                    "authors": "Si-Min Chen et al.",
                    "year": 2025
                },
                {
                    "n": 135,
                    "title": "DynaCode: A Dynamic Complexity-Aware Code Benchmark for Evaluating Large Language Models in Code Generation",
                    "url": "https://consensus.app/papers/details/9768976cc7b75aed963b0cc713fa69df/?utm_source=claude_desktop",
                    "authors": "Wen-Hao Hu et al.",
                    "year": 2025
                },
                {
                    "n": 134,
                    "title": "VarBench: Robust Language Model Benchmarking Through Dynamic Variable Perturbation",
                    "url": "https://consensus.app/papers/details/3949333d79c15f9493c0116a84e49490/?utm_source=claude_desktop",
                    "authors": "Kun Qian et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which grade is fairer to show your customers?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-05",
            "claim": "LLM judges score their own outputs, and outputs of their own model family, higher than an independent judge does",
            "grade": "moderate",
            "boundary": "GPT-4o and Claude 3.5 Sonnet among nine judges, over 5,000 pairs with expert labels, 2025. 15 models in 2023 showed egocentric bias",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Play Favorites: A Statistical Method to Measure Self-Bias in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/3588300a76bb5000ba36f65a1c3b32ab/?utm_source=claude_desktop",
                    "authors": "Evangelia Spiliopoulou et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Benchmarking Cognitive Biases in Large Language Models as Evaluators",
                    "url": "https://consensus.app/papers/details/711ff7858d945f6cbc365e33c2148cc0/?utm_source=claude_desktop",
                    "authors": "Ryan Koo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which grade should your tool show for the essay?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-68",
            "claim": "Averaging a judge's scores over repeated identical queries improves its agreement with expert scores",
            "grade": "moderate",
            "boundary": "Gemma 3, Llama 4 Scout, Qwen3 and DeepSeek R1 on 2,780 papers, 2025. Majority voting over 20 runs improved but did not remove underscoring with gpt-4.1-nano, gpt-5-nano and gpt-oss-20b, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Can Small and Reasoning Large Language Models Score Journal Articles for Research Quality and Do Averaging and Few-shot Help?",
                    "url": "https://consensus.app/papers/details/a075753d22ae504183d3d78d59573f79/?utm_source=claude_desktop",
                    "authors": "Mike Thelwall et al.",
                    "year": 2025
                },
                {
                    "n": 21,
                    "title": "Towards Reliable LLM Grading Through Self-Consistency and Selective Human Review: Higher Accuracy, Less Work",
                    "url": "https://consensus.app/papers/details/8546878d94e45428a1cedbdcb4a5e32c/?utm_source=claude_desktop",
                    "authors": "Luke Korthals et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which grader's verdicts should you worry about more?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-66",
            "claim": "Judges can recognize their own outputs, and the strength of that self-recognition tracks the strength of their self-preference",
            "grade": "moderate",
            "boundary": "GPT-4 and Llama 2 out of the box and after fine-tuning, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "LLM Evaluators Recognize and Favor Their Own Generations",
                    "url": "https://consensus.app/papers/details/e67f9460e0215b08b88e26316a09ec27/?utm_source=claude_desktop",
                    "authors": "Arjun Panickssery et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which grading models will this company rule let through most easily?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-03",
            "claim": "Percent agreement overstates a judge: chance-corrected Cohen's kappa ran 33 to 41 points below exact-match agreement on MT-Bench, and judges with high percent agreement still assigned very different scores",
            "grade": "moderate",
            "boundary": "21 judges from nine providers through the April 2026 frontier, and 13 judges in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Judging the Judges: Evaluating Alignment and Vulnerabilities in LLMs-as-Judges",
                    "url": "https://consensus.app/papers/details/7533163f559958748e0ad6829022e50f/?utm_source=claude_desktop",
                    "authors": "Aman Singh Thakur et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-43",
            "claim": "High percent agreement with human labels validates a judge for decisions",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 audit documents exact-match agreement as the common validation practice and measures its deflation. False-positive risk peaks at almost perfect agreement",
            "role": "distractor",
            "sources": [
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "How to Run Statistics over LLM Judges and Trust the Results: Calibrated Inference for Small-Sample AI Evaluation with evalstats",
                    "url": "https://consensus.app/papers/details/f02e238d31e25c01b9ede08d76cb8c17/?utm_source=claude_desktop",
                    "authors": "Ian Arawjo",
                    "year": 2026
                }
            ]
        }
    ],
    "Which guide now ends up with a lower grade than it deserves?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-06",
            "claim": "LLM judges prefer longer answers at comparable quality, and controlling for length raised AlpacaEval's Spearman correlation with Chatbot Arena from 0.94 to 0.98",
            "grade": "moderate",
            "boundary": "GPT-4-era judges, 2023 to 2024. Later judges differ, see `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Length-Controlled AlpacaEval: A Simple Way to Debias Automatic Evaluators",
                    "url": "https://consensus.app/papers/details/be94b487e70c586ea3d10ecf56665193/?utm_source=claude_desktop",
                    "authors": "Yann Dubois et al.",
                    "year": 2024
                },
                {
                    "n": 9,
                    "title": "Verbosity Bias in Preference Labeling by Large Language Models",
                    "url": "https://consensus.app/papers/details/9fb4c40195185be3ab65300d62812704/?utm_source=claude_desktop",
                    "authors": "Keita Saito et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which habit would have shown this problem before D went live?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-64",
            "claim": "Judge preferences are not transitive, so rankings against a single baseline model depend on which baseline is chosen, and round-robin comparison with a Bradley-Terry model repairs much of it",
            "grade": "moderate",
            "boundary": "AlpacaEval with 2025 judges. Spearman correlation with Chatbot Arena rose from 95.0 to 96.4 percent",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Investigating Non-Transitivity in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/b0ecce397ddf5cb487a154ea3076f821/?utm_source=claude_desktop",
                    "authors": "Yi Xu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which improvement to the code ranking will hold up best?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-11",
            "claim": "On hard response pairs where correctness rather than preference decides, strong 2024 judges such as GPT-4o score only slightly above random",
            "grade": "moderate",
            "boundary": "Knowledge, reasoning, math and coding pairs. The best code judge, GPT-4-turbo, still often misjudged whether Java and Python methods were correct",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "JudgeBench: A Benchmark for Evaluating LLM-based Judges",
                    "url": "https://consensus.app/papers/details/f5d702656f8c59849536f9569e2d81df/?utm_source=claude_desktop",
                    "authors": "Sijun Tan et al.",
                    "year": 2024
                },
                {
                    "n": 15,
                    "title": "On the Effectiveness of LLM-as-a-Judge for Code Generation and Summarization",
                    "url": "https://consensus.app/papers/details/b2354bf22eef5b10bdf0eb1f8cb35ffd/?utm_source=claude_desktop",
                    "authors": "Giuseppe Crupi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which job would be hurt most by a changed verdict?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-80",
            "claim": "Single-trial judging is too noisy for a decision: pairwise verdicts flipped on 13.6 percent of identical trials, and about 11 trials were needed for a majority to recover the stable verdict",
            "grade": "moderate",
            "boundary": "GPT-4o-mini and GPT-4.1-mini on 29 tasks with 50 trials each, 2026. Deterministic decoding reduced the flips without ending them. Single-shot judgments on single-turn and multi-turn benchmarks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The Coin Flip Judge? Reliability and Bias in LLM-as-a-Judge Evaluation",
                    "url": "https://consensus.app/papers/details/88dc4cd88c44598a90a595dd43372d92/?utm_source=claude_desktop",
                    "authors": "A. Yagubyan",
                    "year": 2026
                },
                {
                    "n": 119,
                    "title": "Can You Trust LLM Judgments? Reliability of LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/90dd96c975d957378fb39d9c263c243c/?utm_source=claude_desktop",
                    "authors": "Kayla Schroeder et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which leak could pass this release check year after year?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-118",
            "claim": "Under simulated leakage, n-gram accuracy on a model's own continuations detects leaked benchmark items better than the other detection methods tested",
            "grade": "moderate",
            "boundary": "Continual pretraining with simulated leakage, 2025. Perplexity and n-gram accuracy across 31 LLMs on math benchmarks found test-set misuse, 2024. Repeated exposure is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 185,
                    "title": "Simulating Training Data Leakage in Multiple-Choice Benchmarks for LLM Evaluation",
                    "url": "https://consensus.app/papers/details/4380dd24288f5c9fa3f16fb6b0a6930f/?utm_source=claude_desktop",
                    "authors": "Naila Shafirni Hidayat et al.",
                    "year": 2025
                },
                {
                    "n": 186,
                    "title": "Benchmarking Benchmark Leakage in Large Language Models",
                    "url": "https://consensus.app/papers/details/947b1796048b51f8bd56cb76085da613/?utm_source=claude_desktop",
                    "authors": "Rui-Jie Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which leak of your 100 questions could the detector easily have overlooked?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-117",
            "claim": "Contamination detectors disagree with each other, miss contamination added during instruction tuning, and can be evaded on purpose while scores stay inflated",
            "grade": "moderate",
            "boundary": "Five detection approaches against four state-of-the-art LLMs on eight datasets, 2024. A simple deliberate contamination method evaded every current detector, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "Towards Data Contamination Detection for Modern Large Language Models: Limitations, Inconsistencies, and Oracle Challenges",
                    "url": "https://consensus.app/papers/details/997027ee2beb5b028851b335ce445e58/?utm_source=claude_desktop",
                    "authors": "Vinay Samuel et al.",
                    "year": 2024
                },
                {
                    "n": 184,
                    "title": "Evading Data Contamination Detection for Language Models is (too) Easy",
                    "url": "https://consensus.app/papers/details/f9b6ce81126456fba189eaa53ddbfc6e/?utm_source=claude_desktop",
                    "authors": "Jasper Dekoninck et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which line in the test report describes the recipe app fairly?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-113",
            "claim": "The correctness of an LLM feature is a distribution over runs, yet common LLM testing frameworks treat each run as an isolated pass or fail and do not aggregate repeated runs",
            "grade": "moderate",
            "boundary": "Six open-source LLM testing frameworks and an agent sensitivity study, 2025. Teams building LLM applications in 99 project reports named unpredictable output as a main testing problem, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Challenges in Testing Large Language Model-Based Software: A Faceted Taxonomy",
                    "url": "https://consensus.app/papers/details/f0373d5790c5567592d5b6a4af5b5d69/?utm_source=claude_desktop",
                    "authors": "Felix Dobslaw et al.",
                    "year": 2025
                },
                {
                    "n": 176,
                    "title": "Testing the Untestable? An Empirical Study on the Testing Process of LLM-Powered Software Systems",
                    "url": "https://consensus.app/papers/details/25248304fcf75ec3b282643df1beca4a/?utm_source=claude_desktop",
                    "authors": "Cleyton Magalhães et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which mistake have the narrow ranges made more common?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-33",
            "claim": "CLT-based error bars on an eval of fewer than a few hundred items are usually too narrow",
            "grade": "moderate",
            "boundary": "Position paper with simulations, 2025. Monte Carlo study of evals under 100 items, which also warns against bootstrap intervals, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Position: Don't use the CLT in LLM evals with fewer than a few hundred datapoints",
                    "url": "https://consensus.app/papers/details/ceb10e81be365f8484dcfc74396832b3/?utm_source=claude_desktop",
                    "authors": "Sam Bowyer et al.",
                    "year": 2025
                },
                {
                    "n": 23,
                    "title": "How to Run Statistics over LLM Judges and Trust the Results: Calibrated Inference for Small-Sample AI Evaluation with evalstats",
                    "url": "https://consensus.app/papers/details/f02e238d31e25c01b9ede08d76cb8c17/?utm_source=claude_desktop",
                    "authors": "Ian Arawjo",
                    "year": 2026
                }
            ]
        }
    ],
    "Which model do the two rounds favour for your developers' features?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-31",
            "claim": "Evolving a coding benchmark into new problems cut 51 models' scores by 39.4 percent on average and reordered their rankings",
            "grade": "moderate",
            "boundary": "HumanEval-derived problems, 2024 models. It mixes contamination with overfitting to the problem style, so it does not isolate memorization",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Top Leaderboard Ranking = Top Coding Proficiency, Always? EvoEval: Evolving Coding Benchmarks via LLM",
                    "url": "https://consensus.app/papers/details/0d54ad2e55df5c7298ccda2523a54f36/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which model fits your database tool?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-62",
            "claim": "Model rankings change across prompt slices, so one averaged leaderboard hides which model is best for a kind of prompt",
            "grade": "moderate",
            "boundary": "Prompt-level leaderboards from Chatbot Arena data, 2025. LMArena slices, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Prompt-to-Leaderboard",
                    "url": "https://consensus.app/papers/details/3dfe61ed98095518baf1c6f2c3635031/?utm_source=claude_desktop",
                    "authors": "Evan Frick et al.",
                    "year": 2025
                },
                {
                    "n": 60,
                    "title": "Who Defines “Best”? Towards Interactive, User-Defined Evaluation of LLM Leaderboards",
                    "url": "https://consensus.app/papers/details/d890c5d4629f50018e9397c9f832a229/?utm_source=claude_desktop",
                    "authors": "Mi-Gyeong Jung et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which model keeps more of the 100 customers to the end of day five?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-24",
            "claim": "A single-run pass rate overstates how often a model succeeds without retries, by up to 17.8 points, and the gap can reverse rankings between close models",
            "grade": "moderate",
            "boundary": "16 models from five providers, 100 LeetCode-style problems, five runs each, 2026. Single-trial accuracy masked volatility across 11 LLMs in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Accuracy, Stability, and Repeated-Run Reliability of Large Language Models on Deterministic Programming Tasks",
                    "url": "https://consensus.app/papers/details/4faacde7ef985f4da84fbe09022e5687/?utm_source=claude_desktop",
                    "authors": "Yong-Xin Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "Consistency over accuracy: run-to-run stability of contemporary large language models on Turkish curriculum-aligned theoretical anatomy multiple-choice questions",
                    "url": "https://consensus.app/papers/details/5a71bd59ed905e14b592f62048ab7700/?utm_source=claude_desktop",
                    "authors": "Ömer Alperen Gürses et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which model should do the picking, so that neither side gets a head start?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-05",
            "claim": "LLM judges score their own outputs, and outputs of their own model family, higher than an independent judge does",
            "grade": "moderate",
            "boundary": "GPT-4o and Claude 3.5 Sonnet among nine judges, over 5,000 pairs with expert labels, 2025. 15 models in 2023 showed egocentric bias",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Play Favorites: A Statistical Method to Measure Self-Bias in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/3588300a76bb5000ba36f65a1c3b32ab/?utm_source=claude_desktop",
                    "authors": "Evangelia Spiliopoulou et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Benchmarking Cognitive Biases in Large Language Models as Evaluators",
                    "url": "https://consensus.app/papers/details/711ff7858d945f6cbc365e33c2148cc0/?utm_source=claude_desktop",
                    "authors": "Ryan Koo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which model should join A to warn you about its mistakes?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-78",
            "claim": "Judge errors are correlated, so ten judges carried about as much information as 3.5 independent ones, and ignoring the shared errors made one system look significantly better in up to 28 percent of comparisons",
            "grade": "moderate",
            "boundary": "Ten open-weight and frontier judges, with stronger dependence among the frontier judges from different providers, 2026. Model-level agreement of 0.99 hid sample-level agreement of 0.72 across 32 models and three frontier judges, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Agreement Overstates Evidence: Error Dependence in LLM Judge Consensus",
                    "url": "https://consensus.app/papers/details/24a0af61d5335e4fabfbbd84e849edbb/?utm_source=claude_desktop",
                    "authors": "Elias Hossain et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which new question set has the best chance of separating the five models?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-57",
            "claim": "Established benchmarks saturate and lose their power to separate frontier models",
            "grade": "strong",
            "boundary": "16 models over 10 benchmarks, 2026. OpenAI, Anthropic and Google reasoning models across several years, 2025. Adding answer options or pairing questions reopened headroom on GPQA and MMLU variants, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Large Language Model Benchmarks: A Taxonomy of Capabilities, Scientific Quality Assessment, and Saturation Analysis",
                    "url": "https://consensus.app/papers/details/3ed6d0e521095b719ce14cf0fb7be273/?utm_source=claude_desktop",
                    "authors": "R. Gómez et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "The Ouroboros of Benchmarking: Reasoning Evaluation in an Era of Saturation",
                    "url": "https://consensus.app/papers/details/f377caa7814c5fd39d0818d978464793/?utm_source=claude_desktop",
                    "authors": "Ibrahim Ethem Deveci et al.",
                    "year": 2025
                },
                {
                    "n": 76,
                    "title": "Resurrecting saturated LLM benchmarks with adversarial encoding",
                    "url": "https://consensus.app/papers/details/814fcd7fb3f851a0a8a7a3b99e1b7b66/?utm_source=claude_desktop",
                    "authors": "Igor Ivanov et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which newsletter change would stop the false alarms but still show a real change?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-59",
            "claim": "Arena-style Bradley-Terry rankings are fragile at the top: dropping 0.003 percent of human preferences changed the top model on Chatbot Arena",
            "grade": "moderate",
            "boundary": "Chatbot Arena and derivatives, 2025. Sub-1-percent perturbations changed the top model across seven pairwise datasets, 2026. Expert-labeled MT-bench rankings were more robust",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Dropping Just a Handful of Preferences Can Change Top Large Language Model Rankings",
                    "url": "https://consensus.app/papers/details/16954b742c775ba8aea92677356c69da/?utm_source=claude_desktop",
                    "authors": "Jenny Y. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 83,
                    "title": "A Unified Perturbation Framework for Analyzing Leaderboard Stability and Manipulation",
                    "url": "https://consensus.app/papers/details/69596358d6f35b628bf50b33ee75e89a/?utm_source=claude_desktop",
                    "authors": "Hosna Oyarhoseini et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number matters most to a customer whose work depends on what the app does today?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-98",
            "claim": "A model upgrade can regress specific behaviors that an overall score does not show, so the application's own eval suite has to run again on every model change",
            "grade": "strong",
            "boundary": "Targeted tests by risk category found regressions that overall metrics missed across several 2026 versions. GPT-4o regressed up to 50 percent on missing imports against GPT-3.5-turbo, 2025. A silent API update regressed toxicity-detection prompts, 2023. Successive GPT upgrades broke an enterprise search application, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Test Before You Deploy: Governing Updates in the LLM Supply Chain",
                    "url": "https://consensus.app/papers/details/968c56aa95fe5fe3aa543247265cf0a3/?utm_source=claude_desktop",
                    "authors": "Mohd Sameen Chishti et al.",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "ReCatcher: Towards LLMs Regression Testing for Code Generation",
                    "url": "https://consensus.app/papers/details/bc58cc57cc745ddc92ee18e3b5333205/?utm_source=claude_desktop",
                    "authors": "Altaf Allah Abbassi et al.",
                    "year": 2025
                },
                {
                    "n": 143,
                    "title": "(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs",
                    "url": "https://consensus.app/papers/details/cd839e2b82a95cd9acd5b958863bf6cd/?utm_source=claude_desktop",
                    "authors": "Wanqing Ma et al.",
                    "year": 2023
                },
                {
                    "n": 147,
                    "title": "Prompt Migration: Stabilizing GenAI Applications with Evolving Large Language Models",
                    "url": "https://consensus.app/papers/details/9ea4c17603f4547aa923fc9a8a46f2d7/?utm_source=claude_desktop",
                    "authors": "Shivani Tripathi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which number should the reports show so that readers can see whether a ranking is firm?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-115",
            "claim": "With few samples per item, pass@k gives unstable model rankings, while average accuracy with an uncertainty interval converges faster",
            "grade": "moderate",
            "boundary": "AIME, HMMT and BrUMO with 2025 reasoning models. A stability-aware pass@k variant exposed instability that single scores hid, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 179,
                    "title": "Don't Pass@k: A Bayesian Framework for Large Language Model Evaluation",
                    "url": "https://consensus.app/papers/details/dc9361494ac157f6ae045f171a930e41/?utm_source=claude_desktop",
                    "authors": "Mohsen Hariri et al.",
                    "year": 2025
                },
                {
                    "n": 180,
                    "title": "Are Your LLMs Capable of Stable Reasoning?",
                    "url": "https://consensus.app/papers/details/a87cd1a88bf556a48c4a3f65def9d384/?utm_source=claude_desktop",
                    "authors": "Jun-Nan Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which number should you give your manager for the finished prompt?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-123",
            "claim": "Teams rarely lock the test set before they tune prompts, which lets the test data leak into the setup",
            "grade": "moderate",
            "boundary": "Locking was not reported for 99.8 percent of 440 tasks in 229 studies, 2026. Test-data independence was reported in 13.2 percent of 159 medical studies, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 192,
                    "title": "Large language models for systematic reviews were reported to perform well but rarely with verifiable safeguards: a cross-sectional study.",
                    "url": "https://consensus.app/papers/details/6b64d411081f5d8ebc90283055c93da2/?utm_source=claude_desktop",
                    "authors": "H. Lai et al.",
                    "year": 2026
                },
                {
                    "n": 190,
                    "title": "Adherence of Studies on Large Language Models for Medical Applications Published in Leading Medical Journals According to the MI-CLEAR-LLM Checklist",
                    "url": "https://consensus.app/papers/details/e0860dc539f9504e87ecaca8d499ede9/?utm_source=claude_desktop",
                    "authors": "Ji-Su Ko et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which of the code checker's results can you rely on more?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-10",
            "claim": "LLM judges are lenient: they accept valid outputs at a high rate and reject invalid ones poorly, with a 96 percent true positive rate against a true negative rate under 25 percent on code feedback",
            "grade": "strong",
            "boundary": "14 judges on 366 Python programs, 2025. Over-crediting without a reference, 2026. Leniency across 13 judges, 2024. ChatGPT-4 and DeepSeek-3 both over-scored incorrect dental answers, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "LLM Judges Can Be Too Generous When There Is No Reference Answer",
                    "url": "https://consensus.app/papers/details/41276798883254f0a68dd9d04788dcd0/?utm_source=claude_desktop",
                    "authors": "Chalamalasetti Kranti et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Judging the Judges: Evaluating Alignment and Vulnerabilities in LLMs-as-Judges",
                    "url": "https://consensus.app/papers/details/7533163f559958748e0ad6829022e50f/?utm_source=claude_desktop",
                    "authors": "Aman Singh Thakur et al.",
                    "year": 2024
                },
                {
                    "n": 115,
                    "title": "Calibration of AI large language models with human subject matter experts for grading of clinical short-answer responses in dental education",
                    "url": "https://consensus.app/papers/details/fcc0fc1382085d96a0b847e835d639e5/?utm_source=claude_desktop",
                    "authors": "Fatma E. A. Hassanein et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which one will that favouritism distort the most?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-05",
            "claim": "LLM judges score their own outputs, and outputs of their own model family, higher than an independent judge does",
            "grade": "moderate",
            "boundary": "GPT-4o and Claude 3.5 Sonnet among nine judges, over 5,000 pairs with expert labels, 2025. 15 models in 2023 showed egocentric bias",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Play Favorites: A Statistical Method to Measure Self-Bias in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/3588300a76bb5000ba36f65a1c3b32ab/?utm_source=claude_desktop",
                    "authors": "Evangelia Spiliopoulou et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Benchmarking Cognitive Biases in Large Language Models as Evaluators",
                    "url": "https://consensus.app/papers/details/711ff7858d945f6cbc365e33c2148cc0/?utm_source=claude_desktop",
                    "authors": "Ryan Koo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which pairs would teach it to stop?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-69",
            "claim": "Fine-tuning a judge on preference data built to offset known biases makes it more robust to those biases",
            "grade": "moderate",
            "boundary": "Six bias types and 2024 judge models",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "OffsetBias: Leveraging Debiased Data for Tuning Evaluators",
                    "url": "https://consensus.app/papers/details/3cc4a1b904e65711aa7b0d26f7706004/?utm_source=claude_desktop",
                    "authors": "Junsoo Park et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which pairs would you expect among the five that changed?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-23",
            "claim": "A temperature-zero judge pinned to one model version still flips verdicts, on about 5 percent of items on average and about 40 percent of close-call items",
            "grade": "moderate",
            "boundary": "Four frontier judges on Arena-Hard, AlpacaEval 2 and MT-Bench, 2026. One or two of 7 borderline safety items stayed non-reproducible under forced greedy decoding, and Claude Opus 4.7 and 4.8 no longer accept a temperature setting",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Pinned and Still Unstable: Within-Judge Verdict Variance and the Noise Floor of LLM-as-Judge Leaderboards",
                    "url": "https://consensus.app/papers/details/9a59a9acb80259159e187ecf162f4f7c/?utm_source=claude_desktop",
                    "authors": "Krishna Chytanya Ayyagari",
                    "year": 2026
                },
                {
                    "n": 33,
                    "title": "Necessary but Not Sufficient: Temperature Control and Reproducibility in LLM-as-Judge Safety Evaluations",
                    "url": "https://consensus.app/papers/details/31a3f6894b07585aacd5ffa8821bdd92/?utm_source=claude_desktop",
                    "authors": "H. Tamba",
                    "year": 2026
                }
            ]
        }
    ],
    "Which part of the bot's test results should you look at first?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-98",
            "claim": "A model upgrade can regress specific behaviors that an overall score does not show, so the application's own eval suite has to run again on every model change",
            "grade": "strong",
            "boundary": "Targeted tests by risk category found regressions that overall metrics missed across several 2026 versions. GPT-4o regressed up to 50 percent on missing imports against GPT-3.5-turbo, 2025. A silent API update regressed toxicity-detection prompts, 2023. Successive GPT upgrades broke an enterprise search application, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Test Before You Deploy: Governing Updates in the LLM Supply Chain",
                    "url": "https://consensus.app/papers/details/968c56aa95fe5fe3aa543247265cf0a3/?utm_source=claude_desktop",
                    "authors": "Mohd Sameen Chishti et al.",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "ReCatcher: Towards LLMs Regression Testing for Code Generation",
                    "url": "https://consensus.app/papers/details/bc58cc57cc745ddc92ee18e3b5333205/?utm_source=claude_desktop",
                    "authors": "Altaf Allah Abbassi et al.",
                    "year": 2025
                },
                {
                    "n": 143,
                    "title": "(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs",
                    "url": "https://consensus.app/papers/details/cd839e2b82a95cd9acd5b958863bf6cd/?utm_source=claude_desktop",
                    "authors": "Wanqing Ma et al.",
                    "year": 2023
                },
                {
                    "n": 147,
                    "title": "Prompt Migration: Stabilizing GenAI Applications with Evolving Large Language Models",
                    "url": "https://consensus.app/papers/details/9ea4c17603f4547aa923fc9a8a46f2d7/?utm_source=claude_desktop",
                    "authors": "Shivani Tripathi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which problem would still be there with 3,000 replies?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-72",
            "claim": "A judge with only modest human correlation can still rank models with high confidence on a large enough eval set, so lost correlation can be bought back with more items",
            "grade": "moderate",
            "boundary": "Monte Carlo simulation validated on RoSE summarization, 2024 GPT-era evaluators, with hundreds of items",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Characterizing the Confidence of Large Language Model-Based Automatic Evaluation Metrics",
                    "url": "https://consensus.app/papers/details/9b3925a8eb3c5810b6ca92fec6666462/?utm_source=claude_desktop",
                    "authors": "Rickard Stureborg et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which questions should you add to the parcel bot's test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-40",
            "claim": "Evaluations rarely use real deployment data: 5 percent of 519 health care LLM evaluations used real patient data, and 95.4 percent measured accuracy alone",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4-era studies from 2022 to 2024. One domain, which is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Testing and Evaluation of Health Care Applications of Large Language Models: A Systematic Review.",
                    "url": "https://consensus.app/papers/details/35d184402053596686a7c133c200ffb4/?utm_source=claude_desktop",
                    "authors": "S. Bedi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which result should decide whether the model may approve dose advice?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-02",
            "claim": "How well an LLM judge agrees with humans varies sharply with the task, the property judged and the expertise of the human raters, so a judge validated on one task says little about another",
            "grade": "strong",
            "boundary": "11 open and proprietary 2024 models over 20 datasets. 2026 frontier models (GPT-5.2, Claude Opus 4.5, Gemini 3 Pro) held rank agreement above 0.6 on structured physics questions and near zero on essays. Judge rankings shifted by up to 14 positions across benchmarks through April 2026",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "LLMs instead of Human Judges? A Large Scale Empirical Study across 20 NLP Evaluation Tasks",
                    "url": "https://consensus.app/papers/details/3503cb8f2909577d9f185a864dec42d2/?utm_source=claude_desktop",
                    "authors": "Anna Bavaresco et al.",
                    "year": 2024
                },
                {
                    "n": 28,
                    "title": "LLM-as-a-judge validity is strongly task-dependent across physics assessment formats",
                    "url": "https://consensus.app/papers/details/ee78b558f3b55f0e8fda9e165674ae96/?utm_source=claude_desktop",
                    "authors": "Will Yeadon et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which result would you expect to see again with 40 new questions?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-55",
            "claim": "A ranked table from a small prompt set is less certain than it looks: under a cluster bootstrap only the bottom of an eight-model table held, the top two kept their rank in 68 percent of replicates, and the middle four in 27 to 48 percent",
            "grade": "moderate",
            "boundary": "Eight open models, 2026. Nominal differences among the top anatomy models did not survive multiplicity control, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "How Reproducible Are Evaluation Conclusions? A Self-Audit of LLM-Inferred Prompt Structure",
                    "url": "https://consensus.app/papers/details/f267293bad5e56efa6108f84704cdcfc/?utm_source=claude_desktop",
                    "authors": "Dipankar Sarkar",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "Consistency over accuracy: run-to-run stability of contemporary large language models on Turkish curriculum-aligned theoretical anatomy multiple-choice questions",
                    "url": "https://consensus.app/papers/details/5a71bd59ed905e14b592f62048ab7700/?utm_source=claude_desktop",
                    "authors": "Ömer Alperen Gürses et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which routine check would show that the formula has stopped working?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-41",
            "claim": "Predicting a full benchmark score from a random subset plus a regression beats most careful subset-selection methods, and every method fails on a new model stronger than those it has seen",
            "grade": "moderate",
            "boundary": "11 methods across 19 benchmarks, 2025. Random reference instances did as well as advanced selection for OpenAI models up to January 2024, and every method did worse out of distribution",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "How Benchmark Prediction from Fewer Data Misses the Mark",
                    "url": "https://consensus.app/papers/details/69ee9ed2abdf56eb97000a69b7e6b759/?utm_source=claude_desktop",
                    "authors": "Guan-Hua Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 91,
                    "title": "100 instances is all you need: predicting the success of a new LLM on unseen data by testing on a few instances",
                    "url": "https://consensus.app/papers/details/3168932135f45a7ea13aeea824cc75d8/?utm_source=claude_desktop",
                    "authors": "Lorenzo Pacchiardi et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which routine shows within a day what a silent change broke, and keeps the yearly bill low?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-99",
            "claim": "A provider can serve a changed model under the same name, and a cheap statistical test on a few outputs can detect even a small change",
            "grade": "moderate",
            "boundary": "Log-probability tracking detected one step of fine-tuning at about a thousandth of the cost of earlier audits, 2025 APIs. A rank-based test caught quantized, fine-tuned and substituted models, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Log Probability Tracking of LLM APIs",
                    "url": "https://consensus.app/papers/details/012cd0805e6e5eea89d287022d40d9be/?utm_source=claude_desktop",
                    "authors": "Timothée Chauvin et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Auditing Black-Box LLM APIs with a Rank-Based Uniformity Test",
                    "url": "https://consensus.app/papers/details/89ecc3ccd5d350ee826e6f76b3ae3f95/?utm_source=claude_desktop",
                    "authors": "Xiaoyuan Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which rule would let readers see how much the largest team's place owes to many tries?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-60",
            "claim": "Undisclosed private testing and selective disclosure biased Chatbot Arena scores toward a few providers",
            "grade": "moderate",
            "boundary": "One provider tested 27 private variants before the Llama 4 release, and extra arena data gave up to 112 percent relative gains on the arena distribution, 2025. One large audit",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "The Leaderboard Illusion",
                    "url": "https://consensus.app/papers/details/ba61da35437152bcac29c99af5194e09/?utm_source=claude_desktop",
                    "authors": "Shivalika Singh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which rule would stop the pointless moves?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-55",
            "claim": "A ranked table from a small prompt set is less certain than it looks: under a cluster bootstrap only the bottom of an eight-model table held, the top two kept their rank in 68 percent of replicates, and the middle four in 27 to 48 percent",
            "grade": "moderate",
            "boundary": "Eight open models, 2026. Nominal differences among the top anatomy models did not survive multiplicity control, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "How Reproducible Are Evaluation Conclusions? A Self-Audit of LLM-Inferred Prompt Structure",
                    "url": "https://consensus.app/papers/details/f267293bad5e56efa6108f84704cdcfc/?utm_source=claude_desktop",
                    "authors": "Dipankar Sarkar",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "Consistency over accuracy: run-to-run stability of contemporary large language models on Turkish curriculum-aligned theoretical anatomy multiple-choice questions",
                    "url": "https://consensus.app/papers/details/5a71bd59ed905e14b592f62048ab7700/?utm_source=claude_desktop",
                    "authors": "Ömer Alperen Gürses et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which run would show fairly whether version 2 is worse than version 1?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-91",
            "claim": "A benchmark built only from text published after the training cutoff shows little memorization compared with older benchmarks",
            "grade": "moderate",
            "boundary": "LatestEval reading comprehension, 2023. LiveBench with monthly updates, where top 2024 models scored below 70 percent",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "LatestEval: Addressing Data Contamination in Language Model Evaluation through Dynamic and Time-Sensitive Test Construction",
                    "url": "https://consensus.app/papers/details/cf102b25c4ad5c43b051216445548b6f/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                },
                {
                    "n": 140,
                    "title": "LiveBench: A Challenging, Contamination-Limited LLM Benchmark",
                    "url": "https://consensus.app/papers/details/7df4b3e717c55c0d88652602458ed098/?utm_source=claude_desktop",
                    "authors": "Colin White et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which score do you need to tell whether the new prompt caused the drop?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-54",
            "claim": "Hosted models change behavior over weeks without a public changelog, so a score measured once goes stale",
            "grade": "strong",
            "boundary": "Three model families over ten weekly waves in 2026: one stable, one improving, one degrading. All five 2026 version contrasts shifted judge severity. PaLM 2, Claude 2, GPT-3.5 and GPT-4 essay scores fluctuated over time in 2024. GPT-4 fell from 84 to 51 percent on one task between March and June 2023",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Human-anchored longitudinal comparison of generative AI with a bias-calibrated LLM-as-judge",
                    "url": "https://consensus.app/papers/details/f6c4e41e5ee9597aa9bfdc0ef5666eba/?utm_source=claude_desktop",
                    "authors": "Thomas Wiese",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "LLM Judges as Raters: A Pre-Registered Audit of Severity, Halo, Reliability, and Version Instability in LLM Essay Scoring on Public Corpora",
                    "url": "https://consensus.app/papers/details/04ffa2d9b9645b2d9e6697df4c214985/?utm_source=claude_desktop",
                    "authors": "Veerendra Kumar Sunkavalli",
                    "year": 2026
                },
                {
                    "n": 99,
                    "title": "Large language models and automated essay scoring of English language learner writing: Insights into validity and reliability",
                    "url": "https://consensus.app/papers/details/ae77df0fa62d5ed7ab17ae8d9a109c68/?utm_source=claude_desktop",
                    "authors": "Austin Pack et al.",
                    "year": 2024
                },
                {
                    "n": 145,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which scorer should pick the translated functions that need a second look?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-15",
            "claim": "For code translation and generation, judges that output a score directly correlate with human scores far better than lexical metrics: Pearson 81.32 against 34.23 for ChrF++ on code translation",
            "grade": "moderate",
            "boundary": "Seven judge methods on three 2024 software engineering datasets. Lexical answer matching correlated poorly with humans across 36 models and 15 tasks, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Can LLMs Replace Human Evaluators? An Empirical Study of LLM-as-a-Judge in Software Engineering",
                    "url": "https://consensus.app/papers/details/aff14473825a5b14a5320d5a44fbe6a8/?utm_source=claude_desktop",
                    "authors": "Rui-Qi Wang et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "BERT-as-a-Judge: A Robust Alternative to Lexical Methods for Efficient Reference-Based LLM Evaluation",
                    "url": "https://consensus.app/papers/details/c9974471bb5358bcb3f48ffdeced4894/?utm_source=claude_desktop",
                    "authors": "Hippolyte Gisserot-Boukhlef et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which set-up should run every night?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-14",
            "claim": "A cheaper mid-tier judge with the right debiasing can match a frontier judge: debiased Gemini 2.5 Flash reached 71.0 percent agreement against 69.5 percent for Claude Sonnet 4, at about one fifteenth of the cost",
            "grade": "moderate",
            "boundary": "One 2026 study of nine debiasing strategies, five judges and three benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines",
                    "url": "https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop",
                    "authors": "Sadman Kabir Soumik",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-47",
            "claim": "Several judges voting cancel out the bias of each judge",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Majority voting and juries were proposed as mitigations and measured short in three independent studies",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "Human evaluators vs. LLM-as-a-Judge: toward scalable evaluation of GenAI in global health.",
                    "url": "https://consensus.app/papers/details/407473c8f5a955ea87a21aa4690d157a/?utm_source=claude_desktop",
                    "authors": "G. Williams et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which setting should you check first to explain the 9 changed labels?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-50",
            "claim": "Single-shot safety evaluations misjudge borderline prompts: 18 to 28 percent of harmful prompts flipped between refusal and compliance across seeds and temperatures",
            "grade": "moderate",
            "boundary": "Llama 3.1 8B, Qwen 2.5 7B, Qwen 3 8B and Gemma 3 12B on 876 prompts, 2025. A 2026 safety harness that left the grader temperature unset ran at the provider default of 1.0 and flipped borderline items in up to about half of 20 runs. Models with similar shallow safety scores showed very different failure rates under repeated sampling, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The Instability of Safety: How Random Seeds and Temperature Expose Inconsistent LLM Refusal Behavior",
                    "url": "https://consensus.app/papers/details/c15250454561510683a4bde4f2acc315/?utm_source=claude_desktop",
                    "authors": "E. Larsen",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "Necessary but Not Sufficient: Temperature Control and Reproducibility in LLM-as-Judge Safety Evaluations",
                    "url": "https://consensus.app/papers/details/31a3f6894b07585aacd5ffa8821bdd92/?utm_source=claude_desktop",
                    "authors": "H. Tamba",
                    "year": 2026
                },
                {
                    "n": 204,
                    "title": "Evaluating LLM Safety Under Repeated Inference via Accelerated Prompt Stress Testing",
                    "url": "https://consensus.app/papers/details/82097c55bbf05972b26195aaa5842286/?utm_source=claude_desktop",
                    "authors": "Keita Broadwater",
                    "year": 2026
                }
            ]
        }
    ],
    "Which skill does your patient chat need that the exam never tests?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-56",
            "claim": "Common LLM benchmarks often fail construct validity: what they measure, the tasks they use and how they score undermine the claims made from them",
            "grade": "strong",
            "boundary": "A 29-reviewer systematic review of 445 benchmarks, 2025. A review of 23 benchmarks, 2024. Medical licensing-exam benchmarks against real clinical data, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Measuring what Matters: Construct Validity in Large Language Model Benchmarks",
                    "url": "https://consensus.app/papers/details/d7dbaf94502a5e71b401b42d7a661e1b/?utm_source=claude_desktop",
                    "authors": "Andrew M. Bean et al.",
                    "year": 2025
                },
                {
                    "n": 73,
                    "title": "Inadequacies of Large Language Model Benchmarks in the Era of Generative Artificial Intelligence",
                    "url": "https://consensus.app/papers/details/e83c933600195b8c824f3f7d692c090a/?utm_source=claude_desktop",
                    "authors": "Timothy R. McIntosh et al.",
                    "year": 2024
                },
                {
                    "n": 77,
                    "title": "Medical Large Language Model Benchmarks Should Prioritize Construct Validity",
                    "url": "https://consensus.app/papers/details/b3b322baf5cf5807bf697ce97deb733e/?utm_source=claude_desktop",
                    "authors": "A. Alaa et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which spending goes after the flaw that three upgrades didn't touch?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-14",
            "claim": "A cheaper mid-tier judge with the right debiasing can match a frontier judge: debiased Gemini 2.5 Flash reached 71.0 percent agreement against 69.5 percent for Claude Sonnet 4, at about one fifteenth of the cost",
            "grade": "moderate",
            "boundary": "One 2026 study of nine debiasing strategies, five judges and three benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines",
                    "url": "https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop",
                    "authors": "Sadman Kabir Soumik",
                    "year": 2026
                }
            ]
        }
    ],
    "Which statement about the models can you make without another run?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-49",
            "claim": "Single-run leaderboards are brittle: 10 of 12 benchmark slices inverted at least one pairwise rank against the three-run majority, and a second run removed about 83 percent of those inversions",
            "grade": "moderate",
            "boundary": "Eight 2025 frontier models on AI4Math, three runs each. Under greedy decoding, the best of ten reasoning strategies beat its nearest rival in only 77 percent of 30 runs, across 12 models in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Do Repetitions Matter? Strengthening Reliability in LLM Evaluations",
                    "url": "https://consensus.app/papers/details/fbec11e5a363568d8abb0f0d58b410ae/?utm_source=claude_desktop",
                    "authors": "Miguel Angel Alvarado Gonzalez et al.",
                    "year": 2025
                },
                {
                    "n": 62,
                    "title": "ReasonBENCH: Benchmarking the (In)Stability of LLM Reasoning",
                    "url": "https://consensus.app/papers/details/41fba91f0ab25d60a7224b668f3092e2/?utm_source=claude_desktop",
                    "authors": "Nearchos Potamitis et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which statement about X and Y do these results support?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-64",
            "claim": "Judge preferences are not transitive, so rankings against a single baseline model depend on which baseline is chosen, and round-robin comparison with a Bradley-Terry model repairs much of it",
            "grade": "moderate",
            "boundary": "AlpacaEval with 2025 judges. Spearman correlation with Chatbot Arena rose from 95.0 to 96.4 percent",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Investigating Non-Transitivity in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/b0ecce397ddf5cb487a154ea3076f821/?utm_source=claude_desktop",
                    "authors": "Yi Xu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which statement does this gym test support?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-77",
            "claim": "LLM-generated eval items are usually valid but easier than human-written ones, and they track method rankings on simple tasks better than on complex ones",
            "grade": "moderate",
            "boundary": "CondaQA and DROP variants, 2025. Intent classification held and named entity recognition did not, 2024. Synthetic retrieval test collections biased absolute scores more than relative comparisons, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "What Has Been Lost with Synthetic Evaluation?",
                    "url": "https://consensus.app/papers/details/9353e5db2f6e574ba7104d3f5746368f/?utm_source=claude_desktop",
                    "authors": "Alexander Gill et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "Efficacy of Synthetic Data as a Benchmark",
                    "url": "https://consensus.app/papers/details/609a16263386592f98189ae8b884b679/?utm_source=claude_desktop",
                    "authors": "Gaurav Maheshwari et al.",
                    "year": 2024
                },
                {
                    "n": 111,
                    "title": "Towards Understanding Bias in Synthetic Data for Evaluation",
                    "url": "https://consensus.app/papers/details/f3c33e2a0d9d59c68b17fff3aad809bf/?utm_source=claude_desktop",
                    "authors": "Hossein A. Rahmani et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-95",
            "claim": "A benchmark generated by an LLM is a neutral substitute for a human-curated one",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. LLM-generated benchmarks are documented as a cheap and growing alternative, and they favor their generator and run easier than human-written sets",
            "role": "distractor",
            "sources": [
                {
                    "n": 107,
                    "title": "When LLMs Benchmark Themselves: Deconstructing Self-Bias in Automated Evaluation",
                    "url": "https://consensus.app/papers/details/2e6ed777ed1656dc8b61c4a68a251334/?utm_source=claude_desktop",
                    "authors": "Wenda Xu et al.",
                    "year": 2025
                },
                {
                    "n": 110,
                    "title": "What Has Been Lost with Synthetic Evaluation?",
                    "url": "https://consensus.app/papers/details/9353e5db2f6e574ba7104d3f5746368f/?utm_source=claude_desktop",
                    "authors": "Alexander Gill et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which summary does the word-counting script prefer?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-109",
            "claim": "Published work rarely validates its LLM judges: fewer than 8 percent of papers that used one checked it against human judgment, while BLEU and ROUGE stayed the primary indicators",
            "grade": "moderate",
            "boundary": "3,334 NLG papers from four major NLP conferences, 2020 to 2025",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "What Are We Measuring in NLG? A Meta-Analysis of Evaluation Trends 2020-2025",
                    "url": "https://consensus.app/papers/details/6cb1c44594f852bfb162c04900ca6a8c/?utm_source=claude_desktop",
                    "authors": "Jing Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which switch gives up a real difference in score?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-34",
            "claim": "Many reported gaps between adjacent models are noise: 3 of 8 adjacent MMLU gaps were not significant after correction, and one fifth to three quarters of adjacent judge-leaderboard positions were indistinguishable",
            "grade": "moderate",
            "boundary": "Nine models on MMLU, 2026. Four frontier judges, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "evalci: A Python Library for Statistically Rigorous Comparison of Language Model Evaluations",
                    "url": "https://consensus.app/papers/details/8317fcca74f455baa76b796b82f8cc79/?utm_source=claude_desktop",
                    "authors": "Shreyas K. Chandrahas",
                    "year": 2026
                },
                {
                    "n": 34,
                    "title": "Pinned and Still Unstable: Within-Judge Verdict Variance and the Noise Floor of LLM-as-Judge Leaderboards",
                    "url": "https://consensus.app/papers/details/9a59a9acb80259159e187ecf162f4f7c/?utm_source=claude_desktop",
                    "authors": "Krishna Chytanya Ayyagari",
                    "year": 2026
                }
            ]
        }
    ],
    "Which tasks has the model solved every time so far?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-24",
            "claim": "A single-run pass rate overstates how often a model succeeds without retries, by up to 17.8 points, and the gap can reverse rankings between close models",
            "grade": "moderate",
            "boundary": "16 models from five providers, 100 LeetCode-style problems, five runs each, 2026. Single-trial accuracy masked volatility across 11 LLMs in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Accuracy, Stability, and Repeated-Run Reliability of Large Language Models on Deterministic Programming Tasks",
                    "url": "https://consensus.app/papers/details/4faacde7ef985f4da84fbe09022e5687/?utm_source=claude_desktop",
                    "authors": "Yong-Xin Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "Consistency over accuracy: run-to-run stability of contemporary large language models on Turkish curriculum-aligned theoretical anatomy multiple-choice questions",
                    "url": "https://consensus.app/papers/details/5a71bd59ed905e14b592f62048ab7700/?utm_source=claude_desktop",
                    "authors": "Ömer Alperen Gürses et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test could prove your colleague wrong?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-82",
            "claim": "Judges anchor on surface features and rubric wording rather than on the substance of the answer",
            "grade": "moderate",
            "boundary": "Judge scores were partly predictable from the rubric text alone, and judges often failed to update when the answer was reversed, 2026. Sharing a rubric structure restored 62 percent of judge agreement, 2026. Six LLMs confused linguistic form with reliability, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Judging LLM-as-a-Judge: Concerning Rubric Artifacts in LLM-based Automated Text Generation Evaluation",
                    "url": "https://consensus.app/papers/details/4c07c2f8bebb57be86e5682894f65be2/?utm_source=claude_desktop",
                    "authors": "Anshul Bagaria et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "The simulation of judgment in LLMs",
                    "url": "https://consensus.app/papers/details/2561d680099a5bd395aab8bc2ddadea1/?utm_source=claude_desktop",
                    "authors": "Edoardo Loru et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-83",
            "claim": "A judge's written critique shows that its score rests on the substance of the answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. It is documented as the assumption of rubric-based judging, and 2026 judges wrote sophisticated critiques while their scores followed surface heuristics",
            "role": "distractor",
            "sources": [
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "Judging LLM-as-a-Judge: Concerning Rubric Artifacts in LLM-based Automated Text Generation Evaluation",
                    "url": "https://consensus.app/papers/details/4c07c2f8bebb57be86e5682894f65be2/?utm_source=claude_desktop",
                    "authors": "Anshul Bagaria et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test could show that the line lifts the nurses' grades too?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-84",
            "claim": "Judges are swayed by cues irrelevant to quality, such as fake references and authority markers, and so are human judges",
            "grade": "moderate",
            "boundary": "Thousands of evaluations of 2024 human and LLM judges on authority, beauty, gender and misinformation perturbations. 12 bias types persisted in advanced 2024 judges on specific tasks",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Humans or LLMs as the Judge? A Study on Judgement Bias",
                    "url": "https://consensus.app/papers/details/895f5340200d5175a307728c357ea381/?utm_source=claude_desktop",
                    "authors": "Guiming Hardy Chen et al.",
                    "year": 2024
                },
                {
                    "n": 124,
                    "title": "Justice or Prejudice? Quantifying Biases in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/91f4427dc72a599689a1fc8e396da088/?utm_source=claude_desktop",
                    "authors": "Jia-Yi Ye et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-47",
            "claim": "Several judges voting cancel out the bias of each judge",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Majority voting and juries were proposed as mitigations and measured short in three independent studies",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations",
                    "url": "https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop",
                    "authors": "Suryaansh Jain et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges",
                    "url": "https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop",
                    "authors": "Chen-Yu Zhou",
                    "year": 2026
                },
                {
                    "n": 18,
                    "title": "Human evaluators vs. LLM-as-a-Judge: toward scalable evaluation of GenAI in global health.",
                    "url": "https://consensus.app/papers/details/407473c8f5a955ea87a21aa4690d157a/?utm_source=claude_desktop",
                    "authors": "G. Williams et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test should you run on your last evening of model testing?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-49",
            "claim": "Single-run leaderboards are brittle: 10 of 12 benchmark slices inverted at least one pairwise rank against the three-run majority, and a second run removed about 83 percent of those inversions",
            "grade": "moderate",
            "boundary": "Eight 2025 frontier models on AI4Math, three runs each. Under greedy decoding, the best of ten reasoning strategies beat its nearest rival in only 77 percent of 30 runs, across 12 models in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Do Repetitions Matter? Strengthening Reliability in LLM Evaluations",
                    "url": "https://consensus.app/papers/details/fbec11e5a363568d8abb0f0d58b410ae/?utm_source=claude_desktop",
                    "authors": "Miguel Angel Alvarado Gonzalez et al.",
                    "year": 2025
                },
                {
                    "n": 62,
                    "title": "ReasonBENCH: Benchmarking the (In)Stability of LLM Reasoning",
                    "url": "https://consensus.app/papers/details/41fba91f0ab25d60a7224b668f3092e2/?utm_source=claude_desktop",
                    "authors": "Nearchos Potamitis et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which test would have caught the wrong travel date?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-39",
            "claim": "Tests in open-source LLM agent applications are mostly narrow unit tests with heavy mocking and shallow assertions",
            "grade": "moderate",
            "boundary": "2,572 test methods from 240 modules plus 10 practitioner interviews, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Tangent: An Empirical Study of Testing Practices for LLM-Based Agent Applications",
                    "url": "https://consensus.app/papers/details/97d16ac9c16a5a6e90a25b52d9333804/?utm_source=claude_desktop",
                    "authors": "Rangeet Pan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test would show whether the switch breaks work your team does today?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-98",
            "claim": "A model upgrade can regress specific behaviors that an overall score does not show, so the application's own eval suite has to run again on every model change",
            "grade": "strong",
            "boundary": "Targeted tests by risk category found regressions that overall metrics missed across several 2026 versions. GPT-4o regressed up to 50 percent on missing imports against GPT-3.5-turbo, 2025. A silent API update regressed toxicity-detection prompts, 2023. Successive GPT upgrades broke an enterprise search application, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Test Before You Deploy: Governing Updates in the LLM Supply Chain",
                    "url": "https://consensus.app/papers/details/968c56aa95fe5fe3aa543247265cf0a3/?utm_source=claude_desktop",
                    "authors": "Mohd Sameen Chishti et al.",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "ReCatcher: Towards LLMs Regression Testing for Code Generation",
                    "url": "https://consensus.app/papers/details/bc58cc57cc745ddc92ee18e3b5333205/?utm_source=claude_desktop",
                    "authors": "Altaf Allah Abbassi et al.",
                    "year": 2025
                },
                {
                    "n": 143,
                    "title": "(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs",
                    "url": "https://consensus.app/papers/details/cd839e2b82a95cd9acd5b958863bf6cd/?utm_source=claude_desktop",
                    "authors": "Wanqing Ma et al.",
                    "year": 2023
                },
                {
                    "n": 147,
                    "title": "Prompt Migration: Stabilizing GenAI Applications with Evolving Large Language Models",
                    "url": "https://consensus.app/papers/details/9ea4c17603f4547aa923fc9a8a46f2d7/?utm_source=claude_desktop",
                    "authors": "Shivani Tripathi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which text about Ana's sum could still be in the data without your search finding it?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-29",
            "claim": "String-matching decontamination misses paraphrased and translated test items, and a 13B model trained on rephrased test data matched GPT-4",
            "grade": "strong",
            "boundary": "n-gram decontamination failed on MMLU, GSM8K and HumanEval, 2023. Translated test sets evaded overlap detection, 2024. GPT-2 models pre-trained from scratch showed n-gram definitions are inadequate, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Data Contamination Can Cross Language Barriers",
                    "url": "https://consensus.app/papers/details/120e53f4a94a5a0eab70d2a99a628c1d/?utm_source=claude_desktop",
                    "authors": "Feng Yao et al.",
                    "year": 2024
                },
                {
                    "n": 48,
                    "title": "Investigating Data Contamination for Pre-training Language Models",
                    "url": "https://consensus.app/papers/details/d2d323ab65e851cc8096fde8c386a119/?utm_source=claude_desktop",
                    "authors": "Minhao Jiang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which two graders would this rule fail to tell apart?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-19",
            "claim": "Lower judge temperature buys consistency rather than accuracy: sampled judging aligned better with humans than greedy judging, and higher temperature exposed uncertainty that greedy decoding hid",
            "grade": "moderate",
            "boundary": "2025 open models on BIGGENBench and EvalBiasBench. A 2026 study across judge models, prompting strategies and evaluation paradigms",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "An Empirical Study of LLM-as-a-Judge: How Design Choices Impact Evaluation Reliability",
                    "url": "https://consensus.app/papers/details/d4a91c8e14c954cd8e02c17b50c825d3/?utm_source=claude_desktop",
                    "authors": "Yusuke Yamauchi et al.",
                    "year": 2025
                },
                {
                    "n": 26,
                    "title": "The Necessity of Setting Temperature in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/135e029ec244523a828b2e1164a07e5a/?utm_source=claude_desktop",
                    "authors": "Lujun Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which vendor gives better evidence that its detector notices training?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-87",
            "claim": "Reported successes of membership inference on LLMs mostly come from a distribution shift between the member and non-member sets, not from memorization",
            "grade": "strong",
            "boundary": "Six post-hoc datasets separated by a model-less classifier, 2024. Temporal splits gave apparent success in 2024. Shifts between seen and unseen sets broke detection, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "SoK: Membership Inference Attacks on LLMs are Rushing Nowhere (and How to Fix It)",
                    "url": "https://consensus.app/papers/details/7353bc0907dc51d69befb3669f2a556f/?utm_source=claude_desktop",
                    "authors": "Matthieu Meeus et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Do Membership Inference Attacks Work on Large Language Models?",
                    "url": "https://consensus.app/papers/details/9f9e2785fab85fe2a2c28ecb06b319d0/?utm_source=claude_desktop",
                    "authors": "Michael Duan et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Does Data Contamination Detection Work (Well) for LLMs? A Survey and Evaluation on Detection Assumptions",
                    "url": "https://consensus.app/papers/details/4febf41d1cff5c19a7f41361a1a175f2/?utm_source=claude_desktop",
                    "authors": "Yujuan Fu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which vendors does the detector rule favour in the long run?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-117",
            "claim": "Contamination detectors disagree with each other, miss contamination added during instruction tuning, and can be evaded on purpose while scores stay inflated",
            "grade": "moderate",
            "boundary": "Five detection approaches against four state-of-the-art LLMs on eight datasets, 2024. A simple deliberate contamination method evaded every current detector, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "Towards Data Contamination Detection for Modern Large Language Models: Limitations, Inconsistencies, and Oracle Challenges",
                    "url": "https://consensus.app/papers/details/997027ee2beb5b028851b335ce445e58/?utm_source=claude_desktop",
                    "authors": "Vinay Samuel et al.",
                    "year": 2024
                },
                {
                    "n": 184,
                    "title": "Evading Data Contamination Detection for Language Models is (too) Easy",
                    "url": "https://consensus.app/papers/details/f9b6ce81126456fba189eaa53ddbfc6e/?utm_source=claude_desktop",
                    "authors": "Jasper Dekoninck et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which version's test score would you expect the mistake to lift more?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-28",
            "claim": "Larger models gain more from contamination: inflation was 2.5 times larger for an 8B model than for a 1B model, up to 30 BLEU points",
            "grade": "moderate",
            "boundary": "Controlled contamination in machine translation, 2025. Larger models also gained more on contaminated sets in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Overestimation in LLM Evaluation: A Controlled Large-Scale Study on Data Contamination's Impact on Machine Translation",
                    "url": "https://consensus.app/papers/details/44ddaad399bc5a1f902d6664ba4e02cd/?utm_source=claude_desktop",
                    "authors": "Muhammed Yusuf Kocyigit et al.",
                    "year": 2025
                },
                {
                    "n": 40,
                    "title": "An Open-Source Data Contamination Report for Large Language Models",
                    "url": "https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which way to get steady verdicts could you still use after the switch?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-23",
            "claim": "A temperature-zero judge pinned to one model version still flips verdicts, on about 5 percent of items on average and about 40 percent of close-call items",
            "grade": "moderate",
            "boundary": "Four frontier judges on Arena-Hard, AlpacaEval 2 and MT-Bench, 2026. One or two of 7 borderline safety items stayed non-reproducible under forced greedy decoding, and Claude Opus 4.7 and 4.8 no longer accept a temperature setting",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Pinned and Still Unstable: Within-Judge Verdict Variance and the Noise Floor of LLM-as-Judge Leaderboards",
                    "url": "https://consensus.app/papers/details/9a59a9acb80259159e187ecf162f4f7c/?utm_source=claude_desktop",
                    "authors": "Krishna Chytanya Ayyagari",
                    "year": 2026
                },
                {
                    "n": 33,
                    "title": "Necessary but Not Sufficient: Temperature Control and Reproducibility in LLM-as-Judge Safety Evaluations",
                    "url": "https://consensus.app/papers/details/31a3f6894b07585aacd5ffa8821bdd92/?utm_source=claude_desktop",
                    "authors": "H. Tamba",
                    "year": 2026
                }
            ]
        }
    ],
    "Which weekly habit could put your tax questions into someone else's future model?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-116",
            "claim": "Benchmark data also leaks indirectly: through prompts sent to closed APIs, through synthetic training data, and through model selection on the test set",
            "grade": "moderate",
            "boundary": "255 papers exposed GPT-3.5 and GPT-4 to about 4.7 million samples from 263 benchmarks in their first year, 2024. Three leakage routes for code generation test sets, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 181,
                    "title": "Leak, Cheat, Repeat: Data Contamination and Evaluation Malpractices in Closed-Source LLMs",
                    "url": "https://consensus.app/papers/details/64cb28cf7c235e738b344290cbf0e50a/?utm_source=claude_desktop",
                    "authors": "Simone Balloccu et al.",
                    "year": 2024
                },
                {
                    "n": 182,
                    "title": "On Leakage of Code Generation Evaluation Datasets",
                    "url": "https://consensus.app/papers/details/4fd1623e6cd65b67a31794e57b699276/?utm_source=claude_desktop",
                    "authors": "A. Matton et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which words are the strongest sign that the model has read Priya's question?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-118",
            "claim": "Under simulated leakage, n-gram accuracy on a model's own continuations detects leaked benchmark items better than the other detection methods tested",
            "grade": "moderate",
            "boundary": "Continual pretraining with simulated leakage, 2025. Perplexity and n-gram accuracy across 31 LLMs on math benchmarks found test-set misuse, 2024. Repeated exposure is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 185,
                    "title": "Simulating Training Data Leakage in Multiple-Choice Benchmarks for LLM Evaluation",
                    "url": "https://consensus.app/papers/details/4380dd24288f5c9fa3f16fb6b0a6930f/?utm_source=claude_desktop",
                    "authors": "Naila Shafirni Hidayat et al.",
                    "year": 2025
                },
                {
                    "n": 186,
                    "title": "Benchmarking Benchmark Leakage in Large Language Models",
                    "url": "https://consensus.app/papers/details/947b1796048b51f8bd56cb76085da613/?utm_source=claude_desktop",
                    "authors": "Rui-Jie Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which wrong labels are still there after three years?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-127",
            "claim": "Disagreement among several models with a human label is a cheap way to find annotation errors: the lowest-agreement 6.5 percent of annotations held about 80 percent of the errors",
            "grade": "moderate",
            "boundary": "Four local 2026 LLMs on 4,550 clinical annotations. Adjudicators often sided with GPT-5 Mini and Gemini 2.5 Flash over original benchmark labels, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 197,
                    "title": "Multi-LLM Disagreement as a Scalable Detector of Human Annotation Errors in Structured Data from Clinical Free-Text",
                    "url": "https://consensus.app/papers/details/0c2acc56fa9f524992f6edfbdabb1728/?utm_source=claude_desktop",
                    "authors": "S. Wittlinger et al.",
                    "year": 2026
                },
                {
                    "n": 198,
                    "title": "Do Benchmarks Underestimate LLM Performance? Evaluating Hallucination Detection With LLM-First Human-Adjudicated Assessment",
                    "url": "https://consensus.app/papers/details/4ff05e32d7c4584c997f5321149de4bb/?utm_source=claude_desktop",
                    "authors": "Ismail Atasoy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Who can end the split over competitors' products?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-124",
            "claim": "Most disagreement between people labeling LLM outputs comes from an underspecified task or from response style, not from random noise",
            "grade": "moderate",
            "boundary": "A ten-category taxonomy of diverging preferences, 2024. Repeated RLHF annotation under different task formats and annotators, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 193,
                    "title": "Diverging Preferences: When do Annotators Disagree and do Models Know?",
                    "url": "https://consensus.app/papers/details/68e0c9d97afa5584b81147d2ef6356ce/?utm_source=claude_desktop",
                    "authors": "Michael J.Q. Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 194,
                    "title": "Sources of Disagreement in Data for LLM Instruction Tuning",
                    "url": "https://consensus.app/papers/details/0feca2ef523253baa8fcf31de5af3115/?utm_source=claude_desktop",
                    "authors": "Russel Dsouza et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Who gains from this recheck rule over many contracts?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-80",
            "claim": "Single-trial judging is too noisy for a decision: pairwise verdicts flipped on 13.6 percent of identical trials, and about 11 trials were needed for a majority to recover the stable verdict",
            "grade": "moderate",
            "boundary": "GPT-4o-mini and GPT-4.1-mini on 29 tasks with 50 trials each, 2026. Deterministic decoding reduced the flips without ending them. Single-shot judgments on single-turn and multi-turn benchmarks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The Coin Flip Judge? Reliability and Bias in LLM-as-a-Judge Evaluation",
                    "url": "https://consensus.app/papers/details/88dc4cd88c44598a90a595dd43372d92/?utm_source=claude_desktop",
                    "authors": "A. Yagubyan",
                    "year": 2026
                },
                {
                    "n": 119,
                    "title": "Can You Trust LLM Judgments? Reliability of LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/90dd96c975d957378fb39d9c263c243c/?utm_source=claude_desktop",
                    "authors": "Kayla Schroeder et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Whose public math score gives the most wrong picture of its skill?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-27",
            "claim": "Contamination does not inflate every benchmark equally: accuracy rose up to 14 percent on contaminated C-Eval and barely moved on contaminated MMLU",
            "grade": "moderate",
            "boundary": "15 models, 2023. On a fresh GSM8K-style set, several families dropped up to 8 percent while frontier models showed minimal overfitting, 2024. BERT models in 2022 memorized some contaminated data without exploiting it",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "An Open-Source Data Contamination Report for Large Language Models",
                    "url": "https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                },
                {
                    "n": 41,
                    "title": "A Careful Examination of Large Language Model Performance on Grade School Arithmetic",
                    "url": "https://consensus.app/papers/details/abd244de0b8c575ca6bdcd40e88cce60/?utm_source=claude_desktop",
                    "authors": "Hugh Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 203,
                    "title": "Data Contamination: From Memorization to Exploitation",
                    "url": "https://consensus.app/papers/details/28322294e4ca50328f416aa758986d12/?utm_source=claude_desktop",
                    "authors": "Inbal Magar et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Whose published score is more likely to make its model look too good?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-60",
            "claim": "Undisclosed private testing and selective disclosure biased Chatbot Arena scores toward a few providers",
            "grade": "moderate",
            "boundary": "One provider tested 27 private variants before the Llama 4 release, and extra arena data gave up to 112 percent relative gains on the arena distribution, 2025. One large audit",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "The Leaderboard Illusion",
                    "url": "https://consensus.app/papers/details/ba61da35437152bcac29c99af5194e09/?utm_source=claude_desktop",
                    "authors": "Shivalika Singh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Whose published score will probably be further above 70%?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-60",
            "claim": "Undisclosed private testing and selective disclosure biased Chatbot Arena scores toward a few providers",
            "grade": "moderate",
            "boundary": "One provider tested 27 private variants before the Llama 4 release, and extra arena data gave up to 112 percent relative gains on the arena distribution, 2025. One large audit",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "The Leaderboard Illusion",
                    "url": "https://consensus.app/papers/details/ba61da35437152bcac29c99af5194e09/?utm_source=claude_desktop",
                    "authors": "Shivalika Singh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why can't your colleague blame the whole 39 points on memory?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-31",
            "claim": "Evolving a coding benchmark into new problems cut 51 models' scores by 39.4 percent on average and reordered their rankings",
            "grade": "moderate",
            "boundary": "HumanEval-derived problems, 2024 models. It mixes contamination with overfitting to the problem style, so it does not isolate memorization",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Top Leaderboard Ranking = Top Coding Proficiency, Always? EvoEval: Evolving Coding Benchmarks via LLM",
                    "url": "https://consensus.app/papers/details/0d54ad2e55df5c7298ccda2523a54f36/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why did nobody notice the slide in legal answers?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-62",
            "claim": "Model rankings change across prompt slices, so one averaged leaderboard hides which model is best for a kind of prompt",
            "grade": "moderate",
            "boundary": "Prompt-level leaderboards from Chatbot Arena data, 2025. LMArena slices, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Prompt-to-Leaderboard",
                    "url": "https://consensus.app/papers/details/3dfe61ed98095518baf1c6f2c3635031/?utm_source=claude_desktop",
                    "authors": "Evan Frick et al.",
                    "year": 2025
                },
                {
                    "n": 60,
                    "title": "Who Defines “Best”? Towards Interactive, User-Defined Evaluation of LLM Leaderboards",
                    "url": "https://consensus.app/papers/details/d890c5d4629f50018e9397c9f832a229/?utm_source=claude_desktop",
                    "authors": "Mi-Gyeong Jung et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did none of the 30-question checks warn you?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-112",
            "claim": "A prompt change that wins on a small validation sample can lose at full scale, so every prompt edit is a regression risk to test against the whole task suite",
            "grade": "moderate",
            "boundary": "A few-shot revision that looked better on a small sample cut full-scale F1 from 0.948 to 0.914, 2026. Generic prompt additions dropped Qwen 2.5 7B from 26 to 9 of 30 cases on a retrieval task, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "When Do LLMs Actually Help? Evaluating LLMs as Data Quality Annotators",
                    "url": "https://consensus.app/papers/details/be9824c9089953c49b2c4da100ccca5b/?utm_source=claude_desktop",
                    "authors": "Praphulla Shrestha",
                    "year": 2026
                },
                {
                    "n": 174,
                    "title": "When Generic Prompt Improvements Hurt: Evaluation-Driven Iteration for LLM Applications",
                    "url": "https://consensus.app/papers/details/becb9b34461b5910a4efcc8d7da76688/?utm_source=claude_desktop",
                    "authors": "Daniel Commey",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the 60 tests still pass after the switch?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-39",
            "claim": "Tests in open-source LLM agent applications are mostly narrow unit tests with heavy mocking and shallow assertions",
            "grade": "moderate",
            "boundary": "2,572 test methods from 240 modules plus 10 practitioner interviews, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Tangent: An Empirical Study of Testing Practices for LLM-Based Agent Applications",
                    "url": "https://consensus.app/papers/details/97d16ac9c16a5a6e90a25b52d9333804/?utm_source=claude_desktop",
                    "authors": "Rangeet Pan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the dashboard stay at 95?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-115",
            "claim": "With few samples per item, pass@k gives unstable model rankings, while average accuracy with an uncertainty interval converges faster",
            "grade": "moderate",
            "boundary": "AIME, HMMT and BrUMO with 2025 reasoning models. A stability-aware pass@k variant exposed instability that single scores hid, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 179,
                    "title": "Don't Pass@k: A Bayesian Framework for Large Language Model Evaluation",
                    "url": "https://consensus.app/papers/details/dc9361494ac157f6ae045f171a930e41/?utm_source=claude_desktop",
                    "authors": "Mohsen Hariri et al.",
                    "year": 2025
                },
                {
                    "n": 180,
                    "title": "Are Your LLMs Capable of Stable Reasoning?",
                    "url": "https://consensus.app/papers/details/a87cd1a88bf556a48c4a3f65def9d384/?utm_source=claude_desktop",
                    "authors": "Jun-Nan Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why did the first test pick the worse prompt?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-112",
            "claim": "A prompt change that wins on a small validation sample can lose at full scale, so every prompt edit is a regression risk to test against the whole task suite",
            "grade": "moderate",
            "boundary": "A few-shot revision that looked better on a small sample cut full-scale F1 from 0.948 to 0.914, 2026. Generic prompt additions dropped Qwen 2.5 7B from 26 to 9 of 30 cases on a retrieval task, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "When Do LLMs Actually Help? Evaluating LLMs as Data Quality Annotators",
                    "url": "https://consensus.app/papers/details/be9824c9089953c49b2c4da100ccca5b/?utm_source=claude_desktop",
                    "authors": "Praphulla Shrestha",
                    "year": 2026
                },
                {
                    "n": 174,
                    "title": "When Generic Prompt Improvements Hurt: Evaluation-Driven Iteration for LLM Applications",
                    "url": "https://consensus.app/papers/details/becb9b34461b5910a4efcc8d7da76688/?utm_source=claude_desktop",
                    "authors": "Daniel Commey",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the hidden-answer check miss what the maker admits?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-30",
            "claim": "Commercial models can reconstruct masked benchmark content: GPT-4 guessed a hidden wrong option on MMLU with 57 percent exact match",
            "grade": "moderate",
            "boundary": "ChatGPT 52 and GPT-4 57 percent, 2023. ChatGPT on HumanEval, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Investigating Data Contamination in Modern Benchmarks for Large Language Models",
                    "url": "https://consensus.app/papers/details/8f73aac1c373535191d6ae15668b2e34/?utm_source=claude_desktop",
                    "authors": "Chunyuan Deng et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Generalization or Memorization: Data Contamination and Trustworthy Evaluation for Large Language Models",
                    "url": "https://consensus.app/papers/details/e131a57d752f5589b89789503ded63d9/?utm_source=claude_desktop",
                    "authors": "Yihong Dong et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why did the repeats fail to reveal the problem with the order?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-81",
            "claim": "A judge's run-to-run consistency says little about its accuracy: the most deterministic of six frontier judges reached perfect consistency by repeating wrong verdicts, and agreed with ground truth 51 percent of the time",
            "grade": "moderate",
            "boundary": "Six frontier judges over four benchmarks, 2026. Two production judges combined test-retest reliability above 0.95 with severe position bias, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "All Verdicts are Not Equal: Rethinking LLM Judge Reliability",
                    "url": "https://consensus.app/papers/details/a71a5875ba6f57e68fdbb2706d432da5/?utm_source=claude_desktop",
                    "authors": "Vineet Kumar et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias",
                    "url": "https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop",
                    "authors": "Justin D. Norman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the small model give both math bots a 71?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-105",
            "claim": "A judge weaker than the models it grades masks real differences between them: the original Omni-Judge was wrong in 96.4 percent of its disagreements with GPT-5 mini",
            "grade": "moderate",
            "boundary": "Omni-MATH-2, 4,181 audited problems with expert annotation, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Benchmarks Saturate When The Model Gets Smarter Than The Judge",
                    "url": "https://consensus.app/papers/details/9a5d7c84bdaf5acf93c2fa58ec0a32f8/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the three models look equal on the chat questions?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-75",
            "claim": "An eval set curated from real user prompts and stratified across domains separates models better, and tracks human rankings more closely, than generic prompt sets",
            "grade": "moderate",
            "boundary": "Arena-Hard-Auto reached 98.6 percent correlation with human rankings and three times MT-Bench's separation, 2024. A 1,573-item stratified set beat Arena-Hard by 9 points of agreement, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "From Crowdsourced Data to High-Quality Benchmarks: Arena-Hard and BenchBuilder Pipeline",
                    "url": "https://consensus.app/papers/details/b2f2f3b98f795228a4bd0519b4de2efd/?utm_source=claude_desktop",
                    "authors": "Tian-Le Li et al.",
                    "year": 2024
                },
                {
                    "n": 93,
                    "title": "Constructing Domain-Specific Evaluation Sets for LLM-as-a-judge",
                    "url": "https://consensus.app/papers/details/c37a846ef837549e96f5353eeb170c2f/?utm_source=claude_desktop",
                    "authors": "R. Raju et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why did the two models look equal before?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-102",
            "claim": "Correcting a benchmark's label errors changes the measured scores and the gaps between models",
            "grade": "strong",
            "boundary": "Corrected FOLIO labels raised Gemma 4, Qwen3 and GPT-4o-mini by 11 to 23 points, 2026. Original MedCalc-Bench labels understated frontier accuracy by 16 to 23 points, 2025. Many apparent LLM mistakes on TRUE and SummEval were label errors, 2024. A code benchmark audit changed 9 percent of labels and doubled the best-to-worst spread, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Fixing FOLIO and MALLS: Verified Annotations and an LLM-assisted Framework to Focus Human Relabeling",
                    "url": "https://consensus.app/papers/details/fa3d13f667085efdafcc7fbc01e6017a/?utm_source=claude_desktop",
                    "authors": "Andrea Brunello et al.",
                    "year": 2026
                },
                {
                    "n": 155,
                    "title": "Scalable Stewardship of an LLM-Assisted Clinical Benchmark with Physician Oversight",
                    "url": "https://consensus.app/papers/details/b1ad3e122fba5a679d837c29c2d799b7/?utm_source=claude_desktop",
                    "authors": "Junze Ye et al.",
                    "year": 2025
                },
                {
                    "n": 156,
                    "title": "Are LLMs Better than Reported? Detecting Label Errors and Mitigating Their Effect on Model Performance",
                    "url": "https://consensus.app/papers/details/458fed414773569abfc077c97c26b282/?utm_source=claude_desktop",
                    "authors": "Omer Nahum et al.",
                    "year": 2024
                },
                {
                    "n": 157,
                    "title": "CodeAssay: A Multi-Metric Benchmark with Audited Ground Truth for LLM Code Generation",
                    "url": "https://consensus.app/papers/details/0aa43730a2a05eebb707fd41484342c7/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why didn't last year's training prevent this?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-69",
            "claim": "Fine-tuning a judge on preference data built to offset known biases makes it more robust to those biases",
            "grade": "moderate",
            "boundary": "Six bias types and 2024 judge models",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "OffsetBias: Leveraging Debiased Data for Tuning Evaluators",
                    "url": "https://consensus.app/papers/details/3cc4a1b904e65711aa7b0d26f7706004/?utm_source=claude_desktop",
                    "authors": "Junsoo Park et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why do those 57 matches suggest that the model has seen the test?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-30",
            "claim": "Commercial models can reconstruct masked benchmark content: GPT-4 guessed a hidden wrong option on MMLU with 57 percent exact match",
            "grade": "moderate",
            "boundary": "ChatGPT 52 and GPT-4 57 percent, 2023. ChatGPT on HumanEval, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Investigating Data Contamination in Modern Benchmarks for Large Language Models",
                    "url": "https://consensus.app/papers/details/8f73aac1c373535191d6ae15668b2e34/?utm_source=claude_desktop",
                    "authors": "Chunyuan Deng et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Generalization or Memorization: Data Contamination and Trustworthy Evaluation for Large Language Models",
                    "url": "https://consensus.app/papers/details/e131a57d752f5589b89789503ded63d9/?utm_source=claude_desktop",
                    "authors": "Yihong Dong et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why does a score of 85% on these history questions prove less for a model trained in 2026 than for one trained in 2021?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-26",
            "claim": "Benchmark contamination is widespread in popular models and grows over time",
            "grade": "strong",
            "boundary": "1 to 45 percent contamination across six QA benchmarks for over 15 models, 2023. High contamination in Mistral, Llama, Yi and the top three Open LLM Leaderboard models, 2024. 8 to 18 percent of HumanEval found in RedPajama and StarCoder data. Test-set misuse across 31 LLMs on math benchmarks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "An Open-Source Data Contamination Report for Large Language Models",
                    "url": "https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop",
                    "authors": "Yucheng Li et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "ConStat: Performance-Based Contamination Detection in Large Language Models",
                    "url": "https://consensus.app/papers/details/715e553f959c555fb8bb3743aba66d3e/?utm_source=claude_desktop",
                    "authors": "Jasper Dekoninck et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Rethinking Benchmark and Contamination for Language Models with Rephrased Samples",
                    "url": "https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop",
                    "authors": "Shuo Yang et al.",
                    "year": 2023
                },
                {
                    "n": 186,
                    "title": "Benchmarking Benchmark Leakage in Large Language Models",
                    "url": "https://consensus.app/papers/details/947b1796048b51f8bd56cb76085da613/?utm_source=claude_desktop",
                    "authors": "Rui-Jie Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why does an unchanged filter score higher each year?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-104",
            "claim": "Noise and disagreement in human labels move benchmark estimates, and consensus-only labels overstate models where people disagree",
            "grade": "moderate",
            "boundary": "Label noise moved ChatGPT's estimated commonsense performance by more than 4 percent, 2024. Gemma 3 and Qwen 2.5 VL on high-disagreement content moderation items, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "A noise audit of human-labeled benchmarks for machine commonsense reasoning",
                    "url": "https://consensus.app/papers/details/16cbf4249f455fb8bd017b61b05a60f9/?utm_source=claude_desktop",
                    "authors": "M. Kejriwal et al.",
                    "year": 2024
                },
                {
                    "n": 160,
                    "title": "Rethinking Ground Truth: A Case Study on Human Label Variation in MLLM Benchmarking",
                    "url": "https://consensus.app/papers/details/95df1cada5415a2fa5d75ef0cccd9a42/?utm_source=claude_desktop",
                    "authors": "T. Ruiz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does the health bot's reply score 0?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-107",
            "claim": "Lexical metrics penalize paraphrases that keep the meaning, and an answer that scores high on them can still carry critical factual errors",
            "grade": "moderate",
            "boundary": "Synthetic clinical cases with targeted perturbations, 2025. Botanical question answering against expert ratings, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "Measuring the Quality of AI-Generated Clinical Notes: A Systematic Review and Experimental Benchmark of Evaluation Methods",
                    "url": "https://consensus.app/papers/details/1fc0bd65103650aba4fd99d542e68fcc/?utm_source=claude_desktop",
                    "authors": "Alexandra Dahlberg et al.",
                    "year": 2025
                },
                {
                    "n": 166,
                    "title": "Beyond BLEU: Ethical Risks of Misleading Evaluation in Domain-Specific QA with LLMs",
                    "url": "https://consensus.app/papers/details/be7d7e75829159af84d205820a0dc1d9/?utm_source=claude_desktop",
                    "authors": "Ayoub Nainia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does the old model no longer set off the cutoff alarm?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-90",
            "claim": "Models pass more of the problems released before their training cutoff than after it, but how the questions are built can create or remove that drop",
            "grade": "moderate",
            "boundary": "GPT models on Codeforces and Project Euler, 2023. LiveCodeBench problems from May 2023 to May 2024. An LLM rewrite of the same LiveCodeBench problems removed the post-cutoff pattern, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "Data Contamination Through the Lens of Time",
                    "url": "https://consensus.app/papers/details/41d28621074b5e9890d28420b7714124/?utm_source=claude_desktop",
                    "authors": "Manley Roberts et al.",
                    "year": 2023
                },
                {
                    "n": 137,
                    "title": "LiveCodeBench: Holistic and Contamination Free Evaluation of Large Language Models for Code",
                    "url": "https://consensus.app/papers/details/5b6cabcc2a3952e7aa63552eba206229/?utm_source=claude_desktop",
                    "authors": "Naman Jain et al.",
                    "year": 2024
                },
                {
                    "n": 138,
                    "title": "Test of Time: Rethinking Temporal Signal of Benchmark Contamination",
                    "url": "https://consensus.app/papers/details/16cba0afc3c55b7ea9f83f8c90dd6080/?utm_source=claude_desktop",
                    "authors": "Terry Jingchen Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does the share of right tries stay steadier?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-115",
            "claim": "With few samples per item, pass@k gives unstable model rankings, while average accuracy with an uncertainty interval converges faster",
            "grade": "moderate",
            "boundary": "AIME, HMMT and BrUMO with 2025 reasoning models. A stability-aware pass@k variant exposed instability that single scores hid, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 179,
                    "title": "Don't Pass@k: A Bayesian Framework for Large Language Model Evaluation",
                    "url": "https://consensus.app/papers/details/dc9361494ac157f6ae045f171a930e41/?utm_source=claude_desktop",
                    "authors": "Mohsen Hariri et al.",
                    "year": 2025
                },
                {
                    "n": 180,
                    "title": "Are Your LLMs Capable of Stable Reasoning?",
                    "url": "https://consensus.app/papers/details/a87cd1a88bf556a48c4a3f65def9d384/?utm_source=claude_desktop",
                    "authors": "Jun-Nan Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why does the vaccine reply score so high?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-107",
            "claim": "Lexical metrics penalize paraphrases that keep the meaning, and an answer that scores high on them can still carry critical factual errors",
            "grade": "moderate",
            "boundary": "Synthetic clinical cases with targeted perturbations, 2025. Botanical question answering against expert ratings, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "Measuring the Quality of AI-Generated Clinical Notes: A Systematic Review and Experimental Benchmark of Evaluation Methods",
                    "url": "https://consensus.app/papers/details/1fc0bd65103650aba4fd99d542e68fcc/?utm_source=claude_desktop",
                    "authors": "Alexandra Dahlberg et al.",
                    "year": 2025
                },
                {
                    "n": 166,
                    "title": "Beyond BLEU: Ethical Risks of Misleading Evaluation in Domain-Specific QA with LLMs",
                    "url": "https://consensus.app/papers/details/be7d7e75829159af84d205820a0dc1d9/?utm_source=claude_desktop",
                    "authors": "Ayoub Nainia et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-110",
            "claim": "A higher BLEU or ROUGE score means a better generated answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. These metrics are documented as the dominant quality indicators in NLG and clinical-note studies, and they penalize good paraphrases while missing factual errors",
            "role": "distractor",
            "sources": [
                {
                    "n": 169,
                    "title": "What Are We Measuring in NLG? A Meta-Analysis of Evaluation Trends 2020-2025",
                    "url": "https://consensus.app/papers/details/6cb1c44594f852bfb162c04900ca6a8c/?utm_source=claude_desktop",
                    "authors": "Jing Yang et al.",
                    "year": 2026
                },
                {
                    "n": 164,
                    "title": "Measuring the Quality of AI-Generated Clinical Notes: A Systematic Review and Experimental Benchmark of Evaluation Methods",
                    "url": "https://consensus.app/papers/details/1fc0bd65103650aba4fd99d542e68fcc/?utm_source=claude_desktop",
                    "authors": "Alexandra Dahlberg et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why doesn't this prove Oslo's claim?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-70",
            "claim": "LLM judges differ far more from each other in severity than trained human raters do",
            "grade": "strong",
            "boundary": "12 judges from 4 providers spread 15 to 33 percent of the score range against about 1 percent between trained humans, 2026. ChatGPT, Claude and Gemini agreed more with the instructor than with each other, 2026. Grok and GPT disagreed with each other, 2026. Nine judges reached a Krippendorff alpha of 0.042 with each other while each stayed self-consistent, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "LLM Judges as Raters: A Pre-Registered Audit of Severity, Halo, Reliability, and Version Instability in LLM Essay Scoring on Public Corpora",
                    "url": "https://consensus.app/papers/details/04ffa2d9b9645b2d9e6697df4c214985/?utm_source=claude_desktop",
                    "authors": "Veerendra Kumar Sunkavalli",
                    "year": 2026
                },
                {
                    "n": 100,
                    "title": "Evaluating large language models for rubric-based essay grading in an undergraduate biology course",
                    "url": "https://consensus.app/papers/details/cf838705ce45588aa079d14095a49bcb/?utm_source=claude_desktop",
                    "authors": "M. Naidu et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "Impacts of Histories and Models on LLM Grading: A Study in Advanced Software Engineering Courses",
                    "url": "https://consensus.app/papers/details/5a9d50d1aa565fb9a97510622eddb6ce/?utm_source=claude_desktop",
                    "authors": "Qi-Li Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "Evaluative Fingerprints: Stable and Systematic Differences in LLM Evaluator Behavior",
                    "url": "https://consensus.app/papers/details/24de3654ee66526ab9e1190a8b3ff8b7/?utm_source=claude_desktop",
                    "authors": "Wajid Nasser",
                    "year": 2026
                }
            ]
        }
    ],
    "Why don't these four maths scores prove your colleague right?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-57",
            "claim": "Established benchmarks saturate and lose their power to separate frontier models",
            "grade": "strong",
            "boundary": "16 models over 10 benchmarks, 2026. OpenAI, Anthropic and Google reasoning models across several years, 2025. Adding answer options or pairing questions reopened headroom on GPQA and MMLU variants, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Large Language Model Benchmarks: A Taxonomy of Capabilities, Scientific Quality Assessment, and Saturation Analysis",
                    "url": "https://consensus.app/papers/details/3ed6d0e521095b719ce14cf0fb7be273/?utm_source=claude_desktop",
                    "authors": "R. Gómez et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "The Ouroboros of Benchmarking: Reasoning Evaluation in an Era of Saturation",
                    "url": "https://consensus.app/papers/details/f377caa7814c5fd39d0818d978464793/?utm_source=claude_desktop",
                    "authors": "Ibrahim Ethem Deveci et al.",
                    "year": 2025
                },
                {
                    "n": 76,
                    "title": "Resurrecting saturated LLM benchmarks with adversarial encoding",
                    "url": "https://consensus.app/papers/details/814fcd7fb3f851a0a8a7a3b99e1b7b66/?utm_source=claude_desktop",
                    "authors": "Igor Ivanov et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why is that a weak reason to flag the question about France?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-86",
            "claim": "Black-box membership inference barely beats random guessing at telling whether a text was in an LLM's pretraining data",
            "grade": "strong",
            "boundary": "Pythia-style models from 160M to 12B on the Pile, 2024. A review of 50 detection papers with three case studies, 2024. State-of-the-art 2026 LLMs at an AUC of about 0.5",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Do Membership Inference Attacks Work on Large Language Models?",
                    "url": "https://consensus.app/papers/details/9f9e2785fab85fe2a2c28ecb06b319d0/?utm_source=claude_desktop",
                    "authors": "Michael Duan et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Does Data Contamination Detection Work (Well) for LLMs? A Survey and Evaluation on Detection Assumptions",
                    "url": "https://consensus.app/papers/details/4febf41d1cff5c19a7f41361a1a175f2/?utm_source=claude_desktop",
                    "authors": "Yujuan Fu et al.",
                    "year": 2024
                },
                {
                    "n": 130,
                    "title": "Detecting Data Contamination in Large Language Models",
                    "url": "https://consensus.app/papers/details/04fd177bd7e85ac6a4ec9cde0d41172b/?utm_source=claude_desktop",
                    "authors": "Juliusz Janicki et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is the average of the second set worth less?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-68",
            "claim": "Averaging a judge's scores over repeated identical queries improves its agreement with expert scores",
            "grade": "moderate",
            "boundary": "Gemma 3, Llama 4 Scout, Qwen3 and DeepSeek R1 on 2,780 papers, 2025. Majority voting over 20 runs improved but did not remove underscoring with gpt-4.1-nano, gpt-5-nano and gpt-oss-20b, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Can Small and Reasoning Large Language Models Score Journal Articles for Research Quality and Do Averaging and Few-shot Help?",
                    "url": "https://consensus.app/papers/details/a075753d22ae504183d3d78d59573f79/?utm_source=claude_desktop",
                    "authors": "Mike Thelwall et al.",
                    "year": 2025
                },
                {
                    "n": 21,
                    "title": "Towards Reliable LLM Grading Through Self-Consistency and Selective Human Review: Higher Accuracy, Less Work",
                    "url": "https://consensus.app/papers/details/8546878d94e45428a1cedbdcb4a5e32c/?utm_source=claude_desktop",
                    "authors": "Luke Korthals et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is the most common result the wrong thing to record for this prompt?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-50",
            "claim": "Single-shot safety evaluations misjudge borderline prompts: 18 to 28 percent of harmful prompts flipped between refusal and compliance across seeds and temperatures",
            "grade": "moderate",
            "boundary": "Llama 3.1 8B, Qwen 2.5 7B, Qwen 3 8B and Gemma 3 12B on 876 prompts, 2025. A 2026 safety harness that left the grader temperature unset ran at the provider default of 1.0 and flipped borderline items in up to about half of 20 runs. Models with similar shallow safety scores showed very different failure rates under repeated sampling, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The Instability of Safety: How Random Seeds and Temperature Expose Inconsistent LLM Refusal Behavior",
                    "url": "https://consensus.app/papers/details/c15250454561510683a4bde4f2acc315/?utm_source=claude_desktop",
                    "authors": "E. Larsen",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "Necessary but Not Sufficient: Temperature Control and Reproducibility in LLM-as-Judge Safety Evaluations",
                    "url": "https://consensus.app/papers/details/31a3f6894b07585aacd5ffa8821bdd92/?utm_source=claude_desktop",
                    "authors": "H. Tamba",
                    "year": 2026
                },
                {
                    "n": 204,
                    "title": "Evaluating LLM Safety Under Repeated Inference via Accelerated Prompt Stress Testing",
                    "url": "https://consensus.app/papers/details/82097c55bbf05972b26195aaa5842286/?utm_source=claude_desktop",
                    "authors": "Keita Broadwater",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is the statistics tool too sure of bot B?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-78",
            "claim": "Judge errors are correlated, so ten judges carried about as much information as 3.5 independent ones, and ignoring the shared errors made one system look significantly better in up to 28 percent of comparisons",
            "grade": "moderate",
            "boundary": "Ten open-weight and frontier judges, with stronger dependence among the frontier judges from different providers, 2026. Model-level agreement of 0.99 hid sample-level agreement of 0.72 across 32 models and three frontier judges, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Agreement Overstates Evidence: Error Dependence in LLM Judge Consensus",
                    "url": "https://consensus.app/papers/details/24a0af61d5335e4fabfbbd84e849edbb/?utm_source=claude_desktop",
                    "authors": "Elias Hossain et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Beyond the Illusion of Consensus: From Surface Heuristics to Knowledge-Grounded Evaluation in LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/78143974cfdd51dda32e30d5e38d56cc/?utm_source=claude_desktop",
                    "authors": "Ming-Yang Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why isn't the answer key enough for the small model?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-105",
            "claim": "A judge weaker than the models it grades masks real differences between them: the original Omni-Judge was wrong in 96.4 percent of its disagreements with GPT-5 mini",
            "grade": "moderate",
            "boundary": "Omni-MATH-2, 4,181 audited problems with expert annotation, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Benchmarks Saturate When The Model Gets Smarter Than The Judge",
                    "url": "https://consensus.app/papers/details/9a5d7c84bdaf5acf93c2fa58ec0a32f8/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why might the textbook exercises go better than the discount rule?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-93",
            "claim": "Models score significantly higher on code benchmark items whose solutions appear in open training corpora",
            "grade": "moderate",
            "boundary": "Surface and semantic matching of popular code benchmarks to open pretraining data, 2024 models. Pass rates tracked GitHub popularity of problems for GPT models, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Quantifying Contamination in Evaluating Code Generation Capabilities of Language Models",
                    "url": "https://consensus.app/papers/details/e23ab2cc065558cf900f109309378180/?utm_source=claude_desktop",
                    "authors": "Martin Riddell et al.",
                    "year": 2024
                },
                {
                    "n": 136,
                    "title": "Data Contamination Through the Lens of Time",
                    "url": "https://consensus.app/papers/details/41d28621074b5e9890d28420b7714124/?utm_source=claude_desktop",
                    "authors": "Manley Roberts et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Why won't the 5,000 questions settle which recipe is better?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-53",
            "claim": "Seed variance in benchmark scores is large enough that small differences between training choices are not meaningful, and item response theory did little to reduce it",
            "grade": "moderate",
            "boundary": "Llama-2-era open models and models pretrained from scratch, 2024. Repeated runs widened the prediction interval of a benchmark score, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Quantifying Variance in Evaluation Benchmarks",
                    "url": "https://consensus.app/papers/details/8bbb87eb98d0558ab65646d90eb20a1a/?utm_source=claude_desktop",
                    "authors": "Lovish Madaan et al.",
                    "year": 2024
                },
                {
                    "n": 64,
                    "title": "Towards Reproducible LLM Evaluation: Quantifying Uncertainty in LLM Benchmark Scores",
                    "url": "https://consensus.app/papers/details/905c6740e6065c158a56a3be42ab1220/?utm_source=claude_desktop",
                    "authors": "Robert E. Blackwell et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why won't the better 200 questions fix the prediction?": [
        {
            "area": "llm_evaluation",
            "claimId": "llm_evaluation-41",
            "claim": "Predicting a full benchmark score from a random subset plus a regression beats most careful subset-selection methods, and every method fails on a new model stronger than those it has seen",
            "grade": "moderate",
            "boundary": "11 methods across 19 benchmarks, 2025. Random reference instances did as well as advanced selection for OpenAI models up to January 2024, and every method did worse out of distribution",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "How Benchmark Prediction from Fewer Data Misses the Mark",
                    "url": "https://consensus.app/papers/details/69ee9ed2abdf56eb97000a69b7e6b759/?utm_source=claude_desktop",
                    "authors": "Guan-Hua Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 91,
                    "title": "100 instances is all you need: predicting the success of a new LLM on unseen data by testing on a few instances",
                    "url": "https://consensus.app/papers/details/3168932135f45a7ea13aeea824cc75d8/?utm_source=claude_desktop",
                    "authors": "Lorenzo Pacchiardi et al.",
                    "year": 2024
                }
            ]
        }
    ],
};
