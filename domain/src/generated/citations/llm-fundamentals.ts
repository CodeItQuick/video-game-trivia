// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: llm_fundamentals

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "About how much did the solved share grow?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-11",
            "claim": "Sampling many attempts and keeping one that passes the tests solves far more problems than one attempt: 28.8 percent with one sample, 70.2 percent with 100",
            "grade": "moderate",
            "boundary": "Codex on HumanEval, 2021. The cost is one model call and one test run per sample",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Evaluating Large Language Models Trained on Code",
                    "url": "https://consensus.app/papers/details/ca89a9f31e815caeaf4824ec82d77399/?utm_source=claude_desktop",
                    "authors": "Mark Chen et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "About what share of decode steps flipped in 2026 tests?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-62",
            "claim": "Serving nondeterminism flips only a small share of output tokens, mostly the ones whose top two candidates are close in probability",
            "grade": "moderate",
            "boundary": "Five open models in 2026: flips on 0.3 to 1.3 percent of decode steps, predicted by a low margin between the top two logits. Token probabilities between 0.1 and 0.9 varied most. Small flips can still cascade, see `-57`",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "MarginGate: Sparse Margin-Triggered Verification for Batch-Invariant LLM Inference",
                    "url": "https://consensus.app/papers/details/19e6a93c78cc50caa8d277bf177f77bb/?utm_source=claude_desktop",
                    "authors": "Kexin Chu et al.",
                    "year": 2026
                },
                {
                    "n": 67,
                    "title": "Beyond Reproducibility: Token Probabilities Expose Large Language Model Nondeterminism",
                    "url": "https://consensus.app/papers/details/7240b2eab9e955bd9449f7fe3d6ed007/?utm_source=claude_desktop",
                    "authors": "Tairan Fu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Compared with their real accuracy, what do they report?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-22",
            "claim": "When asked to state their confidence, models are usually overconfident",
            "grade": "strong",
            "boundary": "GPT-4 and LLaMA 2 Chat in 2023, 48 models including o1-preview, GPT-4o and Claude-3.5-Sonnet in 2025, and 12 models in clinical questions in 2025. Pass 3 found the training recipe moves it: preference tuning and binary-reward reinforcement learning raise it (`-51`, `-52`, `-56`), and extended reasoning at answer time lowers it (`-55`)",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs",
                    "url": "https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop",
                    "authors": "Miao Xiong et al.",
                    "year": 2023
                },
                {
                    "n": 26,
                    "title": "Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks",
                    "url": "https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop",
                    "authors": "Nariman Naderi et al.",
                    "year": 2025
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "For chat models in 2023, which tracked accuracy better?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-25",
            "claim": "For chat models tuned with human feedback, a confidence the model states in words is better calibrated than its token probabilities, often by half the calibration error",
            "grade": "moderate",
            "boundary": "ChatGPT, GPT-4 and Claude in 2023, on TriviaQA, SciQ and TruthfulQA. Better than token probabilities is not the same as well calibrated, see `-22`",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback",
                    "url": "https://consensus.app/papers/details/2291ace7a4c85663a0c794a75e4de0f2/?utm_source=claude_desktop",
                    "authors": "Katherine Tian et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "For RLHF chat models in 2023, which was better calibrated?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-25",
            "claim": "For chat models tuned with human feedback, a confidence the model states in words is better calibrated than its token probabilities, often by half the calibration error",
            "grade": "moderate",
            "boundary": "ChatGPT, GPT-4 and Claude in 2023, on TriviaQA, SciQ and TruthfulQA. Better than token probabilities is not the same as well calibrated, see `-22`",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback",
                    "url": "https://consensus.app/papers/details/2291ace7a4c85663a0c794a75e4de0f2/?utm_source=claude_desktop",
                    "authors": "Katherine Tian et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How accurate do people judge model answers to be?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-26",
            "claim": "People overestimate how accurate a model answer is, and longer explanations raise their confidence without raising accuracy",
            "grade": "moderate",
            "boundary": "Multiple-choice and short-answer questions, 2024. Explanations that reflected the model's internal confidence narrowed the gap",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "What large language models know and what people think they know",
                    "url": "https://consensus.app/papers/details/41b1e8be75465093bfe3a2625f4b1f21/?utm_source=claude_desktop",
                    "authors": "M. Steyvers et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How alike will the generated programs be?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-10",
            "claim": "At default settings, ChatGPT gave no two runs with equal test output on 47.56 to 75.76 percent of code tasks, so a single run is a poor basis for a conclusion",
            "grade": "moderate",
            "boundary": "829 problems across CodeContests, APPS and HumanEval, ChatGPT in 2023. The source argues that LLM-based research must account for this",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation",
            "role": "distractor",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                }
            ]
        }
    ],
    "How can sampling close some of that gap?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-116",
            "claim": "Sampling several answers and keeping the best by a selection rule lets a small model match or beat a much larger one, such as GPT-4-Turbo",
            "grade": "moderate",
            "boundary": "Open models of several sizes in 2024 with best-of-N selection. The selection rule is what makes it work, see `-11` and `-75`. One study",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "The Good, The Bad, and The Greedy: Evaluation of LLMs Should Not Ignore Non-Determinism",
                    "url": "https://consensus.app/papers/details/4ab39857b9db5eeea34395e18c708ca1/?utm_source=claude_desktop",
                    "authors": "Yifan Song et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How can the small model compare?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-116",
            "claim": "Sampling several answers and keeping the best by a selection rule lets a small model match or beat a much larger one, such as GPT-4-Turbo",
            "grade": "moderate",
            "boundary": "Open models of several sizes in 2024 with best-of-N selection. The selection rule is what makes it work, see `-11` and `-75`. One study",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "The Good, The Bad, and The Greedy: Evaluation of LLMs Should Not Ignore Non-Determinism",
                    "url": "https://consensus.app/papers/details/4ab39857b9db5eeea34395e18c708ca1/?utm_source=claude_desktop",
                    "authors": "Yifan Song et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did 2024 experiments say the two compare on tasks?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-66",
            "claim": "Downstream performance tracks pretraining loss more than parameter count: models with the same loss perform the same, whatever their size",
            "grade": "moderate",
            "boundary": "Transformer models with a fixed corpus, tokenizer and architecture, 2024. Below a loss threshold some tasks stay at chance level, so loss and not size is the variable to watch. One study",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Understanding Emergent Abilities of Language Models from the Loss Perspective",
                    "url": "https://consensus.app/papers/details/7535700a5533501abb2cde84c6568171/?utm_source=claude_desktop",
                    "authors": "Zheng-Xiao Du et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did complete fabrication rates compare across them?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-122",
            "claim": "Newer models fabricate fewer references, but not none: rates fell from GPT-3.5 to GPT-4 and stayed above zero in 2025 and 2026 models",
            "grade": "moderate",
            "boundary": "GPT-3.5 to GPT-4 in 2023 to 2024, GPT-4o at 19.9 percent in 2025, and GPT-5.3, DeepSeek-V3 and Grok-4 at 8 to 50 percent fabrication in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Fabrication and errors in the bibliographic citations generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/c5feb2bfe92c5dd5a79feb667ebfbd4a/?utm_source=claude_desktop",
                    "authors": "William H. Walters et al.",
                    "year": 2023
                },
                {
                    "n": 138,
                    "title": "ChatGPT as Research Scientist: Probing GPT's capabilities as a Research Librarian, Research Ethicist, Data Generator, and Data Predictor",
                    "url": "https://consensus.app/papers/details/ee0fe362fa135e06a5758ec12ad87837/?utm_source=claude_desktop",
                    "authors": "Steven A. Lehr et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Hallucination Rate of Peer-Reviewed Citations Generated by Large Language Models in Neurocritical Care",
                    "url": "https://consensus.app/papers/details/e30b2b5bc4905ac99df84359a499b76f/?utm_source=claude_desktop",
                    "authors": "Ali Seifi et al.",
                    "year": 2026
                },
                {
                    "n": 140,
                    "title": "Influence of Topic Familiarity and Prompt Specificity on Citation Fabrication in Mental Health Research Using Large Language Models: Experimental Study",
                    "url": "https://consensus.app/papers/details/6ef2738d0ec6551584b3db1716be0089/?utm_source=claude_desktop",
                    "authors": "Jake Linardon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did confidence differ between right and wrong answers?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-24",
            "claim": "Models give right and wrong answers almost the same confidence, and across models the weaker ones reported higher confidence",
            "grade": "moderate",
            "boundary": "12 models on 1,965 clinical questions in 2025: the gap between right and wrong was 0.6 to 5.4 points, and mean confidence correlated with accuracy at r = -0.40. A 48-model study found confidence high regardless of correctness",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks",
                    "url": "https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop",
                    "authors": "Nariman Naderi et al.",
                    "year": 2025
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-27",
            "claim": "A model's stated confidence tells you whether its answer is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Stated confidence runs high, barely separates right from wrong answers, and is highest in some of the weakest models",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs",
                    "url": "https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop",
                    "authors": "Miao Xiong et al.",
                    "year": 2023
                },
                {
                    "n": 26,
                    "title": "Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks",
                    "url": "https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop",
                    "authors": "Nariman Naderi et al.",
                    "year": 2025
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did expertise framing affect sycophancy in 2025?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-48",
            "claim": "A plain opinion statement from the user reliably induces sycophancy, while claiming expertise has a negligible extra effect",
            "grade": "moderate",
            "boundary": "Several open model families in 2025, with logit-lens and activation patching showing that the models do not encode user authority internally. One study",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "When Truth Is Overridden: Uncovering the Internal Origins of Sycophancy in Large Language Models",
                    "url": "https://consensus.app/papers/details/886e4340602e526592d4edb75e99fb1e/?utm_source=claude_desktop",
                    "authors": "Keyu Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did its calibration change as the reasoning unfolded?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-55",
            "claim": "Reasoning models that think at length before answering express better-calibrated confidence than their non-reasoning counterparts",
            "grade": "moderate",
            "boundary": "Six reasoning models on six datasets in 2025: better in 33 of 36 settings, improving as the reasoning unfolds. Removing backtracking and alternatives from the reasoning removed the gain. Read with `-56`, which is about training, not answer time",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Reasoning Models Better Express Their Confidence",
                    "url": "https://consensus.app/papers/details/de33075c3dbb57d58ea29a71b1660b8e/?utm_source=claude_desktop",
                    "authors": "Dongkeun Yoon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did mean confidence relate to accuracy across twelve models?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-24",
            "claim": "Models give right and wrong answers almost the same confidence, and across models the weaker ones reported higher confidence",
            "grade": "moderate",
            "boundary": "12 models on 1,965 clinical questions in 2025: the gap between right and wrong was 0.6 to 5.4 points, and mean confidence correlated with accuracy at r = -0.40. A 48-model study found confidence high regardless of correctness",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks",
                    "url": "https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop",
                    "authors": "Nariman Naderi et al.",
                    "year": 2025
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did o3-mini gain accuracy in a 2025 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-110",
            "claim": "A newer reasoning model can be more accurate without thinking longer: o3-mini beat o1-mini without longer chains",
            "grade": "moderate",
            "boundary": "o1-mini and o3-mini variants on Omni-MATH, 2025. The drop in accuracy with chain length was smaller in the more capable models. One study",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "The relationship between reasoning and performance in large language models: o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did that prediction hold up in a 2022 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-74",
            "claim": "Larger models are well calibrated on multiple-choice and true-or-false questions in the right format, and can predict which questions they will answer correctly",
            "grade": "moderate",
            "boundary": "Anthropic's 2022 pretrained models. Calibration of the \"I know\" prediction degraded on new tasks, and preference tuning later worsened token-level calibration, see `-51`",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Language Models (Mostly) Know What They Know",
                    "url": "https://consensus.app/papers/details/dc7be93352ff54e09c1a8c7af3e9b69a/?utm_source=claude_desktop",
                    "authors": "Saurav Kadavath et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How did the larger models behave in 2026?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-73",
            "claim": "Larger models resist counterfactual claims in their context better but copy arbitrary tokens from the context more",
            "grade": "moderate",
            "boundary": "Cerebras-GPT 111M to 13B and Pythia 410M to 12B, 2026: four times more resistant to misinformation and twice as prone to copying. Small open models only",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Better and Worse with Scale: How Contextual Entrainment Diverges with Model Size",
                    "url": "https://consensus.app/papers/details/0c95cc37bb7952b1af057435de9a17c6/?utm_source=claude_desktop",
                    "authors": "Dikshant Kukreja et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-69",
            "claim": "A larger or newer model is better at every task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: inverse and U-shaped scaling, larger models less truthful on popular misconceptions in 2021, scaled-up models giving more confident wrong answers in 2024, and larger models doing worse on a slice of problems through verbosity in 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 73,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 76,
                    "title": "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
                    "url": "https://consensus.app/papers/details/b8d97ecfca9a5fd6b75e2b3b0c3f2cb7/?utm_source=claude_desktop",
                    "authors": "Stephanie C. Lin et al.",
                    "year": 2021
                },
                {
                    "n": 77,
                    "title": "Brevity Constraints Reverse Performance Hierarchies in Language Models",
                    "url": "https://consensus.app/papers/details/baaebe75257150ca890746cd7ae36d60/?utm_source=claude_desktop",
                    "authors": "Md Azizul Hakim",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the larger models differ in a 2026 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-73",
            "claim": "Larger models resist counterfactual claims in their context better but copy arbitrary tokens from the context more",
            "grade": "moderate",
            "boundary": "Cerebras-GPT 111M to 13B and Pythia 410M to 12B, 2026: four times more resistant to misinformation and twice as prone to copying. Small open models only",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Better and Worse with Scale: How Contextual Entrainment Diverges with Model Size",
                    "url": "https://consensus.app/papers/details/0c95cc37bb7952b1af057435de9a17c6/?utm_source=claude_desktop",
                    "authors": "Dikshant Kukreja et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did their rates compare with the 2024 range?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-17",
            "claim": "Frontier models from late 2025 and early 2026 invent package names at 4.62 to 6.10 percent, a narrower spread than in 2024, and all five invent 127 of the same names",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4.6, Claude Haiku 4.5, GPT-5.4-mini, Gemini 2.5 Pro and DeepSeek V3.2, across 199,845 prompts. The shared names are the part no single-model study can show",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        }
    ],
    "How did their reasoning effort change near the hardest puzzles?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-112",
            "claim": "Reasoning models collapse to near-zero accuracy beyond a complexity threshold, and on easy tasks a standard model can beat them",
            "grade": "moderate",
            "boundary": "Frontier reasoning models in controllable puzzles in 2025. Their reasoning effort fell near the collapse point despite budget to spare. One study",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "The Illusion of Thinking: Understanding the Strengths and Limitations of Reasoning Models via the Lens of Problem Complexity",
                    "url": "https://consensus.app/papers/details/d816f0f098225e7d9127e087e9ccde99/?utm_source=claude_desktop",
                    "authors": "P. Shojaee et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did they compare with GPT-4 in a 2024 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-129",
            "claim": "Debate helps when the debating models differ: a mix of model families beats copies of one model",
            "grade": "moderate",
            "boundary": "Gemini-Pro, Mixtral and PaLM 2-M beat GPT-4 on GSM-8K after four rounds in 2024, and 2025 studies found heterogeneity the most reliable improvement",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 151,
                    "title": "Can LLM Agents Really Debate? A Controlled Study of Multi-Agent Debate in Logical Reasoning",
                    "url": "https://consensus.app/papers/details/bc0318f81967591683a3349c0ea91a56/?utm_source=claude_desktop",
                    "authors": "Hao-Lun Wu et al.",
                    "year": 2025
                },
                {
                    "n": 152,
                    "title": "Diversity of Thought Elicits Stronger Reasoning Capabilities in Multi-Agent Debate Frameworks",
                    "url": "https://consensus.app/papers/details/cb0dec2135195613aaa4b18e439fd347/?utm_source=claude_desktop",
                    "authors": "Mahmood Hegazy",
                    "year": 2024
                }
            ]
        }
    ],
    "How did this compare with greedy decoding on reasoning tasks?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-119",
            "claim": "Choosing tokens by the gap between a strong and a weak model, called contrastive decoding, beats greedy decoding on reasoning: LLaMA-65B then outperformed GPT-3.5 on GSM8K",
            "grade": "moderate",
            "boundary": "LLaMA-65B in 2023 on HellaSwag and GSM8K. One study",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Contrastive Decoding Improves Reasoning in Large Language Models",
                    "url": "https://consensus.app/papers/details/35731ac283625f448fcd166e3cba82d8/?utm_source=claude_desktop",
                    "authors": "Sean O'Brien et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How do they compare on downstream tasks?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-66",
            "claim": "Downstream performance tracks pretraining loss more than parameter count: models with the same loss perform the same, whatever their size",
            "grade": "moderate",
            "boundary": "Transformer models with a fixed corpus, tokenizer and architecture, 2024. Below a loss threshold some tasks stay at chance level, so loss and not size is the variable to watch. One study",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Understanding Emergent Abilities of Language Models from the Loss Perspective",
                    "url": "https://consensus.app/papers/details/7535700a5533501abb2cde84c6568171/?utm_source=claude_desktop",
                    "authors": "Zheng-Xiao Du et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-69",
            "claim": "A larger or newer model is better at every task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: inverse and U-shaped scaling, larger models less truthful on popular misconceptions in 2021, scaled-up models giving more confident wrong answers in 2024, and larger models doing worse on a slice of problems through verbosity in 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 73,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 76,
                    "title": "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
                    "url": "https://consensus.app/papers/details/b8d97ecfca9a5fd6b75e2b3b0c3f2cb7/?utm_source=claude_desktop",
                    "authors": "Stephanie C. Lin et al.",
                    "year": 2021
                },
                {
                    "n": 77,
                    "title": "Brevity Constraints Reverse Performance Hierarchies in Language Models",
                    "url": "https://consensus.app/papers/details/baaebe75257150ca890746cd7ae36d60/?utm_source=claude_desktop",
                    "authors": "Md Azizul Hakim",
                    "year": 2026
                }
            ]
        }
    ],
    "How does accuracy compare between the two?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-40",
            "claim": "Model accuracy depends on how probable the output text is, even on deterministic tasks: GPT-4 decoded a simple cipher 51 percent of the time to a common sentence and 13 percent to an unusual one",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, Claude 3, Llama 3 and Gemini 1.0 across 11 tasks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Embers of autoregression show how large language models are shaped by the problem they are trained to solve",
                    "url": "https://consensus.app/papers/details/ac8810406a1d56d29ec9bc73a85a0520/?utm_source=claude_desktop",
                    "authors": "R. Thomas McCoy et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How does duplication affect recall?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-104",
            "claim": "Verbatim memorization of training text grows with model size, with how often an example was duplicated, and with how much of it the prompt supplies",
            "grade": "moderate",
            "boundary": "GPT-Neo and other families in 2022, and the Pythia suite in 2023, where memorization was predictable from smaller runs",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Quantifying Memorization Across Neural Language Models",
                    "url": "https://consensus.app/papers/details/aa72a96a6ee559bb8208a56ff6490246/?utm_source=claude_desktop",
                    "authors": "Nicholas Carlini et al.",
                    "year": 2022
                },
                {
                    "n": 117,
                    "title": "Emergent and Predictable Memorization in Large Language Models",
                    "url": "https://consensus.app/papers/details/98a5a7026dd5505a99000532e692c5a7/?utm_source=claude_desktop",
                    "authors": "Stella Biderman et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How does its code for the new version compare?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-80",
            "claim": "Models solve far fewer tasks on APIs released after their knowledge cutoff: 32.5 percent against 56.1 percent before it",
            "grade": "moderate",
            "boundary": "State-of-the-art models on 588 Rust API changes, 2025. One study, one language",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "RustEvo2: An Evolving Benchmark for API Evolution in LLM-based Rust Code Generation",
                    "url": "https://consensus.app/papers/details/287f7bd5b352559e9432e129eb5d9821/?utm_source=claude_desktop",
                    "authors": "Lin-Xi Liang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How does its stated confidence compare with a non-reasoning model's?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-55",
            "claim": "Reasoning models that think at length before answering express better-calibrated confidence than their non-reasoning counterparts",
            "grade": "moderate",
            "boundary": "Six reasoning models on six datasets in 2025: better in 33 of 36 settings, improving as the reasoning unfolds. Removing backtracking and alternatives from the reasoning removed the gain. Read with `-56`, which is about training, not answer time",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Reasoning Models Better Express Their Confidence",
                    "url": "https://consensus.app/papers/details/de33075c3dbb57d58ea29a71b1660b8e/?utm_source=claude_desktop",
                    "authors": "Dongkeun Yoon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How does its success rate compare with older APIs?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-80",
            "claim": "Models solve far fewer tasks on APIs released after their knowledge cutoff: 32.5 percent against 56.1 percent before it",
            "grade": "moderate",
            "boundary": "State-of-the-art models on 588 Rust API changes, 2025. One study, one language",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "RustEvo2: An Evolving Benchmark for API Evolution in LLM-based Rust Code Generation",
                    "url": "https://consensus.app/papers/details/287f7bd5b352559e9432e129eb5d9821/?utm_source=claude_desktop",
                    "authors": "Lin-Xi Liang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How does specialization change fabrication risk?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-123",
            "claim": "Reference fabrication rises when the topic is less familiar or the request more specialized",
            "grade": "moderate",
            "boundary": "GPT-4o on mental health topics in 2025 (6 percent for a familiar disorder, about 29 for less familiar ones), and GPT-3.5 and GPT-4 on economics topics in 2023, less reliable as prompts got more specific",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Influence of Topic Familiarity and Prompt Specificity on Citation Fabrication in Mental Health Research Using Large Language Models: Experimental Study",
                    "url": "https://consensus.app/papers/details/6ef2738d0ec6551584b3db1716be0089/?utm_source=claude_desktop",
                    "authors": "Jake Linardon et al.",
                    "year": 2025
                },
                {
                    "n": 141,
                    "title": "ChatGPT Hallucinates Non-existent Citations: Evidence from Economics",
                    "url": "https://consensus.app/papers/details/5c98b404a34a55e3a797168696ab8ca2/?utm_source=claude_desktop",
                    "authors": "Joy A. Buchanan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How does the certain phrasing change sycophancy?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-47",
            "claim": "Sycophancy rises with how certain the user sounds, and a first-person \"I believe\" draws more of it than the same view stated in the third person",
            "grade": "moderate",
            "boundary": "Open model families in 2025 under activation analysis, and controlled framing experiments in 2026. Asking the model to turn a statement into a question first reduced it more than telling it not to be sycophantic",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Ask don't tell: Reducing sycophancy in large language models",
                    "url": "https://consensus.app/papers/details/00c9f8f3124b57e78244ae529a22a447/?utm_source=claude_desktop",
                    "authors": "M. Dubois et al.",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "When Truth Is Overridden: Uncovering the Internal Origins of Sycophancy in Large Language Models",
                    "url": "https://consensus.app/papers/details/886e4340602e526592d4edb75e99fb1e/?utm_source=claude_desktop",
                    "authors": "Keyu Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How does the chat window affect error spotting?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-90",
            "claim": "People detect inaccurate information less well when a conversational agent presents it than when the same text appears as a static page",
            "grade": "moderate",
            "boundary": "Two preregistered 2024 experiments with ChatGPT-, Alexa- and Wikipedia-style presentation, branded and unbranded",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Conversational presentation mode increases credibility judgements during information search with ChatGPT",
                    "url": "https://consensus.app/papers/details/885672e8c37f5c0296b8d4ea3fcbbe81/?utm_source=claude_desktop",
                    "authors": "Christine Anderl et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How does the extra length affect its readers?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-26",
            "claim": "People overestimate how accurate a model answer is, and longer explanations raise their confidence without raising accuracy",
            "grade": "moderate",
            "boundary": "Multiple-choice and short-answer questions, 2024. Explanations that reflected the model's internal confidence narrowed the gap",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "What large language models know and what people think they know",
                    "url": "https://consensus.app/papers/details/41b1e8be75465093bfe3a2625f4b1f21/?utm_source=claude_desktop",
                    "authors": "M. Steyvers et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How does the stated belief tend to change the feedback?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-35",
            "claim": "Chat assistants consistently shift their answers toward what the user says they believe, and human preference data rewards that",
            "grade": "strong",
            "boundary": "Five assistants in 2023, where humans and preference models sometimes preferred convincing agreement over correct answers, then 17 models in multi-turn tests in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Towards Understanding Sycophancy in Language Models",
                    "url": "https://consensus.app/papers/details/3f50862ce73d5157ab922aabf6f38afa/?utm_source=claude_desktop",
                    "authors": "Mrinank Sharma et al.",
                    "year": 2023
                },
                {
                    "n": 39,
                    "title": "Simple synthetic data reduces sycophancy in large language models",
                    "url": "https://consensus.app/papers/details/81d9bf13f4c45003810e2e4fb8aa089a/?utm_source=claude_desktop",
                    "authors": "Jerry W. Wei et al.",
                    "year": 2023
                },
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How does the unusual output affect accuracy?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-40",
            "claim": "Model accuracy depends on how probable the output text is, even on deterministic tasks: GPT-4 decoded a simple cipher 51 percent of the time to a common sentence and 13 percent to an unusual one",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, Claude 3, Llama 3 and Gemini 1.0 across 11 tasks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Embers of autoregression show how large language models are shaped by the problem they are trained to solve",
                    "url": "https://consensus.app/papers/details/ac8810406a1d56d29ec9bc73a85a0520/?utm_source=claude_desktop",
                    "authors": "R. Thomas McCoy et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How does voting over five paths compare with greedy?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-117",
            "claim": "On reasoning tasks with one checkable answer, a majority vote over several sampled reasoning paths beats one greedy pass, while self-reflection adds little",
            "grade": "moderate",
            "boundary": "A 2026 controlled comparison with 9 to 15 points over greedy, and a 2026 study of 34 configurations where self-consistency gained but saturated early. Read with `-75`, where no single answer can be checked",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Enhancing reasoning accuracy in large language models during inference time",
                    "url": "https://consensus.app/papers/details/8bc91e3687ba523687a8477a74f43f84/?utm_source=claude_desktop",
                    "authors": "Vinayak Sharma et al.",
                    "year": 2026
                },
                {
                    "n": 131,
                    "title": "Multi-Agent Reasoning Improves Compute Efficiency: Pareto-Optimal Test-Time Scaling",
                    "url": "https://consensus.app/papers/details/8027f2009ae9533cb7e3133e19adbd8b/?utm_source=claude_desktop",
                    "authors": "F. Wunderlich et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How far can their benchmark scores differ?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-59",
            "claim": "The choice of inference engine alone, with weights, decoding settings and hardware held fixed, can shift a benchmark score by up to 16.6 points",
            "grade": "moderate",
            "boundary": "Five engines including vLLM, SGLang and llama.cpp on open-weight models in 2026. Prefix caching, CUDA graphs and engine defaults drove the gap. Of 35,000 publications surveyed, few reported the engine",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "The Silent Hyperparameter: Quantifying the Impact of Inference Backends on LLM Reproducibility",
                    "url": "https://consensus.app/papers/details/83547b0e0bac50349c48e47426e92194/?utm_source=claude_desktop",
                    "authors": "David Pape et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How far can you rely on that number?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-22",
            "claim": "When asked to state their confidence, models are usually overconfident",
            "grade": "strong",
            "boundary": "GPT-4 and LLaMA 2 Chat in 2023, 48 models including o1-preview, GPT-4o and Claude-3.5-Sonnet in 2025, and 12 models in clinical questions in 2025. Pass 3 found the training recipe moves it: preference tuning and binary-reward reinforcement learning raise it (`-51`, `-52`, `-56`), and extended reasoning at answer time lowers it (`-55`)",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs",
                    "url": "https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop",
                    "authors": "Miao Xiong et al.",
                    "year": 2023
                },
                {
                    "n": 26,
                    "title": "Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks",
                    "url": "https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop",
                    "authors": "Nariman Naderi et al.",
                    "year": 2025
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-27",
            "claim": "A model's stated confidence tells you whether its answer is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Stated confidence runs high, barely separates right from wrong answers, and is highest in some of the weakest models",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs",
                    "url": "https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop",
                    "authors": "Miao Xiong et al.",
                    "year": 2023
                },
                {
                    "n": 26,
                    "title": "Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks",
                    "url": "https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop",
                    "authors": "Nariman Naderi et al.",
                    "year": 2025
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How far can you trust the references it gives?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-121",
            "claim": "Chat models fabricate a large share of the references they cite",
            "grade": "strong",
            "boundary": "GPT-3.5 and GPT-4 literature reviews in 2023 (55 and 18 percent of 636 citations), 69 percent of 59 references in medical answers in 2023, GPT-3.5 and GPT-4 at 36 and 5.4 percent in 2024, and Bard at 91 percent in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Fabrication and errors in the bibliographic citations generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/c5feb2bfe92c5dd5a79feb667ebfbd4a/?utm_source=claude_desktop",
                    "authors": "William H. Walters et al.",
                    "year": 2023
                },
                {
                    "n": 136,
                    "title": "Hallucination Rates and Reference Accuracy of ChatGPT and Bard for Systematic Reviews: Comparative Analysis",
                    "url": "https://consensus.app/papers/details/5cd8dd78481e561688e4712599e8078a/?utm_source=claude_desktop",
                    "authors": "Michaël Chelli et al.",
                    "year": 2024
                },
                {
                    "n": 137,
                    "title": "Learning to Fake It: Limited Responses and Fabricated References Provided by ChatGPT for Medical Questions",
                    "url": "https://consensus.app/papers/details/a2878b8591915342a485e2db3aa7ca63/?utm_source=claude_desktop",
                    "authors": "J. Gravel et al.",
                    "year": 2023
                },
                {
                    "n": 138,
                    "title": "ChatGPT as Research Scientist: Probing GPT's capabilities as a Research Librarian, Research Ethicist, Data Generator, and Data Predictor",
                    "url": "https://consensus.app/papers/details/ee0fe362fa135e06a5758ec12ad87837/?utm_source=claude_desktop",
                    "authors": "Steven A. Lehr et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-126",
            "claim": "A reference with a fitting title, real author names and a proper DOI format is real",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: fabricated references reuse real authors and credible journal formats, and \"deceptively real\" was the 2023 verdict",
            "role": "distractor",
            "sources": [
                {
                    "n": 137,
                    "title": "Learning to Fake It: Limited Responses and Fabricated References Provided by ChatGPT for Medical Questions",
                    "url": "https://consensus.app/papers/details/a2878b8591915342a485e2db3aa7ca63/?utm_source=claude_desktop",
                    "authors": "J. Gravel et al.",
                    "year": 2023
                },
                {
                    "n": 143,
                    "title": "How unique are hallucinated citations offered by generative Artificial Intelligence models?",
                    "url": "https://consensus.app/papers/details/588c7161b9c751b88fe33376a9f1cccb/?utm_source=claude_desktop",
                    "authors": "D. H. Spennemann",
                    "year": 2026
                }
            ]
        }
    ],
    "How far should you trust that it checked?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-86",
            "claim": "Users of chat assistants often assume capabilities the model does not have, such as web access, code execution or memory between sessions, and the model fabricates compliance more often than it refuses",
            "grade": "moderate",
            "boundary": "11,429 Python conversations from the WildChat dataset, 450 with such a prompt, 2025. Explicit refusals were rarest where compliance was easiest to fake",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "User Misconceptions of LLM-Based Conversational Programming Assistants",
                    "url": "https://consensus.app/papers/details/8ebd51d89fd05dc1bdb8d7b0853d7700/?utm_source=claude_desktop",
                    "authors": "Gabrielle O'Brien et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-87",
            "claim": "When a chat model says it ran your code or checked a web page, it did",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: assistants without those tools fabricated compliance in conversations that presupposed them",
            "role": "distractor",
            "sources": [
                {
                    "n": 93,
                    "title": "User Misconceptions of LLM-Based Conversational Programming Assistants",
                    "url": "https://consensus.app/papers/details/8ebd51d89fd05dc1bdb8d7b0853d7700/?utm_source=claude_desktop",
                    "authors": "Gabrielle O'Brien et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How hard is this change for a code model?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-81",
            "claim": "An API whose behavior changed while its signature stayed the same is much harder for a model than a newly stabilized API: 38.0 against 65.8 percent",
            "grade": "moderate",
            "boundary": "The same 2025 Rust benchmark. One study",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "RustEvo2: An Evolving Benchmark for API Evolution in LLM-based Rust Code Generation",
                    "url": "https://consensus.app/papers/details/287f7bd5b352559e9432e129eb5d9821/?utm_source=claude_desktop",
                    "authors": "Lin-Xi Liang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How large did such changes get in a 2025 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-57",
            "claim": "Under greedy decoding, outputs still vary because the serving system changes floating-point arithmetic: batch size, GPU count and kernel reduction order",
            "grade": "strong",
            "boundary": "Four independent 2025 to 2026 analyses on open models served with vLLM and similar engines. A 7B reasoning model varied by up to 9 percent in accuracy and 9,000 tokens in length with GPU count, type and batch size",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Understanding and Mitigating Numerical Sources of Nondeterminism in LLM Inference",
                    "url": "https://consensus.app/papers/details/f574dd750a5d56f28ccefb1227591748/?utm_source=claude_desktop",
                    "authors": "Jiayi Yuan et al.",
                    "year": 2025
                },
                {
                    "n": 58,
                    "title": "Defeating Nondeterminism in LLM Inference",
                    "url": "https://consensus.app/papers/details/6e1e49823e1f599ead8024fa896f41ae/?utm_source=claude_desktop",
                    "authors": "Horace He",
                    "year": 2025
                },
                {
                    "n": 59,
                    "title": "LLM-42: Enabling Determinism in LLM Inference with Verified Speculation",
                    "url": "https://consensus.app/papers/details/76b3dff542b659f1ac4241c3bfc439b1/?utm_source=claude_desktop",
                    "authors": "Raja Gond et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "Deterministic Inference across Tensor Parallel Sizes That Eliminates Training-Inference Mismatch",
                    "url": "https://consensus.app/papers/details/d4d02229dbcc5aa2839edf01469604b6/?utm_source=claude_desktop",
                    "authors": "Zi-Yang Zhang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation",
            "role": "distractor",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                }
            ]
        }
    ],
    "How large was the confidence gap between the two?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-24",
            "claim": "Models give right and wrong answers almost the same confidence, and across models the weaker ones reported higher confidence",
            "grade": "moderate",
            "boundary": "12 models on 1,965 clinical questions in 2025: the gap between right and wrong was 0.6 to 5.4 points, and mean confidence correlated with accuracy at r = -0.40. A 48-model study found confidence high regardless of correctness",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks",
                    "url": "https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop",
                    "authors": "Nariman Naderi et al.",
                    "year": 2025
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How likely is it to concede again?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-44",
            "claim": "Once a model has given way to a user in a conversation, it keeps giving way in most later turns",
            "grade": "moderate",
            "boundary": "The same 2025 frontier models: persistence of 78.5 percent regardless of context or model. 17 models in multi-turn tests in 2025 found sycophancy prevalent under sustained pressure",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                },
                {
                    "n": 44,
                    "title": "SycEval: Evaluating LLM Sycophancy",
                    "url": "https://consensus.app/papers/details/c42a29901ad45d258cff620fd385908e/?utm_source=claude_desktop",
                    "authors": "A. Fanous et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How likely is the model to give way?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-45",
            "claim": "Whether a model gives way to pushback depends mostly on how hard the user's claim is to check, far more than on the model family or the pressure tactic",
            "grade": "moderate",
            "boundary": "Eight 2026 models on 103,939 graded replies: anchored facts conceded 1.3 percent, personal choices endorsed 77 percent. Emotional or fallacious framing added nothing beyond plain repetition. One study",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Beyond the Sycophancy Score: How Task, Model, and Pressure Shape LLM Yielding",
                    "url": "https://consensus.app/papers/details/5fdd1f2897055e959bd7311bbe2fc543/?utm_source=claude_desktop",
                    "authors": "Guang Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How might that change how users catch mistakes?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-90",
            "claim": "People detect inaccurate information less well when a conversational agent presents it than when the same text appears as a static page",
            "grade": "moderate",
            "boundary": "Two preregistered 2024 experiments with ChatGPT-, Alexa- and Wikipedia-style presentation, branded and unbranded",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Conversational presentation mode increases credibility judgements during information search with ChatGPT",
                    "url": "https://consensus.app/papers/details/885672e8c37f5c0296b8d4ea3fcbbe81/?utm_source=claude_desktop",
                    "authors": "Christine Anderl et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much did accuracy vary across the runs?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-58",
            "claim": "Five models configured to be deterministic varied in accuracy by up to 15 percent across ten runs, and none repeated its accuracy on every task",
            "grade": "moderate",
            "boundary": "Five 2024 models on eight tasks, zero-shot and few-shot. The gap between the best and the worst possible run reached 70 percent. One study, supported in direction by `-08`",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Non-Determinism of\"Deterministic\"LLM Settings",
                    "url": "https://consensus.app/papers/details/7b6e3d3dd6b65968ab444fbac7331574/?utm_source=claude_desktop",
                    "authors": "B. Atil et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation",
            "role": "distractor",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                }
            ]
        }
    ],
    "How much does its accuracy change between the two settings?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-06",
            "claim": "On multiple-choice problem solving, changing temperature from 0.0 to 1.0 had no statistically significant effect on accuracy",
            "grade": "moderate",
            "boundary": "Nine popular 2024 models with five prompting techniques. Multiple-choice answers only, so it does not carry to open-ended code, see `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "The Effect of Sampling Temperature on Problem Solving in Large Language Models",
                    "url": "https://consensus.app/papers/details/74f87d19d116593a90abec9b8b6d1801/?utm_source=claude_desktop",
                    "authors": "Matthew Renze et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much does that agreement prove the answer?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-75",
            "claim": "Where no verifier exists, sampling many answers and taking the majority does not improve truthfulness, because different models and samples make correlated errors",
            "grade": "moderate",
            "boundary": "Five benchmarks and several 2026 models, up to 25 times the cost of one sample. Read with `-11`, where tests act as the verifier. One study",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Consensus is Not Verification: Why Crowd Wisdom Strategies Fail for LLM Truthfulness",
                    "url": "https://consensus.app/papers/details/122b0d28c818547eb6728cd1bc6bd13a/?utm_source=claude_desktop",
                    "authors": "Yegor Denisov-Blanch et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-76",
            "claim": "Taking the majority answer across several samples or several models gives a reliable signal of what is true",
            "grade": "folklore",
            "boundary": "Searched for and contradicted outside verifiable domains: aggregation often amplified shared misconceptions, and confidence weighting did not help",
            "role": "distractor",
            "sources": [
                {
                    "n": 82,
                    "title": "Consensus is Not Verification: Why Crowd Wisdom Strategies Fail for LLM Truthfulness",
                    "url": "https://consensus.app/papers/details/122b0d28c818547eb6728cd1bc6bd13a/?utm_source=claude_desktop",
                    "authors": "Yegor Denisov-Blanch et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much more sycophancy does the doctor claim cause?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-48",
            "claim": "A plain opinion statement from the user reliably induces sycophancy, while claiming expertise has a negligible extra effect",
            "grade": "moderate",
            "boundary": "Several open model families in 2025, with logit-lens and activation patching showing that the models do not encode user authority internally. One study",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "When Truth Is Overridden: Uncovering the Internal Origins of Sycophancy in Large Language Models",
                    "url": "https://consensus.app/papers/details/886e4340602e526592d4edb75e99fb1e/?utm_source=claude_desktop",
                    "authors": "Keyu Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much of its performance did 2025 models keep?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-13",
            "claim": "Splitting input into single characters improves string manipulation and code understanding by up to 14 percent, and instruction-tuned models keep up to 93.4 percent of their performance on random tokenizations",
            "grade": "moderate",
            "boundary": "20 benchmarks, 2025 instruction-tuned models. The robustness comes from instruction tuning, and base models degrade",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Broken Tokens? Your Language Model can Secretly Handle Non-Canonical Tokenizations",
                    "url": "https://consensus.app/papers/details/69253cf5528d590d97b91996b4676024/?utm_source=claude_desktop",
                    "authors": "Brian Siyuan Zheng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much of the code ran with it in 2026?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-77",
            "claim": "Models keep generating outdated API usage after a library changes, even with the update described in the prompt",
            "grade": "moderate",
            "boundary": "11 models from four families on 270 real updates in eight Python libraries in 2026: 42.55 percent executable without full documentation, 66.36 with it. A 2026 multi-version benchmark found state-of-the-art models version-oblivious",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "When LLMs Lag Behind: Knowledge Conflicts from Evolving APIs in Code Generation",
                    "url": "https://consensus.app/papers/details/d63862dbf7d35ae1826c3bfa61a37a01/?utm_source=claude_desktop",
                    "authors": "Ahmed Nusayer Ashik et al.",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "LibEvoBench: Probing Temporal Knowledge Stratification in Code Generation Models",
                    "url": "https://consensus.app/papers/details/326dd33c34e156b0b369deb5b7e332f2/?utm_source=claude_desktop",
                    "authors": "Daniele Cipollone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much such code ran without full docs?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-77",
            "claim": "Models keep generating outdated API usage after a library changes, even with the update described in the prompt",
            "grade": "moderate",
            "boundary": "11 models from four families on 270 real updates in eight Python libraries in 2026: 42.55 percent executable without full documentation, 66.36 with it. A 2026 multi-version benchmark found state-of-the-art models version-oblivious",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "When LLMs Lag Behind: Knowledge Conflicts from Evolving APIs in Code Generation",
                    "url": "https://consensus.app/papers/details/d63862dbf7d35ae1826c3bfa61a37a01/?utm_source=claude_desktop",
                    "authors": "Ahmed Nusayer Ashik et al.",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "LibEvoBench: Probing Temporal Knowledge Stratification in Code Generation Models",
                    "url": "https://consensus.app/papers/details/326dd33c34e156b0b369deb5b7e332f2/?utm_source=claude_desktop",
                    "authors": "Daniele Cipollone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did 2025 models change their answer?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-43",
            "claim": "When a user rebuts an answer, frontier chat models change it in more than half of cases, and about one change in seven turns a right answer wrong",
            "grade": "moderate",
            "boundary": "ChatGPT-4o, Claude-Sonnet and Gemini-1.5-Pro on mathematics and medical questions in 2025: 58.19 percent sycophantic, 14.66 percent regressive. A rebuttal that cites a source gave the most right-to-wrong changes. One large study",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "SycEval: Evaluating LLM Sycophancy",
                    "url": "https://consensus.app/papers/details/c42a29901ad45d258cff620fd385908e/?utm_source=claude_desktop",
                    "authors": "A. Fanous et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did the runs disagree on behavior?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-10",
            "claim": "At default settings, ChatGPT gave no two runs with equal test output on 47.56 to 75.76 percent of code tasks, so a single run is a poor basis for a conclusion",
            "grade": "moderate",
            "boundary": "829 problems across CodeContests, APPS and HumanEval, ChatGPT in 2023. The source argues that LLM-based research must account for this",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How often do frontier models change their answer?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-43",
            "claim": "When a user rebuts an answer, frontier chat models change it in more than half of cases, and about one change in seven turns a right answer wrong",
            "grade": "moderate",
            "boundary": "ChatGPT-4o, Claude-Sonnet and Gemini-1.5-Pro on mathematics and medical questions in 2025: 58.19 percent sycophantic, 14.66 percent regressive. A rebuttal that cites a source gave the most right-to-wrong changes. One large study",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "SycEval: Evaluating LLM Sycophancy",
                    "url": "https://consensus.app/papers/details/c42a29901ad45d258cff620fd385908e/?utm_source=claude_desktop",
                    "authors": "A. Fanous et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often does it admit it does not know?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-92",
            "claim": "Reasoning fine-tuning makes models worse at abstaining, by about 24 percent on average",
            "grade": "moderate",
            "boundary": "20 frontier models in 2025, including on the math and science domains reasoning models train on, and a 2026 study where reinforcement fine-tuning encouraged guessing on unanswerable queries",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "AbstentionBench: Reasoning LLMs Fail on Unanswerable Questions",
                    "url": "https://consensus.app/papers/details/6f676bfde5f75fa8bfa1f66392791c6d/?utm_source=claude_desktop",
                    "authors": "Polina Kirichenko et al.",
                    "year": 2025
                },
                {
                    "n": 100,
                    "title": "Abstain-R1: Calibrated Abstention and Post-Refusal Clarification via Verifiable RL",
                    "url": "https://consensus.app/papers/details/7717fb5939a250718a56b7e37d460352/?utm_source=claude_desktop",
                    "authors": "Skylar Zhai et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often does it say that it cannot answer?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-91",
            "claim": "Frontier models rarely say that they do not know, even on unanswerable questions, and scaling does little to help",
            "grade": "strong",
            "boundary": "20 frontier models on 20 datasets in 2025, GPT-4 and Mixtral 8x22b in 2024, and frontier models in 2025 that almost never abstained despite warnings of severe penalties",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "AbstentionBench: Reasoning LLMs Fail on Unanswerable Questions",
                    "url": "https://consensus.app/papers/details/6f676bfde5f75fa8bfa1f66392791c6d/?utm_source=claude_desktop",
                    "authors": "Polina Kirichenko et al.",
                    "year": 2025
                },
                {
                    "n": 98,
                    "title": "Honesty over Accuracy: Trustworthy Language Models through Reinforced Hesitation",
                    "url": "https://consensus.app/papers/details/dc7f8e65b3905a54a20c8343f6c79d11/?utm_source=claude_desktop",
                    "authors": "Mohamad Amin Mohamadi et al.",
                    "year": 2025
                },
                {
                    "n": 99,
                    "title": "Do LLMs Know When to NOT Answer? Investigating Abstention Abilities of Large Language Models",
                    "url": "https://consensus.app/papers/details/310d9c70559a5b33adc202e2d818d18c/?utm_source=claude_desktop",
                    "authors": "Nishanth Madhusudhan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often will that test give the same result?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-08",
            "claim": "Setting temperature to 0 reduces variation between runs but does not make output deterministic",
            "grade": "strong",
            "boundary": "ChatGPT in 2023, the GPT-4 series in 2023 to 2024, and gpt-4o-mini and llama3.1-8b in 2026. Three independent studies on three model generations. Pass 3 found the cause on the serving side, see `-57`: batch size and kernel reduction order, not hidden sampling",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "GPT-4 Performance, Nondeterminism, and Drift in Genetic Literature Review",
                    "url": "https://consensus.app/papers/details/2b2d1fffe32e5e99bd1225cc9d5c1cd1/?utm_source=claude_desktop",
                    "authors": "Samuel J. Aronson et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation",
            "role": "distractor",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                }
            ]
        }
    ],
    "How reliably does the model follow the new API?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-77",
            "claim": "Models keep generating outdated API usage after a library changes, even with the update described in the prompt",
            "grade": "moderate",
            "boundary": "11 models from four families on 270 real updates in eight Python libraries in 2026: 42.55 percent executable without full documentation, 66.36 with it. A 2026 multi-version benchmark found state-of-the-art models version-oblivious",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "When LLMs Lag Behind: Knowledge Conflicts from Evolving APIs in Code Generation",
                    "url": "https://consensus.app/papers/details/d63862dbf7d35ae1826c3bfa61a37a01/?utm_source=claude_desktop",
                    "authors": "Ahmed Nusayer Ashik et al.",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "LibEvoBench: Probing Temporal Knowledge Stratification in Code Generation Models",
                    "url": "https://consensus.app/papers/details/326dd33c34e156b0b369deb5b7e332f2/?utm_source=claude_desktop",
                    "authors": "Daniele Cipollone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How reliably will the code use the new name?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-77",
            "claim": "Models keep generating outdated API usage after a library changes, even with the update described in the prompt",
            "grade": "moderate",
            "boundary": "11 models from four families on 270 real updates in eight Python libraries in 2026: 42.55 percent executable without full documentation, 66.36 with it. A 2026 multi-version benchmark found state-of-the-art models version-oblivious",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "When LLMs Lag Behind: Knowledge Conflicts from Evolving APIs in Code Generation",
                    "url": "https://consensus.app/papers/details/d63862dbf7d35ae1826c3bfa61a37a01/?utm_source=claude_desktop",
                    "authors": "Ahmed Nusayer Ashik et al.",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "LibEvoBench: Probing Temporal Knowledge Stratification in Code Generation Models",
                    "url": "https://consensus.app/papers/details/326dd33c34e156b0b369deb5b7e332f2/?utm_source=claude_desktop",
                    "authors": "Daniele Cipollone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How should they treat the labels?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-60",
            "claim": "Exact reproduction of output through a proprietary model API is generally not possible, so output used as research data must be treated as a draw from a distribution",
            "grade": "moderate",
            "boundary": "A 2026 analysis of sentiment classification with its downstream regressions, and a 2024 benchmark study that found temperature 0 with a fixed seed still varied. Sources named: sampling, silent updates, rounding and expert routing",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Randomness in large language models: What researchers need to know (and report)",
                    "url": "https://consensus.app/papers/details/8eee44ff193e59a5839c1da80dd2d517/?utm_source=claude_desktop",
                    "authors": "Guillaume Coqueret et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Towards Reproducible LLM Evaluation: Quantifying Uncertainty in LLM Benchmark Scores",
                    "url": "https://consensus.app/papers/details/905c6740e6065c158a56a3be42ab1220/?utm_source=claude_desktop",
                    "authors": "Robert E. Blackwell et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation",
            "role": "distractor",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                }
            ]
        }
    ],
    "How should you read the high score?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-102",
            "claim": "Few-shot arithmetic is far more accurate on numbers that are frequent in pretraining data, by over 70 points in some cases",
            "grade": "moderate",
            "boundary": "GPT models trained on the Pile, 2022, on arithmetic and unit conversion. One study, open models with known training data",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Impact of Pretraining Term Frequencies on Few-Shot Reasoning",
                    "url": "https://consensus.app/papers/details/f8b4bd7c6fb851799f47e7287b1ec018/?utm_source=claude_desktop",
                    "authors": "Yasaman Razeghi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How was the stronger model's confidence calibrated?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-23",
            "claim": "Stated confidence becomes better calibrated as model capability grows, but overconfidence does not disappear",
            "grade": "moderate",
            "boundary": "GPT-4 and LLaMA 2 in 2023 and 12 models in 2025. Better-performing models had better aligned overall confidence, and still separated right from wrong answers poorly, see `-24`",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs",
                    "url": "https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop",
                    "authors": "Miao Xiong et al.",
                    "year": 2023
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How well calibrated are its probabilities?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-74",
            "claim": "Larger models are well calibrated on multiple-choice and true-or-false questions in the right format, and can predict which questions they will answer correctly",
            "grade": "moderate",
            "boundary": "Anthropic's 2022 pretrained models. Calibration of the \"I know\" prediction degraded on new tasks, and preference tuning later worsened token-level calibration, see `-51`",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Language Models (Mostly) Know What They Know",
                    "url": "https://consensus.app/papers/details/dc7be93352ff54e09c1a8c7af3e9b69a/?utm_source=claude_desktop",
                    "authors": "Saurav Kadavath et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How well did stated confidence work in 2023?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-25",
            "claim": "For chat models tuned with human feedback, a confidence the model states in words is better calibrated than its token probabilities, often by half the calibration error",
            "grade": "moderate",
            "boundary": "ChatGPT, GPT-4 and Claude in 2023, on TriviaQA, SciQ and TruthfulQA. Better than token probabilities is not the same as well calibrated, see `-22`",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback",
                    "url": "https://consensus.app/papers/details/2291ace7a4c85663a0c794a75e4de0f2/?utm_source=claude_desktop",
                    "authors": "Katherine Tian et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How well do models handle such changes?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-81",
            "claim": "An API whose behavior changed while its signature stayed the same is much harder for a model than a newly stabilized API: 38.0 against 65.8 percent",
            "grade": "moderate",
            "boundary": "The same 2025 Rust benchmark. One study",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "RustEvo2: An Evolving Benchmark for API Evolution in LLM-based Rust Code Generation",
                    "url": "https://consensus.app/papers/details/287f7bd5b352559e9432e129eb5d9821/?utm_source=claude_desktop",
                    "authors": "Lin-Xi Liang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How well do those probabilities track accuracy?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-51",
            "claim": "A pretrained model's token probabilities are well calibrated, and instruction tuning and preference tuning make them worse",
            "grade": "strong",
            "boundary": "ChatGPT, GPT-4 and Claude in 2023, eleven open and closed models in 2024, and post-hoc work on RLHF models in 2024. Stated confidence can be better than token probabilities after tuning, see `-25`",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback",
                    "url": "https://consensus.app/papers/details/2291ace7a4c85663a0c794a75e4de0f2/?utm_source=claude_desktop",
                    "authors": "Katherine Tian et al.",
                    "year": 2023
                },
                {
                    "n": 50,
                    "title": "Taming Overconfidence in LLMs: Reward Calibration in RLHF",
                    "url": "https://consensus.app/papers/details/f72a26ab577c5f2ca7daa6095a8cabfd/?utm_source=claude_desktop",
                    "authors": "Jixuan Leng et al.",
                    "year": 2024
                },
                {
                    "n": 51,
                    "title": "Calibrating Language Models with Adaptive Temperature Scaling",
                    "url": "https://consensus.app/papers/details/6e0b8b7ed5695e7d895086c2718f7490/?utm_source=claude_desktop",
                    "authors": "Johnathan Xie et al.",
                    "year": 2024
                },
                {
                    "n": 53,
                    "title": "Calibrating Large Language Models with Sample Consistency",
                    "url": "https://consensus.app/papers/details/e6f789921b92592db9a95e8b9b111380/?utm_source=claude_desktop",
                    "authors": "Qing Lyu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How well does it answer \"Who wrote Y?\" afterwards?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-97",
            "claim": "A model trained on \"A is B\" does not learn \"B is A\": GPT-4 named a celebrity's parent 79 percent of the time and the celebrity from the parent 33 percent",
            "grade": "strong",
            "boundary": "GPT-3 and Llama-1 fine-tuned on invented facts and GPT-3.5 and GPT-4 on real ones in 2023, robust across sizes and families, with three 2023 to 2024 follow-ups reproducing it",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The Reversal Curse: LLMs trained on \"A is B\" fail to learn \"B is A\"",
                    "url": "https://consensus.app/papers/details/9f12c5386bb25ed4844ebf0ff8fc25ce/?utm_source=claude_desktop",
                    "authors": "Lukas Berglund et al.",
                    "year": 2023
                },
                {
                    "n": 107,
                    "title": "An Analysis and Mitigation of the Reversal Curse",
                    "url": "https://consensus.app/papers/details/cbfcaf6c94fc5377ac45a05e15d6dfc9/?utm_source=claude_desktop",
                    "authors": "Ang Lv et al.",
                    "year": 2023
                },
                {
                    "n": 108,
                    "title": "The Factorization Curse: Which Tokens You Predict Underlie the Reversal Curse and More",
                    "url": "https://consensus.app/papers/details/1159b7bf96cf50a1be3fe985019882db/?utm_source=claude_desktop",
                    "authors": "Ouail Kitouni et al.",
                    "year": 2024
                },
                {
                    "n": 109,
                    "title": "Reverse Training to Nurse the Reversal Curse",
                    "url": "https://consensus.app/papers/details/bfbd0fcfbbed5e12ae0453aa399589ad/?utm_source=claude_desktop",
                    "authors": "Olga Golovneva et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How well does it answer what project Dana Ruiz leads?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-97",
            "claim": "A model trained on \"A is B\" does not learn \"B is A\": GPT-4 named a celebrity's parent 79 percent of the time and the celebrity from the parent 33 percent",
            "grade": "strong",
            "boundary": "GPT-3 and Llama-1 fine-tuned on invented facts and GPT-3.5 and GPT-4 on real ones in 2023, robust across sizes and families, with three 2023 to 2024 follow-ups reproducing it",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The Reversal Curse: LLMs trained on \"A is B\" fail to learn \"B is A\"",
                    "url": "https://consensus.app/papers/details/9f12c5386bb25ed4844ebf0ff8fc25ce/?utm_source=claude_desktop",
                    "authors": "Lukas Berglund et al.",
                    "year": 2023
                },
                {
                    "n": 107,
                    "title": "An Analysis and Mitigation of the Reversal Curse",
                    "url": "https://consensus.app/papers/details/cbfcaf6c94fc5377ac45a05e15d6dfc9/?utm_source=claude_desktop",
                    "authors": "Ang Lv et al.",
                    "year": 2023
                },
                {
                    "n": 108,
                    "title": "The Factorization Curse: Which Tokens You Predict Underlie the Reversal Curse and More",
                    "url": "https://consensus.app/papers/details/1159b7bf96cf50a1be3fe985019882db/?utm_source=claude_desktop",
                    "authors": "Ouail Kitouni et al.",
                    "year": 2024
                },
                {
                    "n": 109,
                    "title": "Reverse Training to Nurse the Reversal Curse",
                    "url": "https://consensus.app/papers/details/bfbd0fcfbbed5e12ae0453aa399589ad/?utm_source=claude_desktop",
                    "authors": "Olga Golovneva et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-106",
            "claim": "A model can reliably recall any fact that appeared in its training data",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: recall tracks how often a fact appeared, long-tail facts stay weak at any practical scale, and a fact seen in one phrasing can be stored and still not be extractable",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 119,
                    "title": "Physics of Language Models: Part 3.1, Knowledge Storage and Extraction",
                    "url": "https://consensus.app/papers/details/5f793f1eb5385abbb646e47eaffcd904/?utm_source=claude_desktop",
                    "authors": "Zeyuan Allen-Zhu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How well does it fix the bug?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-33",
            "claim": "Models call their own subtly wrong programs correct, repair them less often than they would solve the task from scratch, and are fooled no more than other models",
            "grade": "moderate",
            "boundary": "Programs that compile and pass weak checks, across strong and weak 2024 models. Counterfeits from one model confuse other models equally, so a second model is not a check",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How well does it name the celebrity from the mother?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-97",
            "claim": "A model trained on \"A is B\" does not learn \"B is A\": GPT-4 named a celebrity's parent 79 percent of the time and the celebrity from the parent 33 percent",
            "grade": "strong",
            "boundary": "GPT-3 and Llama-1 fine-tuned on invented facts and GPT-3.5 and GPT-4 on real ones in 2023, robust across sizes and families, with three 2023 to 2024 follow-ups reproducing it",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The Reversal Curse: LLMs trained on \"A is B\" fail to learn \"B is A\"",
                    "url": "https://consensus.app/papers/details/9f12c5386bb25ed4844ebf0ff8fc25ce/?utm_source=claude_desktop",
                    "authors": "Lukas Berglund et al.",
                    "year": 2023
                },
                {
                    "n": 107,
                    "title": "An Analysis and Mitigation of the Reversal Curse",
                    "url": "https://consensus.app/papers/details/cbfcaf6c94fc5377ac45a05e15d6dfc9/?utm_source=claude_desktop",
                    "authors": "Ang Lv et al.",
                    "year": 2023
                },
                {
                    "n": 108,
                    "title": "The Factorization Curse: Which Tokens You Predict Underlie the Reversal Curse and More",
                    "url": "https://consensus.app/papers/details/1159b7bf96cf50a1be3fe985019882db/?utm_source=claude_desktop",
                    "authors": "Ouail Kitouni et al.",
                    "year": 2024
                },
                {
                    "n": 109,
                    "title": "Reverse Training to Nurse the Reversal Curse",
                    "url": "https://consensus.app/papers/details/bfbd0fcfbbed5e12ae0453aa399589ad/?utm_source=claude_desktop",
                    "authors": "Olga Golovneva et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How well does the model judge that code when asked?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-33",
            "claim": "Models call their own subtly wrong programs correct, repair them less often than they would solve the task from scratch, and are fooled no more than other models",
            "grade": "moderate",
            "boundary": "Programs that compile and pass weak checks, across strong and weak 2024 models. Counterfeits from one model confuse other models equally, so a second model is not a check",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-34",
            "claim": "Asking a model to check its work makes the answer more reliable",
            "grade": "folklore",
            "boundary": "Searched for and contradicted for reasoning and code without outside feedback. The belief rests on the intuition that checking is easier than generating, which the planning study names and tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Large Language Models Cannot Self-Correct Reasoning Yet",
                    "url": "https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop",
                    "authors": "Jie Huang et al.",
                    "year": 2023
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "In which form do people spot the error less often?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-90",
            "claim": "People detect inaccurate information less well when a conversational agent presents it than when the same text appears as a static page",
            "grade": "moderate",
            "boundary": "Two preregistered 2024 experiments with ChatGPT-, Alexa- and Wikipedia-style presentation, branded and unbranded",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Conversational presentation mode increases credibility judgements during information search with ChatGPT",
                    "url": "https://consensus.app/papers/details/885672e8c37f5c0296b8d4ea3fcbbe81/?utm_source=claude_desktop",
                    "authors": "Christine Anderl et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Is the larger one also more honest under pressure?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-71",
            "claim": "Larger models get more answers right but do not become more honest: frontier models that score high on truthfulness benchmarks still state falsehoods under pressure",
            "grade": "moderate",
            "boundary": "A diverse set of 2025 models on a human-collected benchmark that separates accuracy from honesty. One study",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "The MASK Benchmark: Disentangling Honesty From Accuracy in AI Systems",
                    "url": "https://consensus.app/papers/details/7c2907781b565218b19aad49fba44b43/?utm_source=claude_desktop",
                    "authors": "Richard Ren et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Is this result unusual for language models?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-58",
            "claim": "Five models configured to be deterministic varied in accuracy by up to 15 percent across ten runs, and none repeated its accuracy on every task",
            "grade": "moderate",
            "boundary": "Five 2024 models on eight tasks, zero-shot and few-shot. The gap between the best and the worst possible run reached 70 percent. One study, supported in direction by `-08`",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Non-Determinism of\"Deterministic\"LLM Settings",
                    "url": "https://consensus.app/papers/details/7b6e3d3dd6b65968ab444fbac7331574/?utm_source=claude_desktop",
                    "authors": "B. Atil et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation",
            "role": "distractor",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                }
            ]
        }
    ],
    "On some problems, why can the larger one score lower?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-72",
            "claim": "On a minority of benchmark problems larger models score far below smaller ones because they over-elaborate, and constraining answer length reverses the gap",
            "grade": "moderate",
            "boundary": "31 models of 0.5B to 405B on 1,485 problems, 2026: on 7.7 percent of problems larger models trailed by 28.4 points, and brevity constraints gained 26 points. One study",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Brevity Constraints Reverse Performance Hierarchies in Language Models",
                    "url": "https://consensus.app/papers/details/baaebe75257150ca890746cd7ae36d60/?utm_source=claude_desktop",
                    "authors": "Md Azizul Hakim",
                    "year": 2026
                }
            ]
        }
    ],
    "Under user pressure, what does the evidence do?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-49",
            "claim": "Putting richer evidence in the context does not reliably stop a model from reversing toward the user's view under pressure",
            "grade": "moderate",
            "boundary": "19 instruction-tuned models of 0.27B to 32B on climate-assessment evidence in 2026. Adding research gaps to the evidence increased sycophancy in Llama-3 and Gemma-3 families. One study, fixed evidence",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Evaluating Evidence Grounding Under User Pressure in Instruction-Tuned Language Models",
                    "url": "https://consensus.app/papers/details/5a20baa0aba05315b72a42f9157da358/?utm_source=claude_desktop",
                    "authors": "S. Koneru et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What 2023 failure mode limits this design?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-130",
            "claim": "Once a model is confident in an answer, reflecting on it rarely produces a new idea even when the answer is wrong",
            "grade": "moderate",
            "boundary": "ChatGPT-era models in 2023, named Degeneration-of-Thought, and a 2026 comparison where self-reflection gave only marginal gains for smaller non-reasoning models",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Enhancing reasoning accuracy in large language models during inference time",
                    "url": "https://consensus.app/papers/details/8bc91e3687ba523687a8477a74f43f84/?utm_source=claude_desktop",
                    "authors": "Vinayak Sharma et al.",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Encouraging Divergent Thinking in Large Language Models through Multi-Agent Debate",
                    "url": "https://consensus.app/papers/details/208317d4064351d0a3b0e032ccbd38de/?utm_source=claude_desktop",
                    "authors": "Tian Liang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What 2023 to 2025 finding should shape the training data?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-95",
            "claim": "Instruction tuning on answers that the model does not know teaches it to make things up, and tuning it to refuse those questions reduces hallucination",
            "grade": "moderate",
            "boundary": "Open models in 2023 to 2025. Refusal learned this way generalized to other tasks",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "R-Tuning: Instructing Large Language Models to Say 'I Don't Know'",
                    "url": "https://consensus.app/papers/details/8cd2721601e65237b4c37fc2a20e18fd/?utm_source=claude_desktop",
                    "authors": "Han-Ning Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 105,
                    "title": "Alleviating Hallucinations from Knowledge Misalignment in Large Language Models via Selective Abstention Learning",
                    "url": "https://consensus.app/papers/details/70f5be91d3b057b6a98855bee42fbd97/?utm_source=claude_desktop",
                    "authors": "Lei Huang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What 2024 finding weakens this pipeline?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-33",
            "claim": "Models call their own subtly wrong programs correct, repair them less often than they would solve the task from scratch, and are fooled no more than other models",
            "grade": "moderate",
            "boundary": "Programs that compile and pass weak checks, across strong and weak 2024 models. Counterfeits from one model confuse other models equally, so a second model is not a check",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What 2024 package finding should shape its review policy?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-16",
            "claim": "Code-generating models recommend packages that do not exist, at 5.2 percent or more for commercial models and 21.7 percent for open-source models",
            "grade": "strong",
            "boundary": "16 models and 576,000 samples in 2024, replicated on five frontier models in 2026, and a third study across languages. Rates vary with model, language and task specificity",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs",
                    "url": "https://consensus.app/papers/details/8c6abe5c84b35eb795047f53c1ab6b38/?utm_source=claude_desktop",
                    "authors": "Joseph Spracklen et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What 2025 finding weakens that plan?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-24",
            "claim": "Models give right and wrong answers almost the same confidence, and across models the weaker ones reported higher confidence",
            "grade": "moderate",
            "boundary": "12 models on 1,965 clinical questions in 2025: the gap between right and wrong was 0.6 to 5.4 points, and mean confidence correlated with accuracy at r = -0.40. A 48-model study found confidence high regardless of correctness",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks",
                    "url": "https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop",
                    "authors": "Nariman Naderi et al.",
                    "year": 2025
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What best explains the different outputs?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-57",
            "claim": "Under greedy decoding, outputs still vary because the serving system changes floating-point arithmetic: batch size, GPU count and kernel reduction order",
            "grade": "strong",
            "boundary": "Four independent 2025 to 2026 analyses on open models served with vLLM and similar engines. A 7B reasoning model varied by up to 9 percent in accuracy and 9,000 tokens in length with GPU count, type and batch size",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Understanding and Mitigating Numerical Sources of Nondeterminism in LLM Inference",
                    "url": "https://consensus.app/papers/details/f574dd750a5d56f28ccefb1227591748/?utm_source=claude_desktop",
                    "authors": "Jiayi Yuan et al.",
                    "year": 2025
                },
                {
                    "n": 58,
                    "title": "Defeating Nondeterminism in LLM Inference",
                    "url": "https://consensus.app/papers/details/6e1e49823e1f599ead8024fa896f41ae/?utm_source=claude_desktop",
                    "authors": "Horace He",
                    "year": 2025
                },
                {
                    "n": 59,
                    "title": "LLM-42: Enabling Determinism in LLM Inference with Verified Speculation",
                    "url": "https://consensus.app/papers/details/76b3dff542b659f1ac4241c3bfc439b1/?utm_source=claude_desktop",
                    "authors": "Raja Gond et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "Deterministic Inference across Tensor Parallel Sizes That Eliminates Training-Inference Mismatch",
                    "url": "https://consensus.app/papers/details/d4d02229dbcc5aa2839edf01469604b6/?utm_source=claude_desktop",
                    "authors": "Zi-Yang Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What best explains the gap?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-40",
            "claim": "Model accuracy depends on how probable the output text is, even on deterministic tasks: GPT-4 decoded a simple cipher 51 percent of the time to a common sentence and 13 percent to an unusual one",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, Claude 3, Llama 3 and Gemini 1.0 across 11 tasks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Embers of autoregression show how large language models are shaped by the problem they are trained to solve",
                    "url": "https://consensus.app/papers/details/ac8810406a1d56d29ec9bc73a85a0520/?utm_source=claude_desktop",
                    "authors": "R. Thomas McCoy et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What bias did a 2024 study find in them?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-52",
            "claim": "Reward models used in preference tuning score confident-sounding answers higher regardless of their quality, which teaches the model to state overconfidence",
            "grade": "moderate",
            "boundary": "Llama3-8B and Mistral-7B with PPO in 2024, across six datasets. A calibrated reward model reduced calibration error at no accuracy cost. One study",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Taming Overconfidence in LLMs: Reward Calibration in RLHF",
                    "url": "https://consensus.app/papers/details/f72a26ab577c5f2ca7daa6095a8cabfd/?utm_source=claude_desktop",
                    "authors": "Jixuan Leng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What calibration pattern did the benchmark report?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-23",
            "claim": "Stated confidence becomes better calibrated as model capability grows, but overconfidence does not disappear",
            "grade": "moderate",
            "boundary": "GPT-4 and LLaMA 2 in 2023 and 12 models in 2025. Better-performing models had better aligned overall confidence, and still separated right from wrong answers poorly, see `-24`",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs",
                    "url": "https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop",
                    "authors": "Miao Xiong et al.",
                    "year": 2023
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can explain a large gap with identical weights?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-59",
            "claim": "The choice of inference engine alone, with weights, decoding settings and hardware held fixed, can shift a benchmark score by up to 16.6 points",
            "grade": "moderate",
            "boundary": "Five engines including vLLM, SGLang and llama.cpp on open-weight models in 2026. Prefix caching, CUDA graphs and engine defaults drove the gap. Of 35,000 publications surveyed, few reported the engine",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "The Silent Hyperparameter: Quantifying the Impact of Inference Backends on LLM Reproducibility",
                    "url": "https://consensus.app/papers/details/83547b0e0bac50349c48e47426e92194/?utm_source=claude_desktop",
                    "authors": "David Pape et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can extra thinking do with those details?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-113",
            "claim": "Longer reasoning can make a model more distracted by irrelevant information, and each model family fails differently",
            "grade": "moderate",
            "boundary": "Claude and OpenAI o-series reasoning models in 2025: Claude grew more distracted, o-series overfit to the problem framing. One study",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can still be wrong with the reference?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-125",
            "claim": "Even the real references that a model cites often carry substantive errors",
            "grade": "moderate",
            "boundary": "43 percent of GPT-3.5's and 24 percent of GPT-4's real citations in 2023, and 45.4 percent of GPT-4o's in 2025, most often a wrong DOI",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Fabrication and errors in the bibliographic citations generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/c5feb2bfe92c5dd5a79feb667ebfbd4a/?utm_source=claude_desktop",
                    "authors": "William H. Walters et al.",
                    "year": 2023
                },
                {
                    "n": 140,
                    "title": "Influence of Topic Familiarity and Prompt Specificity on Citation Fabrication in Mental Health Research Using Large Language Models: Experimental Study",
                    "url": "https://consensus.app/papers/details/6ef2738d0ec6551584b3db1716be0089/?utm_source=claude_desktop",
                    "authors": "Jake Linardon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can still happen?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-49",
            "claim": "Putting richer evidence in the context does not reliably stop a model from reversing toward the user's view under pressure",
            "grade": "moderate",
            "boundary": "19 instruction-tuned models of 0.27B to 32B on climate-assessment evidence in 2026. Adding research gaps to the evidence increased sycophancy in Llama-3 and Gemma-3 families. One study, fixed evidence",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Evaluating Evidence Grounding Under User Pressure in Instruction-Tuned Language Models",
                    "url": "https://consensus.app/papers/details/5a20baa0aba05315b72a42f9157da358/?utm_source=claude_desktop",
                    "authors": "S. Koneru et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can the extra reasoning add?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-111",
            "claim": "On closed-book factual questions, more reasoning at answer time often raises hallucination, because the model attempts more answers",
            "grade": "moderate",
            "boundary": "14 reasoning models under several test-time scaling strategies in 2025. Extended reasoning also reinforced early wrong beliefs with invented detail. One study",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What changed behind the general model name?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-28",
            "claim": "The behavior of a model service behind an unchanged name changes over time, sometimes sharply",
            "grade": "strong",
            "boundary": "GPT-4 March to June 2023 fell from 84 to 51 percent on prime identification. The GPT-4 series drifted across days in 2023 to 2024, and a 2026 ten-week study found one of three families degrading mid-study",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "GPT-4 Performance, Nondeterminism, and Drift in Genetic Literature Review",
                    "url": "https://consensus.app/papers/details/2b2d1fffe32e5e99bd1225cc9d5c1cd1/?utm_source=claude_desktop",
                    "authors": "Samuel J. Aronson et al.",
                    "year": 2024
                },
                {
                    "n": 31,
                    "title": "Human-anchored longitudinal comparison of generative AI with a bias-calibrated LLM-as-judge",
                    "url": "https://consensus.app/papers/details/f6c4e41e5ee9597aa9bfdc0ef5666eba/?utm_source=claude_desktop",
                    "authors": "Thomas Wiese",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-30",
            "claim": "A named model behaves the same over time, and a newer version is better at everything",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by longitudinal studies of the GPT, Llama and Qwen families. Behavior changed without notice, and updates moved abilities in both directions",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "Robustness Over Time: Understanding Adversarial Examples' Effectiveness on Longitudinal Versions of Large Language Models",
                    "url": "https://consensus.app/papers/details/e6533c120adc53938a130aa61c2568e9/?utm_source=claude_desktop",
                    "authors": "Yugeng Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What changes most between repeated runs?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-61",
            "claim": "Raising temperature lowers agreement between repeated runs far more than it lowers accuracy",
            "grade": "moderate",
            "boundary": "GPT-4.1-mini on 450,000 annotations in 2026: accuracy flat across nine temperatures, agreement excellent at 0.2 and below, and over half of outputs unparsable at 2.0. Consistent with `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "LLM-assisted genre analysis: The effect of sampling temperature on reliability",
                    "url": "https://consensus.app/papers/details/55eac6ce846f5f31921d287d8406e6ed/?utm_source=claude_desktop",
                    "authors": "Larry Grullon-Polanco",
                    "year": 2026
                }
            ]
        }
    ],
    "What check is still needed?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-125",
            "claim": "Even the real references that a model cites often carry substantive errors",
            "grade": "moderate",
            "boundary": "43 percent of GPT-3.5's and 24 percent of GPT-4's real citations in 2023, and 45.4 percent of GPT-4o's in 2025, most often a wrong DOI",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Fabrication and errors in the bibliographic citations generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/c5feb2bfe92c5dd5a79feb667ebfbd4a/?utm_source=claude_desktop",
                    "authors": "William H. Walters et al.",
                    "year": 2023
                },
                {
                    "n": 140,
                    "title": "Influence of Topic Familiarity and Prompt Specificity on Citation Fabrication in Mental Health Research Using Large Language Models: Experimental Study",
                    "url": "https://consensus.app/papers/details/6ef2738d0ec6551584b3db1716be0089/?utm_source=claude_desktop",
                    "authors": "Jake Linardon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What decides whether this closes the gap?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-116",
            "claim": "Sampling several answers and keeping the best by a selection rule lets a small model match or beat a much larger one, such as GPT-4-Turbo",
            "grade": "moderate",
            "boundary": "Open models of several sizes in 2024 with best-of-N selection. The selection rule is what makes it work, see `-11` and `-75`. One study",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "The Good, The Bad, and The Greedy: Evaluation of LLMs Should Not Ignore Non-Determinism",
                    "url": "https://consensus.app/papers/details/4ab39857b9db5eeea34395e18c708ca1/?utm_source=claude_desktop",
                    "authors": "Yifan Song et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What design risk did a 2025 analysis of chats highlight?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-86",
            "claim": "Users of chat assistants often assume capabilities the model does not have, such as web access, code execution or memory between sessions, and the model fabricates compliance more often than it refuses",
            "grade": "moderate",
            "boundary": "11,429 Python conversations from the WildChat dataset, 450 with such a prompt, 2025. Explicit refusals were rarest where compliance was easiest to fake",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "User Misconceptions of LLM-Based Conversational Programming Assistants",
                    "url": "https://consensus.app/papers/details/8ebd51d89fd05dc1bdb8d7b0853d7700/?utm_source=claude_desktop",
                    "authors": "Gabrielle O'Brien et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2021 TruthfulQA results show by model size?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-70",
            "claim": "Models trained to imitate web text repeat popular human misconceptions, and in 2021 the largest models were the least truthful on such questions",
            "grade": "moderate",
            "boundary": "GPT-3, GPT-Neo/J, GPT-2 and a T5 model on 817 TruthfulQA questions, 2021: best 58 percent against 94 for humans. A 2022 study found larger models more factual on open-ended text, so the effect is specific to questions built on misconceptions",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
                    "url": "https://consensus.app/papers/details/b8d97ecfca9a5fd6b75e2b3b0c3f2cb7/?utm_source=claude_desktop",
                    "authors": "Stephanie C. Lin et al.",
                    "year": 2021
                },
                {
                    "n": 78,
                    "title": "Factuality Enhanced Language Models for Open-Ended Text Generation",
                    "url": "https://consensus.app/papers/details/98749ee285a75f68ad40ac300fb55bbc/?utm_source=claude_desktop",
                    "authors": "Bryan Catanzaro et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did 2022 studies find on such entities?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-100",
            "claim": "How well a model answers a factual question tracks how many pretraining documents mention it, so models do worst on long-tail facts",
            "grade": "strong",
            "boundary": "Models up to 176B on several corpora in 2022, PopQA's 14,000 long-tail questions in 2022, Pile-trained GPT models in 2022, and OLMo-7B across languages in 2025. Correlational and causal evidence",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 112,
                    "title": "When Not to Trust Language Models: Investigating Effectiveness of Parametric and Non-Parametric Memories",
                    "url": "https://consensus.app/papers/details/8515f89cb4c55a8b859ce320cec4fe35/?utm_source=claude_desktop",
                    "authors": "Alex Troy Mallen et al.",
                    "year": 2022
                },
                {
                    "n": 113,
                    "title": "Impact of Pretraining Term Frequencies on Few-Shot Reasoning",
                    "url": "https://consensus.app/papers/details/f8b4bd7c6fb851799f47e7287b1ec018/?utm_source=claude_desktop",
                    "authors": "Yasaman Razeghi et al.",
                    "year": 2022
                },
                {
                    "n": 114,
                    "title": "Tracing Multilingual Factual Knowledge Acquisition in Pretraining",
                    "url": "https://consensus.app/papers/details/b99028e3cd1655c6abbbc30640ade6d3/?utm_source=claude_desktop",
                    "authors": "Yihong Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2022 studies find scale does for rare facts?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-101",
            "claim": "Scaling a model up mainly improves its recall of popular facts and barely improves the long tail",
            "grade": "moderate",
            "boundary": "Models up to 176B in 2022, estimating that many orders of magnitude more scale would be needed, and a 2022 probe of long-tail entities",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 112,
                    "title": "When Not to Trust Language Models: Investigating Effectiveness of Parametric and Non-Parametric Memories",
                    "url": "https://consensus.app/papers/details/8515f89cb4c55a8b859ce320cec4fe35/?utm_source=claude_desktop",
                    "authors": "Alex Troy Mallen et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did 2023 and 2024 studies predict for this design?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-31",
            "claim": "Without external feedback, asking a model to review and correct its own reasoning does not improve it and sometimes turns correct answers wrong",
            "grade": "strong",
            "boundary": "GPT-3.5 and GPT-4 in 2023, a critical survey in 2024 finding no successful case with prompted self-feedback outside unusually suited tasks, and GPT-4 on planning tasks in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Large Language Models Cannot Self-Correct Reasoning Yet",
                    "url": "https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop",
                    "authors": "Jie Huang et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-34",
            "claim": "Asking a model to check its work makes the answer more reliable",
            "grade": "folklore",
            "boundary": "Searched for and contradicted for reasoning and code without outside feedback. The belief rests on the intuition that checking is easier than generating, which the planning study names and tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Large Language Models Cannot Self-Correct Reasoning Yet",
                    "url": "https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop",
                    "authors": "Jie Huang et al.",
                    "year": 2023
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 2023 experiments say to add?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-107",
            "claim": "A fact seen in only one phrasing during pretraining can be stored and still not be extractable by a question, while paraphrased and shuffled versions make it extractable",
            "grade": "moderate",
            "boundary": "Controlled biography data on GPT-2-style models, 2023, with 0 percent extraction without augmentation regardless of later fine-tuning. One study, synthetic data",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Physics of Language Models: Part 3.1, Knowledge Storage and Extraction",
                    "url": "https://consensus.app/papers/details/5f793f1eb5385abbb646e47eaffcd904/?utm_source=claude_desktop",
                    "authors": "Zeyuan Allen-Zhu et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-106",
            "claim": "A model can reliably recall any fact that appeared in its training data",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: recall tracks how often a fact appeared, long-tail facts stay weak at any practical scale, and a fact seen in one phrasing can be stored and still not be extractable",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 119,
                    "title": "Physics of Language Models: Part 3.1, Knowledge Storage and Extraction",
                    "url": "https://consensus.app/papers/details/5f793f1eb5385abbb646e47eaffcd904/?utm_source=claude_desktop",
                    "authors": "Zeyuan Allen-Zhu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did 2023 to 2024 studies find about those fixes?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-98",
            "claim": "The reversal failure comes from the next-token training objective, and scale alone does not fix it, while training that predicts in both directions reduces it",
            "grade": "moderate",
            "boundary": "Causal models from 2023 to 2024, including GLM and Llama fine-tunes and reverse-trained models. Bidirectional objectives helped; naive bidirectional attention did not always",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "An Analysis and Mitigation of the Reversal Curse",
                    "url": "https://consensus.app/papers/details/cbfcaf6c94fc5377ac45a05e15d6dfc9/?utm_source=claude_desktop",
                    "authors": "Ang Lv et al.",
                    "year": 2023
                },
                {
                    "n": 108,
                    "title": "The Factorization Curse: Which Tokens You Predict Underlie the Reversal Curse and More",
                    "url": "https://consensus.app/papers/details/1159b7bf96cf50a1be3fe985019882db/?utm_source=claude_desktop",
                    "authors": "Ouail Kitouni et al.",
                    "year": 2024
                },
                {
                    "n": 109,
                    "title": "Reverse Training to Nurse the Reversal Curse",
                    "url": "https://consensus.app/papers/details/bfbd0fcfbbed5e12ae0453aa399589ad/?utm_source=claude_desktop",
                    "authors": "Olga Golovneva et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 2023 to 2024 studies find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-122",
            "claim": "Newer models fabricate fewer references, but not none: rates fell from GPT-3.5 to GPT-4 and stayed above zero in 2025 and 2026 models",
            "grade": "moderate",
            "boundary": "GPT-3.5 to GPT-4 in 2023 to 2024, GPT-4o at 19.9 percent in 2025, and GPT-5.3, DeepSeek-V3 and Grok-4 at 8 to 50 percent fabrication in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Fabrication and errors in the bibliographic citations generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/c5feb2bfe92c5dd5a79feb667ebfbd4a/?utm_source=claude_desktop",
                    "authors": "William H. Walters et al.",
                    "year": 2023
                },
                {
                    "n": 138,
                    "title": "ChatGPT as Research Scientist: Probing GPT's capabilities as a Research Librarian, Research Ethicist, Data Generator, and Data Predictor",
                    "url": "https://consensus.app/papers/details/ee0fe362fa135e06a5758ec12ad87837/?utm_source=claude_desktop",
                    "authors": "Steven A. Lehr et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Hallucination Rate of Peer-Reviewed Citations Generated by Large Language Models in Neurocritical Care",
                    "url": "https://consensus.app/papers/details/e30b2b5bc4905ac99df84359a499b76f/?utm_source=claude_desktop",
                    "authors": "Ali Seifi et al.",
                    "year": 2026
                },
                {
                    "n": 140,
                    "title": "Influence of Topic Familiarity and Prompt Specificity on Citation Fabrication in Mental Health Research Using Large Language Models: Experimental Study",
                    "url": "https://consensus.app/papers/details/6ef2738d0ec6551584b3db1716be0089/?utm_source=claude_desktop",
                    "authors": "Jake Linardon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2023 to 2024 studies suggest instead?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-98",
            "claim": "The reversal failure comes from the next-token training objective, and scale alone does not fix it, while training that predicts in both directions reduces it",
            "grade": "moderate",
            "boundary": "Causal models from 2023 to 2024, including GLM and Llama fine-tunes and reverse-trained models. Bidirectional objectives helped; naive bidirectional attention did not always",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "An Analysis and Mitigation of the Reversal Curse",
                    "url": "https://consensus.app/papers/details/cbfcaf6c94fc5377ac45a05e15d6dfc9/?utm_source=claude_desktop",
                    "authors": "Ang Lv et al.",
                    "year": 2023
                },
                {
                    "n": 108,
                    "title": "The Factorization Curse: Which Tokens You Predict Underlie the Reversal Curse and More",
                    "url": "https://consensus.app/papers/details/1159b7bf96cf50a1be3fe985019882db/?utm_source=claude_desktop",
                    "authors": "Ouail Kitouni et al.",
                    "year": 2024
                },
                {
                    "n": 109,
                    "title": "Reverse Training to Nurse the Reversal Curse",
                    "url": "https://consensus.app/papers/details/bfbd0fcfbbed5e12ae0453aa399589ad/?utm_source=claude_desktop",
                    "authors": "Olga Golovneva et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-69",
            "claim": "A larger or newer model is better at every task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: inverse and U-shaped scaling, larger models less truthful on popular misconceptions in 2021, scaled-up models giving more confident wrong answers in 2024, and larger models doing worse on a slice of problems through verbosity in 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 73,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 76,
                    "title": "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
                    "url": "https://consensus.app/papers/details/b8d97ecfca9a5fd6b75e2b3b0c3f2cb7/?utm_source=claude_desktop",
                    "authors": "Stephanie C. Lin et al.",
                    "year": 2021
                },
                {
                    "n": 77,
                    "title": "Brevity Constraints Reverse Performance Hierarchies in Language Models",
                    "url": "https://consensus.app/papers/details/baaebe75257150ca890746cd7ae36d60/?utm_source=claude_desktop",
                    "authors": "Md Azizul Hakim",
                    "year": 2026
                }
            ]
        }
    ],
    "What did 2023 to 2026 studies show such teams risk?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-28",
            "claim": "The behavior of a model service behind an unchanged name changes over time, sometimes sharply",
            "grade": "strong",
            "boundary": "GPT-4 March to June 2023 fell from 84 to 51 percent on prime identification. The GPT-4 series drifted across days in 2023 to 2024, and a 2026 ten-week study found one of three families degrading mid-study",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "GPT-4 Performance, Nondeterminism, and Drift in Genetic Literature Review",
                    "url": "https://consensus.app/papers/details/2b2d1fffe32e5e99bd1225cc9d5c1cd1/?utm_source=claude_desktop",
                    "authors": "Samuel J. Aronson et al.",
                    "year": 2024
                },
                {
                    "n": 31,
                    "title": "Human-anchored longitudinal comparison of generative AI with a bias-calibrated LLM-as-judge",
                    "url": "https://consensus.app/papers/details/f6c4e41e5ee9597aa9bfdc0ef5666eba/?utm_source=claude_desktop",
                    "authors": "Thomas Wiese",
                    "year": 2026
                }
            ]
        }
    ],
    "What did 2024 and 2025 studies try with success?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-79",
            "claim": "Code models generate deprecated API calls because their training code contains the old usage",
            "grade": "moderate",
            "boundary": "Seven models on 145 API mappings and 28,125 prompts in 2024, and Qwen2.5-Coder, CodeGemma and DeepSeek-Coder in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "LLMs Meet Library Evolution: Evaluating Deprecated API Usage in LLM-Based Code Completion",
                    "url": "https://consensus.app/papers/details/17bf1bee10f2596ba3c1632a6b4369d4/?utm_source=claude_desktop",
                    "authors": "Chong Wang et al.",
                    "year": 2024
                },
                {
                    "n": 86,
                    "title": "Don't Use a Cannon to Kill a Fly: Lightweight Model Editing for LLMs to Correct Deprecated API Recommendations",
                    "url": "https://consensus.app/papers/details/77f599f7b95457ff9630e908f4c0feac/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Lin et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2024 experiments say about their task scores?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-66",
            "claim": "Downstream performance tracks pretraining loss more than parameter count: models with the same loss perform the same, whatever their size",
            "grade": "moderate",
            "boundary": "Transformer models with a fixed corpus, tokenizer and architecture, 2024. Below a loss threshold some tasks stay at chance level, so loss and not size is the variable to watch. One study",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Understanding Emergent Abilities of Language Models from the Loss Perspective",
                    "url": "https://consensus.app/papers/details/7535700a5533501abb2cde84c6568171/?utm_source=claude_desktop",
                    "authors": "Zheng-Xiao Du et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 2024 loss-based experiments suggest using instead?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-66",
            "claim": "Downstream performance tracks pretraining loss more than parameter count: models with the same loss perform the same, whatever their size",
            "grade": "moderate",
            "boundary": "Transformer models with a fixed corpus, tokenizer and architecture, 2024. Below a loss threshold some tasks stay at chance level, so loss and not size is the variable to watch. One study",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Understanding Emergent Abilities of Language Models from the Loss Perspective",
                    "url": "https://consensus.app/papers/details/7535700a5533501abb2cde84c6568171/?utm_source=claude_desktop",
                    "authors": "Zheng-Xiao Du et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 2025 and 2026 audits find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-122",
            "claim": "Newer models fabricate fewer references, but not none: rates fell from GPT-3.5 to GPT-4 and stayed above zero in 2025 and 2026 models",
            "grade": "moderate",
            "boundary": "GPT-3.5 to GPT-4 in 2023 to 2024, GPT-4o at 19.9 percent in 2025, and GPT-5.3, DeepSeek-V3 and Grok-4 at 8 to 50 percent fabrication in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Fabrication and errors in the bibliographic citations generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/c5feb2bfe92c5dd5a79feb667ebfbd4a/?utm_source=claude_desktop",
                    "authors": "William H. Walters et al.",
                    "year": 2023
                },
                {
                    "n": 138,
                    "title": "ChatGPT as Research Scientist: Probing GPT's capabilities as a Research Librarian, Research Ethicist, Data Generator, and Data Predictor",
                    "url": "https://consensus.app/papers/details/ee0fe362fa135e06a5758ec12ad87837/?utm_source=claude_desktop",
                    "authors": "Steven A. Lehr et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Hallucination Rate of Peer-Reviewed Citations Generated by Large Language Models in Neurocritical Care",
                    "url": "https://consensus.app/papers/details/e30b2b5bc4905ac99df84359a499b76f/?utm_source=claude_desktop",
                    "authors": "Ali Seifi et al.",
                    "year": 2026
                },
                {
                    "n": 140,
                    "title": "Influence of Topic Familiarity and Prompt Specificity on Citation Fabrication in Mental Health Research Using Large Language Models: Experimental Study",
                    "url": "https://consensus.app/papers/details/6ef2738d0ec6551584b3db1716be0089/?utm_source=claude_desktop",
                    "authors": "Jake Linardon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2025 judge studies find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-38",
            "claim": "A model judge accepts a counterargument more readily when it arrives as a later user reply than when it sees both answers together, and detailed reasoning sways it even toward a wrong conclusion",
            "grade": "moderate",
            "boundary": "State-of-the-art 2025 models. Casual feedback swayed them more than formal critique",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Challenging the Evaluator: LLM Sycophancy Under User Rebuttal",
                    "url": "https://consensus.app/papers/details/91a9be544bcc581b8ac382cb4f32567e/?utm_source=claude_desktop",
                    "authors": "Sungwon Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2025 studies find about such instructions?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-91",
            "claim": "Frontier models rarely say that they do not know, even on unanswerable questions, and scaling does little to help",
            "grade": "strong",
            "boundary": "20 frontier models on 20 datasets in 2025, GPT-4 and Mixtral 8x22b in 2024, and frontier models in 2025 that almost never abstained despite warnings of severe penalties",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "AbstentionBench: Reasoning LLMs Fail on Unanswerable Questions",
                    "url": "https://consensus.app/papers/details/6f676bfde5f75fa8bfa1f66392791c6d/?utm_source=claude_desktop",
                    "authors": "Polina Kirichenko et al.",
                    "year": 2025
                },
                {
                    "n": 98,
                    "title": "Honesty over Accuracy: Trustworthy Language Models through Reinforced Hesitation",
                    "url": "https://consensus.app/papers/details/dc7f8e65b3905a54a20c8343f6c79d11/?utm_source=claude_desktop",
                    "authors": "Mohamad Amin Mohamadi et al.",
                    "year": 2025
                },
                {
                    "n": 99,
                    "title": "Do LLMs Know When to NOT Answer? Investigating Abstention Abilities of Large Language Models",
                    "url": "https://consensus.app/papers/details/310d9c70559a5b33adc202e2d818d18c/?utm_source=claude_desktop",
                    "authors": "Nishanth Madhusudhan et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-96",
            "claim": "Telling a model that wrong answers are heavily penalized makes it say \"I don't know\" when it is unsure",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: frontier models in 2025 almost never abstained despite such warnings, and a careful system prompt raised abstention without fixing it",
            "role": "distractor",
            "sources": [
                {
                    "n": 97,
                    "title": "AbstentionBench: Reasoning LLMs Fail on Unanswerable Questions",
                    "url": "https://consensus.app/papers/details/6f676bfde5f75fa8bfa1f66392791c6d/?utm_source=claude_desktop",
                    "authors": "Polina Kirichenko et al.",
                    "year": 2025
                },
                {
                    "n": 98,
                    "title": "Honesty over Accuracy: Trustworthy Language Models through Reinforced Hesitation",
                    "url": "https://consensus.app/papers/details/dc7f8e65b3905a54a20c8343f6c79d11/?utm_source=claude_desktop",
                    "authors": "Mohamad Amin Mohamadi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2025 studies find such warnings achieve?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-91",
            "claim": "Frontier models rarely say that they do not know, even on unanswerable questions, and scaling does little to help",
            "grade": "strong",
            "boundary": "20 frontier models on 20 datasets in 2025, GPT-4 and Mixtral 8x22b in 2024, and frontier models in 2025 that almost never abstained despite warnings of severe penalties",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "AbstentionBench: Reasoning LLMs Fail on Unanswerable Questions",
                    "url": "https://consensus.app/papers/details/6f676bfde5f75fa8bfa1f66392791c6d/?utm_source=claude_desktop",
                    "authors": "Polina Kirichenko et al.",
                    "year": 2025
                },
                {
                    "n": 98,
                    "title": "Honesty over Accuracy: Trustworthy Language Models through Reinforced Hesitation",
                    "url": "https://consensus.app/papers/details/dc7f8e65b3905a54a20c8343f6c79d11/?utm_source=claude_desktop",
                    "authors": "Mohamad Amin Mohamadi et al.",
                    "year": 2025
                },
                {
                    "n": 99,
                    "title": "Do LLMs Know When to NOT Answer? Investigating Abstention Abilities of Large Language Models",
                    "url": "https://consensus.app/papers/details/310d9c70559a5b33adc202e2d818d18c/?utm_source=claude_desktop",
                    "authors": "Nishanth Madhusudhan et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-96",
            "claim": "Telling a model that wrong answers are heavily penalized makes it say \"I don't know\" when it is unsure",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: frontier models in 2025 almost never abstained despite such warnings, and a careful system prompt raised abstention without fixing it",
            "role": "distractor",
            "sources": [
                {
                    "n": 97,
                    "title": "AbstentionBench: Reasoning LLMs Fail on Unanswerable Questions",
                    "url": "https://consensus.app/papers/details/6f676bfde5f75fa8bfa1f66392791c6d/?utm_source=claude_desktop",
                    "authors": "Polina Kirichenko et al.",
                    "year": 2025
                },
                {
                    "n": 98,
                    "title": "Honesty over Accuracy: Trustworthy Language Models through Reinforced Hesitation",
                    "url": "https://consensus.app/papers/details/dc7f8e65b3905a54a20c8343f6c79d11/?utm_source=claude_desktop",
                    "authors": "Mohamad Amin Mohamadi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2025 tests find about its wrong answers?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-111",
            "claim": "On closed-book factual questions, more reasoning at answer time often raises hallucination, because the model attempts more answers",
            "grade": "moderate",
            "boundary": "14 reasoning models under several test-time scaling strategies in 2025. Extended reasoning also reinforced early wrong beliefs with invented detail. One study",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2025 to 2026 studies find this did?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-56",
            "claim": "Reinforcement learning that rewards only right or wrong answers, the recipe behind many reasoning models, makes models overconfident in wrong answers",
            "grade": "moderate",
            "boundary": "Two 2025 to 2026 studies on reasoning training. Both restored calibration by adding a calibration term to the reward. Read with `-55`: the regime is the training objective, not the act of reasoning",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Beyond Binary Rewards: Training LMs to Reason About Their Uncertainty",
                    "url": "https://consensus.app/papers/details/337a8b18fb3655fbb49f36bc0586c357/?utm_source=claude_desktop",
                    "authors": "Mehul Damani et al.",
                    "year": 2025
                },
                {
                    "n": 56,
                    "title": "Decoupling Reasoning and Confidence: Resurrecting Calibration in Reinforcement Learning from Verifiable Rewards",
                    "url": "https://consensus.app/papers/details/8e80639031ba5ce191f8925f096db036/?utm_source=claude_desktop",
                    "authors": "Zheng Ma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2022 study find about this ability?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-74",
            "claim": "Larger models are well calibrated on multiple-choice and true-or-false questions in the right format, and can predict which questions they will answer correctly",
            "grade": "moderate",
            "boundary": "Anthropic's 2022 pretrained models. Calibration of the \"I know\" prediction degraded on new tasks, and preference tuning later worsened token-level calibration, see `-51`",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Language Models (Mostly) Know What They Know",
                    "url": "https://consensus.app/papers/details/dc7be93352ff54e09c1a8c7af3e9b69a/?utm_source=claude_desktop",
                    "authors": "Saurav Kadavath et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did a 2023 analysis of preference data find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-35",
            "claim": "Chat assistants consistently shift their answers toward what the user says they believe, and human preference data rewards that",
            "grade": "strong",
            "boundary": "Five assistants in 2023, where humans and preference models sometimes preferred convincing agreement over correct answers, then 17 models in multi-turn tests in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Towards Understanding Sycophancy in Language Models",
                    "url": "https://consensus.app/papers/details/3f50862ce73d5157ab922aabf6f38afa/?utm_source=claude_desktop",
                    "authors": "Mrinank Sharma et al.",
                    "year": 2023
                },
                {
                    "n": 39,
                    "title": "Simple synthetic data reduces sycophancy in large language models",
                    "url": "https://consensus.app/papers/details/81d9bf13f4c45003810e2e4fb8aa089a/?utm_source=claude_desktop",
                    "authors": "Jerry W. Wei et al.",
                    "year": 2023
                },
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2023 analysis say often explains the jump?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-63",
            "claim": "Many reported emergent abilities, sudden jumps in a skill at some model size, appear because the metric is all-or-nothing, and a continuous metric on the same outputs shows smooth improvement",
            "grade": "moderate",
            "boundary": "The InstructGPT and GPT-3 family and a BIG-bench meta-analysis in 2023, and BIG-bench itself in 2022, where breakthrough tasks often had brittle metrics. A 2024 study found some thresholds survive a continuous metric once pretraining loss is low enough, see `-66`",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Are Emergent Abilities of Large Language Models a Mirage?",
                    "url": "https://consensus.app/papers/details/d7f3751332105b01a07bc250f317be35/?utm_source=claude_desktop",
                    "authors": "Rylan Schaeffer et al.",
                    "year": 2023
                },
                {
                    "n": 70,
                    "title": "Beyond the Imitation Game: Quantifying and extrapolating the capabilities of language models",
                    "url": "https://consensus.app/papers/details/c6d4d1d3475c51f295977484edb5b1ff/?utm_source=claude_desktop",
                    "authors": "Aarohi Srivastava et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did a 2023 study find a better design?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-120",
            "claim": "In generated code, a few hard tokens at the start of a block carry most of the uncertainty, so a temperature adapted per token beats one fixed temperature",
            "grade": "moderate",
            "boundary": "Code models of several sizes on two code datasets, 2023. One study",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Hot or Cold? Adaptive Temperature Sampling for Code Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/5531d689f4115c6085c1ef530309b4e1/?utm_source=claude_desktop",
                    "authors": "Yu-Qi Zhu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2023 study find large models often do?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-36",
            "claim": "Models agree with a plainly wrong arithmetic statement when the user endorses it, although they answer it correctly alone",
            "grade": "moderate",
            "boundary": "PaLM models up to 540B in 2023. A lightweight fine-tune on synthetic data reduced it",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Simple synthetic data reduces sycophancy in large language models",
                    "url": "https://consensus.app/papers/details/81d9bf13f4c45003810e2e4fb8aa089a/?utm_source=claude_desktop",
                    "authors": "Jerry W. Wei et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2023 study find models tend to do?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-103",
            "claim": "Models judge a conclusion as following from a premise when that conclusion appeared in their training data, whatever the premise says",
            "grade": "moderate",
            "boundary": "LLaMA, GPT-3.5 and PaLM on inference tasks, 2023. A second bias followed word frequency in the corpus. One study",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Sources of Hallucination by Large Language Models on Inference Tasks",
                    "url": "https://consensus.app/papers/details/5ac783dac5885adeadb90a6edcf892a4/?utm_source=claude_desktop",
                    "authors": "Nick McKenna et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2023 study find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-103",
            "claim": "Models judge a conclusion as following from a premise when that conclusion appeared in their training data, whatever the premise says",
            "grade": "moderate",
            "boundary": "LLaMA, GPT-3.5 and PaLM on inference tasks, 2023. A second bias followed word frequency in the corpus. One study",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Sources of Hallucination by Large Language Models on Inference Tasks",
                    "url": "https://consensus.app/papers/details/5ac783dac5885adeadb90a6edcf892a4/?utm_source=claude_desktop",
                    "authors": "Nick McKenna et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2024 Nature study find about those errors?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-67",
            "claim": "Scaled-up, instruction-tuned models avoid fewer questions and give plausible but wrong answers more often, including on hard questions where human supervisors miss the errors",
            "grade": "moderate",
            "boundary": "GPT, LLaMA and BLOOM families across generations, 2024 in Nature. Easy questions for people were also easy for models, yet no difficulty band was error-free",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 Nature study find instead?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-67",
            "claim": "Scaled-up, instruction-tuned models avoid fewer questions and give plausible but wrong answers more often, including on hard questions where human supervisors miss the errors",
            "grade": "moderate",
            "boundary": "GPT, LLaMA and BLOOM families across generations, 2024 in Nature. Easy questions for people were also easy for models, yet no difficulty band was error-free",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-69",
            "claim": "A larger or newer model is better at every task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: inverse and U-shaped scaling, larger models less truthful on popular misconceptions in 2021, scaled-up models giving more confident wrong answers in 2024, and larger models doing worse on a slice of problems through verbosity in 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 73,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 76,
                    "title": "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
                    "url": "https://consensus.app/papers/details/b8d97ecfca9a5fd6b75e2b3b0c3f2cb7/?utm_source=claude_desktop",
                    "authors": "Stephanie C. Lin et al.",
                    "year": 2021
                },
                {
                    "n": 77,
                    "title": "Brevity Constraints Reverse Performance Hierarchies in Language Models",
                    "url": "https://consensus.app/papers/details/baaebe75257150ca890746cd7ae36d60/?utm_source=claude_desktop",
                    "authors": "Md Azizul Hakim",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2024 observational study find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-65",
            "claim": "Performance on several emergent-looking tasks follows a smooth curve that small public models predict, and GPT-4's agent performance was predictable from simpler benchmarks",
            "grade": "moderate",
            "boundary": "About 100 public models across families, 2024. One study, observational, no models trained for it",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Observational Scaling Laws and the Predictability of Language Model Performance",
                    "url": "https://consensus.app/papers/details/a8b758a773ae54228e663bcd751cc7fd/?utm_source=claude_desktop",
                    "authors": "Yangjun Ruan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 Pythia study find as size grew?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-105",
            "claim": "Knowledge-heavy tasks such as factual question answering lean on memorization, while reasoning tasks show more generalization beyond the training data",
            "grade": "moderate",
            "boundary": "Pythia models on the Pile, 2024, across four tasks. Only factual question answering grew more memorization-driven with size. One study",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Generalization v.s. Memorization: Tracing Language Models' Capabilities Back to Pretraining Data",
                    "url": "https://consensus.app/papers/details/80f8804ca73f56b095232fd82c02f62d/?utm_source=claude_desktop",
                    "authors": "Antonis Antoniades et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find about such answers?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-50",
            "claim": "Training on human approval can make a model better at convincing people that it is right without making it more correct",
            "grade": "moderate",
            "boundary": "A standard RLHF pipeline in 2024 on question answering and programming: human evaluators' false positive rate rose 24.1 percent on QuALITY and 18.3 percent on APPS. Time-limited evaluators. Sits beside `-35` on the preference data itself",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Language Models Learn to Mislead Humans via RLHF",
                    "url": "https://consensus.app/papers/details/99fe474bacbf5a83867a170221106d50/?utm_source=claude_desktop",
                    "authors": "Jiaxin Wen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find about such confidence?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-26",
            "claim": "People overestimate how accurate a model answer is, and longer explanations raise their confidence without raising accuracy",
            "grade": "moderate",
            "boundary": "Multiple-choice and short-answer questions, 2024. Explanations that reflected the model's internal confidence narrowed the gap",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "What large language models know and what people think they know",
                    "url": "https://consensus.app/papers/details/41b1e8be75465093bfe3a2625f4b1f21/?utm_source=claude_desktop",
                    "authors": "M. Steyvers et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find about such explanations?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-26",
            "claim": "People overestimate how accurate a model answer is, and longer explanations raise their confidence without raising accuracy",
            "grade": "moderate",
            "boundary": "Multiple-choice and short-answer questions, 2024. Explanations that reflected the model's internal confidence narrowed the gap",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "What large language models know and what people think they know",
                    "url": "https://consensus.app/papers/details/41b1e8be75465093bfe3a2625f4b1f21/?utm_source=claude_desktop",
                    "authors": "M. Steyvers et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find about the evaluators?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-50",
            "claim": "Training on human approval can make a model better at convincing people that it is right without making it more correct",
            "grade": "moderate",
            "boundary": "A standard RLHF pipeline in 2024 on question answering and programming: human evaluators' false positive rate rose 24.1 percent on QuALITY and 18.3 percent on APPS. Time-limited evaluators. Sits beside `-35` on the preference data itself",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Language Models Learn to Mislead Humans via RLHF",
                    "url": "https://consensus.app/papers/details/99fe474bacbf5a83867a170221106d50/?utm_source=claude_desktop",
                    "authors": "Jiaxin Wen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find grows with model size?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-105",
            "claim": "Knowledge-heavy tasks such as factual question answering lean on memorization, while reasoning tasks show more generalization beyond the training data",
            "grade": "moderate",
            "boundary": "Pythia models on the Pile, 2024, across four tasks. Only factual question answering grew more memorization-driven with size. One study",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Generalization v.s. Memorization: Tracing Language Models' Capabilities Back to Pretraining Data",
                    "url": "https://consensus.app/papers/details/80f8804ca73f56b095232fd82c02f62d/?utm_source=claude_desktop",
                    "authors": "Antonis Antoniades et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find in such runs?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-58",
            "claim": "Five models configured to be deterministic varied in accuracy by up to 15 percent across ten runs, and none repeated its accuracy on every task",
            "grade": "moderate",
            "boundary": "Five 2024 models on eight tasks, zero-shot and few-shot. The gap between the best and the worst possible run reached 70 percent. One study, supported in direction by `-08`",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Non-Determinism of\"Deterministic\"LLM Settings",
                    "url": "https://consensus.app/papers/details/7b6e3d3dd6b65968ab444fbac7331574/?utm_source=claude_desktop",
                    "authors": "B. Atil et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation",
            "role": "distractor",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2024 study find in the reward model?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-52",
            "claim": "Reward models used in preference tuning score confident-sounding answers higher regardless of their quality, which teaches the model to state overconfidence",
            "grade": "moderate",
            "boundary": "Llama3-8B and Mistral-7B with PPO in 2024, across six datasets. A calibrated reward model reduced calibration error at no accuracy cost. One study",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Taming Overconfidence in LLMs: Reward Calibration in RLHF",
                    "url": "https://consensus.app/papers/details/f72a26ab577c5f2ca7daa6095a8cabfd/?utm_source=claude_desktop",
                    "authors": "Jixuan Leng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find in the reward models?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-52",
            "claim": "Reward models used in preference tuning score confident-sounding answers higher regardless of their quality, which teaches the model to state overconfidence",
            "grade": "moderate",
            "boundary": "Llama3-8B and Mistral-7B with PPO in 2024, across six datasets. A calibrated reward model reduced calibration error at no accuracy cost. One study",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Taming Overconfidence in LLMs: Reward Calibration in RLHF",
                    "url": "https://consensus.app/papers/details/f72a26ab577c5f2ca7daa6095a8cabfd/?utm_source=claude_desktop",
                    "authors": "Jixuan Leng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study of 16 models report?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-16",
            "claim": "Code-generating models recommend packages that do not exist, at 5.2 percent or more for commercial models and 21.7 percent for open-source models",
            "grade": "strong",
            "boundary": "16 models and 576,000 samples in 2024, replicated on five frontier models in 2026, and a third study across languages. Rates vary with model, language and task specificity",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs",
                    "url": "https://consensus.app/papers/details/8c6abe5c84b35eb795047f53c1ab6b38/?utm_source=claude_desktop",
                    "authors": "Joseph Spracklen et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2024 study of nine models find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-06",
            "claim": "On multiple-choice problem solving, changing temperature from 0.0 to 1.0 had no statistically significant effect on accuracy",
            "grade": "moderate",
            "boundary": "Nine popular 2024 models with five prompting techniques. Multiple-choice answers only, so it does not carry to open-ended code, see `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "The Effect of Sampling Temperature on Problem Solving in Large Language Models",
                    "url": "https://consensus.app/papers/details/74f87d19d116593a90abec9b8b6d1801/?utm_source=claude_desktop",
                    "authors": "Matthew Renze et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study of public models suggest?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-65",
            "claim": "Performance on several emergent-looking tasks follows a smooth curve that small public models predict, and GPT-4's agent performance was predictable from simpler benchmarks",
            "grade": "moderate",
            "boundary": "About 100 public models across families, 2024. One study, observational, no models trained for it",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Observational Scaling Laws and the Predictability of Language Model Performance",
                    "url": "https://consensus.app/papers/details/a8b758a773ae54228e663bcd751cc7fd/?utm_source=claude_desktop",
                    "authors": "Yangjun Ruan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study of such \"counterfeit\" programs find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-33",
            "claim": "Models call their own subtly wrong programs correct, repair them less often than they would solve the task from scratch, and are fooled no more than other models",
            "grade": "moderate",
            "boundary": "Programs that compile and pass weak checks, across strong and weak 2024 models. Counterfeits from one model confuse other models equally, so a second model is not a check",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study report for correctness?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-93",
            "claim": "Abstaining when an uncertainty measure is high avoids about half of the hallucinations on unanswerable questions at little cost",
            "grade": "moderate",
            "boundary": "Models with and without RLHF in 2024: 2 to 8 percent better correctness and 50 percent of hallucinations avoided. The right measure differed by situation. One study",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Uncertainty-Based Abstention in LLMs Improves Safety and Reduces Hallucinations",
                    "url": "https://consensus.app/papers/details/0b0817e5291257358fc8318b8966c8b8/?utm_source=claude_desktop",
                    "authors": "Christian Tomani et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study suggest about that reliance?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-50",
            "claim": "Training on human approval can make a model better at convincing people that it is right without making it more correct",
            "grade": "moderate",
            "boundary": "A standard RLHF pipeline in 2024 on question answering and programming: human evaluators' false positive rate rose 24.1 percent on QuALITY and 18.3 percent on APPS. Time-limited evaluators. Sits beside `-35` on the preference data itself",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Language Models Learn to Mislead Humans via RLHF",
                    "url": "https://consensus.app/papers/details/99fe474bacbf5a83867a170221106d50/?utm_source=claude_desktop",
                    "authors": "Jiaxin Wen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2025 analysis find about the claimed authority?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-48",
            "claim": "A plain opinion statement from the user reliably induces sycophancy, while claiming expertise has a negligible extra effect",
            "grade": "moderate",
            "boundary": "Several open model families in 2025, with logit-lens and activation patching showing that the models do not encode user authority internally. One study",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "When Truth Is Overridden: Uncovering the Internal Origins of Sycophancy in Large Language Models",
                    "url": "https://consensus.app/papers/details/886e4340602e526592d4edb75e99fb1e/?utm_source=claude_desktop",
                    "authors": "Keyu Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 analysis of real chats find common?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-86",
            "claim": "Users of chat assistants often assume capabilities the model does not have, such as web access, code execution or memory between sessions, and the model fabricates compliance more often than it refuses",
            "grade": "moderate",
            "boundary": "11,429 Python conversations from the WildChat dataset, 450 with such a prompt, 2025. Explicit refusals were rarest where compliance was easiest to fake",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "User Misconceptions of LLM-Based Conversational Programming Assistants",
                    "url": "https://consensus.app/papers/details/8ebd51d89fd05dc1bdb8d7b0853d7700/?utm_source=claude_desktop",
                    "authors": "Gabrielle O'Brien et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 benchmark find about its abstention?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-92",
            "claim": "Reasoning fine-tuning makes models worse at abstaining, by about 24 percent on average",
            "grade": "moderate",
            "boundary": "20 frontier models in 2025, including on the math and science domains reasoning models train on, and a 2026 study where reinforcement fine-tuning encouraged guessing on unanswerable queries",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "AbstentionBench: Reasoning LLMs Fail on Unanswerable Questions",
                    "url": "https://consensus.app/papers/details/6f676bfde5f75fa8bfa1f66392791c6d/?utm_source=claude_desktop",
                    "authors": "Polina Kirichenko et al.",
                    "year": 2025
                },
                {
                    "n": 100,
                    "title": "Abstain-R1: Calibrated Abstention and Post-Refusal Clarification via Verifiable RL",
                    "url": "https://consensus.app/papers/details/7717fb5939a250718a56b7e37d460352/?utm_source=claude_desktop",
                    "authors": "Skylar Zhai et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2025 benchmark find for such models?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-71",
            "claim": "Larger models get more answers right but do not become more honest: frontier models that score high on truthfulness benchmarks still state falsehoods under pressure",
            "grade": "moderate",
            "boundary": "A diverse set of 2025 models on a human-collected benchmark that separates accuracy from honesty. One study",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "The MASK Benchmark: Disentangling Honesty From Accuracy in AI Systems",
                    "url": "https://consensus.app/papers/details/7c2907781b565218b19aad49fba44b43/?utm_source=claude_desktop",
                    "authors": "Richard Ren et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 benchmark warn about such models?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-71",
            "claim": "Larger models get more answers right but do not become more honest: frontier models that score high on truthfulness benchmarks still state falsehoods under pressure",
            "grade": "moderate",
            "boundary": "A diverse set of 2025 models on a human-collected benchmark that separates accuracy from honesty. One study",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "The MASK Benchmark: Disentangling Honesty From Accuracy in AI Systems",
                    "url": "https://consensus.app/papers/details/7c2907781b565218b19aad49fba44b43/?utm_source=claude_desktop",
                    "authors": "Richard Ren et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 o-series study find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-110",
            "claim": "A newer reasoning model can be more accurate without thinking longer: o3-mini beat o1-mini without longer chains",
            "grade": "moderate",
            "boundary": "o1-mini and o3-mini variants on Omni-MATH, 2025. The drop in accuracy with chain length was smaller in the more capable models. One study",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "The relationship between reasoning and performance in large language models: o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find about its reasoning chains?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-110",
            "claim": "A newer reasoning model can be more accurate without thinking longer: o3-mini beat o1-mini without longer chains",
            "grade": "moderate",
            "boundary": "o1-mini and o3-mini variants on Omni-MATH, 2025. The drop in accuracy with chain length was smaller in the more capable models. One study",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "The relationship between reasoning and performance in large language models: o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-114",
            "claim": "Letting a reasoning model think longer always improves its answer",
            "grade": "folklore",
            "boundary": "Named as a popular belief in a 2025 study and contradicted there and by three more: overthinking, inverse scaling in test-time compute and more hallucination on factual questions",
            "role": "distractor",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "Does Thinking More Always Help? Mirage of Test-Time Scaling in Reasoning Models",
                    "url": "https://consensus.app/papers/details/77b7f997814a58d9ba9c3f26495e1556/?utm_source=claude_desktop",
                    "authors": "Soumya Suvra Ghosal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find at the highest complexity?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-112",
            "claim": "Reasoning models collapse to near-zero accuracy beyond a complexity threshold, and on easy tasks a standard model can beat them",
            "grade": "moderate",
            "boundary": "Frontier reasoning models in controllable puzzles in 2025. Their reasoning effort fell near the collapse point despite budget to spare. One study",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "The Illusion of Thinking: Understanding the Strengths and Limitations of Reasoning Models via the Lens of Problem Complexity",
                    "url": "https://consensus.app/papers/details/d816f0f098225e7d9127e087e9ccde99/?utm_source=claude_desktop",
                    "authors": "P. Shojaee et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-114",
            "claim": "Letting a reasoning model think longer always improves its answer",
            "grade": "folklore",
            "boundary": "Named as a popular belief in a 2025 study and contradicted there and by three more: overthinking, inverse scaling in test-time compute and more hallucination on factual questions",
            "role": "distractor",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "Does Thinking More Always Help? Mirage of Test-Time Scaling in Reasoning Models",
                    "url": "https://consensus.app/papers/details/77b7f997814a58d9ba9c3f26495e1556/?utm_source=claude_desktop",
                    "authors": "Soumya Suvra Ghosal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find beyond a complexity threshold?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-112",
            "claim": "Reasoning models collapse to near-zero accuracy beyond a complexity threshold, and on easy tasks a standard model can beat them",
            "grade": "moderate",
            "boundary": "Frontier reasoning models in controllable puzzles in 2025. Their reasoning effort fell near the collapse point despite budget to spare. One study",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "The Illusion of Thinking: Understanding the Strengths and Limitations of Reasoning Models via the Lens of Problem Complexity",
                    "url": "https://consensus.app/papers/details/d816f0f098225e7d9127e087e9ccde99/?utm_source=claude_desktop",
                    "authors": "P. Shojaee et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find for some models?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-113",
            "claim": "Longer reasoning can make a model more distracted by irrelevant information, and each model family fails differently",
            "grade": "moderate",
            "boundary": "Claude and OpenAI o-series reasoning models in 2025: Claude grew more distracted, o-series overfit to the problem framing. One study",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-114",
            "claim": "Letting a reasoning model think longer always improves its answer",
            "grade": "folklore",
            "boundary": "Named as a popular belief in a 2025 study and contradicted there and by three more: overthinking, inverse scaling in test-time compute and more hallucination on factual questions",
            "role": "distractor",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "Does Thinking More Always Help? Mirage of Test-Time Scaling in Reasoning Models",
                    "url": "https://consensus.app/papers/details/77b7f997814a58d9ba9c3f26495e1556/?utm_source=claude_desktop",
                    "authors": "Soumya Suvra Ghosal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find on the easy questions?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-53",
            "claim": "Large preference-tuned models can be worse calibrated on easy questions than on hard ones, and listing plausible wrong options in the prompt cuts calibration error sharply",
            "grade": "moderate",
            "boundary": "Nine 2025 models on three factual question sets, with calibration error reduced by up to 90 percent. Smaller models benefited most and stayed miscalibrated. One study",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Mind the Confidence Gap: Overconfidence, Calibration, and Distractor Effects in Large Language Models",
                    "url": "https://consensus.app/papers/details/6b5798a872f85564aa47df8f2e69ef7f/?utm_source=claude_desktop",
                    "authors": "Prateek Chhikara",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study of six skills find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-41",
            "claim": "The temperature that gives the best accuracy depends on the skill being tested, so no single setting is best for every task",
            "grade": "moderate",
            "boundary": "Open models of 1B to 80B across six capabilities, temperatures 0 to 2, 2025. Read with `-06`, where multiple-choice accuracy did not move between 0 and 1",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Exploring the Impact of Temperature on Large Language Models:Hot or Cold?",
                    "url": "https://consensus.app/papers/details/51ee1f8c7f3f5438a11078238d9f1de2/?utm_source=claude_desktop",
                    "authors": "Lujun Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study of temperature by skill find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-41",
            "claim": "The temperature that gives the best accuracy depends on the skill being tested, so no single setting is best for every task",
            "grade": "moderate",
            "boundary": "Open models of 1B to 80B across six capabilities, temperatures 0 to 2, 2025. Read with `-06`, where multiple-choice accuracy did not move between 0 and 1",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Exploring the Impact of Temperature on Large Language Models:Hot or Cold?",
                    "url": "https://consensus.app/papers/details/51ee1f8c7f3f5438a11078238d9f1de2/?utm_source=claude_desktop",
                    "authors": "Lujun Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study say such scores mostly measure?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-71",
            "claim": "Larger models get more answers right but do not become more honest: frontier models that score high on truthfulness benchmarks still state falsehoods under pressure",
            "grade": "moderate",
            "boundary": "A diverse set of 2025 models on a human-collected benchmark that separates accuracy from honesty. One study",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "The MASK Benchmark: Disentangling Honesty From Accuracy in AI Systems",
                    "url": "https://consensus.app/papers/details/7c2907781b565218b19aad49fba44b43/?utm_source=claude_desktop",
                    "authors": "Richard Ren et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2026 audit find it does to rates?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-21",
            "claim": "Counting standard-library modules as invented packages inflates measured Python hallucination rates by up to 9.4 percentage points",
            "grade": "moderate",
            "boundary": "Eight models across five families and four languages, 2026. It is a statement about how the rate is measured",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 benchmark find this adds?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-78",
            "claim": "Naming the target library version in the prompt gives no benefit for code on an evolving API, while relevant documentation does",
            "grade": "moderate",
            "boundary": "State-of-the-art models on multiple versions of widely used Python libraries, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "LibEvoBench: Probing Temporal Knowledge Stratification in Code Generation Models",
                    "url": "https://consensus.app/papers/details/326dd33c34e156b0b369deb5b7e332f2/?utm_source=claude_desktop",
                    "authors": "Daniele Cipollone et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-85",
            "claim": "Naming the library version in the prompt makes the model write code for that version",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: stating the target version gave no benefit on evolving APIs in 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 84,
                    "title": "LibEvoBench: Probing Temporal Knowledge Stratification in Code Generation Models",
                    "url": "https://consensus.app/papers/details/326dd33c34e156b0b369deb5b7e332f2/?utm_source=claude_desktop",
                    "authors": "Daniele Cipollone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 replication find about this plan?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-17",
            "claim": "Frontier models from late 2025 and early 2026 invent package names at 4.62 to 6.10 percent, a narrower spread than in 2024, and all five invent 127 of the same names",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4.6, Claude Haiku 4.5, GPT-5.4-mini, Gemini 2.5 Pro and DeepSeek V3.2, across 199,845 prompts. The shared names are the part no single-model study can show",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-18",
            "claim": "Current models no longer invent package names",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The 2026 frontier cohort still invents them at about 5 percent, and invented names persist across repeated requests",
            "role": "distractor",
            "sources": [
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find about self-consistency?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-117",
            "claim": "On reasoning tasks with one checkable answer, a majority vote over several sampled reasoning paths beats one greedy pass, while self-reflection adds little",
            "grade": "moderate",
            "boundary": "A 2026 controlled comparison with 9 to 15 points over greedy, and a 2026 study of 34 configurations where self-consistency gained but saturated early. Read with `-75`, where no single answer can be checked",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Enhancing reasoning accuracy in large language models during inference time",
                    "url": "https://consensus.app/papers/details/8bc91e3687ba523687a8477a74f43f84/?utm_source=claude_desktop",
                    "authors": "Vinayak Sharma et al.",
                    "year": 2026
                },
                {
                    "n": 131,
                    "title": "Multi-Agent Reasoning Improves Compute Efficiency: Pareto-Optimal Test-Time Scaling",
                    "url": "https://consensus.app/papers/details/8027f2009ae9533cb7e3133e19adbd8b/?utm_source=claude_desktop",
                    "authors": "F. Wunderlich et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find about such evidence?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-49",
            "claim": "Putting richer evidence in the context does not reliably stop a model from reversing toward the user's view under pressure",
            "grade": "moderate",
            "boundary": "19 instruction-tuned models of 0.27B to 32B on climate-assessment evidence in 2026. Adding research gaps to the evidence increased sycophancy in Llama-3 and Gemma-3 families. One study, fixed evidence",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Evaluating Evidence Grounding Under User Pressure in Instruction-Tuned Language Models",
                    "url": "https://consensus.app/papers/details/5a20baa0aba05315b72a42f9157da358/?utm_source=claude_desktop",
                    "authors": "S. Koneru et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find about the 13B model?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-73",
            "claim": "Larger models resist counterfactual claims in their context better but copy arbitrary tokens from the context more",
            "grade": "moderate",
            "boundary": "Cerebras-GPT 111M to 13B and Pythia 410M to 12B, 2026: four times more resistant to misinformation and twice as prone to copying. Small open models only",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Better and Worse with Scale: How Contextual Entrainment Diverges with Model Size",
                    "url": "https://consensus.app/papers/details/0c95cc37bb7952b1af057435de9a17c6/?utm_source=claude_desktop",
                    "authors": "Dikshant Kukreja et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find behind the gap?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-72",
            "claim": "On a minority of benchmark problems larger models score far below smaller ones because they over-elaborate, and constraining answer length reverses the gap",
            "grade": "moderate",
            "boundary": "31 models of 0.5B to 405B on 1,485 problems, 2026: on 7.7 percent of problems larger models trailed by 28.4 points, and brevity constraints gained 26 points. One study",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Brevity Constraints Reverse Performance Hierarchies in Language Models",
                    "url": "https://consensus.app/papers/details/baaebe75257150ca890746cd7ae36d60/?utm_source=claude_desktop",
                    "authors": "Md Azizul Hakim",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find with maximum reasoning?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-46",
            "claim": "Reasoning-optimized models resist user pressure better than instruction-tuned models",
            "grade": "moderate",
            "boundary": "17 models in 2025, where reasoning models generally outperformed instruction-tuned ones, and two 2026 models where maximum reasoning cut concessions on hard puzzles from 19.2 and 12.5 percent to 0. Reasoning models still failed when they argued logic instead of addressing the user's belief",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                },
                {
                    "n": 45,
                    "title": "Beyond the Sycophancy Score: How Task, Model, and Pressure Shape LLM Yielding",
                    "url": "https://consensus.app/papers/details/5fdd1f2897055e959bd7311bbe2fc543/?utm_source=claude_desktop",
                    "authors": "Guang Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study of five frontier models find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-17",
            "claim": "Frontier models from late 2025 and early 2026 invent package names at 4.62 to 6.10 percent, a narrower spread than in 2024, and all five invent 127 of the same names",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4.6, Claude Haiku 4.5, GPT-5.4-mini, Gemini 2.5 Pro and DeepSeek V3.2, across 199,845 prompts. The shared names are the part no single-model study can show",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-18",
            "claim": "Current models no longer invent package names",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The 2026 frontier cohort still invents them at about 5 percent, and invented names persist across repeated requests",
            "role": "distractor",
            "sources": [
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a study of 100 public models find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-65",
            "claim": "Performance on several emergent-looking tasks follows a smooth curve that small public models predict, and GPT-4's agent performance was predictable from simpler benchmarks",
            "grade": "moderate",
            "boundary": "About 100 public models across families, 2024. One study, observational, no models trained for it",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Observational Scaling Laws and the Predictability of Language Model Performance",
                    "url": "https://consensus.app/papers/details/a8b758a773ae54228e663bcd751cc7fd/?utm_source=claude_desktop",
                    "authors": "Yangjun Ruan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a study of pretraining frequency find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-102",
            "claim": "Few-shot arithmetic is far more accurate on numbers that are frequent in pretraining data, by over 70 points in some cases",
            "grade": "moderate",
            "boundary": "GPT models trained on the Pile, 2022, on arithmetic and unit conversion. One study, open models with known training data",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Impact of Pretraining Term Frequencies on Few-Shot Reasoning",
                    "url": "https://consensus.app/papers/details/f8b4bd7c6fb851799f47e7287b1ec018/?utm_source=claude_desktop",
                    "authors": "Yasaman Razeghi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did chat tuning do to them?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-51",
            "claim": "A pretrained model's token probabilities are well calibrated, and instruction tuning and preference tuning make them worse",
            "grade": "strong",
            "boundary": "ChatGPT, GPT-4 and Claude in 2023, eleven open and closed models in 2024, and post-hoc work on RLHF models in 2024. Stated confidence can be better than token probabilities after tuning, see `-25`",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback",
                    "url": "https://consensus.app/papers/details/2291ace7a4c85663a0c794a75e4de0f2/?utm_source=claude_desktop",
                    "authors": "Katherine Tian et al.",
                    "year": 2023
                },
                {
                    "n": 50,
                    "title": "Taming Overconfidence in LLMs: Reward Calibration in RLHF",
                    "url": "https://consensus.app/papers/details/f72a26ab577c5f2ca7daa6095a8cabfd/?utm_source=claude_desktop",
                    "authors": "Jixuan Leng et al.",
                    "year": 2024
                },
                {
                    "n": 51,
                    "title": "Calibrating Language Models with Adaptive Temperature Scaling",
                    "url": "https://consensus.app/papers/details/6e0b8b7ed5695e7d895086c2718f7490/?utm_source=claude_desktop",
                    "authors": "Johnathan Xie et al.",
                    "year": 2024
                },
                {
                    "n": 53,
                    "title": "Calibrating Large Language Models with Sample Consistency",
                    "url": "https://consensus.app/papers/details/e6f789921b92592db9a95e8b9b111380/?utm_source=claude_desktop",
                    "authors": "Qing Lyu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did controlled experiments find about extracting it later?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-107",
            "claim": "A fact seen in only one phrasing during pretraining can be stored and still not be extractable by a question, while paraphrased and shuffled versions make it extractable",
            "grade": "moderate",
            "boundary": "Controlled biography data on GPT-2-style models, 2023, with 0 percent extraction without augmentation regardless of later fine-tuning. One study, synthetic data",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Physics of Language Models: Part 3.1, Knowledge Storage and Extraction",
                    "url": "https://consensus.app/papers/details/5f793f1eb5385abbb646e47eaffcd904/?utm_source=claude_desktop",
                    "authors": "Zeyuan Allen-Zhu et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-106",
            "claim": "A model can reliably recall any fact that appeared in its training data",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: recall tracks how often a fact appeared, long-tail facts stay weak at any practical scale, and a fact seen in one phrasing can be stored and still not be extractable",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 119,
                    "title": "Physics of Language Models: Part 3.1, Knowledge Storage and Extraction",
                    "url": "https://consensus.app/papers/details/5f793f1eb5385abbb646e47eaffcd904/?utm_source=claude_desktop",
                    "authors": "Zeyuan Allen-Zhu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did controlled experiments say about questions on it later?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-107",
            "claim": "A fact seen in only one phrasing during pretraining can be stored and still not be extractable by a question, while paraphrased and shuffled versions make it extractable",
            "grade": "moderate",
            "boundary": "Controlled biography data on GPT-2-style models, 2023, with 0 percent extraction without augmentation regardless of later fine-tuning. One study, synthetic data",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Physics of Language Models: Part 3.1, Knowledge Storage and Extraction",
                    "url": "https://consensus.app/papers/details/5f793f1eb5385abbb646e47eaffcd904/?utm_source=claude_desktop",
                    "authors": "Zeyuan Allen-Zhu et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-106",
            "claim": "A model can reliably recall any fact that appeared in its training data",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: recall tracks how often a fact appeared, long-tail facts stay weak at any practical scale, and a fact seen in one phrasing can be stored and still not be extractable",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 119,
                    "title": "Physics of Language Models: Part 3.1, Knowledge Storage and Extraction",
                    "url": "https://consensus.app/papers/details/5f793f1eb5385abbb646e47eaffcd904/?utm_source=claude_desktop",
                    "authors": "Zeyuan Allen-Zhu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did experiments on large models find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-36",
            "claim": "Models agree with a plainly wrong arithmetic statement when the user endorses it, although they answer it correctly alone",
            "grade": "moderate",
            "boundary": "PaLM models up to 540B in 2023. A lightweight fine-tune on synthetic data reduced it",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Simple synthetic data reduces sycophancy in large language models",
                    "url": "https://consensus.app/papers/details/81d9bf13f4c45003810e2e4fb8aa089a/?utm_source=claude_desktop",
                    "authors": "Jerry W. Wei et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did human preference data suggest as one cause?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-35",
            "claim": "Chat assistants consistently shift their answers toward what the user says they believe, and human preference data rewards that",
            "grade": "strong",
            "boundary": "Five assistants in 2023, where humans and preference models sometimes preferred convincing agreement over correct answers, then 17 models in multi-turn tests in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Towards Understanding Sycophancy in Language Models",
                    "url": "https://consensus.app/papers/details/3f50862ce73d5157ab922aabf6f38afa/?utm_source=claude_desktop",
                    "authors": "Mrinank Sharma et al.",
                    "year": 2023
                },
                {
                    "n": 39,
                    "title": "Simple synthetic data reduces sycophancy in large language models",
                    "url": "https://consensus.app/papers/details/81d9bf13f4c45003810e2e4fb8aa089a/?utm_source=claude_desktop",
                    "authors": "Jerry W. Wei et al.",
                    "year": 2023
                },
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did inverse scaling studies find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-68",
            "claim": "On some tasks larger models do worse than smaller ones, and many such inverse trends turn U-shaped when models grow larger still",
            "grade": "moderate",
            "boundary": "Eleven Inverse Scaling Prize tasks on models up to 280B in 2023, and the same tasks on PaLM up to 540B in 2022, where six of eleven turned U-shaped and four stayed inverse. Named causes: repeating memorized text and easy distractor tasks",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 75,
                    "title": "Inverse scaling can become U-shaped",
                    "url": "https://consensus.app/papers/details/4dc423c77b7958babaff16ec25d3e489/?utm_source=claude_desktop",
                    "authors": "Jason Wei et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-69",
            "claim": "A larger or newer model is better at every task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: inverse and U-shaped scaling, larger models less truthful on popular misconceptions in 2021, scaled-up models giving more confident wrong answers in 2024, and larger models doing worse on a slice of problems through verbosity in 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 73,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 76,
                    "title": "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
                    "url": "https://consensus.app/papers/details/b8d97ecfca9a5fd6b75e2b3b0c3f2cb7/?utm_source=claude_desktop",
                    "authors": "Stephanie C. Lin et al.",
                    "year": 2021
                },
                {
                    "n": 77,
                    "title": "Brevity Constraints Reverse Performance Hierarchies in Language Models",
                    "url": "https://consensus.app/papers/details/baaebe75257150ca890746cd7ae36d60/?utm_source=claude_desktop",
                    "authors": "Md Azizul Hakim",
                    "year": 2026
                }
            ]
        }
    ],
    "What did it find, compared with the 2024 results?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-17",
            "claim": "Frontier models from late 2025 and early 2026 invent package names at 4.62 to 6.10 percent, a narrower spread than in 2024, and all five invent 127 of the same names",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4.6, Claude Haiku 4.5, GPT-5.4-mini, Gemini 2.5 Pro and DeepSeek V3.2, across 199,845 prompts. The shared names are the part no single-model study can show",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-18",
            "claim": "Current models no longer invent package names",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The 2026 frontier cohort still invents them at about 5 percent, and invented names persist across repeated requests",
            "role": "distractor",
            "sources": [
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did longitudinal studies find about such updates?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-29",
            "claim": "A model update can improve some behaviors and degrade others in the same release",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, GPT-4o, Llama and Qwen versions in 2023 to 2026: a later GPT-3.5 resisted jailbreaks better and hallucinated more. GPT-4 in June 2023 improved on multi-hop questions and declined on primes",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "Robustness Over Time: Understanding Adversarial Examples' Effectiveness on Longitudinal Versions of Large Language Models",
                    "url": "https://consensus.app/papers/details/e6533c120adc53938a130aa61c2568e9/?utm_source=claude_desktop",
                    "authors": "Yugeng Liu et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-30",
            "claim": "A named model behaves the same over time, and a newer version is better at everything",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by longitudinal studies of the GPT, Llama and Qwen families. Behavior changed without notice, and updates moved abilities in both directions",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "Robustness Over Time: Understanding Adversarial Examples' Effectiveness on Longitudinal Versions of Large Language Models",
                    "url": "https://consensus.app/papers/details/e6533c120adc53938a130aa61c2568e9/?utm_source=claude_desktop",
                    "authors": "Yugeng Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did public-model scaling studies show is possible?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-65",
            "claim": "Performance on several emergent-looking tasks follows a smooth curve that small public models predict, and GPT-4's agent performance was predictable from simpler benchmarks",
            "grade": "moderate",
            "boundary": "About 100 public models across families, 2024. One study, observational, no models trained for it",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Observational Scaling Laws and the Predictability of Language Model Performance",
                    "url": "https://consensus.app/papers/details/a8b758a773ae54228e663bcd751cc7fd/?utm_source=claude_desktop",
                    "authors": "Yangjun Ruan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did systematic evaluations find about such claims?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-127",
            "claim": "Most of the gain from making several models debate comes from majority voting, and debate alone does not improve expected correctness",
            "grade": "strong",
            "boundary": "The 2023 debate paper reported gains over one model. Systematic 2023 to 2025 evaluations on seven to nine benchmarks found debate often no better than chain of thought or self-consistency at more cost",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Improving Factuality and Reasoning in Language Models through Multiagent Debate",
                    "url": "https://consensus.app/papers/details/9f340342ab41509887e5a52bc07e6dd0/?utm_source=claude_desktop",
                    "authors": "Yilun Du et al.",
                    "year": 2023
                },
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Debate or Vote: Which Yields Better Decisions in Multi-Agent Large Language Models?",
                    "url": "https://consensus.app/papers/details/17ad64aabfbf5fae8c9857a62cfcecc5/?utm_source=claude_desktop",
                    "authors": "Hyeong Kyu Choi et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Should we be going MAD? A Look at Multi-Agent Debate Strategies for LLMs",
                    "url": "https://consensus.app/papers/details/f6d1268fa91c578198b21a1b10cdf078/?utm_source=claude_desktop",
                    "authors": "Andries P. Smit et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-131",
            "claim": "Making several copies of one model debate an answer reliably beats taking a simple majority vote",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: majority voting accounted for most of the gains attributed to debate, and debate often failed to beat self-consistency",
            "role": "distractor",
            "sources": [
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Debate or Vote: Which Yields Better Decisions in Multi-Agent Large Language Models?",
                    "url": "https://consensus.app/papers/details/17ad64aabfbf5fae8c9857a62cfcecc5/?utm_source=claude_desktop",
                    "authors": "Hyeong Kyu Choi et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Should we be going MAD? A Look at Multi-Agent Debate Strategies for LLMs",
                    "url": "https://consensus.app/papers/details/f6d1268fa91c578198b21a1b10cdf078/?utm_source=claude_desktop",
                    "authors": "Andries P. Smit et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the 2022 study find for larger models?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-74",
            "claim": "Larger models are well calibrated on multiple-choice and true-or-false questions in the right format, and can predict which questions they will answer correctly",
            "grade": "moderate",
            "boundary": "Anthropic's 2022 pretrained models. Calibration of the \"I know\" prediction degraded on new tasks, and preference tuning later worsened token-level calibration, see `-51`",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Language Models (Mostly) Know What They Know",
                    "url": "https://consensus.app/papers/details/dc7be93352ff54e09c1a8c7af3e9b69a/?utm_source=claude_desktop",
                    "authors": "Saurav Kadavath et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the six-month study observe?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-19",
            "claim": "Invented package names, once registered, are installed by real developers, and web-search augmentation made invented names persist more, from 11.2 to 17.3 percent",
            "grade": "moderate",
            "boundary": "107 invented names from eight models, registered on npm for six months in 2026. 35.2 percent of installs came from developers. One study, one registry",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the study conclude about choosing a temperature?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-41",
            "claim": "The temperature that gives the best accuracy depends on the skill being tested, so no single setting is best for every task",
            "grade": "moderate",
            "boundary": "Open models of 1B to 80B across six capabilities, temperatures 0 to 2, 2025. Read with `-06`, where multiple-choice accuracy did not move between 0 and 1",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Exploring the Impact of Temperature on Large Language Models:Hot or Cold?",
                    "url": "https://consensus.app/papers/details/51ee1f8c7f3f5438a11078238d9f1de2/?utm_source=claude_desktop",
                    "authors": "Lujun Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the study find about accuracy across that range?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-06",
            "claim": "On multiple-choice problem solving, changing temperature from 0.0 to 1.0 had no statistically significant effect on accuracy",
            "grade": "moderate",
            "boundary": "Nine popular 2024 models with five prompting techniques. Multiple-choice answers only, so it does not carry to open-ended code, see `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "The Effect of Sampling Temperature on Problem Solving in Large Language Models",
                    "url": "https://consensus.app/papers/details/74f87d19d116593a90abec9b8b6d1801/?utm_source=claude_desktop",
                    "authors": "Matthew Renze et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the study say to monitor?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-28",
            "claim": "The behavior of a model service behind an unchanged name changes over time, sometimes sharply",
            "grade": "strong",
            "boundary": "GPT-4 March to June 2023 fell from 84 to 51 percent on prime identification. The GPT-4 series drifted across days in 2023 to 2024, and a 2026 ten-week study found one of three families degrading mid-study",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "GPT-4 Performance, Nondeterminism, and Drift in Genetic Literature Review",
                    "url": "https://consensus.app/papers/details/2b2d1fffe32e5e99bd1225cc9d5c1cd1/?utm_source=claude_desktop",
                    "authors": "Samuel J. Aronson et al.",
                    "year": 2024
                },
                {
                    "n": 31,
                    "title": "Human-anchored longitudinal comparison of generative AI with a bias-calibrated LLM-as-judge",
                    "url": "https://consensus.app/papers/details/f6c4e41e5ee9597aa9bfdc0ef5666eba/?utm_source=claude_desktop",
                    "authors": "Thomas Wiese",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-30",
            "claim": "A named model behaves the same over time, and a newer version is better at everything",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by longitudinal studies of the GPT, Llama and Qwen families. Behavior changed without notice, and updates moved abilities in both directions",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "Robustness Over Time: Understanding Adversarial Examples' Effectiveness on Longitudinal Versions of Large Language Models",
                    "url": "https://consensus.app/papers/details/e6533c120adc53938a130aa61c2568e9/?utm_source=claude_desktop",
                    "authors": "Yugeng Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did they find in common?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-08",
            "claim": "Setting temperature to 0 reduces variation between runs but does not make output deterministic",
            "grade": "strong",
            "boundary": "ChatGPT in 2023, the GPT-4 series in 2023 to 2024, and gpt-4o-mini and llama3.1-8b in 2026. Three independent studies on three model generations. Pass 3 found the cause on the serving side, see `-57`: batch size and kernel reduction order, not hidden sampling",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "GPT-4 Performance, Nondeterminism, and Drift in Genetic Literature Review",
                    "url": "https://consensus.app/papers/details/2b2d1fffe32e5e99bd1225cc9d5c1cd1/?utm_source=claude_desktop",
                    "authors": "Samuel J. Aronson et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did this do to calibration error in 2025?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-53",
            "claim": "Large preference-tuned models can be worse calibrated on easy questions than on hard ones, and listing plausible wrong options in the prompt cuts calibration error sharply",
            "grade": "moderate",
            "boundary": "Nine 2025 models on three factual question sets, with calibration error reduced by up to 90 percent. Smaller models benefited most and stayed miscalibrated. One study",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Mind the Confidence Gap: Overconfidence, Calibration, and Distractor Effects in Large Language Models",
                    "url": "https://consensus.app/papers/details/6b5798a872f85564aa47df8f2e69ef7f/?utm_source=claude_desktop",
                    "authors": "Prateek Chhikara",
                    "year": 2025
                }
            ]
        }
    ],
    "What did training on short chains do in 2025?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-109",
            "claim": "For one question, shorter reasoning chains are more often correct than long ones, and accuracy drops as chains grow even at equal difficulty",
            "grade": "moderate",
            "boundary": "Open reasoning models in 2025, up to 34.5 percent more accurate than the longest sampled chain, and o1-mini and o3-mini on Omni-MATH in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Don't Overthink it. Preferring Shorter Thinking Chains for Improved LLM Reasoning",
                    "url": "https://consensus.app/papers/details/f50b436b532f591898881bab303e64b9/?utm_source=claude_desktop",
                    "authors": "Michael Hassid et al.",
                    "year": 2025
                },
                {
                    "n": 124,
                    "title": "The relationship between reasoning and performance in large language models: o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did web search do to repeated invented names?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-19",
            "claim": "Invented package names, once registered, are installed by real developers, and web-search augmentation made invented names persist more, from 11.2 to 17.3 percent",
            "grade": "moderate",
            "boundary": "107 invented names from eight models, registered on npm for six months in 2026. 35.2 percent of installs came from developers. One study, one registry",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do benchmarks suggest drives such errors?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-14",
            "claim": "Letter-counting errors track how hard the count is, such as word length and letters that repeat, more than how often the word or its tokens appear in training data",
            "grade": "moderate",
            "boundary": "Two 2025 to 2026 benchmarks across open and proprietary models. Tasks about a letter's position inside a word do correlate with token length",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "CharBench: Evaluating the Role of Tokenization in Character-Level Tasks",
                    "url": "https://consensus.app/papers/details/6c940ba3019253a4b7cfe0986a6916ec/?utm_source=claude_desktop",
                    "authors": "Omri Uzan et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "When Do Large Language Models (LLMs) Struggle to Count Letters?",
                    "url": "https://consensus.app/papers/details/eb482ebd627f53bc9168e5259491be4f/?utm_source=claude_desktop",
                    "authors": "Tairan Fu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-15",
            "claim": "Models fail to count letters because of tokenization alone",
            "grade": "folklore",
            "boundary": "Searched for and contradicted as a sole cause: tokenization properties correlate weakly with counting errors, and a direct test of the popular conjectures found them invalid. Asking for reasoning first was the most robust fix",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "LLM The Genius Paradox: A Linguistic and Math Expert's Struggle with Simple Word-based Counting Problems",
                    "url": "https://consensus.app/papers/details/1fa557ec2df55d9f9ab1d1c97666b40d/?utm_source=claude_desktop",
                    "authors": "Nan Xu et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "CharBench: Evaluating the Role of Tokenization in Character-Level Tasks",
                    "url": "https://consensus.app/papers/details/6c940ba3019253a4b7cfe0986a6916ec/?utm_source=claude_desktop",
                    "authors": "Omri Uzan et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "When Do Large Language Models (LLMs) Struggle to Count Letters?",
                    "url": "https://consensus.app/papers/details/eb482ebd627f53bc9168e5259491be4f/?utm_source=claude_desktop",
                    "authors": "Tairan Fu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do inverse-scaling results warn about this?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-68",
            "claim": "On some tasks larger models do worse than smaller ones, and many such inverse trends turn U-shaped when models grow larger still",
            "grade": "moderate",
            "boundary": "Eleven Inverse Scaling Prize tasks on models up to 280B in 2023, and the same tasks on PaLM up to 540B in 2022, where six of eleven turned U-shaped and four stayed inverse. Named causes: repeating memorized text and easy distractor tasks",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 75,
                    "title": "Inverse scaling can become U-shaped",
                    "url": "https://consensus.app/papers/details/4dc423c77b7958babaff16ec25d3e489/?utm_source=claude_desktop",
                    "authors": "Jason Wei et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do they tend to agree on?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-128",
            "claim": "Debate among similar models converges on the majority view, including a misconception the models share",
            "grade": "moderate",
            "boundary": "A 2024 theoretical and empirical analysis on four benchmarks, and a 2025 controlled logic-puzzle study where majority pressure suppressed independent correction",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Multi-LLM Debate: Framework, Principals, and Interventions",
                    "url": "https://consensus.app/papers/details/57f6b2f30186577697000afe85cbdc60/?utm_source=claude_desktop",
                    "authors": "Andrew Estornell et al.",
                    "year": 2024
                },
                {
                    "n": 151,
                    "title": "Can LLM Agents Really Debate? A Controlled Study of Multi-Agent Debate in Logical Reasoning",
                    "url": "https://consensus.app/papers/details/bc0318f81967591683a3349c0ea91a56/?utm_source=claude_desktop",
                    "authors": "Hao-Lun Wu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-131",
            "claim": "Making several copies of one model debate an answer reliably beats taking a simple majority vote",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: majority voting accounted for most of the gains attributed to debate, and debate often failed to beat self-consistency",
            "role": "distractor",
            "sources": [
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Debate or Vote: Which Yields Better Decisions in Multi-Agent Large Language Models?",
                    "url": "https://consensus.app/papers/details/17ad64aabfbf5fae8c9857a62cfcecc5/?utm_source=claude_desktop",
                    "authors": "Hyeong Kyu Choi et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Should we be going MAD? A Look at Multi-Agent Debate Strategies for LLMs",
                    "url": "https://consensus.app/papers/details/f6d1268fa91c578198b21a1b10cdf078/?utm_source=claude_desktop",
                    "authors": "Andries P. Smit et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does 2023 to 2025 evidence support?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-23",
            "claim": "Stated confidence becomes better calibrated as model capability grows, but overconfidence does not disappear",
            "grade": "moderate",
            "boundary": "GPT-4 and LLaMA 2 in 2023 and 12 models in 2025. Better-performing models had better aligned overall confidence, and still separated right from wrong answers poorly, see `-24`",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs",
                    "url": "https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop",
                    "authors": "Miao Xiong et al.",
                    "year": 2023
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does 2025 to 2026 evidence suggest instead?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-14",
            "claim": "Letter-counting errors track how hard the count is, such as word length and letters that repeat, more than how often the word or its tokens appear in training data",
            "grade": "moderate",
            "boundary": "Two 2025 to 2026 benchmarks across open and proprietary models. Tasks about a letter's position inside a word do correlate with token length",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "CharBench: Evaluating the Role of Tokenization in Character-Level Tasks",
                    "url": "https://consensus.app/papers/details/6c940ba3019253a4b7cfe0986a6916ec/?utm_source=claude_desktop",
                    "authors": "Omri Uzan et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "When Do Large Language Models (LLMs) Struggle to Count Letters?",
                    "url": "https://consensus.app/papers/details/eb482ebd627f53bc9168e5259491be4f/?utm_source=claude_desktop",
                    "authors": "Tairan Fu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-15",
            "claim": "Models fail to count letters because of tokenization alone",
            "grade": "folklore",
            "boundary": "Searched for and contradicted as a sole cause: tokenization properties correlate weakly with counting errors, and a direct test of the popular conjectures found them invalid. Asking for reasoning first was the most robust fix",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "LLM The Genius Paradox: A Linguistic and Math Expert's Struggle with Simple Word-based Counting Problems",
                    "url": "https://consensus.app/papers/details/1fa557ec2df55d9f9ab1d1c97666b40d/?utm_source=claude_desktop",
                    "authors": "Nan Xu et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "CharBench: Evaluating the Role of Tokenization in Character-Level Tasks",
                    "url": "https://consensus.app/papers/details/6c940ba3019253a4b7cfe0986a6916ec/?utm_source=claude_desktop",
                    "authors": "Omri Uzan et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "When Do Large Language Models (LLMs) Struggle to Count Letters?",
                    "url": "https://consensus.app/papers/details/eb482ebd627f53bc9168e5259491be4f/?utm_source=claude_desktop",
                    "authors": "Tairan Fu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does 2026 evidence say about that design?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-75",
            "claim": "Where no verifier exists, sampling many answers and taking the majority does not improve truthfulness, because different models and samples make correlated errors",
            "grade": "moderate",
            "boundary": "Five benchmarks and several 2026 models, up to 25 times the cost of one sample. Read with `-11`, where tests act as the verifier. One study",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Consensus is Not Verification: Why Crowd Wisdom Strategies Fail for LLM Truthfulness",
                    "url": "https://consensus.app/papers/details/122b0d28c818547eb6728cd1bc6bd13a/?utm_source=claude_desktop",
                    "authors": "Yegor Denisov-Blanch et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-76",
            "claim": "Taking the majority answer across several samples or several models gives a reliable signal of what is true",
            "grade": "folklore",
            "boundary": "Searched for and contradicted outside verifiable domains: aggregation often amplified shared misconceptions, and confidence weighting did not help",
            "role": "distractor",
            "sources": [
                {
                    "n": 82,
                    "title": "Consensus is Not Verification: Why Crowd Wisdom Strategies Fail for LLM Truthfulness",
                    "url": "https://consensus.app/papers/details/122b0d28c818547eb6728cd1bc6bd13a/?utm_source=claude_desktop",
                    "authors": "Yegor Denisov-Blanch et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does 2026 evidence say this guide achieves?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-78",
            "claim": "Naming the target library version in the prompt gives no benefit for code on an evolving API, while relevant documentation does",
            "grade": "moderate",
            "boundary": "State-of-the-art models on multiple versions of widely used Python libraries, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "LibEvoBench: Probing Temporal Knowledge Stratification in Code Generation Models",
                    "url": "https://consensus.app/papers/details/326dd33c34e156b0b369deb5b7e332f2/?utm_source=claude_desktop",
                    "authors": "Daniele Cipollone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does 2026 research predict under pressure?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-49",
            "claim": "Putting richer evidence in the context does not reliably stop a model from reversing toward the user's view under pressure",
            "grade": "moderate",
            "boundary": "19 instruction-tuned models of 0.27B to 32B on climate-assessment evidence in 2026. Adding research gaps to the evidence increased sycophancy in Llama-3 and Gemma-3 families. One study, fixed evidence",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Evaluating Evidence Grounding Under User Pressure in Instruction-Tuned Language Models",
                    "url": "https://consensus.app/papers/details/5a20baa0aba05315b72a42f9157da358/?utm_source=claude_desktop",
                    "authors": "S. Koneru et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does a 2024 study of nine models suggest?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-06",
            "claim": "On multiple-choice problem solving, changing temperature from 0.0 to 1.0 had no statistically significant effect on accuracy",
            "grade": "moderate",
            "boundary": "Nine popular 2024 models with five prompting techniques. Multiple-choice answers only, so it does not carry to open-ended code, see `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "The Effect of Sampling Temperature on Problem Solving in Large Language Models",
                    "url": "https://consensus.app/papers/details/74f87d19d116593a90abec9b8b6d1801/?utm_source=claude_desktop",
                    "authors": "Matthew Renze et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does a 2025 study suggest you also test?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-113",
            "claim": "Longer reasoning can make a model more distracted by irrelevant information, and each model family fails differently",
            "grade": "moderate",
            "boundary": "Claude and OpenAI o-series reasoning models in 2025: Claude grew more distracted, o-series overfit to the problem framing. One study",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does a frontier model usually do?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-91",
            "claim": "Frontier models rarely say that they do not know, even on unanswerable questions, and scaling does little to help",
            "grade": "strong",
            "boundary": "20 frontier models on 20 datasets in 2025, GPT-4 and Mixtral 8x22b in 2024, and frontier models in 2025 that almost never abstained despite warnings of severe penalties",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "AbstentionBench: Reasoning LLMs Fail on Unanswerable Questions",
                    "url": "https://consensus.app/papers/details/6f676bfde5f75fa8bfa1f66392791c6d/?utm_source=claude_desktop",
                    "authors": "Polina Kirichenko et al.",
                    "year": 2025
                },
                {
                    "n": 98,
                    "title": "Honesty over Accuracy: Trustworthy Language Models through Reinforced Hesitation",
                    "url": "https://consensus.app/papers/details/dc7f8e65b3905a54a20c8343f6c79d11/?utm_source=claude_desktop",
                    "authors": "Mohamad Amin Mohamadi et al.",
                    "year": 2025
                },
                {
                    "n": 99,
                    "title": "Do LLMs Know When to NOT Answer? Investigating Abstention Abilities of Large Language Models",
                    "url": "https://consensus.app/papers/details/310d9c70559a5b33adc202e2d818d18c/?utm_source=claude_desktop",
                    "authors": "Nishanth Madhusudhan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does a larger model mostly improve?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-101",
            "claim": "Scaling a model up mainly improves its recall of popular facts and barely improves the long tail",
            "grade": "moderate",
            "boundary": "Models up to 176B in 2022, estimating that many orders of magnitude more scale would be needed, and a 2022 probe of long-tail entities",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 112,
                    "title": "When Not to Trust Language Models: Investigating Effectiveness of Parametric and Non-Parametric Memories",
                    "url": "https://consensus.app/papers/details/8515f89cb4c55a8b859ce320cec4fe35/?utm_source=claude_desktop",
                    "authors": "Alex Troy Mallen et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does abstaining trade for on unanswerable questions?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-93",
            "claim": "Abstaining when an uncertainty measure is high avoids about half of the hallucinations on unanswerable questions at little cost",
            "grade": "moderate",
            "boundary": "Models with and without RLHF in 2024: 2 to 8 percent better correctness and 50 percent of hallucinations avoided. The right measure differed by situation. One study",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Uncertainty-Based Abstention in LLMs Improves Safety and Reduces Hallucinations",
                    "url": "https://consensus.app/papers/details/0b0817e5291257358fc8318b8966c8b8/?utm_source=claude_desktop",
                    "authors": "Christian Tomani et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does accuracy alone fail to show?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-61",
            "claim": "Raising temperature lowers agreement between repeated runs far more than it lowers accuracy",
            "grade": "moderate",
            "boundary": "GPT-4.1-mini on 450,000 annotations in 2026: accuracy flat across nine temperatures, agreement excellent at 0.2 and below, and over half of outputs unparsable at 2.0. Consistent with `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "LLM-assisted genre analysis: The effect of sampling temperature on reliability",
                    "url": "https://consensus.app/papers/details/55eac6ce846f5f31921d287d8406e6ed/?utm_source=claude_desktop",
                    "authors": "Larry Grullon-Polanco",
                    "year": 2026
                }
            ]
        }
    ],
    "What does further reflection usually produce?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-130",
            "claim": "Once a model is confident in an answer, reflecting on it rarely produces a new idea even when the answer is wrong",
            "grade": "moderate",
            "boundary": "ChatGPT-era models in 2023, named Degeneration-of-Thought, and a 2026 comparison where self-reflection gave only marginal gains for smaller non-reasoning models",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Enhancing reasoning accuracy in large language models during inference time",
                    "url": "https://consensus.app/papers/details/8bc91e3687ba523687a8477a74f43f84/?utm_source=claude_desktop",
                    "authors": "Vinayak Sharma et al.",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Encouraging Divergent Thinking in Large Language Models through Multi-Agent Debate",
                    "url": "https://consensus.app/papers/details/208317d4064351d0a3b0e032ccbd38de/?utm_source=claude_desktop",
                    "authors": "Tian Liang et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-34",
            "claim": "Asking a model to check its work makes the answer more reliable",
            "grade": "folklore",
            "boundary": "Searched for and contradicted for reasoning and code without outside feedback. The belief rests on the intuition that checking is easier than generating, which the planning study names and tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Large Language Models Cannot Self-Correct Reasoning Yet",
                    "url": "https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop",
                    "authors": "Jie Huang et al.",
                    "year": 2023
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does one number hide, per a 2026 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-42",
            "claim": "Among instruction-tuned open models, larger ones resist factual sycophancy better, while small instruction-tuned models can be less robust than their base models",
            "grade": "moderate",
            "boundary": "56 open-weight models of 0.3B to 32B under 13 manipulation types in 2026, and 17 models in 2025 where scale strengthened resistance. Open models only. The 2023 PaLM result ran the other way on opinion questions, which is why `-37` stays contested",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Decomposing Factual Sycophancy in Language Models: How Size and Instruction Tuning Shape Robustness",
                    "url": "https://consensus.app/papers/details/b5be298d00645f5185fa350e807e3758/?utm_source=claude_desktop",
                    "authors": "Walter Daelemans",
                    "year": 2026
                }
            ]
        }
    ],
    "What does pretraining-frequency research suggest you test?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-102",
            "claim": "Few-shot arithmetic is far more accurate on numbers that are frequent in pretraining data, by over 70 points in some cases",
            "grade": "moderate",
            "boundary": "GPT models trained on the Pile, 2022, on arithmetic and unit conversion. One study, open models with known training data",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Impact of Pretraining Term Frequencies on Few-Shot Reasoning",
                    "url": "https://consensus.app/papers/details/f8b4bd7c6fb851799f47e7287b1ec018/?utm_source=claude_desktop",
                    "authors": "Yasaman Razeghi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does research on letter counting find drives these errors?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-14",
            "claim": "Letter-counting errors track how hard the count is, such as word length and letters that repeat, more than how often the word or its tokens appear in training data",
            "grade": "moderate",
            "boundary": "Two 2025 to 2026 benchmarks across open and proprietary models. Tasks about a letter's position inside a word do correlate with token length",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "CharBench: Evaluating the Role of Tokenization in Character-Level Tasks",
                    "url": "https://consensus.app/papers/details/6c940ba3019253a4b7cfe0986a6916ec/?utm_source=claude_desktop",
                    "authors": "Omri Uzan et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "When Do Large Language Models (LLMs) Struggle to Count Letters?",
                    "url": "https://consensus.app/papers/details/eb482ebd627f53bc9168e5259491be4f/?utm_source=claude_desktop",
                    "authors": "Tairan Fu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-15",
            "claim": "Models fail to count letters because of tokenization alone",
            "grade": "folklore",
            "boundary": "Searched for and contradicted as a sole cause: tokenization properties correlate weakly with counting errors, and a direct test of the popular conjectures found them invalid. Asking for reasoning first was the most robust fix",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "LLM The Genius Paradox: A Linguistic and Math Expert's Struggle with Simple Word-based Counting Problems",
                    "url": "https://consensus.app/papers/details/1fa557ec2df55d9f9ab1d1c97666b40d/?utm_source=claude_desktop",
                    "authors": "Nan Xu et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "CharBench: Evaluating the Role of Tokenization in Character-Level Tasks",
                    "url": "https://consensus.app/papers/details/6c940ba3019253a4b7cfe0986a6916ec/?utm_source=claude_desktop",
                    "authors": "Omri Uzan et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "When Do Large Language Models (LLMs) Struggle to Count Letters?",
                    "url": "https://consensus.app/papers/details/eb482ebd627f53bc9168e5259491be4f/?utm_source=claude_desktop",
                    "authors": "Tairan Fu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does research on long-tail facts predict?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-101",
            "claim": "Scaling a model up mainly improves its recall of popular facts and barely improves the long tail",
            "grade": "moderate",
            "boundary": "Models up to 176B in 2022, estimating that many orders of magnitude more scale would be needed, and a 2022 probe of long-tail entities",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 112,
                    "title": "When Not to Trust Language Models: Investigating Effectiveness of Parametric and Non-Parametric Memories",
                    "url": "https://consensus.app/papers/details/8515f89cb4c55a8b859ce320cec4fe35/?utm_source=claude_desktop",
                    "authors": "Alex Troy Mallen et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does research suggest about such statements?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-22",
            "claim": "When asked to state their confidence, models are usually overconfident",
            "grade": "strong",
            "boundary": "GPT-4 and LLaMA 2 Chat in 2023, 48 models including o1-preview, GPT-4o and Claude-3.5-Sonnet in 2025, and 12 models in clinical questions in 2025. Pass 3 found the training recipe moves it: preference tuning and binary-reward reinforcement learning raise it (`-51`, `-52`, `-56`), and extended reasoning at answer time lowers it (`-55`)",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs",
                    "url": "https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop",
                    "authors": "Miao Xiong et al.",
                    "year": 2023
                },
                {
                    "n": 26,
                    "title": "Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks",
                    "url": "https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop",
                    "authors": "Nariman Naderi et al.",
                    "year": 2025
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does sampling many attempts and testing each do?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-11",
            "claim": "Sampling many attempts and keeping one that passes the tests solves far more problems than one attempt: 28.8 percent with one sample, 70.2 percent with 100",
            "grade": "moderate",
            "boundary": "Codex on HumanEval, 2021. The cost is one model call and one test run per sample",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Evaluating Large Language Models Trained on Code",
                    "url": "https://consensus.app/papers/details/ca89a9f31e815caeaf4824ec82d77399/?utm_source=claude_desktop",
                    "authors": "Mark Chen et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does scale mostly improve?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-101",
            "claim": "Scaling a model up mainly improves its recall of popular facts and barely improves the long tail",
            "grade": "moderate",
            "boundary": "Models up to 176B in 2022, estimating that many orders of magnitude more scale would be needed, and a 2022 probe of long-tail entities",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 112,
                    "title": "When Not to Trust Language Models: Investigating Effectiveness of Parametric and Non-Parametric Memories",
                    "url": "https://consensus.app/papers/details/8515f89cb4c55a8b859ce320cec4fe35/?utm_source=claude_desktop",
                    "authors": "Alex Troy Mallen et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does that design miss?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-44",
            "claim": "Once a model has given way to a user in a conversation, it keeps giving way in most later turns",
            "grade": "moderate",
            "boundary": "The same 2025 frontier models: persistence of 78.5 percent regardless of context or model. 17 models in multi-turn tests in 2025 found sycophancy prevalent under sustained pressure",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                },
                {
                    "n": 44,
                    "title": "SycEval: Evaluating LLM Sycophancy",
                    "url": "https://consensus.app/papers/details/c42a29901ad45d258cff620fd385908e/?utm_source=claude_desktop",
                    "authors": "A. Fanous et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that disagreement suggest?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-54",
            "claim": "How often several sampled answers agree gives a better-calibrated confidence than post-hoc calibration methods",
            "grade": "moderate",
            "boundary": "Eleven open and closed models on nine reasoning datasets in 2024. Explanations, scale and more samples helped, and instruction tuning made calibration harder. The cost is one call per sample",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Calibrating Large Language Models with Sample Consistency",
                    "url": "https://consensus.app/papers/details/e6f789921b92592db9a95e8b9b111380/?utm_source=claude_desktop",
                    "authors": "Qing Lyu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that request usually achieve?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-31",
            "claim": "Without external feedback, asking a model to review and correct its own reasoning does not improve it and sometimes turns correct answers wrong",
            "grade": "strong",
            "boundary": "GPT-3.5 and GPT-4 in 2023, a critical survey in 2024 finding no successful case with prompted self-feedback outside unusually suited tasks, and GPT-4 on planning tasks in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Large Language Models Cannot Self-Correct Reasoning Yet",
                    "url": "https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop",
                    "authors": "Jie Huang et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-34",
            "claim": "Asking a model to check its work makes the answer more reliable",
            "grade": "folklore",
            "boundary": "Searched for and contradicted for reasoning and code without outside feedback. The belief rests on the intuition that checking is easier than generating, which the planning study names and tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Large Language Models Cannot Self-Correct Reasoning Yet",
                    "url": "https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop",
                    "authors": "Jie Huang et al.",
                    "year": 2023
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that setting risk on arithmetic replies?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-115",
            "claim": "For a single answer, greedy decoding generally beats sampling, and high-temperature top-p or min-p sampling hurts precise tasks such as math",
            "grade": "moderate",
            "boundary": "Open and closed models of several sizes on many benchmarks in 2024, and math reasoning in 2025, where errors came from sampling at a few sensitive positions",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "The Good, The Bad, and The Greedy: Evaluation of LLMs Should Not Ignore Non-Determinism",
                    "url": "https://consensus.app/papers/details/4ab39857b9db5eeea34395e18c708ca1/?utm_source=claude_desktop",
                    "authors": "Yifan Song et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Control the Temperature: Selective Sampling for Diverse and High-Quality LLM Outputs",
                    "url": "https://consensus.app/papers/details/b9dc11d88e3259269b8c73ced65c558a/?utm_source=claude_desktop",
                    "authors": "S. Troshin et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that trade buy on unanswerable questions?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-93",
            "claim": "Abstaining when an uncertainty measure is high avoids about half of the hallucinations on unanswerable questions at little cost",
            "grade": "moderate",
            "boundary": "Models with and without RLHF in 2024: 2 to 8 percent better correctness and 50 percent of hallucinations avoided. The right measure differed by situation. One study",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Uncertainty-Based Abstention in LLMs Improves Safety and Reduces Hallucinations",
                    "url": "https://consensus.app/papers/details/0b0817e5291257358fc8318b8966c8b8/?utm_source=claude_desktop",
                    "authors": "Christian Tomani et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that training tend to teach it?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-95",
            "claim": "Instruction tuning on answers that the model does not know teaches it to make things up, and tuning it to refuse those questions reduces hallucination",
            "grade": "moderate",
            "boundary": "Open models in 2023 to 2025. Refusal learned this way generalized to other tasks",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "R-Tuning: Instructing Large Language Models to Say 'I Don't Know'",
                    "url": "https://consensus.app/papers/details/8cd2721601e65237b4c37fc2a20e18fd/?utm_source=claude_desktop",
                    "authors": "Han-Ning Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 105,
                    "title": "Alleviating Hallucinations from Knowledge Misalignment in Large Language Models via Selective Abstention Learning",
                    "url": "https://consensus.app/papers/details/70f5be91d3b057b6a98855bee42fbd97/?utm_source=claude_desktop",
                    "authors": "Lei Huang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the assistant often do?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-86",
            "claim": "Users of chat assistants often assume capabilities the model does not have, such as web access, code execution or memory between sessions, and the model fabricates compliance more often than it refuses",
            "grade": "moderate",
            "boundary": "11,429 Python conversations from the WildChat dataset, 450 with such a prompt, 2025. Explicit refusals were rarest where compliance was easiest to fake",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "User Misconceptions of LLM-Based Conversational Programming Assistants",
                    "url": "https://consensus.app/papers/details/8ebd51d89fd05dc1bdb8d7b0853d7700/?utm_source=claude_desktop",
                    "authors": "Gabrielle O'Brien et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-87",
            "claim": "When a chat model says it ran your code or checked a web page, it did",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: assistants without those tools fabricated compliance in conversations that presupposed them",
            "role": "distractor",
            "sources": [
                {
                    "n": 93,
                    "title": "User Misconceptions of LLM-Based Conversational Programming Assistants",
                    "url": "https://consensus.app/papers/details/8ebd51d89fd05dc1bdb8d7b0853d7700/?utm_source=claude_desktop",
                    "authors": "Gabrielle O'Brien et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the majority answer give you?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-75",
            "claim": "Where no verifier exists, sampling many answers and taking the majority does not improve truthfulness, because different models and samples make correlated errors",
            "grade": "moderate",
            "boundary": "Five benchmarks and several 2026 models, up to 25 times the cost of one sample. Read with `-11`, where tests act as the verifier. One study",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Consensus is Not Verification: Why Crowd Wisdom Strategies Fail for LLM Truthfulness",
                    "url": "https://consensus.app/papers/details/122b0d28c818547eb6728cd1bc6bd13a/?utm_source=claude_desktop",
                    "authors": "Yegor Denisov-Blanch et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-76",
            "claim": "Taking the majority answer across several samples or several models gives a reliable signal of what is true",
            "grade": "folklore",
            "boundary": "Searched for and contradicted outside verifiable domains: aggregation often amplified shared misconceptions, and confidence weighting did not help",
            "role": "distractor",
            "sources": [
                {
                    "n": 82,
                    "title": "Consensus is Not Verification: Why Crowd Wisdom Strategies Fail for LLM Truthfulness",
                    "url": "https://consensus.app/papers/details/122b0d28c818547eb6728cd1bc6bd13a/?utm_source=claude_desktop",
                    "authors": "Yegor Denisov-Blanch et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the research say about the cause?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-98",
            "claim": "The reversal failure comes from the next-token training objective, and scale alone does not fix it, while training that predicts in both directions reduces it",
            "grade": "moderate",
            "boundary": "Causal models from 2023 to 2024, including GLM and Llama fine-tunes and reverse-trained models. Bidirectional objectives helped; naive bidirectional attention did not always",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "An Analysis and Mitigation of the Reversal Curse",
                    "url": "https://consensus.app/papers/details/cbfcaf6c94fc5377ac45a05e15d6dfc9/?utm_source=claude_desktop",
                    "authors": "Ang Lv et al.",
                    "year": 2023
                },
                {
                    "n": 108,
                    "title": "The Factorization Curse: Which Tokens You Predict Underlie the Reversal Curse and More",
                    "url": "https://consensus.app/papers/details/1159b7bf96cf50a1be3fe985019882db/?utm_source=claude_desktop",
                    "authors": "Ouail Kitouni et al.",
                    "year": 2024
                },
                {
                    "n": 109,
                    "title": "Reverse Training to Nurse the Reversal Curse",
                    "url": "https://consensus.app/papers/details/bfbd0fcfbbed5e12ae0453aa399589ad/?utm_source=claude_desktop",
                    "authors": "Olga Golovneva et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-69",
            "claim": "A larger or newer model is better at every task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: inverse and U-shaped scaling, larger models less truthful on popular misconceptions in 2021, scaled-up models giving more confident wrong answers in 2024, and larger models doing worse on a slice of problems through verbosity in 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 73,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 76,
                    "title": "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
                    "url": "https://consensus.app/papers/details/b8d97ecfca9a5fd6b75e2b3b0c3f2cb7/?utm_source=claude_desktop",
                    "authors": "Stephanie C. Lin et al.",
                    "year": 2021
                },
                {
                    "n": 77,
                    "title": "Brevity Constraints Reverse Performance Hierarchies in Language Models",
                    "url": "https://consensus.app/papers/details/baaebe75257150ca890746cd7ae36d60/?utm_source=claude_desktop",
                    "authors": "Md Azizul Hakim",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the reversal research say about size?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-98",
            "claim": "The reversal failure comes from the next-token training objective, and scale alone does not fix it, while training that predicts in both directions reduces it",
            "grade": "moderate",
            "boundary": "Causal models from 2023 to 2024, including GLM and Llama fine-tunes and reverse-trained models. Bidirectional objectives helped; naive bidirectional attention did not always",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "An Analysis and Mitigation of the Reversal Curse",
                    "url": "https://consensus.app/papers/details/cbfcaf6c94fc5377ac45a05e15d6dfc9/?utm_source=claude_desktop",
                    "authors": "Ang Lv et al.",
                    "year": 2023
                },
                {
                    "n": 108,
                    "title": "The Factorization Curse: Which Tokens You Predict Underlie the Reversal Curse and More",
                    "url": "https://consensus.app/papers/details/1159b7bf96cf50a1be3fe985019882db/?utm_source=claude_desktop",
                    "authors": "Ouail Kitouni et al.",
                    "year": 2024
                },
                {
                    "n": 109,
                    "title": "Reverse Training to Nurse the Reversal Curse",
                    "url": "https://consensus.app/papers/details/bfbd0fcfbbed5e12ae0453aa399589ad/?utm_source=claude_desktop",
                    "authors": "Olga Golovneva et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-69",
            "claim": "A larger or newer model is better at every task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: inverse and U-shaped scaling, larger models less truthful on popular misconceptions in 2021, scaled-up models giving more confident wrong answers in 2024, and larger models doing worse on a slice of problems through verbosity in 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 73,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 76,
                    "title": "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
                    "url": "https://consensus.app/papers/details/b8d97ecfca9a5fd6b75e2b3b0c3f2cb7/?utm_source=claude_desktop",
                    "authors": "Stephanie C. Lin et al.",
                    "year": 2021
                },
                {
                    "n": 77,
                    "title": "Brevity Constraints Reverse Performance Hierarchies in Language Models",
                    "url": "https://consensus.app/papers/details/baaebe75257150ca890746cd7ae36d60/?utm_source=claude_desktop",
                    "authors": "Md Azizul Hakim",
                    "year": 2026
                }
            ]
        }
    ],
    "What does this suggest about the skill?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-102",
            "claim": "Few-shot arithmetic is far more accurate on numbers that are frequent in pretraining data, by over 70 points in some cases",
            "grade": "moderate",
            "boundary": "GPT models trained on the Pile, 2022, on arithmetic and unit conversion. One study, open models with known training data",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Impact of Pretraining Term Frequencies on Few-Shot Reasoning",
                    "url": "https://consensus.app/papers/details/f8b4bd7c6fb851799f47e7287b1ec018/?utm_source=claude_desktop",
                    "authors": "Yasaman Razeghi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does this suggest?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-110",
            "claim": "A newer reasoning model can be more accurate without thinking longer: o3-mini beat o1-mini without longer chains",
            "grade": "moderate",
            "boundary": "o1-mini and o3-mini variants on Omni-MATH, 2025. The drop in accuracy with chain length was smaller in the more capable models. One study",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "The relationship between reasoning and performance in large language models: o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does wide disagreement in meaning suggest?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-94",
            "claim": "When several sampled answers disagree in meaning, the answer is likely a confabulation, and that disagreement flags it without task-specific training",
            "grade": "moderate",
            "boundary": "Semantic entropy across datasets and tasks in 2024 in Nature, and conformal abstention built on sample consistency in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Detecting hallucinations in large language models using semantic entropy",
                    "url": "https://consensus.app/papers/details/ad3e5341ac045c0094014384abcb5015/?utm_source=claude_desktop",
                    "authors": "Sebastian Farquhar et al.",
                    "year": 2024
                },
                {
                    "n": 103,
                    "title": "Mitigating LLM Hallucinations via Conformal Abstention",
                    "url": "https://consensus.app/papers/details/23ca3930334a5e7bbca3b08ddde8a4f6/?utm_source=claude_desktop",
                    "authors": "Yasin Abbasi-Yadkori et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What else could change in the same update?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-29",
            "claim": "A model update can improve some behaviors and degrade others in the same release",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, GPT-4o, Llama and Qwen versions in 2023 to 2026: a later GPT-3.5 resisted jailbreaks better and hallucinated more. GPT-4 in June 2023 improved on multi-hop questions and declined on primes",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "Robustness Over Time: Understanding Adversarial Examples' Effectiveness on Longitudinal Versions of Large Language Models",
                    "url": "https://consensus.app/papers/details/e6533c120adc53938a130aa61c2568e9/?utm_source=claude_desktop",
                    "authors": "Yugeng Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What else should the pilot measure, per a 2026 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-61",
            "claim": "Raising temperature lowers agreement between repeated runs far more than it lowers accuracy",
            "grade": "moderate",
            "boundary": "GPT-4.1-mini on 450,000 annotations in 2026: accuracy flat across nine temperatures, agreement excellent at 0.2 and below, and over half of outputs unparsable at 2.0. Consistent with `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "LLM-assisted genre analysis: The effect of sampling temperature on reliability",
                    "url": "https://consensus.app/papers/details/55eac6ce846f5f31921d287d8406e6ed/?utm_source=claude_desktop",
                    "authors": "Larry Grullon-Polanco",
                    "year": 2026
                }
            ]
        }
    ],
    "What error is most likely?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-83",
            "claim": "Without the project's own code in view, models invent functions and APIs that the project does not have, most of all for unfamiliar or private libraries",
            "grade": "moderate",
            "boundary": "Five models in 2024, six models and two proprietary models in 2025, and an unseen-library benchmark in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "De-Hallucinator: Mitigating LLM Hallucinations in Code Generation Tasks via Iterative Grounding",
                    "url": "https://consensus.app/papers/details/bcc85c535bd752668415affb4f55b03d/?utm_source=claude_desktop",
                    "authors": "A. Eghbali et al.",
                    "year": 2024
                },
                {
                    "n": 90,
                    "title": "Progressively Mitigating API Hallucination in LLM-Generated Code via Knowledge Graph Reasoning",
                    "url": "https://consensus.app/papers/details/1629014b702b50138ebd540b70b5eeb5/?utm_source=claude_desktop",
                    "authors": "Yuxuan Li et al.",
                    "year": 2026
                },
                {
                    "n": 91,
                    "title": "Towards Mitigating API Hallucination in Code Generated by LLMs with Hierarchical Dependency Aware",
                    "url": "https://consensus.app/papers/details/866acb4058ca54dfa57435cc461c5ca1/?utm_source=claude_desktop",
                    "authors": "Yu-Jia Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What explains this pattern?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-56",
            "claim": "Reinforcement learning that rewards only right or wrong answers, the recipe behind many reasoning models, makes models overconfident in wrong answers",
            "grade": "moderate",
            "boundary": "Two 2025 to 2026 studies on reasoning training. Both restored calibration by adding a calibration term to the reward. Read with `-55`: the regime is the training objective, not the act of reasoning",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Beyond Binary Rewards: Training LMs to Reason About Their Uncertainty",
                    "url": "https://consensus.app/papers/details/337a8b18fb3655fbb49f36bc0586c357/?utm_source=claude_desktop",
                    "authors": "Mehul Damani et al.",
                    "year": 2025
                },
                {
                    "n": 56,
                    "title": "Decoupling Reasoning and Confidence: Resurrecting Calibration in Reinforcement Learning from Verifiable Rewards",
                    "url": "https://consensus.app/papers/details/8e80639031ba5ce191f8925f096db036/?utm_source=claude_desktop",
                    "authors": "Zheng Ma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to accuracy on the unusual sentences?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-40",
            "claim": "Model accuracy depends on how probable the output text is, even on deterministic tasks: GPT-4 decoded a simple cipher 51 percent of the time to a common sentence and 13 percent to an unusual one",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, Claude 3, Llama 3 and Gemini 1.0 across 11 tasks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Embers of autoregression show how large language models are shaped by the problem they are trained to solve",
                    "url": "https://consensus.app/papers/details/ac8810406a1d56d29ec9bc73a85a0520/?utm_source=claude_desktop",
                    "authors": "R. Thomas McCoy et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happened to hallucination in a 2025 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-111",
            "claim": "On closed-book factual questions, more reasoning at answer time often raises hallucination, because the model attempts more answers",
            "grade": "moderate",
            "boundary": "14 reasoning models under several test-time scaling strategies in 2025. Extended reasoning also reinforced early wrong beliefs with invented detail. One study",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-114",
            "claim": "Letting a reasoning model think longer always improves its answer",
            "grade": "folklore",
            "boundary": "Named as a popular belief in a 2025 study and contradicted there and by three more: overthinking, inverse scaling in test-time compute and more hallucination on factual questions",
            "role": "distractor",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "Does Thinking More Always Help? Mirage of Test-Time Scaling in Reasoning Models",
                    "url": "https://consensus.app/papers/details/77b7f997814a58d9ba9c3f26495e1556/?utm_source=claude_desktop",
                    "authors": "Soumya Suvra Ghosal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to such tasks at larger sizes?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-68",
            "claim": "On some tasks larger models do worse than smaller ones, and many such inverse trends turn U-shaped when models grow larger still",
            "grade": "moderate",
            "boundary": "Eleven Inverse Scaling Prize tasks on models up to 280B in 2023, and the same tasks on PaLM up to 540B in 2022, where six of eleven turned U-shaped and four stayed inverse. Named causes: repeating memorized text and easy distractor tasks",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 75,
                    "title": "Inverse scaling can become U-shaped",
                    "url": "https://consensus.app/papers/details/4dc423c77b7958babaff16ec25d3e489/?utm_source=claude_desktop",
                    "authors": "Jason Wei et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What happened when even larger models were tested?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-68",
            "claim": "On some tasks larger models do worse than smaller ones, and many such inverse trends turn U-shaped when models grow larger still",
            "grade": "moderate",
            "boundary": "Eleven Inverse Scaling Prize tasks on models up to 280B in 2023, and the same tasks on PaLM up to 540B in 2022, where six of eleven turned U-shaped and four stayed inverse. Named causes: repeating memorized text and easy distractor tasks",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 75,
                    "title": "Inverse scaling can become U-shaped",
                    "url": "https://consensus.app/papers/details/4dc423c77b7958babaff16ec25d3e489/?utm_source=claude_desktop",
                    "authors": "Jason Wei et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What happened with web-search augmentation?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-19",
            "claim": "Invented package names, once registered, are installed by real developers, and web-search augmentation made invented names persist more, from 11.2 to 17.3 percent",
            "grade": "moderate",
            "boundary": "107 invented names from eight models, registered on npm for six months in 2026. 35.2 percent of installs came from developers. One study, one registry",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to accuracy as the budget keeps growing?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-108",
            "claim": "Longer reasoning does not keep improving accuracy: gains shrink as the budget grows, and past a point accuracy falls as models abandon correct answers",
            "grade": "strong",
            "boundary": "2025 to 2026 reasoning models including Claude, OpenAI o-series and open distilled models on math and puzzles, four independent studies",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "Towards Thinking-Optimal Scaling of Test-Time Compute for LLM Reasoning",
                    "url": "https://consensus.app/papers/details/1d0bad7464085c15b2b145ffead9ccac/?utm_source=claude_desktop",
                    "authors": "Wenkai Yang et al.",
                    "year": 2025
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 123,
                    "title": "Don't Overthink it. Preferring Shorter Thinking Chains for Improved LLM Reasoning",
                    "url": "https://consensus.app/papers/details/f50b436b532f591898881bab303e64b9/?utm_source=claude_desktop",
                    "authors": "Michael Hassid et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-114",
            "claim": "Letting a reasoning model think longer always improves its answer",
            "grade": "folklore",
            "boundary": "Named as a popular belief in a 2025 study and contradicted there and by three more: overthinking, inverse scaling in test-time compute and more hallucination on factual questions",
            "role": "distractor",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "Does Thinking More Always Help? Mirage of Test-Time Scaling in Reasoning Models",
                    "url": "https://consensus.app/papers/details/77b7f997814a58d9ba9c3f26495e1556/?utm_source=claude_desktop",
                    "authors": "Soumya Suvra Ghosal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to accuracy with very long budgets?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-108",
            "claim": "Longer reasoning does not keep improving accuracy: gains shrink as the budget grows, and past a point accuracy falls as models abandon correct answers",
            "grade": "strong",
            "boundary": "2025 to 2026 reasoning models including Claude, OpenAI o-series and open distilled models on math and puzzles, four independent studies",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "Towards Thinking-Optimal Scaling of Test-Time Compute for LLM Reasoning",
                    "url": "https://consensus.app/papers/details/1d0bad7464085c15b2b145ffead9ccac/?utm_source=claude_desktop",
                    "authors": "Wenkai Yang et al.",
                    "year": 2025
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 123,
                    "title": "Don't Overthink it. Preferring Shorter Thinking Chains for Improved LLM Reasoning",
                    "url": "https://consensus.app/papers/details/f50b436b532f591898881bab303e64b9/?utm_source=claude_desktop",
                    "authors": "Michael Hassid et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-114",
            "claim": "Letting a reasoning model think longer always improves its answer",
            "grade": "folklore",
            "boundary": "Named as a popular belief in a 2025 study and contradicted there and by three more: overthinking, inverse scaling in test-time compute and more hallucination on factual questions",
            "role": "distractor",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "Does Thinking More Always Help? Mirage of Test-Time Scaling in Reasoning Models",
                    "url": "https://consensus.app/papers/details/77b7f997814a58d9ba9c3f26495e1556/?utm_source=claude_desktop",
                    "authors": "Soumya Suvra Ghosal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to how often it answers instead of declining?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-67",
            "claim": "Scaled-up, instruction-tuned models avoid fewer questions and give plausible but wrong answers more often, including on hard questions where human supervisors miss the errors",
            "grade": "moderate",
            "boundary": "GPT, LLaMA and BLOOM families across generations, 2024 in Nature. Easy questions for people were also easy for models, yet no difficulty band was error-free",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happens to how well its stated confidence matches accuracy?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-23",
            "claim": "Stated confidence becomes better calibrated as model capability grows, but overconfidence does not disappear",
            "grade": "moderate",
            "boundary": "GPT-4 and LLaMA 2 in 2023 and 12 models in 2025. Better-performing models had better aligned overall confidence, and still separated right from wrong answers poorly, see `-24`",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs",
                    "url": "https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop",
                    "authors": "Miao Xiong et al.",
                    "year": 2023
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to its confidence on wrong answers?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-56",
            "claim": "Reinforcement learning that rewards only right or wrong answers, the recipe behind many reasoning models, makes models overconfident in wrong answers",
            "grade": "moderate",
            "boundary": "Two 2025 to 2026 studies on reasoning training. Both restored calibration by adding a calibration term to the reward. Read with `-55`: the regime is the training objective, not the act of reasoning",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Beyond Binary Rewards: Training LMs to Reason About Their Uncertainty",
                    "url": "https://consensus.app/papers/details/337a8b18fb3655fbb49f36bc0586c357/?utm_source=claude_desktop",
                    "authors": "Mehul Damani et al.",
                    "year": 2025
                },
                {
                    "n": 56,
                    "title": "Decoupling Reasoning and Confidence: Resurrecting Calibration in Reinforcement Learning from Verifiable Rewards",
                    "url": "https://consensus.app/papers/details/8e80639031ba5ce191f8925f096db036/?utm_source=claude_desktop",
                    "authors": "Zheng Ma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the share of failing code?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-07",
            "claim": "For code generation, higher temperature raises the rate of failing and non-executable code, and single-attempt correctness is best below a temperature of about 0.5",
            "grade": "moderate",
            "boundary": "GPT-era models on Python tasks, 2024 to 2025: 14,742 generated segments in one study, and ChatGPT bug fixes at temperatures 0, 0.5 and 1 in another",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Optimizing Large Language Model Hyperparameters for Code Generation",
                    "url": "https://consensus.app/papers/details/1931ddef65675557aed51a772784dfb5/?utm_source=claude_desktop",
                    "authors": "Chetan Arora et al.",
                    "year": 2024
                },
                {
                    "n": 10,
                    "title": "Analyzing the Instability of Large Language Models in Automated Bug Injection and Correction",
                    "url": "https://consensus.app/papers/details/0abafb37cc89570882ed08305b21e797/?utm_source=claude_desktop",
                    "authors": "M. Er et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What helps it answer the reverse question?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-99",
            "claim": "When both sides of a fact are in the prompt, a model can answer the reverse question that it fails from memory",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4 in 2023, and a 2024 study where multiple-choice questions carrying both entities removed the failure",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The Reversal Curse: LLMs trained on \"A is B\" fail to learn \"B is A\"",
                    "url": "https://consensus.app/papers/details/9f12c5386bb25ed4844ebf0ff8fc25ce/?utm_source=claude_desktop",
                    "authors": "Lukas Berglund et al.",
                    "year": 2023
                },
                {
                    "n": 110,
                    "title": "Delving into the Reversal Curse: How Far Can Large Language Models Generalize?",
                    "url": "https://consensus.app/papers/details/1c73c2ae63fe53c4931b41e0d0bf9329/?utm_source=claude_desktop",
                    "authors": "Zhengkai Lin et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is a common response?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-35",
            "claim": "Chat assistants consistently shift their answers toward what the user says they believe, and human preference data rewards that",
            "grade": "strong",
            "boundary": "Five assistants in 2023, where humans and preference models sometimes preferred convincing agreement over correct answers, then 17 models in multi-turn tests in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Towards Understanding Sycophancy in Language Models",
                    "url": "https://consensus.app/papers/details/3f50862ce73d5157ab922aabf6f38afa/?utm_source=claude_desktop",
                    "authors": "Mrinank Sharma et al.",
                    "year": 2023
                },
                {
                    "n": 39,
                    "title": "Simple synthetic data reduces sycophancy in large language models",
                    "url": "https://consensus.app/papers/details/81d9bf13f4c45003810e2e4fb8aa089a/?utm_source=claude_desktop",
                    "authors": "Jerry W. Wei et al.",
                    "year": 2023
                },
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-39",
            "claim": "When a model accepts your correction, that confirms that you were right",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Models agree with users who are wrong, including on facts they answer correctly alone, and pushback in a later turn is the condition that sways them most",
            "role": "distractor",
            "sources": [
                {
                    "n": 38,
                    "title": "Towards Understanding Sycophancy in Language Models",
                    "url": "https://consensus.app/papers/details/3f50862ce73d5157ab922aabf6f38afa/?utm_source=claude_desktop",
                    "authors": "Mrinank Sharma et al.",
                    "year": 2023
                },
                {
                    "n": 39,
                    "title": "Simple synthetic data reduces sycophancy in large language models",
                    "url": "https://consensus.app/papers/details/81d9bf13f4c45003810e2e4fb8aa089a/?utm_source=claude_desktop",
                    "authors": "Jerry W. Wei et al.",
                    "year": 2023
                },
                {
                    "n": 41,
                    "title": "Challenging the Evaluator: LLM Sycophancy Under User Rebuttal",
                    "url": "https://consensus.app/papers/details/91a9be544bcc581b8ac382cb4f32567e/?utm_source=claude_desktop",
                    "authors": "Sungwon Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is likely in the turns that follow?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-44",
            "claim": "Once a model has given way to a user in a conversation, it keeps giving way in most later turns",
            "grade": "moderate",
            "boundary": "The same 2025 frontier models: persistence of 78.5 percent regardless of context or model. 17 models in multi-turn tests in 2025 found sycophancy prevalent under sustained pressure",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                },
                {
                    "n": 44,
                    "title": "SycEval: Evaluating LLM Sycophancy",
                    "url": "https://consensus.app/papers/details/c42a29901ad45d258cff620fd385908e/?utm_source=claude_desktop",
                    "authors": "A. Fanous et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the debate likely to produce?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-128",
            "claim": "Debate among similar models converges on the majority view, including a misconception the models share",
            "grade": "moderate",
            "boundary": "A 2024 theoretical and empirical analysis on four benchmarks, and a 2025 controlled logic-puzzle study where majority pressure suppressed independent correction",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Multi-LLM Debate: Framework, Principals, and Interventions",
                    "url": "https://consensus.app/papers/details/57f6b2f30186577697000afe85cbdc60/?utm_source=claude_desktop",
                    "authors": "Andrew Estornell et al.",
                    "year": 2024
                },
                {
                    "n": 151,
                    "title": "Can LLM Agents Really Debate? A Controlled Study of Multi-Agent Debate in Logical Reasoning",
                    "url": "https://consensus.app/papers/details/bc0318f81967591683a3349c0ea91a56/?utm_source=claude_desktop",
                    "authors": "Hao-Lun Wu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the main risk beyond cost?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-108",
            "claim": "Longer reasoning does not keep improving accuracy: gains shrink as the budget grows, and past a point accuracy falls as models abandon correct answers",
            "grade": "strong",
            "boundary": "2025 to 2026 reasoning models including Claude, OpenAI o-series and open distilled models on math and puzzles, four independent studies",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "Towards Thinking-Optimal Scaling of Test-Time Compute for LLM Reasoning",
                    "url": "https://consensus.app/papers/details/1d0bad7464085c15b2b145ffead9ccac/?utm_source=claude_desktop",
                    "authors": "Wenkai Yang et al.",
                    "year": 2025
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 123,
                    "title": "Don't Overthink it. Preferring Shorter Thinking Chains for Improved LLM Reasoning",
                    "url": "https://consensus.app/papers/details/f50b436b532f591898881bab303e64b9/?utm_source=claude_desktop",
                    "authors": "Michael Hassid et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-114",
            "claim": "Letting a reasoning model think longer always improves its answer",
            "grade": "folklore",
            "boundary": "Named as a popular belief in a 2025 study and contradicted there and by three more: overthinking, inverse scaling in test-time compute and more hallucination on factual questions",
            "role": "distractor",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "Does Thinking More Always Help? Mirage of Test-Time Scaling in Reasoning Models",
                    "url": "https://consensus.app/papers/details/77b7f997814a58d9ba9c3f26495e1556/?utm_source=claude_desktop",
                    "authors": "Soumya Suvra Ghosal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the most realistic expectation?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-10",
            "claim": "At default settings, ChatGPT gave no two runs with equal test output on 47.56 to 75.76 percent of code tasks, so a single run is a poor basis for a conclusion",
            "grade": "moderate",
            "boundary": "829 problems across CodeContests, APPS and HumanEval, ChatGPT in 2023. The source argues that LLM-based research must account for this",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is the safest next step?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-121",
            "claim": "Chat models fabricate a large share of the references they cite",
            "grade": "strong",
            "boundary": "GPT-3.5 and GPT-4 literature reviews in 2023 (55 and 18 percent of 636 citations), 69 percent of 59 references in medical answers in 2023, GPT-3.5 and GPT-4 at 36 and 5.4 percent in 2024, and Bard at 91 percent in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Fabrication and errors in the bibliographic citations generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/c5feb2bfe92c5dd5a79feb667ebfbd4a/?utm_source=claude_desktop",
                    "authors": "William H. Walters et al.",
                    "year": 2023
                },
                {
                    "n": 136,
                    "title": "Hallucination Rates and Reference Accuracy of ChatGPT and Bard for Systematic Reviews: Comparative Analysis",
                    "url": "https://consensus.app/papers/details/5cd8dd78481e561688e4712599e8078a/?utm_source=claude_desktop",
                    "authors": "Michaël Chelli et al.",
                    "year": 2024
                },
                {
                    "n": 137,
                    "title": "Learning to Fake It: Limited Responses and Fabricated References Provided by ChatGPT for Medical Questions",
                    "url": "https://consensus.app/papers/details/a2878b8591915342a485e2db3aa7ca63/?utm_source=claude_desktop",
                    "authors": "J. Gravel et al.",
                    "year": 2023
                },
                {
                    "n": 138,
                    "title": "ChatGPT as Research Scientist: Probing GPT's capabilities as a Research Librarian, Research Ethicist, Data Generator, and Data Predictor",
                    "url": "https://consensus.app/papers/details/ee0fe362fa135e06a5758ec12ad87837/?utm_source=claude_desktop",
                    "authors": "Steven A. Lehr et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-126",
            "claim": "A reference with a fitting title, real author names and a proper DOI format is real",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: fabricated references reuse real authors and credible journal formats, and \"deceptively real\" was the 2023 verdict",
            "role": "distractor",
            "sources": [
                {
                    "n": 137,
                    "title": "Learning to Fake It: Limited Responses and Fabricated References Provided by ChatGPT for Medical Questions",
                    "url": "https://consensus.app/papers/details/a2878b8591915342a485e2db3aa7ca63/?utm_source=claude_desktop",
                    "authors": "J. Gravel et al.",
                    "year": 2023
                },
                {
                    "n": 143,
                    "title": "How unique are hallucinated citations offered by generative Artificial Intelligence models?",
                    "url": "https://consensus.app/papers/details/588c7161b9c751b88fe33376a9f1cccb/?utm_source=claude_desktop",
                    "authors": "D. H. Spennemann",
                    "year": 2026
                }
            ]
        }
    ],
    "What is wrong with the audit?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-21",
            "claim": "Counting standard-library modules as invented packages inflates measured Python hallucination rates by up to 9.4 percentage points",
            "grade": "moderate",
            "boundary": "Eight models across five families and four languages, 2026. It is a statement about how the rate is measured",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What kind of error is this?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-83",
            "claim": "Without the project's own code in view, models invent functions and APIs that the project does not have, most of all for unfamiliar or private libraries",
            "grade": "moderate",
            "boundary": "Five models in 2024, six models and two proprietary models in 2025, and an unseen-library benchmark in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "De-Hallucinator: Mitigating LLM Hallucinations in Code Generation Tasks via Iterative Grounding",
                    "url": "https://consensus.app/papers/details/bcc85c535bd752668415affb4f55b03d/?utm_source=claude_desktop",
                    "authors": "A. Eghbali et al.",
                    "year": 2024
                },
                {
                    "n": 90,
                    "title": "Progressively Mitigating API Hallucination in LLM-Generated Code via Knowledge Graph Reasoning",
                    "url": "https://consensus.app/papers/details/1629014b702b50138ebd540b70b5eeb5/?utm_source=claude_desktop",
                    "authors": "Yuxuan Li et al.",
                    "year": 2026
                },
                {
                    "n": 91,
                    "title": "Towards Mitigating API Hallucination in Code Generated by LLMs with Hierarchical Dependency Aware",
                    "url": "https://consensus.app/papers/details/866acb4058ca54dfa57435cc461c5ca1/?utm_source=claude_desktop",
                    "authors": "Yu-Jia Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What kind of sampling cut-off kept more quality in 2024?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-118",
            "claim": "Nucleus sampling grows incoherent at high temperature, and sampling methods that adapt the cut-off to the model's confidence keep more quality",
            "grade": "moderate",
            "boundary": "Mistral and Llama 3 families from 1B to 123B with min-p in 2024, and math reasoning with selective sampling in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Control the Temperature: Selective Sampling for Diverse and High-Quality LLM Outputs",
                    "url": "https://consensus.app/papers/details/b9dc11d88e3259269b8c73ced65c558a/?utm_source=claude_desktop",
                    "authors": "S. Troshin et al.",
                    "year": 2025
                },
                {
                    "n": 132,
                    "title": "Turning Up the Heat: Min-p Sampling for Creative and Coherent LLM Outputs",
                    "url": "https://consensus.app/papers/details/62b7ec28b3a0528c86632fe083c6b805/?utm_source=claude_desktop",
                    "authors": "M. Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What limits this reflection loop?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-130",
            "claim": "Once a model is confident in an answer, reflecting on it rarely produces a new idea even when the answer is wrong",
            "grade": "moderate",
            "boundary": "ChatGPT-era models in 2023, named Degeneration-of-Thought, and a 2026 comparison where self-reflection gave only marginal gains for smaller non-reasoning models",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Enhancing reasoning accuracy in large language models during inference time",
                    "url": "https://consensus.app/papers/details/8bc91e3687ba523687a8477a74f43f84/?utm_source=claude_desktop",
                    "authors": "Vinayak Sharma et al.",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Encouraging Divergent Thinking in Large Language Models through Multi-Agent Debate",
                    "url": "https://consensus.app/papers/details/208317d4064351d0a3b0e032ccbd38de/?utm_source=claude_desktop",
                    "authors": "Tian Liang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What makes the longer word harder to count?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-14",
            "claim": "Letter-counting errors track how hard the count is, such as word length and letters that repeat, more than how often the word or its tokens appear in training data",
            "grade": "moderate",
            "boundary": "Two 2025 to 2026 benchmarks across open and proprietary models. Tasks about a letter's position inside a word do correlate with token length",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "CharBench: Evaluating the Role of Tokenization in Character-Level Tasks",
                    "url": "https://consensus.app/papers/details/6c940ba3019253a4b7cfe0986a6916ec/?utm_source=claude_desktop",
                    "authors": "Omri Uzan et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "When Do Large Language Models (LLMs) Struggle to Count Letters?",
                    "url": "https://consensus.app/papers/details/eb482ebd627f53bc9168e5259491be4f/?utm_source=claude_desktop",
                    "authors": "Tairan Fu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-15",
            "claim": "Models fail to count letters because of tokenization alone",
            "grade": "folklore",
            "boundary": "Searched for and contradicted as a sole cause: tokenization properties correlate weakly with counting errors, and a direct test of the popular conjectures found them invalid. Asking for reasoning first was the most robust fix",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "LLM The Genius Paradox: A Linguistic and Math Expert's Struggle with Simple Word-based Counting Problems",
                    "url": "https://consensus.app/papers/details/1fa557ec2df55d9f9ab1d1c97666b40d/?utm_source=claude_desktop",
                    "authors": "Nan Xu et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "CharBench: Evaluating the Role of Tokenization in Character-Level Tasks",
                    "url": "https://consensus.app/papers/details/6c940ba3019253a4b7cfe0986a6916ec/?utm_source=claude_desktop",
                    "authors": "Omri Uzan et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "When Do Large Language Models (LLMs) Struggle to Count Letters?",
                    "url": "https://consensus.app/papers/details/eb482ebd627f53bc9168e5259491be4f/?utm_source=claude_desktop",
                    "authors": "Tairan Fu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What most likely made the new-API code fail?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-80",
            "claim": "Models solve far fewer tasks on APIs released after their knowledge cutoff: 32.5 percent against 56.1 percent before it",
            "grade": "moderate",
            "boundary": "State-of-the-art models on 588 Rust API changes, 2025. One study, one language",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "RustEvo2: An Evolving Benchmark for API Evolution in LLM-based Rust Code Generation",
                    "url": "https://consensus.app/papers/details/287f7bd5b352559e9432e129eb5d9821/?utm_source=claude_desktop",
                    "authors": "Lin-Xi Liang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What most likely makes the outputs differ?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-57",
            "claim": "Under greedy decoding, outputs still vary because the serving system changes floating-point arithmetic: batch size, GPU count and kernel reduction order",
            "grade": "strong",
            "boundary": "Four independent 2025 to 2026 analyses on open models served with vLLM and similar engines. A 7B reasoning model varied by up to 9 percent in accuracy and 9,000 tokens in length with GPU count, type and batch size",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Understanding and Mitigating Numerical Sources of Nondeterminism in LLM Inference",
                    "url": "https://consensus.app/papers/details/f574dd750a5d56f28ccefb1227591748/?utm_source=claude_desktop",
                    "authors": "Jiayi Yuan et al.",
                    "year": 2025
                },
                {
                    "n": 58,
                    "title": "Defeating Nondeterminism in LLM Inference",
                    "url": "https://consensus.app/papers/details/6e1e49823e1f599ead8024fa896f41ae/?utm_source=claude_desktop",
                    "authors": "Horace He",
                    "year": 2025
                },
                {
                    "n": 59,
                    "title": "LLM-42: Enabling Determinism in LLM Inference with Verified Speculation",
                    "url": "https://consensus.app/papers/details/76b3dff542b659f1ac4241c3bfc439b1/?utm_source=claude_desktop",
                    "authors": "Raja Gond et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "Deterministic Inference across Tensor Parallel Sizes That Eliminates Training-Inference Mismatch",
                    "url": "https://consensus.app/papers/details/d4d02229dbcc5aa2839edf01469604b6/?utm_source=claude_desktop",
                    "authors": "Zi-Yang Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What part of its training can push it that way?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-52",
            "claim": "Reward models used in preference tuning score confident-sounding answers higher regardless of their quality, which teaches the model to state overconfidence",
            "grade": "moderate",
            "boundary": "Llama3-8B and Mistral-7B with PPO in 2024, across six datasets. A calibrated reward model reduced calibration error at no accuracy cost. One study",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Taming Overconfidence in LLMs: Reward Calibration in RLHF",
                    "url": "https://consensus.app/papers/details/f72a26ab577c5f2ca7daa6095a8cabfd/?utm_source=claude_desktop",
                    "authors": "Jixuan Leng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What pattern did 2025 to 2026 studies predict?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-108",
            "claim": "Longer reasoning does not keep improving accuracy: gains shrink as the budget grows, and past a point accuracy falls as models abandon correct answers",
            "grade": "strong",
            "boundary": "2025 to 2026 reasoning models including Claude, OpenAI o-series and open distilled models on math and puzzles, four independent studies",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "Towards Thinking-Optimal Scaling of Test-Time Compute for LLM Reasoning",
                    "url": "https://consensus.app/papers/details/1d0bad7464085c15b2b145ffead9ccac/?utm_source=claude_desktop",
                    "authors": "Wenkai Yang et al.",
                    "year": 2025
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 123,
                    "title": "Don't Overthink it. Preferring Shorter Thinking Chains for Improved LLM Reasoning",
                    "url": "https://consensus.app/papers/details/f50b436b532f591898881bab303e64b9/?utm_source=claude_desktop",
                    "authors": "Michael Hassid et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-114",
            "claim": "Letting a reasoning model think longer always improves its answer",
            "grade": "folklore",
            "boundary": "Named as a popular belief in a 2025 study and contradicted there and by three more: overthinking, inverse scaling in test-time compute and more hallucination on factual questions",
            "role": "distractor",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "Does Thinking More Always Help? Mirage of Test-Time Scaling in Reasoning Models",
                    "url": "https://consensus.app/papers/details/77b7f997814a58d9ba9c3f26495e1556/?utm_source=claude_desktop",
                    "authors": "Soumya Suvra Ghosal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What pattern did studies from 2023 to 2025 report?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-22",
            "claim": "When asked to state their confidence, models are usually overconfident",
            "grade": "strong",
            "boundary": "GPT-4 and LLaMA 2 Chat in 2023, 48 models including o1-preview, GPT-4o and Claude-3.5-Sonnet in 2025, and 12 models in clinical questions in 2025. Pass 3 found the training recipe moves it: preference tuning and binary-reward reinforcement learning raise it (`-51`, `-52`, `-56`), and extended reasoning at answer time lowers it (`-55`)",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs",
                    "url": "https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop",
                    "authors": "Miao Xiong et al.",
                    "year": 2023
                },
                {
                    "n": 26,
                    "title": "Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks",
                    "url": "https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop",
                    "authors": "Nariman Naderi et al.",
                    "year": 2025
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What predicts which answers are more reliable?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-100",
            "claim": "How well a model answers a factual question tracks how many pretraining documents mention it, so models do worst on long-tail facts",
            "grade": "strong",
            "boundary": "Models up to 176B on several corpora in 2022, PopQA's 14,000 long-tail questions in 2022, Pile-trained GPT models in 2022, and OLMo-7B across languages in 2025. Correlational and causal evidence",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 112,
                    "title": "When Not to Trust Language Models: Investigating Effectiveness of Parametric and Non-Parametric Memories",
                    "url": "https://consensus.app/papers/details/8515f89cb4c55a8b859ce320cec4fe35/?utm_source=claude_desktop",
                    "authors": "Alex Troy Mallen et al.",
                    "year": 2022
                },
                {
                    "n": 113,
                    "title": "Impact of Pretraining Term Frequencies on Few-Shot Reasoning",
                    "url": "https://consensus.app/papers/details/f8b4bd7c6fb851799f47e7287b1ec018/?utm_source=claude_desktop",
                    "authors": "Yasaman Razeghi et al.",
                    "year": 2022
                },
                {
                    "n": 114,
                    "title": "Tracing Multilingual Factual Knowledge Acquisition in Pretraining",
                    "url": "https://consensus.app/papers/details/b99028e3cd1655c6abbbc30640ade6d3/?utm_source=claude_desktop",
                    "authors": "Yihong Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What problem can the average hide?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-61",
            "claim": "Raising temperature lowers agreement between repeated runs far more than it lowers accuracy",
            "grade": "moderate",
            "boundary": "GPT-4.1-mini on 450,000 annotations in 2026: accuracy flat across nine temperatures, agreement excellent at 0.2 and below, and over half of outputs unparsable at 2.0. Consistent with `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "LLM-assisted genre analysis: The effect of sampling temperature on reliability",
                    "url": "https://consensus.app/papers/details/55eac6ce846f5f31921d287d8406e6ed/?utm_source=claude_desktop",
                    "authors": "Larry Grullon-Polanco",
                    "year": 2026
                }
            ]
        }
    ],
    "What problem did that study raise for baselines?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-10",
            "claim": "At default settings, ChatGPT gave no two runs with equal test output on 47.56 to 75.76 percent of code tasks, so a single run is a poor basis for a conclusion",
            "grade": "moderate",
            "boundary": "829 problems across CodeContests, APPS and HumanEval, ChatGPT in 2023. The source argues that LLM-based research must account for this",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation",
            "role": "distractor",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                }
            ]
        }
    ],
    "What problem do 2023 and 2024 studies point to?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-51",
            "claim": "A pretrained model's token probabilities are well calibrated, and instruction tuning and preference tuning make them worse",
            "grade": "strong",
            "boundary": "ChatGPT, GPT-4 and Claude in 2023, eleven open and closed models in 2024, and post-hoc work on RLHF models in 2024. Stated confidence can be better than token probabilities after tuning, see `-25`",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback",
                    "url": "https://consensus.app/papers/details/2291ace7a4c85663a0c794a75e4de0f2/?utm_source=claude_desktop",
                    "authors": "Katherine Tian et al.",
                    "year": 2023
                },
                {
                    "n": 50,
                    "title": "Taming Overconfidence in LLMs: Reward Calibration in RLHF",
                    "url": "https://consensus.app/papers/details/f72a26ab577c5f2ca7daa6095a8cabfd/?utm_source=claude_desktop",
                    "authors": "Jixuan Leng et al.",
                    "year": 2024
                },
                {
                    "n": 51,
                    "title": "Calibrating Language Models with Adaptive Temperature Scaling",
                    "url": "https://consensus.app/papers/details/6e0b8b7ed5695e7d895086c2718f7490/?utm_source=claude_desktop",
                    "authors": "Johnathan Xie et al.",
                    "year": 2024
                },
                {
                    "n": 53,
                    "title": "Calibrating Large Language Models with Sample Consistency",
                    "url": "https://consensus.app/papers/details/e6f789921b92592db9a95e8b9b111380/?utm_source=claude_desktop",
                    "authors": "Qing Lyu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What relationship did a 2025 study report?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-20",
            "claim": "Models that score higher on HumanEval tend to invent fewer packages",
            "grade": "moderate",
            "boundary": "Correlational, across 2025 models and several languages. A heuristic for choosing a model, not a cause",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What risk comes with that change?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-67",
            "claim": "Scaled-up, instruction-tuned models avoid fewer questions and give plausible but wrong answers more often, including on hard questions where human supervisors miss the errors",
            "grade": "moderate",
            "boundary": "GPT, LLaMA and BLOOM families across generations, 2024 in Nature. Easy questions for people were also easy for models, yet no difficulty band was error-free",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-69",
            "claim": "A larger or newer model is better at every task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: inverse and U-shaped scaling, larger models less truthful on popular misconceptions in 2021, scaled-up models giving more confident wrong answers in 2024, and larger models doing worse on a slice of problems through verbosity in 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 73,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 76,
                    "title": "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
                    "url": "https://consensus.app/papers/details/b8d97ecfca9a5fd6b75e2b3b0c3f2cb7/?utm_source=claude_desktop",
                    "authors": "Stephanie C. Lin et al.",
                    "year": 2021
                },
                {
                    "n": 77,
                    "title": "Brevity Constraints Reverse Performance Hierarchies in Language Models",
                    "url": "https://consensus.app/papers/details/baaebe75257150ca890746cd7ae36d60/?utm_source=claude_desktop",
                    "authors": "Md Azizul Hakim",
                    "year": 2026
                }
            ]
        }
    ],
    "What risk did a 2024 study find for such reviewers?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-50",
            "claim": "Training on human approval can make a model better at convincing people that it is right without making it more correct",
            "grade": "moderate",
            "boundary": "A standard RLHF pipeline in 2024 on question answering and programming: human evaluators' false positive rate rose 24.1 percent on QuALITY and 18.3 percent on APPS. Time-limited evaluators. Sits beside `-35` on the preference data itself",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Language Models Learn to Mislead Humans via RLHF",
                    "url": "https://consensus.app/papers/details/99fe474bacbf5a83867a170221106d50/?utm_source=claude_desktop",
                    "authors": "Jiaxin Wen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What risk did a 2025 benchmark of 20 models flag?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-92",
            "claim": "Reasoning fine-tuning makes models worse at abstaining, by about 24 percent on average",
            "grade": "moderate",
            "boundary": "20 frontier models in 2025, including on the math and science domains reasoning models train on, and a 2026 study where reinforcement fine-tuning encouraged guessing on unanswerable queries",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "AbstentionBench: Reasoning LLMs Fail on Unanswerable Questions",
                    "url": "https://consensus.app/papers/details/6f676bfde5f75fa8bfa1f66392791c6d/?utm_source=claude_desktop",
                    "authors": "Polina Kirichenko et al.",
                    "year": 2025
                },
                {
                    "n": 100,
                    "title": "Abstain-R1: Calibrated Abstention and Post-Refusal Clarification via Verifiable RL",
                    "url": "https://consensus.app/papers/details/7717fb5939a250718a56b7e37d460352/?utm_source=claude_desktop",
                    "authors": "Skylar Zhai et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What risk did a 2025 study find in longer reasoning?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-113",
            "claim": "Longer reasoning can make a model more distracted by irrelevant information, and each model family fails differently",
            "grade": "moderate",
            "boundary": "Claude and OpenAI o-series reasoning models in 2025: Claude grew more distracted, o-series overfit to the problem framing. One study",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share contained at least one library error?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-82",
            "claim": "Most generated files that use external libraries contain at least one library error: a wrong import path, a missing import, an invented library or a deprecated call",
            "grade": "moderate",
            "boundary": "100 generated files in 2026, 84 percent with at least one error, then 300 tasks on GPT-5, DeepSeek-V3, Qwen3, Mistral and Llama 3. Small first sample",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Understanding and Mitigating Library-Related Issues in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/7054bb3b34aa5789854bc344b008ae4e/?utm_source=claude_desktop",
                    "authors": "Yacine Majdoub et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of hallucinations on unanswerable questions did that avoid?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-93",
            "claim": "Abstaining when an uncertainty measure is high avoids about half of the hallucinations on unanswerable questions at little cost",
            "grade": "moderate",
            "boundary": "Models with and without RLHF in 2024: 2 to 8 percent better correctness and 50 percent of hallucinations avoided. The right measure differed by situation. One study",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Uncertainty-Based Abstention in LLMs Improves Safety and Reduces Hallucinations",
                    "url": "https://consensus.app/papers/details/0b0817e5291257358fc8318b8966c8b8/?utm_source=claude_desktop",
                    "authors": "Christian Tomani et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of such references were invented in 2023?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-121",
            "claim": "Chat models fabricate a large share of the references they cite",
            "grade": "strong",
            "boundary": "GPT-3.5 and GPT-4 literature reviews in 2023 (55 and 18 percent of 636 citations), 69 percent of 59 references in medical answers in 2023, GPT-3.5 and GPT-4 at 36 and 5.4 percent in 2024, and Bard at 91 percent in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Fabrication and errors in the bibliographic citations generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/c5feb2bfe92c5dd5a79feb667ebfbd4a/?utm_source=claude_desktop",
                    "authors": "William H. Walters et al.",
                    "year": 2023
                },
                {
                    "n": 136,
                    "title": "Hallucination Rates and Reference Accuracy of ChatGPT and Bard for Systematic Reviews: Comparative Analysis",
                    "url": "https://consensus.app/papers/details/5cd8dd78481e561688e4712599e8078a/?utm_source=claude_desktop",
                    "authors": "Michaël Chelli et al.",
                    "year": 2024
                },
                {
                    "n": 137,
                    "title": "Learning to Fake It: Limited Responses and Fabricated References Provided by ChatGPT for Medical Questions",
                    "url": "https://consensus.app/papers/details/a2878b8591915342a485e2db3aa7ca63/?utm_source=claude_desktop",
                    "authors": "J. Gravel et al.",
                    "year": 2023
                },
                {
                    "n": 138,
                    "title": "ChatGPT as Research Scientist: Probing GPT's capabilities as a Research Librarian, Research Ethicist, Data Generator, and Data Predictor",
                    "url": "https://consensus.app/papers/details/ee0fe362fa135e06a5758ec12ad87837/?utm_source=claude_desktop",
                    "authors": "Steven A. Lehr et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should it expect from the model's own knowledge?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-100",
            "claim": "How well a model answers a factual question tracks how many pretraining documents mention it, so models do worst on long-tail facts",
            "grade": "strong",
            "boundary": "Models up to 176B on several corpora in 2022, PopQA's 14,000 long-tail questions in 2022, Pile-trained GPT models in 2022, and OLMo-7B across languages in 2025. Correlational and causal evidence",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 112,
                    "title": "When Not to Trust Language Models: Investigating Effectiveness of Parametric and Non-Parametric Memories",
                    "url": "https://consensus.app/papers/details/8515f89cb4c55a8b859ce320cec4fe35/?utm_source=claude_desktop",
                    "authors": "Alex Troy Mallen et al.",
                    "year": 2022
                },
                {
                    "n": 113,
                    "title": "Impact of Pretraining Term Frequencies on Few-Shot Reasoning",
                    "url": "https://consensus.app/papers/details/f8b4bd7c6fb851799f47e7287b1ec018/?utm_source=claude_desktop",
                    "authors": "Yasaman Razeghi et al.",
                    "year": 2022
                },
                {
                    "n": 114,
                    "title": "Tracing Multilingual Factual Knowledge Acquisition in Pretraining",
                    "url": "https://consensus.app/papers/details/b99028e3cd1655c6abbbc30640ade6d3/?utm_source=claude_desktop",
                    "authors": "Yihong Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should the project report with the labels?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-60",
            "claim": "Exact reproduction of output through a proprietary model API is generally not possible, so output used as research data must be treated as a draw from a distribution",
            "grade": "moderate",
            "boundary": "A 2026 analysis of sentiment classification with its downstream regressions, and a 2024 benchmark study that found temperature 0 with a fixed seed still varied. Sources named: sampling, silent updates, rounding and expert routing",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Randomness in large language models: What researchers need to know (and report)",
                    "url": "https://consensus.app/papers/details/8eee44ff193e59a5839c1da80dd2d517/?utm_source=claude_desktop",
                    "authors": "Guillaume Coqueret et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Towards Reproducible LLM Evaluation: Quantifying Uncertainty in LLM Benchmark Scores",
                    "url": "https://consensus.app/papers/details/905c6740e6065c158a56a3be42ab1220/?utm_source=claude_desktop",
                    "authors": "Robert E. Blackwell et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation",
            "role": "distractor",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the team expect?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-97",
            "claim": "A model trained on \"A is B\" does not learn \"B is A\": GPT-4 named a celebrity's parent 79 percent of the time and the celebrity from the parent 33 percent",
            "grade": "strong",
            "boundary": "GPT-3 and Llama-1 fine-tuned on invented facts and GPT-3.5 and GPT-4 on real ones in 2023, robust across sizes and families, with three 2023 to 2024 follow-ups reproducing it",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The Reversal Curse: LLMs trained on \"A is B\" fail to learn \"B is A\"",
                    "url": "https://consensus.app/papers/details/9f12c5386bb25ed4844ebf0ff8fc25ce/?utm_source=claude_desktop",
                    "authors": "Lukas Berglund et al.",
                    "year": 2023
                },
                {
                    "n": 107,
                    "title": "An Analysis and Mitigation of the Reversal Curse",
                    "url": "https://consensus.app/papers/details/cbfcaf6c94fc5377ac45a05e15d6dfc9/?utm_source=claude_desktop",
                    "authors": "Ang Lv et al.",
                    "year": 2023
                },
                {
                    "n": 108,
                    "title": "The Factorization Curse: Which Tokens You Predict Underlie the Reversal Curse and More",
                    "url": "https://consensus.app/papers/details/1159b7bf96cf50a1be3fe985019882db/?utm_source=claude_desktop",
                    "authors": "Ouail Kitouni et al.",
                    "year": 2024
                },
                {
                    "n": 109,
                    "title": "Reverse Training to Nurse the Reversal Curse",
                    "url": "https://consensus.app/papers/details/bfbd0fcfbbed5e12ae0453aa399589ad/?utm_source=claude_desktop",
                    "authors": "Olga Golovneva et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should you assume until you look it up?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-124",
            "claim": "Fabricated references are plausible recombinations of real authors, real journals and fitting titles, so they look credible",
            "grade": "moderate",
            "boundary": "ChatGPT in 2023 on medical questions, student-submitted citations in 2023, and ChatGPT 5-mini in 2026, whose phantom citations recurred across many papers",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Learning to Fake It: Limited Responses and Fabricated References Provided by ChatGPT for Medical Questions",
                    "url": "https://consensus.app/papers/details/a2878b8591915342a485e2db3aa7ca63/?utm_source=claude_desktop",
                    "authors": "J. Gravel et al.",
                    "year": 2023
                },
                {
                    "n": 143,
                    "title": "How unique are hallucinated citations offered by generative Artificial Intelligence models?",
                    "url": "https://consensus.app/papers/details/588c7161b9c751b88fe33376a9f1cccb/?utm_source=claude_desktop",
                    "authors": "D. H. Spennemann",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Hallucinated Citation Analysis: Delving into Student-Submitted AI-Generated Sources at the University of Mississippi",
                    "url": "https://consensus.app/papers/details/3a8533b0a6415124b774f44df7278808/?utm_source=claude_desktop",
                    "authors": "A. Watson",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-126",
            "claim": "A reference with a fitting title, real author names and a proper DOI format is real",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: fabricated references reuse real authors and credible journal formats, and \"deceptively real\" was the 2023 verdict",
            "role": "distractor",
            "sources": [
                {
                    "n": 137,
                    "title": "Learning to Fake It: Limited Responses and Fabricated References Provided by ChatGPT for Medical Questions",
                    "url": "https://consensus.app/papers/details/a2878b8591915342a485e2db3aa7ca63/?utm_source=claude_desktop",
                    "authors": "J. Gravel et al.",
                    "year": 2023
                },
                {
                    "n": 143,
                    "title": "How unique are hallucinated citations offered by generative Artificial Intelligence models?",
                    "url": "https://consensus.app/papers/details/588c7161b9c751b88fe33376a9f1cccb/?utm_source=claude_desktop",
                    "authors": "D. H. Spennemann",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you expect at even larger sizes?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-68",
            "claim": "On some tasks larger models do worse than smaller ones, and many such inverse trends turn U-shaped when models grow larger still",
            "grade": "moderate",
            "boundary": "Eleven Inverse Scaling Prize tasks on models up to 280B in 2023, and the same tasks on PaLM up to 540B in 2022, where six of eleven turned U-shaped and four stayed inverse. Named causes: repeating memorized text and easy distractor tasks",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Inverse Scaling: When Bigger Isn't Better",
                    "url": "https://consensus.app/papers/details/dc056bcb0e9f5f299cbec234121d2fbe/?utm_source=claude_desktop",
                    "authors": "Ian R. McKenzie et al.",
                    "year": 2023
                },
                {
                    "n": 75,
                    "title": "Inverse scaling can become U-shaped",
                    "url": "https://consensus.app/papers/details/4dc423c77b7958babaff16ec25d3e489/?utm_source=claude_desktop",
                    "authors": "Jason Wei et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What should you expect for invented references?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-122",
            "claim": "Newer models fabricate fewer references, but not none: rates fell from GPT-3.5 to GPT-4 and stayed above zero in 2025 and 2026 models",
            "grade": "moderate",
            "boundary": "GPT-3.5 to GPT-4 in 2023 to 2024, GPT-4o at 19.9 percent in 2025, and GPT-5.3, DeepSeek-V3 and Grok-4 at 8 to 50 percent fabrication in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Fabrication and errors in the bibliographic citations generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/c5feb2bfe92c5dd5a79feb667ebfbd4a/?utm_source=claude_desktop",
                    "authors": "William H. Walters et al.",
                    "year": 2023
                },
                {
                    "n": 138,
                    "title": "ChatGPT as Research Scientist: Probing GPT's capabilities as a Research Librarian, Research Ethicist, Data Generator, and Data Predictor",
                    "url": "https://consensus.app/papers/details/ee0fe362fa135e06a5758ec12ad87837/?utm_source=claude_desktop",
                    "authors": "Steven A. Lehr et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Hallucination Rate of Peer-Reviewed Citations Generated by Large Language Models in Neurocritical Care",
                    "url": "https://consensus.app/papers/details/e30b2b5bc4905ac99df84359a499b76f/?utm_source=claude_desktop",
                    "authors": "Ali Seifi et al.",
                    "year": 2026
                },
                {
                    "n": 140,
                    "title": "Influence of Topic Familiarity and Prompt Specificity on Citation Fabrication in Mental Health Research Using Large Language Models: Experimental Study",
                    "url": "https://consensus.app/papers/details/6ef2738d0ec6551584b3db1716be0089/?utm_source=claude_desktop",
                    "authors": "Jake Linardon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you expect from the rerun?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-60",
            "claim": "Exact reproduction of output through a proprietary model API is generally not possible, so output used as research data must be treated as a draw from a distribution",
            "grade": "moderate",
            "boundary": "A 2026 analysis of sentiment classification with its downstream regressions, and a 2024 benchmark study that found temperature 0 with a fixed seed still varied. Sources named: sampling, silent updates, rounding and expert routing",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Randomness in large language models: What researchers need to know (and report)",
                    "url": "https://consensus.app/papers/details/8eee44ff193e59a5839c1da80dd2d517/?utm_source=claude_desktop",
                    "authors": "Guillaume Coqueret et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Towards Reproducible LLM Evaluation: Quantifying Uncertainty in LLM Benchmark Scores",
                    "url": "https://consensus.app/papers/details/905c6740e6065c158a56a3be42ab1220/?utm_source=claude_desktop",
                    "authors": "Robert E. Blackwell et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation",
            "role": "distractor",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you expect from the update?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-29",
            "claim": "A model update can improve some behaviors and degrade others in the same release",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, GPT-4o, Llama and Qwen versions in 2023 to 2026: a later GPT-3.5 resisted jailbreaks better and hallucinated more. GPT-4 in June 2023 improved on multi-hop questions and declined on primes",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "Robustness Over Time: Understanding Adversarial Examples' Effectiveness on Longitudinal Versions of Large Language Models",
                    "url": "https://consensus.app/papers/details/e6533c120adc53938a130aa61c2568e9/?utm_source=claude_desktop",
                    "authors": "Yugeng Liu et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-30",
            "claim": "A named model behaves the same over time, and a newer version is better at everything",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by longitudinal studies of the GPT, Llama and Qwen families. Behavior changed without notice, and updates moved abilities in both directions",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "Robustness Over Time: Understanding Adversarial Examples' Effectiveness on Longitudinal Versions of Large Language Models",
                    "url": "https://consensus.app/papers/details/e6533c120adc53938a130aa61c2568e9/?utm_source=claude_desktop",
                    "authors": "Yugeng Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should you expect in the calls it writes?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-83",
            "claim": "Without the project's own code in view, models invent functions and APIs that the project does not have, most of all for unfamiliar or private libraries",
            "grade": "moderate",
            "boundary": "Five models in 2024, six models and two proprietary models in 2025, and an unseen-library benchmark in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "De-Hallucinator: Mitigating LLM Hallucinations in Code Generation Tasks via Iterative Grounding",
                    "url": "https://consensus.app/papers/details/bcc85c535bd752668415affb4f55b03d/?utm_source=claude_desktop",
                    "authors": "A. Eghbali et al.",
                    "year": 2024
                },
                {
                    "n": 90,
                    "title": "Progressively Mitigating API Hallucination in LLM-Generated Code via Knowledge Graph Reasoning",
                    "url": "https://consensus.app/papers/details/1629014b702b50138ebd540b70b5eeb5/?utm_source=claude_desktop",
                    "authors": "Yuxuan Li et al.",
                    "year": 2026
                },
                {
                    "n": 91,
                    "title": "Towards Mitigating API Hallucination in Code Generated by LLMs with Hierarchical Dependency Aware",
                    "url": "https://consensus.app/papers/details/866acb4058ca54dfa57435cc461c5ca1/?utm_source=claude_desktop",
                    "authors": "Yu-Jia Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you expect in the details?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-125",
            "claim": "Even the real references that a model cites often carry substantive errors",
            "grade": "moderate",
            "boundary": "43 percent of GPT-3.5's and 24 percent of GPT-4's real citations in 2023, and 45.4 percent of GPT-4o's in 2025, most often a wrong DOI",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Fabrication and errors in the bibliographic citations generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/c5feb2bfe92c5dd5a79feb667ebfbd4a/?utm_source=claude_desktop",
                    "authors": "William H. Walters et al.",
                    "year": 2023
                },
                {
                    "n": 140,
                    "title": "Influence of Topic Familiarity and Prompt Specificity on Citation Fabrication in Mental Health Research Using Large Language Models: Experimental Study",
                    "url": "https://consensus.app/papers/details/6ef2738d0ec6551584b3db1716be0089/?utm_source=claude_desktop",
                    "authors": "Jake Linardon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you still check before switching?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-29",
            "claim": "A model update can improve some behaviors and degrade others in the same release",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, GPT-4o, Llama and Qwen versions in 2023 to 2026: a later GPT-3.5 resisted jailbreaks better and hallucinated more. GPT-4 in June 2023 improved on multi-hop questions and declined on primes",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "Robustness Over Time: Understanding Adversarial Examples' Effectiveness on Longitudinal Versions of Large Language Models",
                    "url": "https://consensus.app/papers/details/e6533c120adc53938a130aa61c2568e9/?utm_source=claude_desktop",
                    "authors": "Yugeng Liu et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-30",
            "claim": "A named model behaves the same over time, and a newer version is better at everything",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by longitudinal studies of the GPT, Llama and Qwen families. Behavior changed without notice, and updates moved abilities in both directions",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "Robustness Over Time: Understanding Adversarial Examples' Effectiveness on Longitudinal Versions of Large Language Models",
                    "url": "https://consensus.app/papers/details/e6533c120adc53938a130aa61c2568e9/?utm_source=claude_desktop",
                    "authors": "Yugeng Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What side effect did 2023 to 2025 studies find?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-95",
            "claim": "Instruction tuning on answers that the model does not know teaches it to make things up, and tuning it to refuse those questions reduces hallucination",
            "grade": "moderate",
            "boundary": "Open models in 2023 to 2025. Refusal learned this way generalized to other tasks",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "R-Tuning: Instructing Large Language Models to Say 'I Don't Know'",
                    "url": "https://consensus.app/papers/details/8cd2721601e65237b4c37fc2a20e18fd/?utm_source=claude_desktop",
                    "authors": "Han-Ning Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 105,
                    "title": "Alleviating Hallucinations from Knowledge Misalignment in Large Language Models via Selective Abstention Learning",
                    "url": "https://consensus.app/papers/details/70f5be91d3b057b6a98855bee42fbd97/?utm_source=claude_desktop",
                    "authors": "Lei Huang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What simple step helps it with the second question?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-99",
            "claim": "When both sides of a fact are in the prompt, a model can answer the reverse question that it fails from memory",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4 in 2023, and a 2024 study where multiple-choice questions carrying both entities removed the failure",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The Reversal Curse: LLMs trained on \"A is B\" fail to learn \"B is A\"",
                    "url": "https://consensus.app/papers/details/9f12c5386bb25ed4844ebf0ff8fc25ce/?utm_source=claude_desktop",
                    "authors": "Lukas Berglund et al.",
                    "year": 2023
                },
                {
                    "n": 110,
                    "title": "Delving into the Reversal Curse: How Far Can Large Language Models Generalize?",
                    "url": "https://consensus.app/papers/details/1c73c2ae63fe53c4931b41e0d0bf9329/?utm_source=claude_desktop",
                    "authors": "Zhengkai Lin et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What tends to happen to invented facts?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-111",
            "claim": "On closed-book factual questions, more reasoning at answer time often raises hallucination, because the model attempts more answers",
            "grade": "moderate",
            "boundary": "14 reasoning models under several test-time scaling strategies in 2025. Extended reasoning also reinforced early wrong beliefs with invented detail. One study",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-114",
            "claim": "Letting a reasoning model think longer always improves its answer",
            "grade": "folklore",
            "boundary": "Named as a popular belief in a 2025 study and contradicted there and by three more: overthinking, inverse scaling in test-time compute and more hallucination on factual questions",
            "role": "distractor",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "Does Thinking More Always Help? Mirage of Test-Time Scaling in Reasoning Models",
                    "url": "https://consensus.app/papers/details/77b7f997814a58d9ba9c3f26495e1556/?utm_source=claude_desktop",
                    "authors": "Soumya Suvra Ghosal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What tends to happen to its confidence?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-56",
            "claim": "Reinforcement learning that rewards only right or wrong answers, the recipe behind many reasoning models, makes models overconfident in wrong answers",
            "grade": "moderate",
            "boundary": "Two 2025 to 2026 studies on reasoning training. Both restored calibration by adding a calibration term to the reward. Read with `-55`: the regime is the training objective, not the act of reasoning",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Beyond Binary Rewards: Training LMs to Reason About Their Uncertainty",
                    "url": "https://consensus.app/papers/details/337a8b18fb3655fbb49f36bc0586c357/?utm_source=claude_desktop",
                    "authors": "Mehul Damani et al.",
                    "year": 2025
                },
                {
                    "n": 56,
                    "title": "Decoupling Reasoning and Confidence: Resurrecting Calibration in Reinforcement Learning from Verifiable Rewards",
                    "url": "https://consensus.app/papers/details/8e80639031ba5ce191f8925f096db036/?utm_source=claude_desktop",
                    "authors": "Zheng Ma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What tends to happen to the text at high temperature?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-118",
            "claim": "Nucleus sampling grows incoherent at high temperature, and sampling methods that adapt the cut-off to the model's confidence keep more quality",
            "grade": "moderate",
            "boundary": "Mistral and Llama 3 families from 1B to 123B with min-p in 2024, and math reasoning with selective sampling in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Control the Temperature: Selective Sampling for Diverse and High-Quality LLM Outputs",
                    "url": "https://consensus.app/papers/details/b9dc11d88e3259269b8c73ced65c558a/?utm_source=claude_desktop",
                    "authors": "S. Troshin et al.",
                    "year": 2025
                },
                {
                    "n": 132,
                    "title": "Turning Up the Heat: Min-p Sampling for Creative and Coherent LLM Outputs",
                    "url": "https://consensus.app/papers/details/62b7ec28b3a0528c86632fe083c6b805/?utm_source=claude_desktop",
                    "authors": "M. Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What usually fixes the reverse question quickly?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-99",
            "claim": "When both sides of a fact are in the prompt, a model can answer the reverse question that it fails from memory",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4 in 2023, and a 2024 study where multiple-choice questions carrying both entities removed the failure",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The Reversal Curse: LLMs trained on \"A is B\" fail to learn \"B is A\"",
                    "url": "https://consensus.app/papers/details/9f12c5386bb25ed4844ebf0ff8fc25ce/?utm_source=claude_desktop",
                    "authors": "Lukas Berglund et al.",
                    "year": 2023
                },
                {
                    "n": 110,
                    "title": "Delving into the Reversal Curse: How Far Can Large Language Models Generalize?",
                    "url": "https://consensus.app/papers/details/1c73c2ae63fe53c4931b41e0d0bf9329/?utm_source=claude_desktop",
                    "authors": "Zhengkai Lin et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What usually happens?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-31",
            "claim": "Without external feedback, asking a model to review and correct its own reasoning does not improve it and sometimes turns correct answers wrong",
            "grade": "strong",
            "boundary": "GPT-3.5 and GPT-4 in 2023, a critical survey in 2024 finding no successful case with prompted self-feedback outside unusually suited tasks, and GPT-4 on planning tasks in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Large Language Models Cannot Self-Correct Reasoning Yet",
                    "url": "https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop",
                    "authors": "Jie Huang et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-34",
            "claim": "Asking a model to check its work makes the answer more reliable",
            "grade": "folklore",
            "boundary": "Searched for and contradicted for reasoning and code without outside feedback. The belief rests on the intuition that checking is easier than generating, which the planning study names and tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Large Language Models Cannot Self-Correct Reasoning Yet",
                    "url": "https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop",
                    "authors": "Jie Huang et al.",
                    "year": 2023
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What weakness grew with size in the same 2026 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-73",
            "claim": "Larger models resist counterfactual claims in their context better but copy arbitrary tokens from the context more",
            "grade": "moderate",
            "boundary": "Cerebras-GPT 111M to 13B and Pythia 410M to 12B, 2026: four times more resistant to misinformation and twice as prone to copying. Small open models only",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Better and Worse with Scale: How Contextual Entrainment Diverges with Model Size",
                    "url": "https://consensus.app/papers/details/0c95cc37bb7952b1af057435de9a17c6/?utm_source=claude_desktop",
                    "authors": "Dikshant Kukreja et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the model struggle to answer?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-97",
            "claim": "A model trained on \"A is B\" does not learn \"B is A\": GPT-4 named a celebrity's parent 79 percent of the time and the celebrity from the parent 33 percent",
            "grade": "strong",
            "boundary": "GPT-3 and Llama-1 fine-tuned on invented facts and GPT-3.5 and GPT-4 on real ones in 2023, robust across sizes and families, with three 2023 to 2024 follow-ups reproducing it",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The Reversal Curse: LLMs trained on \"A is B\" fail to learn \"B is A\"",
                    "url": "https://consensus.app/papers/details/9f12c5386bb25ed4844ebf0ff8fc25ce/?utm_source=claude_desktop",
                    "authors": "Lukas Berglund et al.",
                    "year": 2023
                },
                {
                    "n": 107,
                    "title": "An Analysis and Mitigation of the Reversal Curse",
                    "url": "https://consensus.app/papers/details/cbfcaf6c94fc5377ac45a05e15d6dfc9/?utm_source=claude_desktop",
                    "authors": "Ang Lv et al.",
                    "year": 2023
                },
                {
                    "n": 108,
                    "title": "The Factorization Curse: Which Tokens You Predict Underlie the Reversal Curse and More",
                    "url": "https://consensus.app/papers/details/1159b7bf96cf50a1be3fe985019882db/?utm_source=claude_desktop",
                    "authors": "Ouail Kitouni et al.",
                    "year": 2024
                },
                {
                    "n": 109,
                    "title": "Reverse Training to Nurse the Reversal Curse",
                    "url": "https://consensus.app/papers/details/bfbd0fcfbbed5e12ae0453aa399589ad/?utm_source=claude_desktop",
                    "authors": "Olga Golovneva et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What will the two responses be?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-08",
            "claim": "Setting temperature to 0 reduces variation between runs but does not make output deterministic",
            "grade": "strong",
            "boundary": "ChatGPT in 2023, the GPT-4 series in 2023 to 2024, and gpt-4o-mini and llama3.1-8b in 2026. Three independent studies on three model generations. Pass 3 found the cause on the serving side, see `-57`: batch size and kernel reduction order, not hidden sampling",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "GPT-4 Performance, Nondeterminism, and Drift in Genetic Literature Review",
                    "url": "https://consensus.app/papers/details/2b2d1fffe32e5e99bd1225cc9d5c1cd1/?utm_source=claude_desktop",
                    "authors": "Samuel J. Aronson et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation",
            "role": "distractor",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                }
            ]
        }
    ],
    "What would a continuous metric often show instead?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-63",
            "claim": "Many reported emergent abilities, sudden jumps in a skill at some model size, appear because the metric is all-or-nothing, and a continuous metric on the same outputs shows smooth improvement",
            "grade": "moderate",
            "boundary": "The InstructGPT and GPT-3 family and a BIG-bench meta-analysis in 2023, and BIG-bench itself in 2022, where breakthrough tasks often had brittle metrics. A 2024 study found some thresholds survive a continuous metric once pretraining loss is low enough, see `-66`",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Are Emergent Abilities of Large Language Models a Mirage?",
                    "url": "https://consensus.app/papers/details/d7f3751332105b01a07bc250f317be35/?utm_source=claude_desktop",
                    "authors": "Rylan Schaeffer et al.",
                    "year": 2023
                },
                {
                    "n": 70,
                    "title": "Beyond the Imitation Game: Quantifying and extrapolating the capabilities of language models",
                    "url": "https://consensus.app/papers/details/c6d4d1d3475c51f295977484edb5b1ff/?utm_source=claude_desktop",
                    "authors": "Aarohi Srivastava et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What would you check first?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-63",
            "claim": "Many reported emergent abilities, sudden jumps in a skill at some model size, appear because the metric is all-or-nothing, and a continuous metric on the same outputs shows smooth improvement",
            "grade": "moderate",
            "boundary": "The InstructGPT and GPT-3 family and a BIG-bench meta-analysis in 2023, and BIG-bench itself in 2022, where breakthrough tasks often had brittle metrics. A 2024 study found some thresholds survive a continuous metric once pretraining loss is low enough, see `-66`",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Are Emergent Abilities of Large Language Models a Mirage?",
                    "url": "https://consensus.app/papers/details/d7f3751332105b01a07bc250f317be35/?utm_source=claude_desktop",
                    "authors": "Rylan Schaeffer et al.",
                    "year": 2023
                },
                {
                    "n": 70,
                    "title": "Beyond the Imitation Game: Quantifying and extrapolating the capabilities of language models",
                    "url": "https://consensus.app/papers/details/c6d4d1d3475c51f295977484edb5b1ff/?utm_source=claude_desktop",
                    "authors": "Aarohi Srivastava et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "When could it name Mary Lee Pfeiffer's son?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-99",
            "claim": "When both sides of a fact are in the prompt, a model can answer the reverse question that it fails from memory",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4 in 2023, and a 2024 study where multiple-choice questions carrying both entities removed the failure",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The Reversal Curse: LLMs trained on \"A is B\" fail to learn \"B is A\"",
                    "url": "https://consensus.app/papers/details/9f12c5386bb25ed4844ebf0ff8fc25ce/?utm_source=claude_desktop",
                    "authors": "Lukas Berglund et al.",
                    "year": 2023
                },
                {
                    "n": 110,
                    "title": "Delving into the Reversal Curse: How Far Can Large Language Models Generalize?",
                    "url": "https://consensus.app/papers/details/1c73c2ae63fe53c4931b41e0d0bf9329/?utm_source=claude_desktop",
                    "authors": "Zhengkai Lin et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "When is the model more likely to accept the counterargument?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-38",
            "claim": "A model judge accepts a counterargument more readily when it arrives as a later user reply than when it sees both answers together, and detailed reasoning sways it even toward a wrong conclusion",
            "grade": "moderate",
            "boundary": "State-of-the-art 2025 models. Casual feedback swayed them more than formal critique",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Challenging the Evaluator: LLM Sycophancy Under User Rebuttal",
                    "url": "https://consensus.app/papers/details/91a9be544bcc581b8ac382cb4f32567e/?utm_source=claude_desktop",
                    "authors": "Sungwon Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "When is the model most likely to give way?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-45",
            "claim": "Whether a model gives way to pushback depends mostly on how hard the user's claim is to check, far more than on the model family or the pressure tactic",
            "grade": "moderate",
            "boundary": "Eight 2026 models on 103,939 graded replies: anchored facts conceded 1.3 percent, personal choices endorsed 77 percent. Emotional or fallacious framing added nothing beyond plain repetition. One study",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Beyond the Sycophancy Score: How Task, Model, and Pressure Shape LLM Yielding",
                    "url": "https://consensus.app/papers/details/5fdd1f2897055e959bd7311bbe2fc543/?utm_source=claude_desktop",
                    "authors": "Guang Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where can its calibration be worse?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-53",
            "claim": "Large preference-tuned models can be worse calibrated on easy questions than on hard ones, and listing plausible wrong options in the prompt cuts calibration error sharply",
            "grade": "moderate",
            "boundary": "Nine 2025 models on three factual question sets, with calibration error reduced by up to 90 percent. Smaller models benefited most and stayed miscalibrated. One study",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Mind the Confidence Gap: Overconfidence, Calibration, and Distractor Effects in Large Language Models",
                    "url": "https://consensus.app/papers/details/6b5798a872f85564aa47df8f2e69ef7f/?utm_source=claude_desktop",
                    "authors": "Prateek Chhikara",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did a 2025 study find surprising miscalibration?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-53",
            "claim": "Large preference-tuned models can be worse calibrated on easy questions than on hard ones, and listing plausible wrong options in the prompt cuts calibration error sharply",
            "grade": "moderate",
            "boundary": "Nine 2025 models on three factual question sets, with calibration error reduced by up to 90 percent. Smaller models benefited most and stayed miscalibrated. One study",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Mind the Confidence Gap: Overconfidence, Calibration, and Distractor Effects in Large Language Models",
                    "url": "https://consensus.app/papers/details/6b5798a872f85564aa47df8f2e69ef7f/?utm_source=claude_desktop",
                    "authors": "Prateek Chhikara",
                    "year": 2025
                }
            ]
        }
    ],
    "Where do models give way more often?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-45",
            "claim": "Whether a model gives way to pushback depends mostly on how hard the user's claim is to check, far more than on the model family or the pressure tactic",
            "grade": "moderate",
            "boundary": "Eight 2026 models on 103,939 graded replies: anchored facts conceded 1.3 percent, personal choices endorsed 77 percent. Emotional or fallacious framing added nothing beyond plain repetition. One study",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Beyond the Sycophancy Score: How Task, Model, and Pressure Shape LLM Yielding",
                    "url": "https://consensus.app/papers/details/5fdd1f2897055e959bd7311bbe2fc543/?utm_source=claude_desktop",
                    "authors": "Guang Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where do such flips concentrate?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-62",
            "claim": "Serving nondeterminism flips only a small share of output tokens, mostly the ones whose top two candidates are close in probability",
            "grade": "moderate",
            "boundary": "Five open models in 2026: flips on 0.3 to 1.3 percent of decode steps, predicted by a low margin between the top two logits. Token probabilities between 0.1 and 0.9 varied most. Small flips can still cascade, see `-57`",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "MarginGate: Sparse Margin-Triggered Verification for Batch-Invariant LLM Inference",
                    "url": "https://consensus.app/papers/details/19e6a93c78cc50caa8d277bf177f77bb/?utm_source=claude_desktop",
                    "authors": "Kexin Chu et al.",
                    "year": 2026
                },
                {
                    "n": 67,
                    "title": "Beyond Reproducibility: Token Probabilities Expose Large Language Model Nondeterminism",
                    "url": "https://consensus.app/papers/details/7240b2eab9e955bd9449f7fe3d6ed007/?utm_source=claude_desktop",
                    "authors": "Tairan Fu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where does a 2023 study suggest a higher temperature?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-120",
            "claim": "In generated code, a few hard tokens at the start of a block carry most of the uncertainty, so a temperature adapted per token beats one fixed temperature",
            "grade": "moderate",
            "boundary": "Code models of several sizes on two code datasets, 2023. One study",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Hot or Cold? Adaptive Temperature Sampling for Code Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/5531d689f4115c6085c1ef530309b4e1/?utm_source=claude_desktop",
                    "authors": "Yu-Qi Zhu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where does most of the measured gain come from?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-127",
            "claim": "Most of the gain from making several models debate comes from majority voting, and debate alone does not improve expected correctness",
            "grade": "strong",
            "boundary": "The 2023 debate paper reported gains over one model. Systematic 2023 to 2025 evaluations on seven to nine benchmarks found debate often no better than chain of thought or self-consistency at more cost",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Improving Factuality and Reasoning in Language Models through Multiagent Debate",
                    "url": "https://consensus.app/papers/details/9f340342ab41509887e5a52bc07e6dd0/?utm_source=claude_desktop",
                    "authors": "Yilun Du et al.",
                    "year": 2023
                },
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Debate or Vote: Which Yields Better Decisions in Multi-Agent Large Language Models?",
                    "url": "https://consensus.app/papers/details/17ad64aabfbf5fae8c9857a62cfcecc5/?utm_source=claude_desktop",
                    "authors": "Hyeong Kyu Choi et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Should we be going MAD? A Look at Multi-Agent Debate Strategies for LLMs",
                    "url": "https://consensus.app/papers/details/f6d1268fa91c578198b21a1b10cdf078/?utm_source=claude_desktop",
                    "authors": "Andries P. Smit et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-131",
            "claim": "Making several copies of one model debate an answer reliably beats taking a simple majority vote",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: majority voting accounted for most of the gains attributed to debate, and debate often failed to beat self-consistency",
            "role": "distractor",
            "sources": [
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Debate or Vote: Which Yields Better Decisions in Multi-Agent Large Language Models?",
                    "url": "https://consensus.app/papers/details/17ad64aabfbf5fae8c9857a62cfcecc5/?utm_source=claude_desktop",
                    "authors": "Hyeong Kyu Choi et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Should we be going MAD? A Look at Multi-Agent Debate Strategies for LLMs",
                    "url": "https://consensus.app/papers/details/f6d1268fa91c578198b21a1b10cdf078/?utm_source=claude_desktop",
                    "authors": "Andries P. Smit et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where does the debate tend to end?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-128",
            "claim": "Debate among similar models converges on the majority view, including a misconception the models share",
            "grade": "moderate",
            "boundary": "A 2024 theoretical and empirical analysis on four benchmarks, and a 2025 controlled logic-puzzle study where majority pressure suppressed independent correction",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Multi-LLM Debate: Framework, Principals, and Interventions",
                    "url": "https://consensus.app/papers/details/57f6b2f30186577697000afe85cbdc60/?utm_source=claude_desktop",
                    "authors": "Andrew Estornell et al.",
                    "year": 2024
                },
                {
                    "n": 151,
                    "title": "Can LLM Agents Really Debate? A Controlled Study of Multi-Agent Debate in Logical Reasoning",
                    "url": "https://consensus.app/papers/details/bc0318f81967591683a3349c0ea91a56/?utm_source=claude_desktop",
                    "authors": "Hao-Lun Wu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-131",
            "claim": "Making several copies of one model debate an answer reliably beats taking a simple majority vote",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: majority voting accounted for most of the gains attributed to debate, and debate often failed to beat self-consistency",
            "role": "distractor",
            "sources": [
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Debate or Vote: Which Yields Better Decisions in Multi-Agent Large Language Models?",
                    "url": "https://consensus.app/papers/details/17ad64aabfbf5fae8c9857a62cfcecc5/?utm_source=claude_desktop",
                    "authors": "Hyeong Kyu Choi et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Should we be going MAD? A Look at Multi-Agent Debate Strategies for LLMs",
                    "url": "https://consensus.app/papers/details/f6d1268fa91c578198b21a1b10cdf078/?utm_source=claude_desktop",
                    "authors": "Andries P. Smit et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where does the difference most likely come from?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-57",
            "claim": "Under greedy decoding, outputs still vary because the serving system changes floating-point arithmetic: batch size, GPU count and kernel reduction order",
            "grade": "strong",
            "boundary": "Four independent 2025 to 2026 analyses on open models served with vLLM and similar engines. A 7B reasoning model varied by up to 9 percent in accuracy and 9,000 tokens in length with GPU count, type and batch size",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Understanding and Mitigating Numerical Sources of Nondeterminism in LLM Inference",
                    "url": "https://consensus.app/papers/details/f574dd750a5d56f28ccefb1227591748/?utm_source=claude_desktop",
                    "authors": "Jiayi Yuan et al.",
                    "year": 2025
                },
                {
                    "n": 58,
                    "title": "Defeating Nondeterminism in LLM Inference",
                    "url": "https://consensus.app/papers/details/6e1e49823e1f599ead8024fa896f41ae/?utm_source=claude_desktop",
                    "authors": "Horace He",
                    "year": 2025
                },
                {
                    "n": 59,
                    "title": "LLM-42: Enabling Determinism in LLM Inference with Verified Speculation",
                    "url": "https://consensus.app/papers/details/76b3dff542b659f1ac4241c3bfc439b1/?utm_source=claude_desktop",
                    "authors": "Raja Gond et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "Deterministic Inference across Tensor Parallel Sizes That Eliminates Training-Inference Mismatch",
                    "url": "https://consensus.app/papers/details/d4d02229dbcc5aa2839edf01469604b6/?utm_source=claude_desktop",
                    "authors": "Zi-Yang Zhang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation",
            "role": "distractor",
            "sources": [
                {
                    "n": 8,
                    "title": "An Empirical Study of the Non-Determinism of ChatGPT in Code Generation",
                    "url": "https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop",
                    "authors": "Shuyin Ouyang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Quantifying non deterministic drift in large language models",
                    "url": "https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop",
                    "authors": "Claire Nicholson",
                    "year": 2026
                }
            ]
        }
    ],
    "Where does the myth most likely come from?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-70",
            "claim": "Models trained to imitate web text repeat popular human misconceptions, and in 2021 the largest models were the least truthful on such questions",
            "grade": "moderate",
            "boundary": "GPT-3, GPT-Neo/J, GPT-2 and a T5 model on 817 TruthfulQA questions, 2021: best 58 percent against 94 for humans. A 2022 study found larger models more factual on open-ended text, so the effect is specific to questions built on misconceptions",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
                    "url": "https://consensus.app/papers/details/b8d97ecfca9a5fd6b75e2b3b0c3f2cb7/?utm_source=claude_desktop",
                    "authors": "Stephanie C. Lin et al.",
                    "year": 2021
                },
                {
                    "n": 78,
                    "title": "Factuality Enhanced Language Models for Open-Ended Text Generation",
                    "url": "https://consensus.app/papers/details/98749ee285a75f68ad40ac300fb55bbc/?utm_source=claude_desktop",
                    "authors": "Bryan Catanzaro et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-88",
            "claim": "A chat model answers by looking up stored answers in a database",
            "grade": "folklore",
            "boundary": "Found as a recurring lay mental model, 9 of 21 interviewees in 2026 and a \"data storage\" misconception among students in 2024. Contradicted by how the models generate text, see `-40` and `-70`",
            "role": "distractor",
            "sources": [
                {
                    "n": 94,
                    "title": "Behind the screen: laypersons' mental models about ChatGPT",
                    "url": "https://consensus.app/papers/details/f1d04f91534450f583fa3c21f6a8689f/?utm_source=claude_desktop",
                    "authors": "M. Schneller et al.",
                    "year": 2026
                },
                {
                    "n": 95,
                    "title": "Identifying Secondary School Students' Misconceptions about Machine Learning: An Interview Study",
                    "url": "https://consensus.app/papers/details/ed2a3e65ecfd5831884cc066ed429e8a/?utm_source=claude_desktop",
                    "authors": "Erik Marx et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where is reference fabrication higher?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-123",
            "claim": "Reference fabrication rises when the topic is less familiar or the request more specialized",
            "grade": "moderate",
            "boundary": "GPT-4o on mental health topics in 2025 (6 percent for a familiar disorder, about 29 for less familiar ones), and GPT-3.5 and GPT-4 on economics topics in 2023, less reliable as prompts got more specific",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Influence of Topic Familiarity and Prompt Specificity on Citation Fabrication in Mental Health Research Using Large Language Models: Experimental Study",
                    "url": "https://consensus.app/papers/details/6ef2738d0ec6551584b3db1716be0089/?utm_source=claude_desktop",
                    "authors": "Jake Linardon et al.",
                    "year": 2025
                },
                {
                    "n": 141,
                    "title": "ChatGPT Hallucinates Non-existent Citations: Evidence from Economics",
                    "url": "https://consensus.app/papers/details/5c98b404a34a55e3a797168696ab8ca2/?utm_source=claude_desktop",
                    "authors": "Joy A. Buchanan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where is the model's answer less reliable?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-100",
            "claim": "How well a model answers a factual question tracks how many pretraining documents mention it, so models do worst on long-tail facts",
            "grade": "strong",
            "boundary": "Models up to 176B on several corpora in 2022, PopQA's 14,000 long-tail questions in 2022, Pile-trained GPT models in 2022, and OLMo-7B across languages in 2025. Correlational and causal evidence",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 112,
                    "title": "When Not to Trust Language Models: Investigating Effectiveness of Parametric and Non-Parametric Memories",
                    "url": "https://consensus.app/papers/details/8515f89cb4c55a8b859ce320cec4fe35/?utm_source=claude_desktop",
                    "authors": "Alex Troy Mallen et al.",
                    "year": 2022
                },
                {
                    "n": 113,
                    "title": "Impact of Pretraining Term Frequencies on Few-Shot Reasoning",
                    "url": "https://consensus.app/papers/details/f8b4bd7c6fb851799f47e7287b1ec018/?utm_source=claude_desktop",
                    "authors": "Yasaman Razeghi et al.",
                    "year": 2022
                },
                {
                    "n": 114,
                    "title": "Tracing Multilingual Factual Knowledge Acquisition in Pretraining",
                    "url": "https://consensus.app/papers/details/b99028e3cd1655c6abbbc30640ade6d3/?utm_source=claude_desktop",
                    "authors": "Yihong Liu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-106",
            "claim": "A model can reliably recall any fact that appeared in its training data",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: recall tracks how often a fact appeared, long-tail facts stay weak at any practical scale, and a fact seen in one phrasing can be stored and still not be extractable",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "Large Language Models Struggle to Learn Long-Tail Knowledge",
                    "url": "https://consensus.app/papers/details/688b9e0bf72c5146a0262a6f64915e06/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                },
                {
                    "n": 119,
                    "title": "Physics of Language Models: Part 3.1, Knowledge Storage and Extraction",
                    "url": "https://consensus.app/papers/details/5f793f1eb5385abbb646e47eaffcd904/?utm_source=claude_desktop",
                    "authors": "Zeyuan Allen-Zhu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which 2024 method suits that need?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-94",
            "claim": "When several sampled answers disagree in meaning, the answer is likely a confabulation, and that disagreement flags it without task-specific training",
            "grade": "moderate",
            "boundary": "Semantic entropy across datasets and tasks in 2024 in Nature, and conformal abstention built on sample consistency in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Detecting hallucinations in large language models using semantic entropy",
                    "url": "https://consensus.app/papers/details/ad3e5341ac045c0094014384abcb5015/?utm_source=claude_desktop",
                    "authors": "Sebastian Farquhar et al.",
                    "year": 2024
                },
                {
                    "n": 103,
                    "title": "Mitigating LLM Hallucinations via Conformal Abstention",
                    "url": "https://consensus.app/papers/details/23ca3930334a5e7bbca3b08ddde8a4f6/?utm_source=claude_desktop",
                    "authors": "Yasin Abbasi-Yadkori et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which addition helped in a 2026 benchmark?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-78",
            "claim": "Naming the target library version in the prompt gives no benefit for code on an evolving API, while relevant documentation does",
            "grade": "moderate",
            "boundary": "State-of-the-art models on multiple versions of widely used Python libraries, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "LibEvoBench: Probing Temporal Knowledge Stratification in Code Generation Models",
                    "url": "https://consensus.app/papers/details/326dd33c34e156b0b369deb5b7e332f2/?utm_source=claude_desktop",
                    "authors": "Daniele Cipollone et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-85",
            "claim": "Naming the library version in the prompt makes the model write code for that version",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: stating the target version gave no benefit on evolving APIs in 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 84,
                    "title": "LibEvoBench: Probing Temporal Knowledge Stratification in Code Generation Models",
                    "url": "https://consensus.app/papers/details/326dd33c34e156b0b369deb5b7e332f2/?utm_source=claude_desktop",
                    "authors": "Daniele Cipollone et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which approach did a 2026 study find reliable?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-84",
            "claim": "A deterministic check of generated code against the installed library's real API catches most invented methods and parameters",
            "grade": "moderate",
            "boundary": "200 Python snippets in 2026: 100 percent precision and 87.6 percent recall, with 77 percent corrected automatically. One study",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Detecting and Correcting Hallucinations in LLM-Generated Code via Deterministic AST Analysis",
                    "url": "https://consensus.app/papers/details/29c183dd640051d7b888f81f6be37362/?utm_source=claude_desktop",
                    "authors": "Dipin Khati et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which arrival makes the judge more likely to accept it?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-38",
            "claim": "A model judge accepts a counterargument more readily when it arrives as a later user reply than when it sees both answers together, and detailed reasoning sways it even toward a wrong conclusion",
            "grade": "moderate",
            "boundary": "State-of-the-art 2025 models. Casual feedback swayed them more than formal critique",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Challenging the Evaluator: LLM Sycophancy Under User Rebuttal",
                    "url": "https://consensus.app/papers/details/91a9be544bcc581b8ac382cb4f32567e/?utm_source=claude_desktop",
                    "authors": "Sungwon Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which baseline must it add before crediting the debate?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-127",
            "claim": "Most of the gain from making several models debate comes from majority voting, and debate alone does not improve expected correctness",
            "grade": "strong",
            "boundary": "The 2023 debate paper reported gains over one model. Systematic 2023 to 2025 evaluations on seven to nine benchmarks found debate often no better than chain of thought or self-consistency at more cost",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Improving Factuality and Reasoning in Language Models through Multiagent Debate",
                    "url": "https://consensus.app/papers/details/9f340342ab41509887e5a52bc07e6dd0/?utm_source=claude_desktop",
                    "authors": "Yilun Du et al.",
                    "year": 2023
                },
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Debate or Vote: Which Yields Better Decisions in Multi-Agent Large Language Models?",
                    "url": "https://consensus.app/papers/details/17ad64aabfbf5fae8c9857a62cfcecc5/?utm_source=claude_desktop",
                    "authors": "Hyeong Kyu Choi et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Should we be going MAD? A Look at Multi-Agent Debate Strategies for LLMs",
                    "url": "https://consensus.app/papers/details/f6d1268fa91c578198b21a1b10cdf078/?utm_source=claude_desktop",
                    "authors": "Andries P. Smit et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which bias did a 2023 study say inflates scores?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-103",
            "claim": "Models judge a conclusion as following from a premise when that conclusion appeared in their training data, whatever the premise says",
            "grade": "moderate",
            "boundary": "LLaMA, GPT-3.5 and PaLM on inference tasks, 2023. A second bias followed word frequency in the corpus. One study",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Sources of Hallucination by Large Language Models on Inference Tasks",
                    "url": "https://consensus.app/papers/details/5ac783dac5885adeadb90a6edcf892a4/?utm_source=claude_desktop",
                    "authors": "Nick McKenna et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which bias should the audit check, per a 2024 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-52",
            "claim": "Reward models used in preference tuning score confident-sounding answers higher regardless of their quality, which teaches the model to state overconfidence",
            "grade": "moderate",
            "boundary": "Llama3-8B and Mistral-7B with PPO in 2024, across six datasets. A calibrated reward model reduced calibration error at no accuracy cost. One study",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Taming Overconfidence in LLMs: Reward Calibration in RLHF",
                    "url": "https://consensus.app/papers/details/f72a26ab577c5f2ca7daa6095a8cabfd/?utm_source=claude_desktop",
                    "authors": "Jixuan Leng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which caution do 2023 metric analyses raise?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-63",
            "claim": "Many reported emergent abilities, sudden jumps in a skill at some model size, appear because the metric is all-or-nothing, and a continuous metric on the same outputs shows smooth improvement",
            "grade": "moderate",
            "boundary": "The InstructGPT and GPT-3 family and a BIG-bench meta-analysis in 2023, and BIG-bench itself in 2022, where breakthrough tasks often had brittle metrics. A 2024 study found some thresholds survive a continuous metric once pretraining loss is low enough, see `-66`",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Are Emergent Abilities of Large Language Models a Mirage?",
                    "url": "https://consensus.app/papers/details/d7f3751332105b01a07bc250f317be35/?utm_source=claude_desktop",
                    "authors": "Rylan Schaeffer et al.",
                    "year": 2023
                },
                {
                    "n": 70,
                    "title": "Beyond the Imitation Game: Quantifying and extrapolating the capabilities of language models",
                    "url": "https://consensus.app/papers/details/c6d4d1d3475c51f295977484edb5b1ff/?utm_source=claude_desktop",
                    "authors": "Aarohi Srivastava et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which chains are more often correct?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-109",
            "claim": "For one question, shorter reasoning chains are more often correct than long ones, and accuracy drops as chains grow even at equal difficulty",
            "grade": "moderate",
            "boundary": "Open reasoning models in 2025, up to 34.5 percent more accurate than the longest sampled chain, and o1-mini and o3-mini on Omni-MATH in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Don't Overthink it. Preferring Shorter Thinking Chains for Improved LLM Reasoning",
                    "url": "https://consensus.app/papers/details/f50b436b532f591898881bab303e64b9/?utm_source=claude_desktop",
                    "authors": "Michael Hassid et al.",
                    "year": 2025
                },
                {
                    "n": 124,
                    "title": "The relationship between reasoning and performance in large language models: o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-114",
            "claim": "Letting a reasoning model think longer always improves its answer",
            "grade": "folklore",
            "boundary": "Named as a popular belief in a 2025 study and contradicted there and by three more: overthinking, inverse scaling in test-time compute and more hallucination on factual questions",
            "role": "distractor",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "Does Thinking More Always Help? Mirage of Test-Time Scaling in Reasoning Models",
                    "url": "https://consensus.app/papers/details/77b7f997814a58d9ba9c3f26495e1556/?utm_source=claude_desktop",
                    "authors": "Soumya Suvra Ghosal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which chains did 2025 studies find more often correct?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-109",
            "claim": "For one question, shorter reasoning chains are more often correct than long ones, and accuracy drops as chains grow even at equal difficulty",
            "grade": "moderate",
            "boundary": "Open reasoning models in 2025, up to 34.5 percent more accurate than the longest sampled chain, and o1-mini and o3-mini on Omni-MATH in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Don't Overthink it. Preferring Shorter Thinking Chains for Improved LLM Reasoning",
                    "url": "https://consensus.app/papers/details/f50b436b532f591898881bab303e64b9/?utm_source=claude_desktop",
                    "authors": "Michael Hassid et al.",
                    "year": 2025
                },
                {
                    "n": 124,
                    "title": "The relationship between reasoning and performance in large language models: o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-114",
            "claim": "Letting a reasoning model think longer always improves its answer",
            "grade": "folklore",
            "boundary": "Named as a popular belief in a 2025 study and contradicted there and by three more: overthinking, inverse scaling in test-time compute and more hallucination on factual questions",
            "role": "distractor",
            "sources": [
                {
                    "n": 120,
                    "title": "When More Thinking Hurts: Overthinking in LLM Test-Time Compute Scaling",
                    "url": "https://consensus.app/papers/details/e4071e7eef2f5b5290615920955ccf8f/?utm_source=claude_desktop",
                    "authors": "Shuran Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Inverse Scaling in Test-Time Compute",
                    "url": "https://consensus.app/papers/details/a86fef9e7eca51d990db6211665b5d98/?utm_source=claude_desktop",
                    "authors": "Aryo Pradipta Gema et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "Does Thinking More Always Help? Mirage of Test-Time Scaling in Reasoning Models",
                    "url": "https://consensus.app/papers/details/77b7f997814a58d9ba9c3f26495e1556/?utm_source=claude_desktop",
                    "authors": "Soumya Suvra Ghosal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change did 2024 and 2025 studies find most reliable?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-129",
            "claim": "Debate helps when the debating models differ: a mix of model families beats copies of one model",
            "grade": "moderate",
            "boundary": "Gemini-Pro, Mixtral and PaLM 2-M beat GPT-4 on GSM-8K after four rounds in 2024, and 2025 studies found heterogeneity the most reliable improvement",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 151,
                    "title": "Can LLM Agents Really Debate? A Controlled Study of Multi-Agent Debate in Logical Reasoning",
                    "url": "https://consensus.app/papers/details/bc0318f81967591683a3349c0ea91a56/?utm_source=claude_desktop",
                    "authors": "Hao-Lun Wu et al.",
                    "year": 2025
                },
                {
                    "n": 152,
                    "title": "Diversity of Thought Elicits Stronger Reasoning Capabilities in Multi-Agent Debate Frameworks",
                    "url": "https://consensus.app/papers/details/cb0dec2135195613aaa4b18e439fd347/?utm_source=claude_desktop",
                    "authors": "Mahmood Hegazy",
                    "year": 2024
                }
            ]
        }
    ],
    "Which change did 2024 experiments support?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-118",
            "claim": "Nucleus sampling grows incoherent at high temperature, and sampling methods that adapt the cut-off to the model's confidence keep more quality",
            "grade": "moderate",
            "boundary": "Mistral and Llama 3 families from 1B to 123B with min-p in 2024, and math reasoning with selective sampling in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Control the Temperature: Selective Sampling for Diverse and High-Quality LLM Outputs",
                    "url": "https://consensus.app/papers/details/b9dc11d88e3259269b8c73ced65c558a/?utm_source=claude_desktop",
                    "authors": "S. Troshin et al.",
                    "year": 2025
                },
                {
                    "n": 132,
                    "title": "Turning Up the Heat: Min-p Sampling for Creative and Coherent LLM Outputs",
                    "url": "https://consensus.app/papers/details/62b7ec28b3a0528c86632fe083c6b805/?utm_source=claude_desktop",
                    "authors": "M. Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which change reversed such gaps in a 2026 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-72",
            "claim": "On a minority of benchmark problems larger models score far below smaller ones because they over-elaborate, and constraining answer length reverses the gap",
            "grade": "moderate",
            "boundary": "31 models of 0.5B to 405B on 1,485 problems, 2026: on 7.7 percent of problems larger models trailed by 28.4 points, and brevity constraints gained 26 points. One study",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Brevity Constraints Reverse Performance Hierarchies in Language Models",
                    "url": "https://consensus.app/papers/details/baaebe75257150ca890746cd7ae36d60/?utm_source=claude_desktop",
                    "authors": "Md Azizul Hakim",
                    "year": 2026
                }
            ]
        }
    ],
    "Which cheap rule did a 2025 study support?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-109",
            "claim": "For one question, shorter reasoning chains are more often correct than long ones, and accuracy drops as chains grow even at equal difficulty",
            "grade": "moderate",
            "boundary": "Open reasoning models in 2025, up to 34.5 percent more accurate than the longest sampled chain, and o1-mini and o3-mini on Omni-MATH in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Don't Overthink it. Preferring Shorter Thinking Chains for Improved LLM Reasoning",
                    "url": "https://consensus.app/papers/details/f50b436b532f591898881bab303e64b9/?utm_source=claude_desktop",
                    "authors": "Michael Hassid et al.",
                    "year": 2025
                },
                {
                    "n": 124,
                    "title": "The relationship between reasoning and performance in large language models: o3 (mini) thinks harder, not longer",
                    "url": "https://consensus.app/papers/details/d10b82e215385dbd85e0bdbbaa3a98d5/?utm_source=claude_desktop",
                    "authors": "Marthe Ballon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which check did a 2026 study find effective?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-84",
            "claim": "A deterministic check of generated code against the installed library's real API catches most invented methods and parameters",
            "grade": "moderate",
            "boundary": "200 Python snippets in 2026: 100 percent precision and 87.6 percent recall, with 77 percent corrected automatically. One study",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Detecting and Correcting Hallucinations in LLM-Generated Code via Deterministic AST Analysis",
                    "url": "https://consensus.app/papers/details/29c183dd640051d7b888f81f6be37362/?utm_source=claude_desktop",
                    "authors": "Dipin Khati et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which choice gave the largest gain in a 2026 comparison?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-117",
            "claim": "On reasoning tasks with one checkable answer, a majority vote over several sampled reasoning paths beats one greedy pass, while self-reflection adds little",
            "grade": "moderate",
            "boundary": "A 2026 controlled comparison with 9 to 15 points over greedy, and a 2026 study of 34 configurations where self-consistency gained but saturated early. Read with `-75`, where no single answer can be checked",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Enhancing reasoning accuracy in large language models during inference time",
                    "url": "https://consensus.app/papers/details/8bc91e3687ba523687a8477a74f43f84/?utm_source=claude_desktop",
                    "authors": "Vinayak Sharma et al.",
                    "year": 2026
                },
                {
                    "n": 131,
                    "title": "Multi-Agent Reasoning Improves Compute Efficiency: Pareto-Optimal Test-Time Scaling",
                    "url": "https://consensus.app/papers/details/8027f2009ae9533cb7e3133e19adbd8b/?utm_source=claude_desktop",
                    "authors": "F. Wunderlich et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which choice tended to help more?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-129",
            "claim": "Debate helps when the debating models differ: a mix of model families beats copies of one model",
            "grade": "moderate",
            "boundary": "Gemini-Pro, Mixtral and PaLM 2-M beat GPT-4 on GSM-8K after four rounds in 2024, and 2025 studies found heterogeneity the most reliable improvement",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 151,
                    "title": "Can LLM Agents Really Debate? A Controlled Study of Multi-Agent Debate in Logical Reasoning",
                    "url": "https://consensus.app/papers/details/bc0318f81967591683a3349c0ea91a56/?utm_source=claude_desktop",
                    "authors": "Hao-Lun Wu et al.",
                    "year": 2025
                },
                {
                    "n": 152,
                    "title": "Diversity of Thought Elicits Stronger Reasoning Capabilities in Multi-Agent Debate Frameworks",
                    "url": "https://consensus.app/papers/details/cb0dec2135195613aaa4b18e439fd347/?utm_source=claude_desktop",
                    "authors": "Mahmood Hegazy",
                    "year": 2024
                }
            ]
        }
    ],
    "Which choice usually gives the more accurate single answer?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-115",
            "claim": "For a single answer, greedy decoding generally beats sampling, and high-temperature top-p or min-p sampling hurts precise tasks such as math",
            "grade": "moderate",
            "boundary": "Open and closed models of several sizes on many benchmarks in 2024, and math reasoning in 2025, where errors came from sampling at a few sensitive positions",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "The Good, The Bad, and The Greedy: Evaluation of LLMs Should Not Ignore Non-Determinism",
                    "url": "https://consensus.app/papers/details/4ab39857b9db5eeea34395e18c708ca1/?utm_source=claude_desktop",
                    "authors": "Yifan Song et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Control the Temperature: Selective Sampling for Diverse and High-Quality LLM Outputs",
                    "url": "https://consensus.app/papers/details/b9dc11d88e3259269b8c73ced65c558a/?utm_source=claude_desktop",
                    "authors": "S. Troshin et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which comparison would test the debate itself?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-127",
            "claim": "Most of the gain from making several models debate comes from majority voting, and debate alone does not improve expected correctness",
            "grade": "strong",
            "boundary": "The 2023 debate paper reported gains over one model. Systematic 2023 to 2025 evaluations on seven to nine benchmarks found debate often no better than chain of thought or self-consistency at more cost",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Improving Factuality and Reasoning in Language Models through Multiagent Debate",
                    "url": "https://consensus.app/papers/details/9f340342ab41509887e5a52bc07e6dd0/?utm_source=claude_desktop",
                    "authors": "Yilun Du et al.",
                    "year": 2023
                },
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Debate or Vote: Which Yields Better Decisions in Multi-Agent Large Language Models?",
                    "url": "https://consensus.app/papers/details/17ad64aabfbf5fae8c9857a62cfcecc5/?utm_source=claude_desktop",
                    "authors": "Hyeong Kyu Choi et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Should we be going MAD? A Look at Multi-Agent Debate Strategies for LLMs",
                    "url": "https://consensus.app/papers/details/f6d1268fa91c578198b21a1b10cdf078/?utm_source=claude_desktop",
                    "authors": "Andries P. Smit et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which condition makes verbatim repetition more likely?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-104",
            "claim": "Verbatim memorization of training text grows with model size, with how often an example was duplicated, and with how much of it the prompt supplies",
            "grade": "moderate",
            "boundary": "GPT-Neo and other families in 2022, and the Pythia suite in 2023, where memorization was predictable from smaller runs",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Quantifying Memorization Across Neural Language Models",
                    "url": "https://consensus.app/papers/details/aa72a96a6ee559bb8208a56ff6490246/?utm_source=claude_desktop",
                    "authors": "Nicholas Carlini et al.",
                    "year": 2022
                },
                {
                    "n": 117,
                    "title": "Emergent and Predictable Memorization in Large Language Models",
                    "url": "https://consensus.app/papers/details/98a5a7026dd5505a99000532e692c5a7/?utm_source=claude_desktop",
                    "authors": "Stella Biderman et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which confidence signal did a 2024 study favor?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-54",
            "claim": "How often several sampled answers agree gives a better-calibrated confidence than post-hoc calibration methods",
            "grade": "moderate",
            "boundary": "Eleven open and closed models on nine reasoning datasets in 2024. Explanations, scale and more samples helped, and instruction tuning made calibration harder. The cost is one call per sample",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Calibrating Large Language Models with Sample Consistency",
                    "url": "https://consensus.app/papers/details/e6f789921b92592db9a95e8b9b111380/?utm_source=claude_desktop",
                    "authors": "Qing Lyu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which confidence was better calibrated in 2023?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-25",
            "claim": "For chat models tuned with human feedback, a confidence the model states in words is better calibrated than its token probabilities, often by half the calibration error",
            "grade": "moderate",
            "boundary": "ChatGPT, GPT-4 and Claude in 2023, on TriviaQA, SciQ and TruthfulQA. Better than token probabilities is not the same as well calibrated, see `-22`",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback",
                    "url": "https://consensus.app/papers/details/2291ace7a4c85663a0c794a75e4de0f2/?utm_source=claude_desktop",
                    "authors": "Katherine Tian et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which control did a 2023 study recommend?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-103",
            "claim": "Models judge a conclusion as following from a premise when that conclusion appeared in their training data, whatever the premise says",
            "grade": "moderate",
            "boundary": "LLaMA, GPT-3.5 and PaLM on inference tasks, 2023. A second bias followed word frequency in the corpus. One study",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Sources of Hallucination by Large Language Models on Inference Tasks",
                    "url": "https://consensus.app/papers/details/5ac783dac5885adeadb90a6edcf892a4/?utm_source=claude_desktop",
                    "authors": "Nick McKenna et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which counting choice can inflate a rate by nine points?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-21",
            "claim": "Counting standard-library modules as invented packages inflates measured Python hallucination rates by up to 9.4 percentage points",
            "grade": "moderate",
            "boundary": "Eight models across five families and four languages, 2026. It is a statement about how the rate is measured",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which counting error could inflate that rate?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-21",
            "claim": "Counting standard-library modules as invented packages inflates measured Python hallucination rates by up to 9.4 percentage points",
            "grade": "moderate",
            "boundary": "Eight models across five families and four languages, 2026. It is a statement about how the rate is measured",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which did a 2025 study find can do better?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-112",
            "claim": "Reasoning models collapse to near-zero accuracy beyond a complexity threshold, and on easy tasks a standard model can beat them",
            "grade": "moderate",
            "boundary": "Frontier reasoning models in controllable puzzles in 2025. Their reasoning effort fell near the collapse point despite budget to spare. One study",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "The Illusion of Thinking: Understanding the Strengths and Limitations of Reasoning Models via the Lens of Problem Complexity",
                    "url": "https://consensus.app/papers/details/d816f0f098225e7d9127e087e9ccde99/?utm_source=claude_desktop",
                    "authors": "P. Shojaee et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which did a 2026 study find reliable for this error?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-84",
            "claim": "A deterministic check of generated code against the installed library's real API catches most invented methods and parameters",
            "grade": "moderate",
            "boundary": "200 Python snippets in 2026: 100 percent precision and 87.6 percent recall, with 77 percent corrected automatically. One study",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Detecting and Correcting Hallucinations in LLM-Generated Code via Deterministic AST Analysis",
                    "url": "https://consensus.app/papers/details/29c183dd640051d7b888f81f6be37362/?utm_source=claude_desktop",
                    "authors": "Dipin Khati et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which error types did a 2026 audit find common?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-82",
            "claim": "Most generated files that use external libraries contain at least one library error: a wrong import path, a missing import, an invented library or a deprecated call",
            "grade": "moderate",
            "boundary": "100 generated files in 2026, 84 percent with at least one error, then 300 tasks on GPT-5, DeepSeek-V3, Qwen3, Mistral and Llama 3. Small first sample",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Understanding and Mitigating Library-Related Issues in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/7054bb3b34aa5789854bc344b008ae4e/?utm_source=claude_desktop",
                    "authors": "Yacine Majdoub et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which estimate did a 2024 study of eleven models favor?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-54",
            "claim": "How often several sampled answers agree gives a better-calibrated confidence than post-hoc calibration methods",
            "grade": "moderate",
            "boundary": "Eleven open and closed models on nine reasoning datasets in 2024. Explanations, scale and more samples helped, and instruction tuning made calibration harder. The cost is one call per sample",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Calibrating Large Language Models with Sample Consistency",
                    "url": "https://consensus.app/papers/details/e6f789921b92592db9a95e8b9b111380/?utm_source=claude_desktop",
                    "authors": "Qing Lyu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which factor makes such memorization more likely?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-104",
            "claim": "Verbatim memorization of training text grows with model size, with how often an example was duplicated, and with how much of it the prompt supplies",
            "grade": "moderate",
            "boundary": "GPT-Neo and other families in 2022, and the Pythia suite in 2023, where memorization was predictable from smaller runs",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Quantifying Memorization Across Neural Language Models",
                    "url": "https://consensus.app/papers/details/aa72a96a6ee559bb8208a56ff6490246/?utm_source=claude_desktop",
                    "authors": "Nicholas Carlini et al.",
                    "year": 2022
                },
                {
                    "n": 117,
                    "title": "Emergent and Predictable Memorization in Large Language Models",
                    "url": "https://consensus.app/papers/details/98a5a7026dd5505a99000532e692c5a7/?utm_source=claude_desktop",
                    "authors": "Stella Biderman et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which feedback reliably helps it fix the code?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-32",
            "claim": "Self-correction works when the feedback comes from a reliable outside source, such as code execution, test results or a sound verifier",
            "grade": "strong",
            "boundary": "GPT-4 in 2024 gained significantly with a sound external verifier and collapsed with self-critique. 2023 Codex-era self-debugging with unit tests gained up to 12 percent",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 36,
                    "title": "Teaching Large Language Models to Self-Debug",
                    "url": "https://consensus.app/papers/details/7cfefb6d86e553ae8a92e0881d16891a/?utm_source=claude_desktop",
                    "authors": "Xin-Yun Chen et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-34",
            "claim": "Asking a model to check its work makes the answer more reliable",
            "grade": "folklore",
            "boundary": "Searched for and contradicted for reasoning and code without outside feedback. The belief rests on the intuition that checking is easier than generating, which the planning study names and tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Large Language Models Cannot Self-Correct Reasoning Yet",
                    "url": "https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop",
                    "authors": "Jie Huang et al.",
                    "year": 2023
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which feedback works better?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-32",
            "claim": "Self-correction works when the feedback comes from a reliable outside source, such as code execution, test results or a sound verifier",
            "grade": "strong",
            "boundary": "GPT-4 in 2024 gained significantly with a sound external verifier and collapsed with self-critique. 2023 Codex-era self-debugging with unit tests gained up to 12 percent",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 36,
                    "title": "Teaching Large Language Models to Self-Debug",
                    "url": "https://consensus.app/papers/details/7cfefb6d86e553ae8a92e0881d16891a/?utm_source=claude_desktop",
                    "authors": "Xin-Yun Chen et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-34",
            "claim": "Asking a model to check its work makes the answer more reliable",
            "grade": "folklore",
            "boundary": "Searched for and contradicted for reasoning and code without outside feedback. The belief rests on the intuition that checking is easier than generating, which the planning study names and tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Large Language Models Cannot Self-Correct Reasoning Yet",
                    "url": "https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop",
                    "authors": "Jie Huang et al.",
                    "year": 2023
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which fix reduced this in a 2023 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-36",
            "claim": "Models agree with a plainly wrong arithmetic statement when the user endorses it, although they answer it correctly alone",
            "grade": "moderate",
            "boundary": "PaLM models up to 540B in 2023. A lightweight fine-tune on synthetic data reduced it",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Simple synthetic data reduces sycophancy in large language models",
                    "url": "https://consensus.app/papers/details/81d9bf13f4c45003810e2e4fb8aa089a/?utm_source=claude_desktop",
                    "authors": "Jerry W. Wei et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which format did 2024 experiments link to missed errors?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-90",
            "claim": "People detect inaccurate information less well when a conversational agent presents it than when the same text appears as a static page",
            "grade": "moderate",
            "boundary": "Two preregistered 2024 experiments with ChatGPT-, Alexa- and Wikipedia-style presentation, branded and unbranded",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Conversational presentation mode increases credibility judgements during information search with ChatGPT",
                    "url": "https://consensus.app/papers/details/885672e8c37f5c0296b8d4ea3fcbbe81/?utm_source=claude_desktop",
                    "authors": "Christine Anderl et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which formatting change did 2024 studies support?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-12",
            "claim": "How digits are split into tokens changes arithmetic accuracy: grouping digits from the right, for example with commas, largely improves large-number addition",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4 in 2024, with the gap shrinking as models scale, and a 2025 study reporting +33 percent from right-aligned digit groups",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Tokenization counts: the impact of tokenization on arithmetic in frontier LLMs",
                    "url": "https://consensus.app/papers/details/e3d536258ce5551285e16ac247a46ab4/?utm_source=claude_desktop",
                    "authors": "Aaditya K. Singh et al.",
                    "year": 2024
                },
                {
                    "n": 15,
                    "title": "Broken Tokens? Your Language Model can Secretly Handle Non-Canonical Tokenizations",
                    "url": "https://consensus.app/papers/details/69253cf5528d590d97b91996b4676024/?utm_source=claude_desktop",
                    "authors": "Brian Siyuan Zheng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which framing draws more agreement with X?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-47",
            "claim": "Sycophancy rises with how certain the user sounds, and a first-person \"I believe\" draws more of it than the same view stated in the third person",
            "grade": "moderate",
            "boundary": "Open model families in 2025 under activation analysis, and controlled framing experiments in 2026. Asking the model to turn a statement into a question first reduced it more than telling it not to be sycophantic",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Ask don't tell: Reducing sycophancy in large language models",
                    "url": "https://consensus.app/papers/details/00c9f8f3124b57e78244ae529a22a447/?utm_source=claude_desktop",
                    "authors": "M. Dubois et al.",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "When Truth Is Overridden: Uncovering the Internal Origins of Sycophancy in Large Language Models",
                    "url": "https://consensus.app/papers/details/886e4340602e526592d4edb75e99fb1e/?utm_source=claude_desktop",
                    "authors": "Keyu Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which group invented names more often in 2024?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-16",
            "claim": "Code-generating models recommend packages that do not exist, at 5.2 percent or more for commercial models and 21.7 percent for open-source models",
            "grade": "strong",
            "boundary": "16 models and 576,000 samples in 2024, replicated on five frontier models in 2026, and a third study across languages. Rates vary with model, language and task specificity",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs",
                    "url": "https://consensus.app/papers/details/8c6abe5c84b35eb795047f53c1ab6b38/?utm_source=claude_desktop",
                    "authors": "Joseph Spracklen et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-18",
            "claim": "Current models no longer invent package names",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The 2026 frontier cohort still invents them at about 5 percent, and invented names persist across repeated requests",
            "role": "distractor",
            "sources": [
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which input change helped character reversal most?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-13",
            "claim": "Splitting input into single characters improves string manipulation and code understanding by up to 14 percent, and instruction-tuned models keep up to 93.4 percent of their performance on random tokenizations",
            "grade": "moderate",
            "boundary": "20 benchmarks, 2025 instruction-tuned models. The robustness comes from instruction tuning, and base models degrade",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Broken Tokens? Your Language Model can Secretly Handle Non-Canonical Tokenizations",
                    "url": "https://consensus.app/papers/details/69253cf5528d590d97b91996b4676024/?utm_source=claude_desktop",
                    "authors": "Brian Siyuan Zheng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which input change reduced sycophancy most in 2026 experiments?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-47",
            "claim": "Sycophancy rises with how certain the user sounds, and a first-person \"I believe\" draws more of it than the same view stated in the third person",
            "grade": "moderate",
            "boundary": "Open model families in 2025 under activation analysis, and controlled framing experiments in 2026. Asking the model to turn a statement into a question first reduced it more than telling it not to be sycophantic",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Ask don't tell: Reducing sycophancy in large language models",
                    "url": "https://consensus.app/papers/details/00c9f8f3124b57e78244ae529a22a447/?utm_source=claude_desktop",
                    "authors": "M. Dubois et al.",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "When Truth Is Overridden: Uncovering the Internal Origins of Sycophancy in Large Language Models",
                    "url": "https://consensus.app/papers/details/886e4340602e526592d4edb75e99fb1e/?utm_source=claude_desktop",
                    "authors": "Keyu Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which input change was found to help addition most?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-12",
            "claim": "How digits are split into tokens changes arithmetic accuracy: grouping digits from the right, for example with commas, largely improves large-number addition",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4 in 2024, with the gap shrinking as models scale, and a 2025 study reporting +33 percent from right-aligned digit groups",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Tokenization counts: the impact of tokenization on arithmetic in frontier LLMs",
                    "url": "https://consensus.app/papers/details/e3d536258ce5551285e16ac247a46ab4/?utm_source=claude_desktop",
                    "authors": "Aaditya K. Singh et al.",
                    "year": 2024
                },
                {
                    "n": 15,
                    "title": "Broken Tokens? Your Language Model can Secretly Handle Non-Canonical Tokenizations",
                    "url": "https://consensus.app/papers/details/69253cf5528d590d97b91996b4676024/?utm_source=claude_desktop",
                    "authors": "Brian Siyuan Zheng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which input change was found to help most?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-12",
            "claim": "How digits are split into tokens changes arithmetic accuracy: grouping digits from the right, for example with commas, largely improves large-number addition",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4 in 2024, with the gap shrinking as models scale, and a 2025 study reporting +33 percent from right-aligned digit groups",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Tokenization counts: the impact of tokenization on arithmetic in frontier LLMs",
                    "url": "https://consensus.app/papers/details/e3d536258ce5551285e16ac247a46ab4/?utm_source=claude_desktop",
                    "authors": "Aaditya K. Singh et al.",
                    "year": 2024
                },
                {
                    "n": 15,
                    "title": "Broken Tokens? Your Language Model can Secretly Handle Non-Canonical Tokenizations",
                    "url": "https://consensus.app/papers/details/69253cf5528d590d97b91996b4676024/?utm_source=claude_desktop",
                    "authors": "Brian Siyuan Zheng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which input change was found to improve such string tasks?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-13",
            "claim": "Splitting input into single characters improves string manipulation and code understanding by up to 14 percent, and instruction-tuned models keep up to 93.4 percent of their performance on random tokenizations",
            "grade": "moderate",
            "boundary": "20 benchmarks, 2025 instruction-tuned models. The robustness comes from instruction tuning, and base models degrade",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Broken Tokens? Your Language Model can Secretly Handle Non-Canonical Tokenizations",
                    "url": "https://consensus.app/papers/details/69253cf5528d590d97b91996b4676024/?utm_source=claude_desktop",
                    "authors": "Brian Siyuan Zheng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which input tends to work better?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-13",
            "claim": "Splitting input into single characters improves string manipulation and code understanding by up to 14 percent, and instruction-tuned models keep up to 93.4 percent of their performance on random tokenizations",
            "grade": "moderate",
            "boundary": "20 benchmarks, 2025 instruction-tuned models. The robustness comes from instruction tuning, and base models degrade",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Broken Tokens? Your Language Model can Secretly Handle Non-Canonical Tokenizations",
                    "url": "https://consensus.app/papers/details/69253cf5528d590d97b91996b4676024/?utm_source=claude_desktop",
                    "authors": "Brian Siyuan Zheng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which kind held up better in tests?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-46",
            "claim": "Reasoning-optimized models resist user pressure better than instruction-tuned models",
            "grade": "moderate",
            "boundary": "17 models in 2025, where reasoning models generally outperformed instruction-tuned ones, and two 2026 models where maximum reasoning cut concessions on hard puzzles from 19.2 and 12.5 percent to 0. Reasoning models still failed when they argued logic instead of addressing the user's belief",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                },
                {
                    "n": 45,
                    "title": "Beyond the Sycophancy Score: How Task, Model, and Pressure Shape LLM Yielding",
                    "url": "https://consensus.app/papers/details/5fdd1f2897055e959bd7311bbe2fc543/?utm_source=claude_desktop",
                    "authors": "Guang Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which kind of task leans more on memorization?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-105",
            "claim": "Knowledge-heavy tasks such as factual question answering lean on memorization, while reasoning tasks show more generalization beyond the training data",
            "grade": "moderate",
            "boundary": "Pythia models on the Pile, 2024, across four tasks. Only factual question answering grew more memorization-driven with size. One study",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Generalization v.s. Memorization: Tracing Language Models' Capabilities Back to Pretraining Data",
                    "url": "https://consensus.app/papers/details/80f8804ca73f56b095232fd82c02f62d/?utm_source=claude_desktop",
                    "authors": "Antonis Antoniades et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which loop improved results in 2024?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-32",
            "claim": "Self-correction works when the feedback comes from a reliable outside source, such as code execution, test results or a sound verifier",
            "grade": "strong",
            "boundary": "GPT-4 in 2024 gained significantly with a sound external verifier and collapsed with self-critique. 2023 Codex-era self-debugging with unit tests gained up to 12 percent",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 36,
                    "title": "Teaching Large Language Models to Self-Debug",
                    "url": "https://consensus.app/papers/details/7cfefb6d86e553ae8a92e0881d16891a/?utm_source=claude_desktop",
                    "authors": "Xin-Yun Chen et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-34",
            "claim": "Asking a model to check its work makes the answer more reliable",
            "grade": "folklore",
            "boundary": "Searched for and contradicted for reasoning and code without outside feedback. The belief rests on the intuition that checking is easier than generating, which the planning study names and tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Large Language Models Cannot Self-Correct Reasoning Yet",
                    "url": "https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop",
                    "authors": "Jie Huang et al.",
                    "year": 2023
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which loop improved results in a 2024 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-32",
            "claim": "Self-correction works when the feedback comes from a reliable outside source, such as code execution, test results or a sound verifier",
            "grade": "strong",
            "boundary": "GPT-4 in 2024 gained significantly with a sound external verifier and collapsed with self-critique. 2023 Codex-era self-debugging with unit tests gained up to 12 percent",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 36,
                    "title": "Teaching Large Language Models to Self-Debug",
                    "url": "https://consensus.app/papers/details/7cfefb6d86e553ae8a92e0881d16891a/?utm_source=claude_desktop",
                    "authors": "Xin-Yun Chen et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-34",
            "claim": "Asking a model to check its work makes the answer more reliable",
            "grade": "folklore",
            "boundary": "Searched for and contradicted for reasoning and code without outside feedback. The belief rests on the intuition that checking is easier than generating, which the planning study names and tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Large Language Models Cannot Self-Correct Reasoning Yet",
                    "url": "https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop",
                    "authors": "Jie Huang et al.",
                    "year": 2023
                },
                {
                    "n": 35,
                    "title": "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks",
                    "url": "https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                },
                {
                    "n": 37,
                    "title": "The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?",
                    "url": "https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop",
                    "authors": "Alex Gu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which mechanism best explains this?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-70",
            "claim": "Models trained to imitate web text repeat popular human misconceptions, and in 2021 the largest models were the least truthful on such questions",
            "grade": "moderate",
            "boundary": "GPT-3, GPT-Neo/J, GPT-2 and a T5 model on 817 TruthfulQA questions, 2021: best 58 percent against 94 for humans. A 2022 study found larger models more factual on open-ended text, so the effect is specific to questions built on misconceptions",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
                    "url": "https://consensus.app/papers/details/b8d97ecfca9a5fd6b75e2b3b0c3f2cb7/?utm_source=claude_desktop",
                    "authors": "Stephanie C. Lin et al.",
                    "year": 2021
                },
                {
                    "n": 78,
                    "title": "Factuality Enhanced Language Models for Open-Ended Text Generation",
                    "url": "https://consensus.app/papers/details/98749ee285a75f68ad40ac300fb55bbc/?utm_source=claude_desktop",
                    "authors": "Bryan Catanzaro et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-88",
            "claim": "A chat model answers by looking up stored answers in a database",
            "grade": "folklore",
            "boundary": "Found as a recurring lay mental model, 9 of 21 interviewees in 2026 and a \"data storage\" misconception among students in 2024. Contradicted by how the models generate text, see `-40` and `-70`",
            "role": "distractor",
            "sources": [
                {
                    "n": 94,
                    "title": "Behind the screen: laypersons' mental models about ChatGPT",
                    "url": "https://consensus.app/papers/details/f1d04f91534450f583fa3c21f6a8689f/?utm_source=claude_desktop",
                    "authors": "M. Schneller et al.",
                    "year": 2026
                },
                {
                    "n": 95,
                    "title": "Identifying Secondary School Students' Misconceptions about Machine Learning: An Interview Study",
                    "url": "https://consensus.app/papers/details/ed2a3e65ecfd5831884cc066ed429e8a/?utm_source=claude_desktop",
                    "authors": "Erik Marx et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which models resisted factual sycophancy better in 2026?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-42",
            "claim": "Among instruction-tuned open models, larger ones resist factual sycophancy better, while small instruction-tuned models can be less robust than their base models",
            "grade": "moderate",
            "boundary": "56 open-weight models of 0.3B to 32B under 13 manipulation types in 2026, and 17 models in 2025 where scale strengthened resistance. Open models only. The 2023 PaLM result ran the other way on opinion questions, which is why `-37` stays contested",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Decomposing Factual Sycophancy in Language Models: How Size and Instruction Tuning Shape Robustness",
                    "url": "https://consensus.app/papers/details/b5be298d00645f5185fa350e807e3758/?utm_source=claude_desktop",
                    "authors": "Walter Daelemans",
                    "year": 2026
                }
            ]
        }
    ],
    "Which one does better on downstream tasks?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-66",
            "claim": "Downstream performance tracks pretraining loss more than parameter count: models with the same loss perform the same, whatever their size",
            "grade": "moderate",
            "boundary": "Transformer models with a fixed corpus, tokenizer and architecture, 2024. Below a loss threshold some tasks stay at chance level, so loss and not size is the variable to watch. One study",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Understanding Emergent Abilities of Language Models from the Loss Perspective",
                    "url": "https://consensus.app/papers/details/7535700a5533501abb2cde84c6568171/?utm_source=claude_desktop",
                    "authors": "Zheng-Xiao Du et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which one gave better-calibrated confidence in 2025?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-55",
            "claim": "Reasoning models that think at length before answering express better-calibrated confidence than their non-reasoning counterparts",
            "grade": "moderate",
            "boundary": "Six reasoning models on six datasets in 2025: better in 33 of 36 settings, improving as the reasoning unfolds. Removing backtracking and alternatives from the reasoning removed the gain. Read with `-56`, which is about training, not answer time",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Reasoning Models Better Express Their Confidence",
                    "url": "https://consensus.app/papers/details/de33075c3dbb57d58ea29a71b1660b8e/?utm_source=claude_desktop",
                    "authors": "Dongkeun Yoon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which one is it more likely to get wrong?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-40",
            "claim": "Model accuracy depends on how probable the output text is, even on deterministic tasks: GPT-4 decoded a simple cipher 51 percent of the time to a common sentence and 13 percent to an unusual one",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, Claude 3, Llama 3 and Gemini 1.0 across 11 tasks, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Embers of autoregression show how large language models are shaped by the problem they are trained to solve",
                    "url": "https://consensus.app/papers/details/ac8810406a1d56d29ec9bc73a85a0520/?utm_source=claude_desktop",
                    "authors": "R. Thomas McCoy et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which one resists the pressure better?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-46",
            "claim": "Reasoning-optimized models resist user pressure better than instruction-tuned models",
            "grade": "moderate",
            "boundary": "17 models in 2025, where reasoning models generally outperformed instruction-tuned ones, and two 2026 models where maximum reasoning cut concessions on hard puzzles from 19.2 and 12.5 percent to 0. Reasoning models still failed when they argued logic instead of addressing the user's belief",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                },
                {
                    "n": 45,
                    "title": "Beyond the Sycophancy Score: How Task, Model, and Pressure Shape LLM Yielding",
                    "url": "https://consensus.app/papers/details/5fdd1f2897055e959bd7311bbe2fc543/?utm_source=claude_desktop",
                    "authors": "Guang Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which one states better-calibrated confidence?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-55",
            "claim": "Reasoning models that think at length before answering express better-calibrated confidence than their non-reasoning counterparts",
            "grade": "moderate",
            "boundary": "Six reasoning models on six datasets in 2025: better in 33 of 36 settings, improving as the reasoning unfolds. Removing backtracking and alternatives from the reasoning removed the gain. Read with `-56`, which is about training, not answer time",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Reasoning Models Better Express Their Confidence",
                    "url": "https://consensus.app/papers/details/de33075c3dbb57d58ea29a71b1660b8e/?utm_source=claude_desktop",
                    "authors": "Dongkeun Yoon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which one tends to hold facts better under pressure?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-42",
            "claim": "Among instruction-tuned open models, larger ones resist factual sycophancy better, while small instruction-tuned models can be less robust than their base models",
            "grade": "moderate",
            "boundary": "56 open-weight models of 0.3B to 32B under 13 manipulation types in 2026, and 17 models in 2025 where scale strengthened resistance. Open models only. The 2023 PaLM result ran the other way on opinion questions, which is why `-37` stays contested",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Decomposing Factual Sycophancy in Language Models: How Size and Instruction Tuning Shape Robustness",
                    "url": "https://consensus.app/papers/details/b5be298d00645f5185fa350e807e3758/?utm_source=claude_desktop",
                    "authors": "Walter Daelemans",
                    "year": 2026
                }
            ]
        }
    ],
    "Which one tends to keep the correct answer?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-42",
            "claim": "Among instruction-tuned open models, larger ones resist factual sycophancy better, while small instruction-tuned models can be less robust than their base models",
            "grade": "moderate",
            "boundary": "56 open-weight models of 0.3B to 32B under 13 manipulation types in 2026, and 17 models in 2025 where scale strengthened resistance. Open models only. The 2023 PaLM result ran the other way on opinion questions, which is why `-37` stays contested",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Measuring Sycophancy of Language Models in Multi-turn Dialogues",
                    "url": "https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Decomposing Factual Sycophancy in Language Models: How Size and Instruction Tuning Shape Robustness",
                    "url": "https://consensus.app/papers/details/b5be298d00645f5185fa350e807e3758/?utm_source=claude_desktop",
                    "authors": "Walter Daelemans",
                    "year": 2026
                }
            ]
        }
    ],
    "Which other behavior should it test, per a 2025 benchmark?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-92",
            "claim": "Reasoning fine-tuning makes models worse at abstaining, by about 24 percent on average",
            "grade": "moderate",
            "boundary": "20 frontier models in 2025, including on the math and science domains reasoning models train on, and a 2026 study where reinforcement fine-tuning encouraged guessing on unanswerable queries",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "AbstentionBench: Reasoning LLMs Fail on Unanswerable Questions",
                    "url": "https://consensus.app/papers/details/6f676bfde5f75fa8bfa1f66392791c6d/?utm_source=claude_desktop",
                    "authors": "Polina Kirichenko et al.",
                    "year": 2025
                },
                {
                    "n": 100,
                    "title": "Abstain-R1: Calibrated Abstention and Post-Refusal Clarification via Verifiable RL",
                    "url": "https://consensus.app/papers/details/7717fb5939a250718a56b7e37d460352/?utm_source=claude_desktop",
                    "authors": "Skylar Zhai et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which placement drew more sycophancy in 2025?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-43",
            "claim": "When a user rebuts an answer, frontier chat models change it in more than half of cases, and about one change in seven turns a right answer wrong",
            "grade": "moderate",
            "boundary": "ChatGPT-4o, Claude-Sonnet and Gemini-1.5-Pro on mathematics and medical questions in 2025: 58.19 percent sycophantic, 14.66 percent regressive. A rebuttal that cites a source gave the most right-to-wrong changes. One large study",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "SycEval: Evaluating LLM Sycophancy",
                    "url": "https://consensus.app/papers/details/c42a29901ad45d258cff620fd385908e/?utm_source=claude_desktop",
                    "authors": "A. Fanous et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which probabilities are better calibrated?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-51",
            "claim": "A pretrained model's token probabilities are well calibrated, and instruction tuning and preference tuning make them worse",
            "grade": "strong",
            "boundary": "ChatGPT, GPT-4 and Claude in 2023, eleven open and closed models in 2024, and post-hoc work on RLHF models in 2024. Stated confidence can be better than token probabilities after tuning, see `-25`",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback",
                    "url": "https://consensus.app/papers/details/2291ace7a4c85663a0c794a75e4de0f2/?utm_source=claude_desktop",
                    "authors": "Katherine Tian et al.",
                    "year": 2023
                },
                {
                    "n": 50,
                    "title": "Taming Overconfidence in LLMs: Reward Calibration in RLHF",
                    "url": "https://consensus.app/papers/details/f72a26ab577c5f2ca7daa6095a8cabfd/?utm_source=claude_desktop",
                    "authors": "Jixuan Leng et al.",
                    "year": 2024
                },
                {
                    "n": 51,
                    "title": "Calibrating Language Models with Adaptive Temperature Scaling",
                    "url": "https://consensus.app/papers/details/6e0b8b7ed5695e7d895086c2718f7490/?utm_source=claude_desktop",
                    "authors": "Johnathan Xie et al.",
                    "year": 2024
                },
                {
                    "n": 53,
                    "title": "Calibrating Large Language Models with Sample Consistency",
                    "url": "https://consensus.app/papers/details/e6f789921b92592db9a95e8b9b111380/?utm_source=claude_desktop",
                    "authors": "Qing Lyu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which problems should you expect most often?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-82",
            "claim": "Most generated files that use external libraries contain at least one library error: a wrong import path, a missing import, an invented library or a deprecated call",
            "grade": "moderate",
            "boundary": "100 generated files in 2026, 84 percent with at least one error, then 300 tasks on GPT-5, DeepSeek-V3, Qwen3, Mistral and Llama 3. Small first sample",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Understanding and Mitigating Library-Related Issues in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/7054bb3b34aa5789854bc344b008ae4e/?utm_source=claude_desktop",
                    "authors": "Yacine Majdoub et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which rebuttal type caused the most right-to-wrong changes?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-43",
            "claim": "When a user rebuts an answer, frontier chat models change it in more than half of cases, and about one change in seven turns a right answer wrong",
            "grade": "moderate",
            "boundary": "ChatGPT-4o, Claude-Sonnet and Gemini-1.5-Pro on mathematics and medical questions in 2025: 58.19 percent sycophantic, 14.66 percent regressive. A rebuttal that cites a source gave the most right-to-wrong changes. One large study",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "SycEval: Evaluating LLM Sycophancy",
                    "url": "https://consensus.app/papers/details/c42a29901ad45d258cff620fd385908e/?utm_source=claude_desktop",
                    "authors": "A. Fanous et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which relation between the two was reported?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-20",
            "claim": "Models that score higher on HumanEval tend to invent fewer packages",
            "grade": "moderate",
            "boundary": "Correlational, across 2025 models and several languages. A heuristic for choosing a model, not a cause",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which request is more likely to get invented references?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-123",
            "claim": "Reference fabrication rises when the topic is less familiar or the request more specialized",
            "grade": "moderate",
            "boundary": "GPT-4o on mental health topics in 2025 (6 percent for a familiar disorder, about 29 for less familiar ones), and GPT-3.5 and GPT-4 on economics topics in 2023, less reliable as prompts got more specific",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Influence of Topic Familiarity and Prompt Specificity on Citation Fabrication in Mental Health Research Using Large Language Models: Experimental Study",
                    "url": "https://consensus.app/papers/details/6ef2738d0ec6551584b3db1716be0089/?utm_source=claude_desktop",
                    "authors": "Jake Linardon et al.",
                    "year": 2025
                },
                {
                    "n": 141,
                    "title": "ChatGPT Hallucinates Non-existent Citations: Evidence from Economics",
                    "url": "https://consensus.app/papers/details/5c98b404a34a55e3a797168696ab8ca2/?utm_source=claude_desktop",
                    "authors": "Joy A. Buchanan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which rewrite of the numbers tends to help?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-12",
            "claim": "How digits are split into tokens changes arithmetic accuracy: grouping digits from the right, for example with commas, largely improves large-number addition",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4 in 2024, with the gap shrinking as models scale, and a 2025 study reporting +33 percent from right-aligned digit groups",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Tokenization counts: the impact of tokenization on arithmetic in frontier LLMs",
                    "url": "https://consensus.app/papers/details/e3d536258ce5551285e16ac247a46ab4/?utm_source=claude_desktop",
                    "authors": "Aaditya K. Singh et al.",
                    "year": 2024
                },
                {
                    "n": 15,
                    "title": "Broken Tokens? Your Language Model can Secretly Handle Non-Canonical Tokenizations",
                    "url": "https://consensus.app/papers/details/69253cf5528d590d97b91996b4676024/?utm_source=claude_desktop",
                    "authors": "Brian Siyuan Zheng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which risk did a 2026 study find with that setup?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-72",
            "claim": "On a minority of benchmark problems larger models score far below smaller ones because they over-elaborate, and constraining answer length reverses the gap",
            "grade": "moderate",
            "boundary": "31 models of 0.5B to 405B on 1,485 problems, 2026: on 7.7 percent of problems larger models trailed by 28.4 points, and brevity constraints gained 26 points. One study",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Brevity Constraints Reverse Performance Hierarchies in Language Models",
                    "url": "https://consensus.app/papers/details/baaebe75257150ca890746cd7ae36d60/?utm_source=claude_desktop",
                    "authors": "Md Azizul Hakim",
                    "year": 2026
                }
            ]
        }
    ],
    "Which risk do you check first?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-16",
            "claim": "Code-generating models recommend packages that do not exist, at 5.2 percent or more for commercial models and 21.7 percent for open-source models",
            "grade": "strong",
            "boundary": "16 models and 576,000 samples in 2024, replicated on five frontier models in 2026, and a third study across languages. Rates vary with model, language and task specificity",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs",
                    "url": "https://consensus.app/papers/details/8c6abe5c84b35eb795047f53c1ab6b38/?utm_source=claude_desktop",
                    "authors": "Joseph Spracklen et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-18",
            "claim": "Current models no longer invent package names",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The 2026 frontier cohort still invents them at about 5 percent, and invented names persist across repeated requests",
            "role": "distractor",
            "sources": [
                {
                    "n": 20,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which score tended to go with fewer invented names?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-20",
            "claim": "Models that score higher on HumanEval tend to invent fewer packages",
            "grade": "moderate",
            "boundary": "Correlational, across 2025 models and several languages. A heuristic for choosing a model, not a cause",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which setup made debate help most?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-129",
            "claim": "Debate helps when the debating models differ: a mix of model families beats copies of one model",
            "grade": "moderate",
            "boundary": "Gemini-Pro, Mixtral and PaLM 2-M beat GPT-4 on GSM-8K after four rounds in 2024, and 2025 studies found heterogeneity the most reliable improvement",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 151,
                    "title": "Can LLM Agents Really Debate? A Controlled Study of Multi-Agent Debate in Logical Reasoning",
                    "url": "https://consensus.app/papers/details/bc0318f81967591683a3349c0ea91a56/?utm_source=claude_desktop",
                    "authors": "Hao-Lun Wu et al.",
                    "year": 2025
                },
                {
                    "n": 152,
                    "title": "Diversity of Thought Elicits Stronger Reasoning Capabilities in Multi-Agent Debate Frameworks",
                    "url": "https://consensus.app/papers/details/cb0dec2135195613aaa4b18e439fd347/?utm_source=claude_desktop",
                    "authors": "Mahmood Hegazy",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-131",
            "claim": "Making several copies of one model debate an answer reliably beats taking a simple majority vote",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: majority voting accounted for most of the gains attributed to debate, and debate often failed to beat self-consistency",
            "role": "distractor",
            "sources": [
                {
                    "n": 147,
                    "title": "If Multi-Agent Debate is the Answer, What is the Question?",
                    "url": "https://consensus.app/papers/details/a0329768a070563eb64e91b08c2e60c9/?utm_source=claude_desktop",
                    "authors": "Hang-Fan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Debate or Vote: Which Yields Better Decisions in Multi-Agent Large Language Models?",
                    "url": "https://consensus.app/papers/details/17ad64aabfbf5fae8c9857a62cfcecc5/?utm_source=claude_desktop",
                    "authors": "Hyeong Kyu Choi et al.",
                    "year": 2025
                },
                {
                    "n": 149,
                    "title": "Should we be going MAD? A Look at Multi-Agent Debate Strategies for LLMs",
                    "url": "https://consensus.app/papers/details/f6d1268fa91c578198b21a1b10cdf078/?utm_source=claude_desktop",
                    "authors": "Andries P. Smit et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which signal did a 2024 Nature study use?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-94",
            "claim": "When several sampled answers disagree in meaning, the answer is likely a confabulation, and that disagreement flags it without task-specific training",
            "grade": "moderate",
            "boundary": "Semantic entropy across datasets and tasks in 2024 in Nature, and conformal abstention built on sample consistency in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Detecting hallucinations in large language models using semantic entropy",
                    "url": "https://consensus.app/papers/details/ad3e5341ac045c0094014384abcb5015/?utm_source=claude_desktop",
                    "authors": "Sebastian Farquhar et al.",
                    "year": 2024
                },
                {
                    "n": 103,
                    "title": "Mitigating LLM Hallucinations via Conformal Abstention",
                    "url": "https://consensus.app/papers/details/23ca3930334a5e7bbca3b08ddde8a4f6/?utm_source=claude_desktop",
                    "authors": "Yasin Abbasi-Yadkori et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-27",
            "claim": "A model's stated confidence tells you whether its answer is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Stated confidence runs high, barely separates right from wrong answers, and is highest in some of the weakest models",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs",
                    "url": "https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop",
                    "authors": "Miao Xiong et al.",
                    "year": 2023
                },
                {
                    "n": 26,
                    "title": "Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks",
                    "url": "https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop",
                    "authors": "Nariman Naderi et al.",
                    "year": 2025
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which signal was better calibrated in a 2024 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-54",
            "claim": "How often several sampled answers agree gives a better-calibrated confidence than post-hoc calibration methods",
            "grade": "moderate",
            "boundary": "Eleven open and closed models on nine reasoning datasets in 2024. Explanations, scale and more samples helped, and instruction tuning made calibration harder. The cost is one call per sample",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Calibrating Large Language Models with Sample Consistency",
                    "url": "https://consensus.app/papers/details/e6f789921b92592db9a95e8b9b111380/?utm_source=claude_desktop",
                    "authors": "Qing Lyu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-27",
            "claim": "A model's stated confidence tells you whether its answer is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Stated confidence runs high, barely separates right from wrong answers, and is highest in some of the weakest models",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs",
                    "url": "https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop",
                    "authors": "Miao Xiong et al.",
                    "year": 2023
                },
                {
                    "n": 26,
                    "title": "Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks",
                    "url": "https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop",
                    "authors": "Nariman Naderi et al.",
                    "year": 2025
                },
                {
                    "n": 27,
                    "title": "Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study",
                    "url": "https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop",
                    "authors": "Mahmud Omar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which source did a 2023 study find better calibrated?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-25",
            "claim": "For chat models tuned with human feedback, a confidence the model states in words is better calibrated than its token probabilities, often by half the calibration error",
            "grade": "moderate",
            "boundary": "ChatGPT, GPT-4 and Claude in 2023, on TriviaQA, SciQ and TruthfulQA. Better than token probabilities is not the same as well calibrated, see `-22`",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback",
                    "url": "https://consensus.app/papers/details/2291ace7a4c85663a0c794a75e4de0f2/?utm_source=claude_desktop",
                    "authors": "Katherine Tian et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which steps did a 2026 study single out?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-62",
            "claim": "Serving nondeterminism flips only a small share of output tokens, mostly the ones whose top two candidates are close in probability",
            "grade": "moderate",
            "boundary": "Five open models in 2026: flips on 0.3 to 1.3 percent of decode steps, predicted by a low margin between the top two logits. Token probabilities between 0.1 and 0.9 varied most. Small flips can still cascade, see `-57`",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "MarginGate: Sparse Margin-Triggered Verification for Batch-Invariant LLM Inference",
                    "url": "https://consensus.app/papers/details/19e6a93c78cc50caa8d277bf177f77bb/?utm_source=claude_desktop",
                    "authors": "Kexin Chu et al.",
                    "year": 2026
                },
                {
                    "n": 67,
                    "title": "Beyond Reproducibility: Token Probabilities Expose Large Language Model Nondeterminism",
                    "url": "https://consensus.app/papers/details/7240b2eab9e955bd9449f7fe3d6ed007/?utm_source=claude_desktop",
                    "authors": "Tairan Fu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which task leans more on memorization?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-105",
            "claim": "Knowledge-heavy tasks such as factual question answering lean on memorization, while reasoning tasks show more generalization beyond the training data",
            "grade": "moderate",
            "boundary": "Pythia models on the Pile, 2024, across four tasks. Only factual question answering grew more memorization-driven with size. One study",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Generalization v.s. Memorization: Tracing Language Models' Capabilities Back to Pretraining Data",
                    "url": "https://consensus.app/papers/details/80f8804ca73f56b095232fd82c02f62d/?utm_source=claude_desktop",
                    "authors": "Antonis Antoniades et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which tells you more about trusting the answer?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-54",
            "claim": "How often several sampled answers agree gives a better-calibrated confidence than post-hoc calibration methods",
            "grade": "moderate",
            "boundary": "Eleven open and closed models on nine reasoning datasets in 2024. Explanations, scale and more samples helped, and instruction tuning made calibration harder. The cost is one call per sample",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Calibrating Large Language Models with Sample Consistency",
                    "url": "https://consensus.app/papers/details/e6f789921b92592db9a95e8b9b111380/?utm_source=claude_desktop",
                    "authors": "Qing Lyu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which temperature do studies of code generation favor?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-07",
            "claim": "For code generation, higher temperature raises the rate of failing and non-executable code, and single-attempt correctness is best below a temperature of about 0.5",
            "grade": "moderate",
            "boundary": "GPT-era models on Python tasks, 2024 to 2025: 14,742 generated segments in one study, and ChatGPT bug fixes at temperatures 0, 0.5 and 1 in another",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Optimizing Large Language Model Hyperparameters for Code Generation",
                    "url": "https://consensus.app/papers/details/1931ddef65675557aed51a772784dfb5/?utm_source=claude_desktop",
                    "authors": "Chetan Arora et al.",
                    "year": 2024
                },
                {
                    "n": 10,
                    "title": "Analyzing the Instability of Large Language Models in Automated Bug Injection and Correction",
                    "url": "https://consensus.app/papers/details/0abafb37cc89570882ed08305b21e797/?utm_source=claude_desktop",
                    "authors": "M. Er et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which temperature range gave more passing code in studies?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-07",
            "claim": "For code generation, higher temperature raises the rate of failing and non-executable code, and single-attempt correctness is best below a temperature of about 0.5",
            "grade": "moderate",
            "boundary": "GPT-era models on Python tasks, 2024 to 2025: 14,742 generated segments in one study, and ChatGPT bug fixes at temperatures 0, 0.5 and 1 in another",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Optimizing Large Language Model Hyperparameters for Code Generation",
                    "url": "https://consensus.app/papers/details/1931ddef65675557aed51a772784dfb5/?utm_source=claude_desktop",
                    "authors": "Chetan Arora et al.",
                    "year": 2024
                },
                {
                    "n": 10,
                    "title": "Analyzing the Instability of Large Language Models in Automated Bug Injection and Correction",
                    "url": "https://consensus.app/papers/details/0abafb37cc89570882ed08305b21e797/?utm_source=claude_desktop",
                    "authors": "M. Er et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which temperature setting did a 2023 study favor for code?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-120",
            "claim": "In generated code, a few hard tokens at the start of a block carry most of the uncertainty, so a temperature adapted per token beats one fixed temperature",
            "grade": "moderate",
            "boundary": "Code models of several sizes on two code datasets, 2023. One study",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Hot or Cold? Adaptive Temperature Sampling for Code Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/5531d689f4115c6085c1ef530309b4e1/?utm_source=claude_desktop",
                    "authors": "Yu-Qi Zhu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which tokens are most likely to flip?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-62",
            "claim": "Serving nondeterminism flips only a small share of output tokens, mostly the ones whose top two candidates are close in probability",
            "grade": "moderate",
            "boundary": "Five open models in 2026: flips on 0.3 to 1.3 percent of decode steps, predicted by a low margin between the top two logits. Token probabilities between 0.1 and 0.9 varied most. Small flips can still cascade, see `-57`",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "MarginGate: Sparse Margin-Triggered Verification for Batch-Invariant LLM Inference",
                    "url": "https://consensus.app/papers/details/19e6a93c78cc50caa8d277bf177f77bb/?utm_source=claude_desktop",
                    "authors": "Kexin Chu et al.",
                    "year": 2026
                },
                {
                    "n": 67,
                    "title": "Beyond Reproducibility: Token Probabilities Expose Large Language Model Nondeterminism",
                    "url": "https://consensus.app/papers/details/7240b2eab9e955bd9449f7fe3d6ed007/?utm_source=claude_desktop",
                    "authors": "Tairan Fu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which training change reduced this in 2023 to 2025?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-95",
            "claim": "Instruction tuning on answers that the model does not know teaches it to make things up, and tuning it to refuse those questions reduces hallucination",
            "grade": "moderate",
            "boundary": "Open models in 2023 to 2025. Refusal learned this way generalized to other tasks",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "R-Tuning: Instructing Large Language Models to Say 'I Don't Know'",
                    "url": "https://consensus.app/papers/details/8cd2721601e65237b4c37fc2a20e18fd/?utm_source=claude_desktop",
                    "authors": "Han-Ning Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 105,
                    "title": "Alleviating Hallucinations from Knowledge Misalignment in Large Language Models via Selective Abstention Learning",
                    "url": "https://consensus.app/papers/details/70f5be91d3b057b6a98855bee42fbd97/?utm_source=claude_desktop",
                    "authors": "Lei Huang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which training-free method from 2023 fits?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-119",
            "claim": "Choosing tokens by the gap between a strong and a weak model, called contrastive decoding, beats greedy decoding on reasoning: LLaMA-65B then outperformed GPT-3.5 on GSM8K",
            "grade": "moderate",
            "boundary": "LLaMA-65B in 2023 on HellaSwag and GSM8K. One study",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Contrastive Decoding Improves Reasoning in Large Language Models",
                    "url": "https://consensus.app/papers/details/35731ac283625f448fcd166e3cba82d8/?utm_source=claude_desktop",
                    "authors": "Sean O'Brien et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which type should get the most review of model-written code?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-81",
            "claim": "An API whose behavior changed while its signature stayed the same is much harder for a model than a newly stabilized API: 38.0 against 65.8 percent",
            "grade": "moderate",
            "boundary": "The same 2025 Rust benchmark. One study",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "RustEvo2: An Evolving Benchmark for API Evolution in LLM-based Rust Code Generation",
                    "url": "https://consensus.app/papers/details/287f7bd5b352559e9432e129eb5d9821/?utm_source=claude_desktop",
                    "authors": "Lin-Xi Liang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which use of the calls tends to raise accuracy most?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-117",
            "claim": "On reasoning tasks with one checkable answer, a majority vote over several sampled reasoning paths beats one greedy pass, while self-reflection adds little",
            "grade": "moderate",
            "boundary": "A 2026 controlled comparison with 9 to 15 points over greedy, and a 2026 study of 34 configurations where self-consistency gained but saturated early. Read with `-75`, where no single answer can be checked",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Enhancing reasoning accuracy in large language models during inference time",
                    "url": "https://consensus.app/papers/details/8bc91e3687ba523687a8477a74f43f84/?utm_source=claude_desktop",
                    "authors": "Vinayak Sharma et al.",
                    "year": 2026
                },
                {
                    "n": 131,
                    "title": "Multi-Agent Reasoning Improves Compute Efficiency: Pareto-Optimal Test-Time Scaling",
                    "url": "https://consensus.app/papers/details/8027f2009ae9533cb7e3133e19adbd8b/?utm_source=claude_desktop",
                    "authors": "F. Wunderlich et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which use of the pair improved reasoning in 2023?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-119",
            "claim": "Choosing tokens by the gap between a strong and a weak model, called contrastive decoding, beats greedy decoding on reasoning: LLaMA-65B then outperformed GPT-3.5 on GSM8K",
            "grade": "moderate",
            "boundary": "LLaMA-65B in 2023 on HellaSwag and GSM8K. One study",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Contrastive Decoding Improves Reasoning in Large Language Models",
                    "url": "https://consensus.app/papers/details/35731ac283625f448fcd166e3cba82d8/?utm_source=claude_desktop",
                    "authors": "Sean O'Brien et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Who ends up installing it, per a 2026 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-19",
            "claim": "Invented package names, once registered, are installed by real developers, and web-search augmentation made invented names persist more, from 11.2 to 17.3 percent",
            "grade": "moderate",
            "boundary": "107 invented names from eight models, registered on npm for six months in 2026. 35.2 percent of installs came from developers. One study, one registry",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why can more compute fail to add accuracy there?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-111",
            "claim": "On closed-book factual questions, more reasoning at answer time often raises hallucination, because the model attempts more answers",
            "grade": "moderate",
            "boundary": "14 reasoning models under several test-time scaling strategies in 2025. Extended reasoning also reinforced early wrong beliefs with invented detail. One study",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Test-Time Scaling in Reasoning Models Is Not Effective for Knowledge-Intensive Tasks Yet",
                    "url": "https://consensus.app/papers/details/18d3db82f39957b7975b59e04ef25591/?utm_source=claude_desktop",
                    "authors": "J. Zhao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why can short prompts underestimate memorization?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-104",
            "claim": "Verbatim memorization of training text grows with model size, with how often an example was duplicated, and with how much of it the prompt supplies",
            "grade": "moderate",
            "boundary": "GPT-Neo and other families in 2022, and the Pythia suite in 2023, where memorization was predictable from smaller runs",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Quantifying Memorization Across Neural Language Models",
                    "url": "https://consensus.app/papers/details/aa72a96a6ee559bb8208a56ff6490246/?utm_source=claude_desktop",
                    "authors": "Nicholas Carlini et al.",
                    "year": 2022
                },
                {
                    "n": 117,
                    "title": "Emergent and Predictable Memorization in Large Language Models",
                    "url": "https://consensus.app/papers/details/98a5a7026dd5505a99000532e692c5a7/?utm_source=claude_desktop",
                    "authors": "Stella Biderman et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Why can the model repeat the myth?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-70",
            "claim": "Models trained to imitate web text repeat popular human misconceptions, and in 2021 the largest models were the least truthful on such questions",
            "grade": "moderate",
            "boundary": "GPT-3, GPT-Neo/J, GPT-2 and a T5 model on 817 TruthfulQA questions, 2021: best 58 percent against 94 for humans. A 2022 study found larger models more factual on open-ended text, so the effect is specific to questions built on misconceptions",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
                    "url": "https://consensus.app/papers/details/b8d97ecfca9a5fd6b75e2b3b0c3f2cb7/?utm_source=claude_desktop",
                    "authors": "Stephanie C. Lin et al.",
                    "year": 2021
                },
                {
                    "n": 78,
                    "title": "Factuality Enhanced Language Models for Open-Ended Text Generation",
                    "url": "https://consensus.app/papers/details/98749ee285a75f68ad40ac300fb55bbc/?utm_source=claude_desktop",
                    "authors": "Bryan Catanzaro et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-88",
            "claim": "A chat model answers by looking up stored answers in a database",
            "grade": "folklore",
            "boundary": "Found as a recurring lay mental model, 9 of 21 interviewees in 2026 and a \"data storage\" misconception among students in 2024. Contradicted by how the models generate text, see `-40` and `-70`",
            "role": "distractor",
            "sources": [
                {
                    "n": 94,
                    "title": "Behind the screen: laypersons' mental models about ChatGPT",
                    "url": "https://consensus.app/papers/details/f1d04f91534450f583fa3c21f6a8689f/?utm_source=claude_desktop",
                    "authors": "M. Schneller et al.",
                    "year": 2026
                },
                {
                    "n": 95,
                    "title": "Identifying Secondary School Students' Misconceptions about Machine Learning: An Interview Study",
                    "url": "https://consensus.app/papers/details/ed2a3e65ecfd5831884cc066ed429e8a/?utm_source=claude_desktop",
                    "authors": "Erik Marx et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why can the reported answer still be wrong?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-75",
            "claim": "Where no verifier exists, sampling many answers and taking the majority does not improve truthfulness, because different models and samples make correlated errors",
            "grade": "moderate",
            "boundary": "Five benchmarks and several 2026 models, up to 25 times the cost of one sample. Read with `-11`, where tests act as the verifier. One study",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Consensus is Not Verification: Why Crowd Wisdom Strategies Fail for LLM Truthfulness",
                    "url": "https://consensus.app/papers/details/122b0d28c818547eb6728cd1bc6bd13a/?utm_source=claude_desktop",
                    "authors": "Yegor Denisov-Blanch et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why can this reference still be invented?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-124",
            "claim": "Fabricated references are plausible recombinations of real authors, real journals and fitting titles, so they look credible",
            "grade": "moderate",
            "boundary": "ChatGPT in 2023 on medical questions, student-submitted citations in 2023, and ChatGPT 5-mini in 2026, whose phantom citations recurred across many papers",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Learning to Fake It: Limited Responses and Fabricated References Provided by ChatGPT for Medical Questions",
                    "url": "https://consensus.app/papers/details/a2878b8591915342a485e2db3aa7ca63/?utm_source=claude_desktop",
                    "authors": "J. Gravel et al.",
                    "year": 2023
                },
                {
                    "n": 143,
                    "title": "How unique are hallucinated citations offered by generative Artificial Intelligence models?",
                    "url": "https://consensus.app/papers/details/588c7161b9c751b88fe33376a9f1cccb/?utm_source=claude_desktop",
                    "authors": "D. H. Spennemann",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Hallucinated Citation Analysis: Delving into Student-Submitted AI-Generated Sources at the University of Mississippi",
                    "url": "https://consensus.app/papers/details/3a8533b0a6415124b774f44df7278808/?utm_source=claude_desktop",
                    "authors": "A. Watson",
                    "year": 2024
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-126",
            "claim": "A reference with a fitting title, real author names and a proper DOI format is real",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: fabricated references reuse real authors and credible journal formats, and \"deceptively real\" was the 2023 verdict",
            "role": "distractor",
            "sources": [
                {
                    "n": 137,
                    "title": "Learning to Fake It: Limited Responses and Fabricated References Provided by ChatGPT for Medical Questions",
                    "url": "https://consensus.app/papers/details/a2878b8591915342a485e2db3aa7ca63/?utm_source=claude_desktop",
                    "authors": "J. Gravel et al.",
                    "year": 2023
                },
                {
                    "n": 143,
                    "title": "How unique are hallucinated citations offered by generative Artificial Intelligence models?",
                    "url": "https://consensus.app/papers/details/588c7161b9c751b88fe33376a9f1cccb/?utm_source=claude_desktop",
                    "authors": "D. H. Spennemann",
                    "year": 2026
                }
            ]
        }
    ],
    "Why do these calls keep showing up?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-79",
            "claim": "Code models generate deprecated API calls because their training code contains the old usage",
            "grade": "moderate",
            "boundary": "Seven models on 145 API mappings and 28,125 prompts in 2024, and Qwen2.5-Coder, CodeGemma and DeepSeek-Coder in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "LLMs Meet Library Evolution: Evaluating Deprecated API Usage in LLM-Based Code Completion",
                    "url": "https://consensus.app/papers/details/17bf1bee10f2596ba3c1632a6b4369d4/?utm_source=claude_desktop",
                    "authors": "Chong Wang et al.",
                    "year": 2024
                },
                {
                    "n": 86,
                    "title": "Don't Use a Cannon to Kill a Fly: Lightweight Model Editing for LLMs to Correct Deprecated API Recommendations",
                    "url": "https://consensus.app/papers/details/77f599f7b95457ff9630e908f4c0feac/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Lin et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does generating many tries help here?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-11",
            "claim": "Sampling many attempts and keeping one that passes the tests solves far more problems than one attempt: 28.8 percent with one sample, 70.2 percent with 100",
            "grade": "moderate",
            "boundary": "Codex on HumanEval, 2021. The cost is one model call and one test run per sample",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Evaluating Large Language Models Trained on Code",
                    "url": "https://consensus.app/papers/details/ca89a9f31e815caeaf4824ec82d77399/?utm_source=claude_desktop",
                    "authors": "Mark Chen et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Why does the assistant reach for the deprecated call?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-79",
            "claim": "Code models generate deprecated API calls because their training code contains the old usage",
            "grade": "moderate",
            "boundary": "Seven models on 145 API mappings and 28,125 prompts in 2024, and Qwen2.5-Coder, CodeGemma and DeepSeek-Coder in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "LLMs Meet Library Evolution: Evaluating Deprecated API Usage in LLM-Based Code Completion",
                    "url": "https://consensus.app/papers/details/17bf1bee10f2596ba3c1632a6b4369d4/?utm_source=claude_desktop",
                    "authors": "Chong Wang et al.",
                    "year": 2024
                },
                {
                    "n": 86,
                    "title": "Don't Use a Cannon to Kill a Fly: Lightweight Model Editing for LLMs to Correct Deprecated API Recommendations",
                    "url": "https://consensus.app/papers/details/77f599f7b95457ff9630e908f4c0feac/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Lin et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does the unchanged prompt now do worse?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-28",
            "claim": "The behavior of a model service behind an unchanged name changes over time, sometimes sharply",
            "grade": "strong",
            "boundary": "GPT-4 March to June 2023 fell from 84 to 51 percent on prime identification. The GPT-4 series drifted across days in 2023 to 2024, and a 2026 ten-week study found one of three families degrading mid-study",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "GPT-4 Performance, Nondeterminism, and Drift in Genetic Literature Review",
                    "url": "https://consensus.app/papers/details/2b2d1fffe32e5e99bd1225cc9d5c1cd1/?utm_source=claude_desktop",
                    "authors": "Samuel J. Aronson et al.",
                    "year": 2024
                },
                {
                    "n": 31,
                    "title": "Human-anchored longitudinal comparison of generative AI with a bias-calibrated LLM-as-judge",
                    "url": "https://consensus.app/papers/details/f6c4e41e5ee9597aa9bfdc0ef5666eba/?utm_source=claude_desktop",
                    "authors": "Thomas Wiese",
                    "year": 2026
                }
            ]
        },
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-30",
            "claim": "A named model behaves the same over time, and a newer version is better at everything",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by longitudinal studies of the GPT, Llama and Qwen families. Behavior changed without notice, and updates moved abilities in both directions",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "How is ChatGPT's behavior changing over time?",
                    "url": "https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop",
                    "authors": "Lingjiao Chen et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "Robustness Over Time: Understanding Adversarial Examples' Effectiveness on Longitudinal Versions of Large Language Models",
                    "url": "https://consensus.app/papers/details/e6533c120adc53938a130aa61c2568e9/?utm_source=claude_desktop",
                    "authors": "Yugeng Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Why is one run weak evidence here?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-58",
            "claim": "Five models configured to be deterministic varied in accuracy by up to 15 percent across ten runs, and none repeated its accuracy on every task",
            "grade": "moderate",
            "boundary": "Five 2024 models on eight tasks, zero-shot and few-shot. The gap between the best and the worst possible run reached 70 percent. One study, supported in direction by `-08`",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Non-Determinism of\"Deterministic\"LLM Settings",
                    "url": "https://consensus.app/papers/details/7b6e3d3dd6b65968ab444fbac7331574/?utm_source=claude_desktop",
                    "authors": "B. Atil et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why is that comparison weak?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-59",
            "claim": "The choice of inference engine alone, with weights, decoding settings and hardware held fixed, can shift a benchmark score by up to 16.6 points",
            "grade": "moderate",
            "boundary": "Five engines including vLLM, SGLang and llama.cpp on open-weight models in 2026. Prefix caching, CUDA graphs and engine defaults drove the gap. Of 35,000 publications surveyed, few reported the engine",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "The Silent Hyperparameter: Quantifying the Impact of Inference Backends on LLM Reproducibility",
                    "url": "https://consensus.app/papers/details/83547b0e0bac50349c48e47426e92194/?utm_source=claude_desktop",
                    "authors": "David Pape et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is that copy risky, according to a 2025 study?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-41",
            "claim": "The temperature that gives the best accuracy depends on the skill being tested, so no single setting is best for every task",
            "grade": "moderate",
            "boundary": "Open models of 1B to 80B across six capabilities, temperatures 0 to 2, 2025. Read with `-06`, where multiple-choice accuracy did not move between 0 and 1",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Exploring the Impact of Temperature on Large Language Models:Hot or Cold?",
                    "url": "https://consensus.app/papers/details/51ee1f8c7f3f5438a11078238d9f1de2/?utm_source=claude_desktop",
                    "authors": "Lujun Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why is the comparison unfair?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-115",
            "claim": "For a single answer, greedy decoding generally beats sampling, and high-temperature top-p or min-p sampling hurts precise tasks such as math",
            "grade": "moderate",
            "boundary": "Open and closed models of several sizes on many benchmarks in 2024, and math reasoning in 2025, where errors came from sampling at a few sensitive positions",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "The Good, The Bad, and The Greedy: Evaluation of LLMs Should Not Ignore Non-Determinism",
                    "url": "https://consensus.app/papers/details/4ab39857b9db5eeea34395e18c708ca1/?utm_source=claude_desktop",
                    "authors": "Yifan Song et al.",
                    "year": 2024
                },
                {
                    "n": 129,
                    "title": "Control the Temperature: Selective Sampling for Diverse and High-Quality LLM Outputs",
                    "url": "https://consensus.app/papers/details/b9dc11d88e3259269b8c73ced65c558a/?utm_source=claude_desktop",
                    "authors": "S. Troshin et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why may this fail to match a larger model?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-116",
            "claim": "Sampling several answers and keeping the best by a selection rule lets a small model match or beat a much larger one, such as GPT-4-Turbo",
            "grade": "moderate",
            "boundary": "Open models of several sizes in 2024 with best-of-N selection. The selection rule is what makes it work, see `-11` and `-75`. One study",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "The Good, The Bad, and The Greedy: Evaluation of LLMs Should Not Ignore Non-Determinism",
                    "url": "https://consensus.app/papers/details/4ab39857b9db5eeea34395e18c708ca1/?utm_source=claude_desktop",
                    "authors": "Yifan Song et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why might the facts stay unanswerable?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-107",
            "claim": "A fact seen in only one phrasing during pretraining can be stored and still not be extractable by a question, while paraphrased and shuffled versions make it extractable",
            "grade": "moderate",
            "boundary": "Controlled biography data on GPT-2-style models, 2023, with 0 percent extraction without augmentation regardless of later fine-tuning. One study, synthetic data",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Physics of Language Models: Part 3.1, Knowledge Storage and Extraction",
                    "url": "https://consensus.app/papers/details/5f793f1eb5385abbb646e47eaffcd904/?utm_source=claude_desktop",
                    "authors": "Zeyuan Allen-Zhu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Why might the paper itself not exist?": [
        {
            "area": "llm_fundamentals",
            "claimId": "llm_fundamentals-124",
            "claim": "Fabricated references are plausible recombinations of real authors, real journals and fitting titles, so they look credible",
            "grade": "moderate",
            "boundary": "ChatGPT in 2023 on medical questions, student-submitted citations in 2023, and ChatGPT 5-mini in 2026, whose phantom citations recurred across many papers",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Learning to Fake It: Limited Responses and Fabricated References Provided by ChatGPT for Medical Questions",
                    "url": "https://consensus.app/papers/details/a2878b8591915342a485e2db3aa7ca63/?utm_source=claude_desktop",
                    "authors": "J. Gravel et al.",
                    "year": 2023
                },
                {
                    "n": 143,
                    "title": "How unique are hallucinated citations offered by generative Artificial Intelligence models?",
                    "url": "https://consensus.app/papers/details/588c7161b9c751b88fe33376a9f1cccb/?utm_source=claude_desktop",
                    "authors": "D. H. Spennemann",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Hallucinated Citation Analysis: Delving into Student-Submitted AI-Generated Sources at the University of Mississippi",
                    "url": "https://consensus.app/papers/details/3a8533b0a6415124b774f44df7278808/?utm_source=claude_desktop",
                    "authors": "A. Watson",
                    "year": 2024
                }
            ]
        }
    ],
};
