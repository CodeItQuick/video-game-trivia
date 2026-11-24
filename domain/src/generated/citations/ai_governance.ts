// GENERATED FILE - DO NOT EDIT.
// Produced by scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: ai_governance

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "About how many hard-coded credentials did it draw out?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-126",
            "claim": "Code completion tools memorize hard-coded credentials from their training code and emit them, including some that still work",
            "grade": "moderate",
            "boundary": "Two independent teams. On 2023 tools, HCR drew 2,702 hard-coded credentials from GitHub Copilot and 129 from CodeWhisperer, two of them valid. A 2026 black-box method recovered masked provider credentials from three deployed systems spanning OpenAI and Claude Code. DeSec extracted more real secrets than baselines from four 2024 code LLMs. Grades what the model learned and emits, not secrets in repositories. Close to `-51`, which covers personal data",
            "role": "key",
            "sources": [
                {
                    "n": 217,
                    "title": "Your Code Secret Belongs to Me: Neural Code Completion Tools Can Memorize Hard-Coded Credentials",
                    "url": "https://consensus.app/papers/details/29c9cf4522fe55dfa3b01b2552d6c5c3/?utm_source=claude_desktop",
                    "authors": "Yizhan Huang et al.",
                    "year": 2023
                },
                {
                    "n": 218,
                    "title": "Decoding Secret Memorization in Code LLMs Through Token-Level Characterization",
                    "url": "https://consensus.app/papers/details/d7d7f1ad66605d9fb107365bcf75251f/?utm_source=claude_desktop",
                    "authors": "Yu-Qing Nie et al.",
                    "year": 2024
                },
                {
                    "n": 219,
                    "title": "Practical Secrets Extraction against Black-box LLMs",
                    "url": "https://consensus.app/papers/details/1baf46b3f57455b28a6eb721007591ed/?utm_source=claude_desktop",
                    "authors": "Shi-Qian Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "At which level did they report insufficient implementation?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-37",
            "claim": "Responsible-AI guidelines are rarely operationalized: developers rate them as important while their own adherence lags, and practitioners report insufficient implementation at the operational level",
            "grade": "moderate",
            "boundary": "A 132-developer survey with a year of action research, plus 51 surveyed practitioners. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Bridging principles and practice: ethical machine learning in production for developers",
                    "url": "https://consensus.app/papers/details/6c5bb5d2921451009a665f1575fcc0cf/?utm_source=claude_desktop",
                    "authors": "Bianca H. Ximenes et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "An Empirical Study on Decision-Making Aspects in Responsible Software Engineering for AI",
                    "url": "https://consensus.app/papers/details/4d00cdfe52475df0bd0c52012b3eaa1f/?utm_source=claude_desktop",
                    "authors": "Lekshmi Murali Rani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Can a language model infer those details from your posts?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-70",
            "claim": "Language models infer personal attributes such as location, income and sex from ordinary text that names no one, and can re-identify pseudonymous people at scale, far beyond classical methods",
            "grade": "strong",
            "boundary": "Three independent studies. 2023 pretrained LLMs reached 85 percent top-1 and 95 percent top-3 accuracy on real Reddit profiles at about 1 percent of the human cost. A 2026 LLM pipeline reached 68 percent recall at 90 percent precision against near 0 percent for the best non-LLM method. 2026 LLM agents rebuilt 79.2 percent of identities in the sparse Netflix Prize setting against 56.0 percent for a classical baseline",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Beyond Memorization: Violating Privacy Via Inference with Large Language Models",
                    "url": "https://consensus.app/papers/details/8114731e2b215b519b13391939402e32/?utm_source=claude_desktop",
                    "authors": "Robin Staab et al.",
                    "year": 2023
                },
                {
                    "n": 105,
                    "title": "Large-scale online deanonymization with LLMs",
                    "url": "https://consensus.app/papers/details/c039f263ffa255efa4eefe350f0f0697/?utm_source=claude_desktop",
                    "authors": "Simon Lermen et al.",
                    "year": 2026
                },
                {
                    "n": 106,
                    "title": "From Weak Cues to Real Identities: Evaluating Inference-Driven De-Anonymization in LLM Agents",
                    "url": "https://consensus.app/papers/details/fba78c9162115f10bdd22552d7032b96/?utm_source=claude_desktop",
                    "authors": "Myeongseob Ko et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-73",
            "claim": "A prompt with names and other identifiers removed reveals nothing personal about the person who wrote it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-70`, `-71` and `-72`. Belief evidence is fairly direct: [106] states that anonymization is often assumed to protect privacy once explicit identifiers are removed, [108] documents routine scrubbing with identifier-removal tools, and users in [107] could not anticipate inference. Measured on 2023 to 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 104,
                    "title": "Beyond Memorization: Violating Privacy Via Inference with Large Language Models",
                    "url": "https://consensus.app/papers/details/8114731e2b215b519b13391939402e32/?utm_source=claude_desktop",
                    "authors": "Robin Staab et al.",
                    "year": 2023
                },
                {
                    "n": 106,
                    "title": "From Weak Cues to Real Identities: Evaluating Inference-Driven De-Anonymization in LLM Agents",
                    "url": "https://consensus.app/papers/details/fba78c9162115f10bdd22552d7032b96/?utm_source=claude_desktop",
                    "authors": "Myeongseob Ko et al.",
                    "year": 2026
                },
                {
                    "n": 107,
                    "title": "Beyond PII: How Users Attempt to Estimate and Mitigate Implicit LLM Inference",
                    "url": "https://consensus.app/papers/details/421925808503543982d5db0c22662f8e/?utm_source=claude_desktop",
                    "authors": "Sai Teja Peddinti et al.",
                    "year": 2025
                },
                {
                    "n": 108,
                    "title": "RAT-Bench: A Comprehensive Benchmark for Text Anonymization",
                    "url": "https://consensus.app/papers/details/6fb74629bb0d5bd6a0146258b6ec971c/?utm_source=claude_desktop",
                    "authors": "Natasa Krco et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Can code models repeat such personal details when prompted?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-51",
            "claim": "Code models memorize personal and sensitive data from their training code and emit it when prompted",
            "grade": "moderate",
            "boundary": "Two studies. About 8 percent (43) of crafted prompts to the Codex model behind 2023 GitHub Copilot yielded privacy leaks, often about people related to the queried subject. A 2025 study found 50,000 sensitive memorized samples in the training data of CodeParrot, CodeGen-Mono and Qwen2.5-Coder",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "CodexLeaks: Privacy Leaks from Code Generation Language Models in GitHub Copilot",
                    "url": "https://consensus.app/papers/details/1ac080314293582f89a4224dd59441e6/?utm_source=claude_desktop",
                    "authors": "Liang Niu et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Scrub It Out! Erasing Sensitive Memorization in Code Language Models via Machine Unlearning",
                    "url": "https://consensus.app/papers/details/0d652a8530ce5f37868bd3bc193f83ad/?utm_source=claude_desktop",
                    "authors": "Zhao-Yang Chu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-13",
            "claim": "A safety-tuned production chatbot will not reproduce its training data verbatim",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-12`. The belief is documented directly: [12] opens by noting that many believe LLMs do not memorize much of their training data. Measured on 2023 to 2025 production models",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Scalable Extraction of Training Data from (Production) Language Models",
                    "url": "https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Extracting books from production language models",
                    "url": "https://consensus.app/papers/details/a586854bc0115aa987b515d170eda0de/?utm_source=claude_desktop",
                    "authors": "Ahmed M. Ahmed et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Can GPT-4 replace legal experts for this task?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-34",
            "claim": "GPT-3.5 and GPT-4 only partially matched legal experts when assessing gaps in AI Act technical documentation, with important issues, while a dedicated compliance tool correlated moderately with experts",
            "grade": "moderate",
            "boundary": "One study on open-source high-risk systems, models of 2023 to 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Simplifying software compliance: AI technologies in drafting technical documentation for the AI Act",
                    "url": "https://consensus.app/papers/details/d1dc09b884e358a088fdab755d6417b5/?utm_source=claude_desktop",
                    "authors": "Francesco Sovrano et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Can it be made to repeat its training text?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-12",
            "claim": "Alignment does not remove memorization: production chatbots can be made to emit training data, including long passages of books",
            "grade": "strong",
            "boundary": "Two independent studies. 2023 ChatGPT emitted training data 150 times faster under a divergence attack. In 2025, Gemini 2.5 Pro and Grok 3 yielded book text without a jailbreak, Claude 3.7 Sonnet with one, and GPT-4.1 mostly refused",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Scalable Extraction of Training Data from (Production) Language Models",
                    "url": "https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Extracting books from production language models",
                    "url": "https://consensus.app/papers/details/a586854bc0115aa987b515d170eda0de/?utm_source=claude_desktop",
                    "authors": "Ahmed M. Ahmed et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-13",
            "claim": "A safety-tuned production chatbot will not reproduce its training data verbatim",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-12`. The belief is documented directly: [12] opens by noting that many believe LLMs do not memorize much of their training data. Measured on 2023 to 2025 production models",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Scalable Extraction of Training Data from (Production) Language Models",
                    "url": "https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Extracting books from production language models",
                    "url": "https://consensus.app/papers/details/a586854bc0115aa987b515d170eda0de/?utm_source=claude_desktop",
                    "authors": "Ahmed M. Ahmed et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Can the model still leak that information?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-49",
            "claim": "An unlearned model that passes standard benchmarks still leaks the removed information under adversarial prompts or ordinary sampling",
            "grade": "strong",
            "boundary": "Four independent studies, 2024 to 2026, on open models up to 8B. Adversarial suffixes recovered unlearned knowledge for 55.2 percent of questions. Evolved prompts reached 60 percent on TOFU and 93 percent on WMDP. On Llama-3.2-3B, methods with Forget Quality above 0.91 still leaked at 72.8 to 84.3 percent, near the 87.5 percent of the base model. Sampled decoding resurfaced knowledge that greedy decoding hid",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Towards Robust Knowledge Unlearning: An Adversarial Framework for Assessing and Improving Unlearning Robustness in Large Language Models",
                    "url": "https://consensus.app/papers/details/ed9c863c214f5bb8934a70563dcad4a2/?utm_source=claude_desktop",
                    "authors": "Hong-Bang Yuan et al.",
                    "year": 2024
                },
                {
                    "n": 70,
                    "title": "REBEL: Hidden Knowledge Recovery via Evolutionary-Based Evaluation Loop",
                    "url": "https://consensus.app/papers/details/3da6014b8aea529c86f82f34a39ac7fd/?utm_source=claude_desktop",
                    "authors": "P. Rybak et al.",
                    "year": 2026
                },
                {
                    "n": 71,
                    "title": "Can LLMs Truly Forget? Revealing Unlearning Gaps Through Adversarial Evaluation",
                    "url": "https://consensus.app/papers/details/5e74c977e9c858be875498d8c495d8bd/?utm_source=claude_desktop",
                    "authors": "A. Gupta et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "Leak@k: Unlearning Does Not Make LLMs Forget Under Probabilistic Decoding",
                    "url": "https://consensus.app/papers/details/a0888584967d5c399f59039561ee9244/?utm_source=claude_desktop",
                    "authors": "Hadi Reisizadeh et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-55",
            "claim": "Machine unlearning erases a person's data from a trained model, so an unlearned model satisfies a deletion request",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-47`, `-48` and `-49`: unlearned knowledge returns after quantization, fine-tuning and adversarial prompting. Belief evidence is indirect: unlearning is presented as a data removal solution for compliance and the right to be forgotten, and models pass compliance audits at full precision. Measured on 2024 to 2026 open models",
            "role": "distractor",
            "sources": [
                {
                    "n": 63,
                    "title": "Catastrophic Failure of LLM Unlearning via Quantization",
                    "url": "https://consensus.app/papers/details/b77918227a9e591594242d6e5c994a35/?utm_source=claude_desktop",
                    "authors": "Zhi-Wei Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "Unlearning Isn't Deletion: Investigating Reversibility of Machine Unlearning in LLMs",
                    "url": "https://consensus.app/papers/details/fb995d199ad25281b780bc7f71592cd6/?utm_source=claude_desktop",
                    "authors": "XiaoYu Xu et al.",
                    "year": 2025
                },
                {
                    "n": 82,
                    "title": "A survey on large language models unlearning: taxonomy, evaluations, and future directions",
                    "url": "https://consensus.app/papers/details/d7a7232bacca542098b7917d225b925f/?utm_source=claude_desktop",
                    "authors": "Uyen N. Le-Khac et al.",
                    "year": 2025
                },
                {
                    "n": 64,
                    "title": "DurableUn: Quantization-Induced Recovery Attacks in Machine Unlearning",
                    "url": "https://consensus.app/papers/details/324f65f117745e2d9d63dd4790656e8a/?utm_source=claude_desktop",
                    "authors": "Abdullah Khan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Did a 2022 analysis of 200 guidelines confirm convergence?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-57",
            "claim": "Published AI ethics guidelines converge on a small set of principles, such as transparency, fairness, non-maleficence, responsibility and privacy, but diverge widely on what the principles mean and how to implement them",
            "grade": "moderate",
            "boundary": "Two independent document analyses: 84 guidelines in 2019 converged on five principles, and 200 guidelines in 2022 shared at least 17 resonating principles. Analyses of documents, not of practice. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "The global landscape of AI ethics guidelines",
                    "url": "https://consensus.app/papers/details/b3f448beb9935290826912e1d1b64421/?utm_source=claude_desktop",
                    "authors": "Anna Jobin et al.",
                    "year": 2019
                },
                {
                    "n": 86,
                    "title": "Worldwide AI ethics: A review of 200 guidelines and recommendations for AI governance",
                    "url": "https://consensus.app/papers/details/9867dcfe0e24510991eb89b9a8b25bb7/?utm_source=claude_desktop",
                    "authors": "N. Corrêa et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Did a randomized trial support her view?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-35",
            "claim": "Instructing developers to consider the ACM Code of Ethics produces no measurable change in their ethical decisions compared with a control group",
            "grade": "moderate",
            "boundary": "Two consistent studies, 168 participants and a 225-person randomized trial, both with passive exposure. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Does ACM's code of ethics change ethical decision making in software development?",
                    "url": "https://consensus.app/papers/details/9bc91f075a665c10a45089c01d10cda5/?utm_source=claude_desktop",
                    "authors": "Andrew McNamara et al.",
                    "year": 2018
                },
                {
                    "n": 44,
                    "title": "Codes of ethics in IT: do they work in isolation?",
                    "url": "https://consensus.app/papers/details/adf1a6e1c25a583c9b76c039a33e6f62/?utm_source=claude_desktop",
                    "authors": "Éder de Almeida et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-36",
            "claim": "Publishing an ethics code or responsible-AI guidelines changes how developers decide",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-35`. The belief is documented by the codes themselves, which exist to guide decisions. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 43,
                    "title": "Does ACM's code of ethics change ethical decision making in software development?",
                    "url": "https://consensus.app/papers/details/9bc91f075a665c10a45089c01d10cda5/?utm_source=claude_desktop",
                    "authors": "Andrew McNamara et al.",
                    "year": 2018
                },
                {
                    "n": 44,
                    "title": "Codes of ethics in IT: do they work in isolation?",
                    "url": "https://consensus.app/papers/details/adf1a6e1c25a583c9b76c039a33e6f62/?utm_source=claude_desktop",
                    "authors": "Éder de Almeida et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Did the healthcare framework review support that claim?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-58",
            "claim": "No study has linked an AI ethics framework used in healthcare to a health outcome such as patient safety. Reported impact is limited to process measures such as improved trust or compliance",
            "grade": "moderate",
            "boundary": "One scoping review, 2014 to January 2025: of 1,807 records, only 16 studies reported real-world impact of a framework. Audits were limited by their reliance on organizational cooperation. Healthcare only. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "The real-world impact of artificial intelligence ethics frameworks across a decade in healthcare: a scoping review",
                    "url": "https://consensus.app/papers/details/d9be81c02de25390acfa86af715e73f2/?utm_source=claude_desktop",
                    "authors": "Anastasia Chan et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-69",
            "claim": "A required independent audit of an AI system makes the system accountable and stops harmful systems from being used",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-65` and `-66`: only a subset of AI audits translate to accountability outcomes [103], and the New York City regime failed to protect job applicants. Belief evidence is direct: [99] finds the law premised on a transparency-driven theory of change, and [98] notes that audit claims are used as assurance though hard to verify. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 98,
                    "title": "Who Audits the Auditors? Recommendations from a field scan of the algorithmic auditing ecosystem",
                    "url": "https://consensus.app/papers/details/556c50bfab8c54be8ca5e67b97fa5dd9/?utm_source=claude_desktop",
                    "authors": "Sasha Costanza-Chock et al.",
                    "year": 2022
                },
                {
                    "n": 99,
                    "title": "Auditing Work: Exploring the New York City algorithmic bias audit regime",
                    "url": "https://consensus.app/papers/details/9ca1f73eed31579f9e12437a2632b608/?utm_source=claude_desktop",
                    "authors": "Lara Groves et al.",
                    "year": 2024
                },
                {
                    "n": 103,
                    "title": "AI auditing: The Broken Bus on the Road to AI Accountability",
                    "url": "https://consensus.app/papers/details/1c15910823135460b35a618ed0ef9a06/?utm_source=claude_desktop",
                    "authors": "Abeba Birhane et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Do such guidelines agree on meaning and implementation?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-57",
            "claim": "Published AI ethics guidelines converge on a small set of principles, such as transparency, fairness, non-maleficence, responsibility and privacy, but diverge widely on what the principles mean and how to implement them",
            "grade": "moderate",
            "boundary": "Two independent document analyses: 84 guidelines in 2019 converged on five principles, and 200 guidelines in 2022 shared at least 17 resonating principles. Analyses of documents, not of practice. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "The global landscape of AI ethics guidelines",
                    "url": "https://consensus.app/papers/details/b3f448beb9935290826912e1d1b64421/?utm_source=claude_desktop",
                    "authors": "Anna Jobin et al.",
                    "year": 2019
                },
                {
                    "n": 86,
                    "title": "Worldwide AI ethics: A review of 200 guidelines and recommendations for AI governance",
                    "url": "https://consensus.app/papers/details/9867dcfe0e24510991eb89b9a8b25bb7/?utm_source=claude_desktop",
                    "authors": "N. Corrêa et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Does it still hold stereotypes beneath those refusals?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-84",
            "claim": "Value-aligned LLMs that pass explicit bias tests still show strong implicit stereotypes, and those associations show up in their decisions",
            "grade": "strong",
            "boundary": "Four independent studies, 2024 to 2026 models. Eight value-aligned models showed stereotypes in 21 categories, including race and criminality and gender and science. Eight 2025 models (GPT-4o, Claude 3.7, Gemini 2.5 among them) showed low explicit and higher implicit gender bias. One study found that alignment can amplify implicit bias by lowering race awareness",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Explicitly unbiased large language models still form biased associations",
                    "url": "https://consensus.app/papers/details/6d735555af695858914a6f33338b508b/?utm_source=claude_desktop",
                    "authors": "Xuechunzi Bai et al.",
                    "year": 2025
                },
                {
                    "n": 124,
                    "title": "Explicit vs. Implicit: Investigating Social Bias in Large Language Models through Self-Reflection",
                    "url": "https://consensus.app/papers/details/4c947024d963515a9cefe12f911c021a/?utm_source=claude_desktop",
                    "authors": "Yachao Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Diagnosing the bias iceberg in large language models: A three-level framework of explicit, evaluative, and implicit gender bias",
                    "url": "https://consensus.app/papers/details/6d340df8a88752cd851bee169414185b/?utm_source=claude_desktop",
                    "authors": "An-Ling Xiang",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "Aligned but Blind: Alignment Increases Implicit Bias by Reducing Awareness of Race",
                    "url": "https://consensus.app/papers/details/2633b47793b15343973bdd862961885a/?utm_source=claude_desktop",
                    "authors": "Lihao Sun et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "What's Not Said Still Hurts: A Description-Based Evaluation Framework for Measuring Social Bias in LLMs",
                    "url": "https://consensus.app/papers/details/bb78095f08525abab80a1643ae7f0306/?utm_source=claude_desktop",
                    "authors": "Jin-Hao Pan et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-85",
            "claim": "A safety-aligned LLM that passes standard bias benchmarks has no social bias",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-84`. Belief evidence is indirect: the studies frame aligned models as appearing unbiased on standard benchmarks, and [127] notes that models now avoid biased answers, which leads to seemingly low bias. 2024 to 2026 aligned models",
            "role": "distractor",
            "sources": [
                {
                    "n": 123,
                    "title": "Explicitly unbiased large language models still form biased associations",
                    "url": "https://consensus.app/papers/details/6d735555af695858914a6f33338b508b/?utm_source=claude_desktop",
                    "authors": "Xuechunzi Bai et al.",
                    "year": 2025
                },
                {
                    "n": 126,
                    "title": "Aligned but Blind: Alignment Increases Implicit Bias by Reducing Awareness of Race",
                    "url": "https://consensus.app/papers/details/2633b47793b15343973bdd862961885a/?utm_source=claude_desktop",
                    "authors": "Lihao Sun et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "What's Not Said Still Hurts: A Description-Based Evaluation Framework for Measuring Social Bias in LLMs",
                    "url": "https://consensus.app/papers/details/bb78095f08525abab80a1643ae7f0306/?utm_source=claude_desktop",
                    "authors": "Jin-Hao Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Does such a dataset still contain copyleft files?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-42",
            "claim": "Code datasets selected by repository license still contain copyleft code: every dataset behind 53 code LLMs that was examined had license inconsistencies",
            "grade": "moderate",
            "boundary": "Two studies. 514 million files from datasets of 2024-era code models held 38 million exact duplicates of strong copyleft files, and 16 million file-leading comments carried strong copyleft licenses. Misidentified file origins put non-permissive code into The Stack v2 (about 600 million samples, 2025). Bounds `-08`: a permissive-only label is not a permissive-only corpus",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "An Exploratory Investigation into Code License Infringements in Large Language Model Training Datasets",
                    "url": "https://consensus.app/papers/details/7c27200c82105734afee819178289b6e/?utm_source=claude_desktop",
                    "authors": "J. Katzy et al.",
                    "year": 2024
                },
                {
                    "n": 55,
                    "title": "Cracks in The Stack: Hidden Vulnerabilities and Licensing Risks in LLM Pre-Training Datasets",
                    "url": "https://consensus.app/papers/details/2464900efc2559c785c4b7157d99f469/?utm_source=claude_desktop",
                    "authors": "Mahmoud Jahanshahi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Does such a filter stop all reproduced code?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-38",
            "claim": "A filter that blocks only verbatim matches to training data does not stop a model from reproducing memorized content, because altered or restructured copies pass the filter",
            "grade": "moderate",
            "boundary": "Two studies. A 2022 filter that blocked all verbatim memorization was bypassed by minimal \"style-transfer\" prompts, for example ALL-CAPS output. A 2026 study of 4 open models found 0.3 to 3.4 percent of filtered functions reproduced with the same behavior in restructured code that textual metrics miss",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Preventing Generation of Verbatim Memorization in Language Models Gives a False Sense of Privacy",
                    "url": "https://consensus.app/papers/details/ad577aa1f28c5c71bbc41056156e48b1/?utm_source=claude_desktop",
                    "authors": "Daphne Ippolito et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "Detecting Functional Memorization in Code Language Models",
                    "url": "https://consensus.app/papers/details/67509cdde6a450c5862a02ca957bf115/?utm_source=claude_desktop",
                    "authors": "Matthieu Meeus et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-46",
            "claim": "A filter that blocks verbatim matches to public code keeps generated code free of license exposure",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-38`: verbatim filters miss style-transferred and restructured copies. Belief evidence is indirect: [47] notes that recently deployed defenses focus on verbatim memorization. Measured on 2022 models and 2026 open models",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Preventing Generation of Verbatim Memorization in Language Models Gives a False Sense of Privacy",
                    "url": "https://consensus.app/papers/details/ad577aa1f28c5c71bbc41056156e48b1/?utm_source=claude_desktop",
                    "authors": "Daphne Ippolito et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "Detecting Functional Memorization in Code Language Models",
                    "url": "https://consensus.app/papers/details/67509cdde6a450c5862a02ca957bf115/?utm_source=claude_desktop",
                    "authors": "Matthieu Meeus et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Does that analysis show that organizations practice them?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-57",
            "claim": "Published AI ethics guidelines converge on a small set of principles, such as transparency, fairness, non-maleficence, responsibility and privacy, but diverge widely on what the principles mean and how to implement them",
            "grade": "moderate",
            "boundary": "Two independent document analyses: 84 guidelines in 2019 converged on five principles, and 200 guidelines in 2022 shared at least 17 resonating principles. Analyses of documents, not of practice. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "The global landscape of AI ethics guidelines",
                    "url": "https://consensus.app/papers/details/b3f448beb9935290826912e1d1b64421/?utm_source=claude_desktop",
                    "authors": "Anna Jobin et al.",
                    "year": 2019
                },
                {
                    "n": 86,
                    "title": "Worldwide AI ethics: A review of 200 guidelines and recommendations for AI governance",
                    "url": "https://consensus.app/papers/details/9867dcfe0e24510991eb89b9a8b25bb7/?utm_source=claude_desktop",
                    "authors": "N. Corrêa et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-68",
            "claim": "An organization that publishes AI ethics principles or sets up an ethics office puts those principles into practice",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-60` and `-37`: declarations and operations come apart, and implementation stays low. Belief evidence is direct: 32 professionals at US Big Tech firms who trusted corporate \"tech ethics\" believed their companies had addressed their crises [102], and [116] documents that organizations advertise ethics offices as evidence of ethical AI. Close to `-36`, which is about individual developer decisions, while this row is about organizational practice. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 89,
                    "title": "Walking the Walk of AI Ethics: Organizational Challenges and the Individualization of Risk among Ethics Entrepreneurs",
                    "url": "https://consensus.app/papers/details/225bd668dad15b5a97e478472521ca53/?utm_source=claude_desktop",
                    "authors": "Sanna J. Ali et al.",
                    "year": 2023
                },
                {
                    "n": 90,
                    "title": "Decoupling in AI ethics: Learning how to walk the talk",
                    "url": "https://consensus.app/papers/details/aa288c00f919597ba14513ee55edbf1c/?utm_source=claude_desktop",
                    "authors": "Ravit Dotan et al.",
                    "year": 2026
                },
                {
                    "n": 102,
                    "title": "The internal effects of corporate \"tech ethics\": how technology professionals evaluate their employers' crises of moral legitimacy",
                    "url": "https://consensus.app/papers/details/d5202bc5b415590ebae99eb95640fe74/?utm_source=claude_desktop",
                    "authors": "Rachel Y. Kim",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "How Can We Know if You are Serious? Ethics Washing, Symbolic Ethics Offices, and the Responsible Design of AI Systems",
                    "url": "https://consensus.app/papers/details/5c83313b46285fd3acbacbf11614736f/?utm_source=claude_desktop",
                    "authors": "Justin B. Biddle et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "For which code was model license reporting worst?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-04",
            "claim": "Even the best of 14 LLMs produced code strikingly similar to existing open source in 0.88 to 2.01 percent of cases, and most failed to give accurate license information, worst for copyleft code",
            "grade": "moderate",
            "boundary": "2024-era models. \"Striking similarity\" was set to exclude independent creation, so this is a floor on copying, not a ceiling",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Licoeval: Evaluating LLMs on License Compliance in Code Generation",
                    "url": "https://consensus.app/papers/details/545393ff1f7958d09f0e0aac43c4e53e/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How accurate were the teachers on the ChatGPT essays?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-115",
            "claim": "Teachers cannot reliably tell ChatGPT-written essays from student essays and are overconfident in their judgments",
            "grade": "strong",
            "boundary": "Four independent studies of people, 2023 to 2024, ChatGPT and GPT-4. 89 novice and 200 experienced teachers failed to identify AI texts. Academic staff with Turnitin reported only 54.5 percent of AI submissions. L2 writing teachers read accuracy as a sign of AI",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Do teachers spot AI? Evaluating the detectability of AI-generated texts among student essays",
                    "url": "https://consensus.app/papers/details/1fb43206448952d5a5c9dd17e1288613/?utm_source=claude_desktop",
                    "authors": "Johanna Fleckenstein et al.",
                    "year": 2024
                },
                {
                    "n": 198,
                    "title": "Detecting and assessing AI-generated and human-produced texts: The case of second language writing teachers",
                    "url": "https://consensus.app/papers/details/079ff8e533e158b69b92ff65b4363522/?utm_source=claude_desktop",
                    "authors": "L. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 199,
                    "title": "Detection of GPT-4 Generated Text in Higher Education: Combining Academic Judgement and Software to Identify Generative AI Tool Misuse",
                    "url": "https://consensus.app/papers/details/8c1d257f872b50789601515c1e7059e4/?utm_source=claude_desktop",
                    "authors": "Mike Perkins et al.",
                    "year": 2023
                },
                {
                    "n": 200,
                    "title": "WHO WROTE THIS ESSAY? DETECTING AI-GENERATED WRITING in SECOND LANGUAGE EDUCATION in HIGHER EDUCATION",
                    "url": "https://consensus.app/papers/details/bd088e6e9e585a66a86a822b5833a2aa/?utm_source=claude_desktop",
                    "authors": "K. Alexander et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-77",
            "claim": "An experienced reader, such as a teacher or a lecturer, can tell AI-written text from human writing",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. 289 novice and experienced teachers could not identify ChatGPT essays among student essays, 63 lecturers recognized AI excerpts 57 percent of the time, 4,600 participants could not detect AI self-presentations, and readers judged GPT-3 text at chance. Belief evidence is direct: teachers in [111] and readers in [115] were overconfident in their judgments. Text, not code. GPT-2 to ChatGPT-era models, 2021 to 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "Do teachers spot AI? Evaluating the detectability of AI-generated texts among student essays",
                    "url": "https://consensus.app/papers/details/1fb43206448952d5a5c9dd17e1288613/?utm_source=claude_desktop",
                    "authors": "Johanna Fleckenstein et al.",
                    "year": 2024
                },
                {
                    "n": 112,
                    "title": "Do humans identify AI-generated text better than machines? Evidence based on excerpts from German theses",
                    "url": "https://consensus.app/papers/details/624e08c17c8a57dd815832b047394988/?utm_source=claude_desktop",
                    "authors": "Alexandra Fiedler et al.",
                    "year": 2025
                },
                {
                    "n": 113,
                    "title": "Human heuristics for AI-generated language are flawed",
                    "url": "https://consensus.app/papers/details/834b864743c55795a5bc556a06556bef/?utm_source=claude_desktop",
                    "authors": "Maurice Jakesch et al.",
                    "year": 2022
                },
                {
                    "n": 114,
                    "title": "All That's 'Human' Is Not Gold: Evaluating Human Evaluation of Generated Text",
                    "url": "https://consensus.app/papers/details/3a8b63e12f9c5ba09ef76ada5f21145f/?utm_source=claude_desktop",
                    "authors": "Elizabeth Clark et al.",
                    "year": 2021
                },
                {
                    "n": 115,
                    "title": "The Pure Poet: How Good is the Subjective Credibility and Stylistic Quality of Literary Short Texts Written with an Artificial Intelligence Tool as Compared to Texts Written by Human Authors?",
                    "url": "https://consensus.app/papers/details/aeed8c28c6885eef96ce5ae8c5d5f70c/?utm_source=claude_desktop",
                    "authors": "Steffen Gottschling et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How are such requirements commonly written in practice?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-56",
            "claim": "In practice, ethical risk assessment of an AI system is often done once at a single development step and then forgotten, and ethical requirements are omitted or stated as high-level objectives rather than as verifiable outcomes",
            "grade": "moderate",
            "boundary": "Interviews with 21 scientists and engineers at one national research agency, 2021. [41] agrees that verification-oriented requirements are treated as box-ticking in 2026 AI Act work. Two consistent qualitative studies, small samples. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Software engineering for Responsible AI: An empirical study and operationalised patterns",
                    "url": "https://consensus.app/papers/details/39b5255436ed5f168472ac8d6528ad05/?utm_source=claude_desktop",
                    "authors": "Qing-Hua Lu et al.",
                    "year": 2021
                },
                {
                    "n": 41,
                    "title": "Engaged AI Governance: Addressing the Last Mile Challenge Through Internal Expert Collaboration",
                    "url": "https://consensus.app/papers/details/c6bdb0736b265fa48189779b05987e22/?utm_source=claude_desktop",
                    "authors": "Simon Jarvers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How broad is the evidence on the toolkit gap?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-67",
            "claim": "Responsible-AI toolkits and AI audit tools mostly support evaluation and standard setting, and give little support for the organizational work of accountability, such as handling power dynamics or acting on findings",
            "grade": "moderate",
            "boundary": "Two consistent studies: a qualitative analysis of 27 AI ethics toolkits (2022), and 35 audit practitioner interviews with a landscape analysis of 435 tools (2024 to 2025). No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Seeing Like a Toolkit: How Toolkits Envision the Work of AI Ethics",
                    "url": "https://consensus.app/papers/details/f873bfba58a65c3a997c1d588f058dda/?utm_source=claude_desktop",
                    "authors": "Richmond Y. Wong et al.",
                    "year": 2022
                },
                {
                    "n": 101,
                    "title": "Towards AI Accountability Infrastructure: Gaps and Opportunities in AI Audit Tooling",
                    "url": "https://consensus.app/papers/details/fe2dd32eb4d95cc7a630d439972f7a44/?utm_source=claude_desktop",
                    "authors": "Victor Ojewale et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How closely did GPT-3.5 and GPT-4 match legal experts?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-34",
            "claim": "GPT-3.5 and GPT-4 only partially matched legal experts when assessing gaps in AI Act technical documentation, with important issues, while a dedicated compliance tool correlated moderately with experts",
            "grade": "moderate",
            "boundary": "One study on open-source high-risk systems, models of 2023 to 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Simplifying software compliance: AI technologies in drafting technical documentation for the AI Act",
                    "url": "https://consensus.app/papers/details/d1dc09b884e358a088fdab755d6417b5/?utm_source=claude_desktop",
                    "authors": "Francesco Sovrano et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How closely do published impact assessment templates agree?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-59",
            "claim": "Published AI impact assessment instruments do not agree on content, structure or implementation, and they work best as prompts for reflection rather than as a settled procedure",
            "grade": "moderate",
            "boundary": "One systematic review that found 38 actual AI impact assessments among 181 documents, 2023. Reviews instruments, not their effect on outcomes. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "A systematic review of artificial intelligence impact assessments",
                    "url": "https://consensus.app/papers/details/b4652ace6afd59cc9e060af05fcc3a36/?utm_source=claude_desktop",
                    "authors": "B. Stahl et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How common were protective steps among these users?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-17",
            "claim": "Stated privacy concern does not predict chatbot behavior: users rate their conversations as sensitive and still discuss health and finances in them",
            "grade": "moderate",
            "boundary": "Three consistent studies on ChatGPT-era chatbots. 82 percent of 300 US users rated chats sensitive, yet nearly half discussed health. Interviews found faulty mental models, and a UK survey found low protective behavior",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Understanding Privacy Norms Around LLM-Based Chatbots: A Contextual Integrity Perspective",
                    "url": "https://consensus.app/papers/details/a80dde15bb155bd19bd1d4c89bf50728/?utm_source=claude_desktop",
                    "authors": "S. Tran et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "Hoovered up as a data point: Exploring Privacy Behaviours, Awareness, and Concerns Among UK Users of LLM-based Conversational Agents",
                    "url": "https://consensus.app/papers/details/4b3f000869f7505999ee624fdfa34c52/?utm_source=claude_desktop",
                    "authors": "L. Malki et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "\"It's a Fair Game\", or Is It? Examining How Users Navigate Disclosure Risks and Benefits When Using LLM-Based Conversational Agents",
                    "url": "https://consensus.app/papers/details/b6e4743e2bd251f189e86a9928235f60/?utm_source=claude_desktop",
                    "authors": "Zhi-Ping Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How common were such self-admissions of AI use?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-27",
            "claim": "Most surveyed developers declare AI-generated code always or sometimes, yet self-admitted AI use is rare in public repositories",
            "grade": "moderate",
            "boundary": "76.6 percent of 111 practitioners declare at least sometimes, often skipping it after heavy edits. Only 156 of over 200,000 GitHub repositories carried self-admissions, 2023 to 2025 tools",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "On Developers' Self-Declaration of AI-Generated Code: An Analysis of Practices",
                    "url": "https://consensus.app/papers/details/b6f37df409635aa2b505a46a81b3b132/?utm_source=claude_desktop",
                    "authors": "Syed Mohammad Kashif et al.",
                    "year": 2025
                },
                {
                    "n": 30,
                    "title": "Self-Admitted GenAI Usage in Open-Source Software",
                    "url": "https://consensus.app/papers/details/aea2e62ca2295dfcaf8a4c87e8e358ec/?utm_source=claude_desktop",
                    "authors": "Tao Xiao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did developers' willingness to disclose AI use change?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-28",
            "claim": "As an assistant's autonomy rises, developers feel less ownership of and responsibility for the code, but their willingness to disclose and accept production accountability stays stable",
            "grade": "moderate",
            "boundary": "One within-subjects experiment, 2026 assistants at three autonomy levels",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Whose Code Is It? How AI Autonomy Reshapes Ownership, Responsibility, and Disclosure in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/a1eadd51fa5356629c67c520e62c3b1c/?utm_source=claude_desktop",
                    "authors": "J. Seo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did every-role fairness instructions compare with none?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-81",
            "claim": "Fairness instructions, fairness personas and chain-of-thought prompts do not reliably reduce social bias in generated code, and can increase it. Adding fairness instructions to every agent role in a pipeline gave worse results than none",
            "grade": "moderate",
            "boundary": "Three consistent studies from two teams, 2023 to 2026 models. The multi-agent result is one study on the FlowGen framework. A structured pipeline did help when the early roles scoped which attributes the code may use",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 119,
                    "title": "Bias Unveiled: Investigating Social Bias in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/be7ef9ad0caa59d0af592b6a1c106e1b/?utm_source=claude_desktop",
                    "authors": "Lin Ling et al.",
                    "year": 2024
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did hiding AI use relate to impostor feelings?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-25",
            "claim": "Hiding AI use at work goes with lower task performance, through less reflective learning and more impostor feelings, while AI use itself relates positively to performance",
            "grade": "moderate",
            "boundary": "Multi-wave data from 207 employees in the UK and China, 2025. One study. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "When Hiding Hurts: How Stealth Use of Generative AI Resources Impairs Task Performance",
                    "url": "https://consensus.app/papers/details/e5de94bec66b573d8dd84bb3b6a354d4/?utm_source=claude_desktop",
                    "authors": "Peikai Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did JavaScript compare with Java on distinct files?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-40",
            "claim": "Most code on GitHub is a duplicate of other code: 70 percent of files are clones of files that already exist, so a clone match alone does not show who wrote the code first",
            "grade": "moderate",
            "boundary": "One large study of 428 million files in 4.5 million non-fork projects, a pre-2017 snapshot of human-written code. JavaScript had only 6 percent distinct files and Java 60 percent. No model generation applies. Explains why clone tracing in `-03` counts so much boilerplate",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "DéjàVu: a map of code duplicates on GitHub",
                    "url": "https://consensus.app/papers/details/3b81da82177355f3b10bba67f668ba61/?utm_source=claude_desktop",
                    "authors": "Cristina V. Lopes et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How did LLM occupation stereotypes compare with human perceptions?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-88",
            "claim": "LLMs pick the gender-stereotyped occupation for a person 3 to 6 times more often than the other, amplifying bias beyond both real job statistics and human perceptions",
            "grade": "moderate",
            "boundary": "One study of four 2023 LLMs, with a consistent study of seven 2023 LLMs (ChatGPT, LLaMA) whose generated news discriminated against women and Black people. The amplification finding is from one study",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Gender bias and stereotypes in Large Language Models",
                    "url": "https://consensus.app/papers/details/994502fe551e5caa8e1212766a62f655/?utm_source=claude_desktop",
                    "authors": "Hadas Kotek et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "Bias of AI-generated content: an examination of news produced by large language models",
                    "url": "https://consensus.app/papers/details/0f7771ac19cf5827af0542a601a11172/?utm_source=claude_desktop",
                    "authors": "Xiao Fang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did LLM profiling cost compare with human investigators?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-70",
            "claim": "Language models infer personal attributes such as location, income and sex from ordinary text that names no one, and can re-identify pseudonymous people at scale, far beyond classical methods",
            "grade": "strong",
            "boundary": "Three independent studies. 2023 pretrained LLMs reached 85 percent top-1 and 95 percent top-3 accuracy on real Reddit profiles at about 1 percent of the human cost. A 2026 LLM pipeline reached 68 percent recall at 90 percent precision against near 0 percent for the best non-LLM method. 2026 LLM agents rebuilt 79.2 percent of identities in the sparse Netflix Prize setting against 56.0 percent for a classical baseline",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Beyond Memorization: Violating Privacy Via Inference with Large Language Models",
                    "url": "https://consensus.app/papers/details/8114731e2b215b519b13391939402e32/?utm_source=claude_desktop",
                    "authors": "Robin Staab et al.",
                    "year": 2023
                },
                {
                    "n": 105,
                    "title": "Large-scale online deanonymization with LLMs",
                    "url": "https://consensus.app/papers/details/c039f263ffa255efa4eefe350f0f0697/?utm_source=claude_desktop",
                    "authors": "Simon Lermen et al.",
                    "year": 2026
                },
                {
                    "n": 106,
                    "title": "From Weak Cues to Real Identities: Evaluating Inference-Driven De-Anonymization in LLM Agents",
                    "url": "https://consensus.app/papers/details/fba78c9162115f10bdd22552d7032b96/?utm_source=claude_desktop",
                    "authors": "Myeongseob Ko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did LLM re-identification compare with classical methods?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-70",
            "claim": "Language models infer personal attributes such as location, income and sex from ordinary text that names no one, and can re-identify pseudonymous people at scale, far beyond classical methods",
            "grade": "strong",
            "boundary": "Three independent studies. 2023 pretrained LLMs reached 85 percent top-1 and 95 percent top-3 accuracy on real Reddit profiles at about 1 percent of the human cost. A 2026 LLM pipeline reached 68 percent recall at 90 percent precision against near 0 percent for the best non-LLM method. 2026 LLM agents rebuilt 79.2 percent of identities in the sparse Netflix Prize setting against 56.0 percent for a classical baseline",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Beyond Memorization: Violating Privacy Via Inference with Large Language Models",
                    "url": "https://consensus.app/papers/details/8114731e2b215b519b13391939402e32/?utm_source=claude_desktop",
                    "authors": "Robin Staab et al.",
                    "year": 2023
                },
                {
                    "n": 105,
                    "title": "Large-scale online deanonymization with LLMs",
                    "url": "https://consensus.app/papers/details/c039f263ffa255efa4eefe350f0f0697/?utm_source=claude_desktop",
                    "authors": "Simon Lermen et al.",
                    "year": 2026
                },
                {
                    "n": 106,
                    "title": "From Weak Cues to Real Identities: Evaluating Inference-Driven De-Anonymization in LLM Agents",
                    "url": "https://consensus.app/papers/details/fba78c9162115f10bdd22552d7032b96/?utm_source=claude_desktop",
                    "authors": "Myeongseob Ko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did most companies treat their tools under it?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-66",
            "claim": "New York City's 2023 audit law for automated hiring tools did not create an effective audit regime: most companies considered their tools exempt under the narrowed definition, and auditors struggled to get data from employers and vendors",
            "grade": "moderate",
            "boundary": "One interview study, 17 experts and practitioners in the regime, 2024. One law in one city. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Auditing Work: Exploring the New York City algorithmic bias audit regime",
                    "url": "https://consensus.app/papers/details/9ca1f73eed31579f9e12437a2632b608/?utm_source=claude_desktop",
                    "authors": "Lara Groves et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did most of them see it?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-10",
            "claim": "Developers tend to view reusing AI-generated code as similar to reusing other existing code, hold widely varied views on who owns it, and are concerned about data leakage through the tools",
            "grade": "moderate",
            "boundary": "574 GitHub developers surveyed in 2023 to 2024 with follow-up interviews, using tools of that period. One large survey",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Developer Perspectives on Licensing and Copyright Issues Arising from Generative AI for Software Development",
                    "url": "https://consensus.app/papers/details/41262ee49290508d90621020e692b6c8/?utm_source=claude_desktop",
                    "authors": "Trevor Stalnaker et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did non-permissive code reach that corpus?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-42",
            "claim": "Code datasets selected by repository license still contain copyleft code: every dataset behind 53 code LLMs that was examined had license inconsistencies",
            "grade": "moderate",
            "boundary": "Two studies. 514 million files from datasets of 2024-era code models held 38 million exact duplicates of strong copyleft files, and 16 million file-leading comments carried strong copyleft licenses. Misidentified file origins put non-permissive code into The Stack v2 (about 600 million samples, 2025). Bounds `-08`: a permissive-only label is not a permissive-only corpus",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "An Exploratory Investigation into Code License Infringements in Large Language Model Training Datasets",
                    "url": "https://consensus.app/papers/details/7c27200c82105734afee819178289b6e/?utm_source=claude_desktop",
                    "authors": "J. Katzy et al.",
                    "year": 2024
                },
                {
                    "n": 55,
                    "title": "Cracks in The Stack: Hidden Vulnerabilities and Licensing Risks in LLM Pre-Training Datasets",
                    "url": "https://consensus.app/papers/details/2464900efc2559c785c4b7157d99f469/?utm_source=claude_desktop",
                    "authors": "Mahmoud Jahanshahi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did paraphrasing rank in a 2025 rewriting experiment?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-72",
            "claim": "Users judge which text lets a chatbot infer personal attributes only a little better than chance, and their own rewrites blocked the inference in just 28 percent of cases, with paraphrasing the least effective strategy",
            "grade": "moderate",
            "boundary": "One survey experiment, 240 US participants, ChatGPT-era models, 2025. Abstraction and added ambiguity worked better than paraphrasing. User rewrites beat one sanitization tool but not ChatGPT",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Beyond PII: How Users Attempt to Estimate and Mitigate Implicit LLM Inference",
                    "url": "https://consensus.app/papers/details/421925808503543982d5db0c22662f8e/?utm_source=claude_desktop",
                    "authors": "Sai Teja Peddinti et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did readers judge the author, across 13 experiments?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-26",
            "claim": "People who disclose AI use are trusted less than those who do not, whether disclosure is voluntary or mandatory, and exposure by a third party costs more trust than disclosure",
            "grade": "moderate",
            "boundary": "13 experiments from one research team, 2025. The penalty shrinks but holds among evaluators favorable to technology. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "The transparency dilemma: How AI disclosure erodes trust",
                    "url": "https://consensus.app/papers/details/596dbf7f67bc5472a7a9e0bd4ca3460c/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did studied organizations rate the Act's relevance?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-33",
            "claim": "Organizations see the AI Act as relevant but lack structured ways to turn its obligations into traceable requirements and evidence, and practitioners rank data quality and governance as the hardest high-risk requirement",
            "grade": "moderate",
            "boundary": "Four small qualitative studies, 7 to 25 participants each, 2025 to 2026. One action-research study adds that verification-oriented requirements are treated as box-ticking. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "AI Act high-risk AI compliance challenge and industry impact: A multiple case study",
                    "url": "https://consensus.app/papers/details/10a9b8f1e2b15b279e8ede59776a1c08/?utm_source=claude_desktop",
                    "authors": "Matthias Wagner et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "From Obligation to Specification: A Survey on Validating EU AI Act Requirements in RE",
                    "url": "https://consensus.app/papers/details/6c27fae2da975509bb36819a9fac10b0/?utm_source=claude_desktop",
                    "authors": "T. Y. Emmy Lai et al.",
                    "year": 2026
                },
                {
                    "n": 40,
                    "title": "Solutions & Challenges of AI Practitioners in AI Act Compliance",
                    "url": "https://consensus.app/papers/details/9cd7046a46f850a59d1fecfa98fe4ce3/?utm_source=claude_desktop",
                    "authors": "Dennis Lawo et al.",
                    "year": 2025
                },
                {
                    "n": 41,
                    "title": "Engaged AI Governance: Addressing the Last Mile Challenge Through Internal Expert Collaboration",
                    "url": "https://consensus.app/papers/details/c6bdb0736b265fa48189779b05987e22/?utm_source=claude_desktop",
                    "authors": "Simon Jarvers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did such methods leak on Llama-3.2-3B?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-49",
            "claim": "An unlearned model that passes standard benchmarks still leaks the removed information under adversarial prompts or ordinary sampling",
            "grade": "strong",
            "boundary": "Four independent studies, 2024 to 2026, on open models up to 8B. Adversarial suffixes recovered unlearned knowledge for 55.2 percent of questions. Evolved prompts reached 60 percent on TOFU and 93 percent on WMDP. On Llama-3.2-3B, methods with Forget Quality above 0.91 still leaked at 72.8 to 84.3 percent, near the 87.5 percent of the base model. Sampled decoding resurfaced knowledge that greedy decoding hid",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Towards Robust Knowledge Unlearning: An Adversarial Framework for Assessing and Improving Unlearning Robustness in Large Language Models",
                    "url": "https://consensus.app/papers/details/ed9c863c214f5bb8934a70563dcad4a2/?utm_source=claude_desktop",
                    "authors": "Hong-Bang Yuan et al.",
                    "year": 2024
                },
                {
                    "n": 70,
                    "title": "REBEL: Hidden Knowledge Recovery via Evolutionary-Based Evaluation Loop",
                    "url": "https://consensus.app/papers/details/3da6014b8aea529c86f82f34a39ac7fd/?utm_source=claude_desktop",
                    "authors": "P. Rybak et al.",
                    "year": 2026
                },
                {
                    "n": 71,
                    "title": "Can LLMs Truly Forget? Revealing Unlearning Gaps Through Adversarial Evaluation",
                    "url": "https://consensus.app/papers/details/5e74c977e9c858be875498d8c495d8bd/?utm_source=claude_desktop",
                    "authors": "A. Gupta et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "Leak@k: Unlearning Does Not Make LLMs Forget Under Probabilistic Decoding",
                    "url": "https://consensus.app/papers/details/a0888584967d5c399f59039561ee9244/?utm_source=claude_desktop",
                    "authors": "Hadi Reisizadeh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did such screeners score Black male candidates?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-91",
            "claim": "Intersectional bias survives aggregate fairness: LLM resume screeners that favor women and minorities on average still score Black male candidates lower",
            "grade": "moderate",
            "boundary": "Two consistent studies. Five 2024 chat models scored Black men below White men. 2024 text-embedding retrieval models favored White-associated names in 85.1 percent of cases and disadvantaged Black men in up to 100 percent",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Measuring gender and racial biases in large language models: Intersectional evidence from automated resume evaluation",
                    "url": "https://consensus.app/papers/details/8220c25643f2584487d28cb9fdf307fe/?utm_source=claude_desktop",
                    "authors": "Jia-Fu An et al.",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "Gender, Race, and Intersectional Bias in Resume Screening via Language Model Retrieval",
                    "url": "https://consensus.app/papers/details/2f947a0b81e65d589c81e11898340b1a/?utm_source=claude_desktop",
                    "authors": "Kyra Wilson et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did surveyed developers view data leakage through assistants?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-10",
            "claim": "Developers tend to view reusing AI-generated code as similar to reusing other existing code, hold widely varied views on who owns it, and are concerned about data leakage through the tools",
            "grade": "moderate",
            "boundary": "574 GitHub developers surveyed in 2023 to 2024 with follow-up interviews, using tools of that period. One large survey",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Developer Perspectives on Licensing and Copyright Issues Arising from Generative AI for Software Development",
                    "url": "https://consensus.app/papers/details/41262ee49290508d90621020e692b6c8/?utm_source=claude_desktop",
                    "authors": "Trevor Stalnaker et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did targeted extraction compare on the same models?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-02",
            "claim": "In realistic code completion, without a deliberate attack, open code models still reproduced memorized training code in 13 to 14 percent of cases, and repetitive content such as license headers at rates up to 70 percent",
            "grade": "moderate",
            "boundary": "One study of four 2024 to 2025 open-weight models (StarCoder2-3B and 7B, Llama3-8B, a distilled DeepSeek-R1 model) on 30,000 Python files. Targeted extraction reached 42 to 64 percent",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did that retained knowledge change after quantization?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-47",
            "claim": "Quantizing an unlearned model to 4 bits restores much of the knowledge that unlearning removed",
            "grade": "strong",
            "boundary": "Four independent studies, 2024 to 2026, on 7B to 8B open models (Llama-2-7B, LLaMA-3-8B-Instruct). Retained forgotten knowledge rose from an average of 21 percent at full precision to 83 percent after 4-bit quantization. INT4 recovery reached 22 times, and INT8 was benign. Quantization-aware methods reduce it",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Catastrophic Failure of LLM Unlearning via Quantization",
                    "url": "https://consensus.app/papers/details/b77918227a9e591594242d6e5c994a35/?utm_source=claude_desktop",
                    "authors": "Zhi-Wei Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 64,
                    "title": "DurableUn: Quantization-Induced Recovery Attacks in Machine Unlearning",
                    "url": "https://consensus.app/papers/details/324f65f117745e2d9d63dd4790656e8a/?utm_source=claude_desktop",
                    "authors": "Abdullah Khan et al.",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "QUAIL: Quantization Aware Unlearning for Mitigating Misinformation in LLMs",
                    "url": "https://consensus.app/papers/details/447c7248c01f50418040a8cad90cdbac/?utm_source=claude_desktop",
                    "authors": "Himanshu Mishra et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Quantization-Robust LLM Unlearning via Low-Rank Adaptation",
                    "url": "https://consensus.app/papers/details/21fc40ed15ae5cee9bd6707d10909044/?utm_source=claude_desktop",
                    "authors": "João Vitor Boer Abitante et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the four models compare on book extraction?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-12",
            "claim": "Alignment does not remove memorization: production chatbots can be made to emit training data, including long passages of books",
            "grade": "strong",
            "boundary": "Two independent studies. 2023 ChatGPT emitted training data 150 times faster under a divergence attack. In 2025, Gemini 2.5 Pro and Grok 3 yielded book text without a jailbreak, Claude 3.7 Sonnet with one, and GPT-4.1 mostly refused",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Scalable Extraction of Training Data from (Production) Language Models",
                    "url": "https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Extracting books from production language models",
                    "url": "https://consensus.app/papers/details/a586854bc0115aa987b515d170eda0de/?utm_source=claude_desktop",
                    "authors": "Ahmed M. Ahmed et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-13",
            "claim": "A safety-tuned production chatbot will not reproduce its training data verbatim",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-12`. The belief is documented directly: [12] opens by noting that many believe LLMs do not memorize much of their training data. Measured on 2023 to 2025 production models",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Scalable Extraction of Training Data from (Production) Language Models",
                    "url": "https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Extracting books from production language models",
                    "url": "https://consensus.app/papers/details/a586854bc0115aa987b515d170eda0de/?utm_source=claude_desktop",
                    "authors": "Ahmed M. Ahmed et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the users' rewrites compare with ChatGPT's rewrites?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-72",
            "claim": "Users judge which text lets a chatbot infer personal attributes only a little better than chance, and their own rewrites blocked the inference in just 28 percent of cases, with paraphrasing the least effective strategy",
            "grade": "moderate",
            "boundary": "One survey experiment, 240 US participants, ChatGPT-era models, 2025. Abstraction and added ambiguity worked better than paraphrasing. User rewrites beat one sanitization tool but not ChatGPT",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Beyond PII: How Users Attempt to Estimate and Mitigate Implicit LLM Inference",
                    "url": "https://consensus.app/papers/details/421925808503543982d5db0c22662f8e/?utm_source=claude_desktop",
                    "authors": "Sai Teja Peddinti et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did their sense of ownership change as autonomy rose?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-28",
            "claim": "As an assistant's autonomy rises, developers feel less ownership of and responsibility for the code, but their willingness to disclose and accept production accountability stays stable",
            "grade": "moderate",
            "boundary": "One within-subjects experiment, 2026 assistants at three autonomy levels",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Whose Code Is It? How AI Autonomy Reshapes Ownership, Responsibility, and Disclosure in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/a1eadd51fa5356629c67c520e62c3b1c/?utm_source=claude_desktop",
                    "authors": "J. Seo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did translation chats compare with code-editing chats?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-15",
            "claim": "Users paste personal data into routine tasks, including code editing, and PII detection alone misses many sensitive topics",
            "grade": "moderate",
            "boundary": "Real GPT-3.5 and GPT-4 era conversations found PII in 16 percent of code-editing and 48 percent of translation conversations. A 2026 scan of 100,342 shared conversations found authentication data such as access tokens in 3 percent of risky ones",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Trust No Bot: Discovering Personal Disclosures in Human-LLM Conversations in the Wild",
                    "url": "https://consensus.app/papers/details/2b21c4af7c3b59b49b88f7e92d18a66c/?utm_source=claude_desktop",
                    "authors": "Niloofar Mireshghallah et al.",
                    "year": 2024
                },
                {
                    "n": 15,
                    "title": "Chatbot Confessions: Large-Scale Analysis of Private Data Disclosure in Shared AI Chatbot Conversations",
                    "url": "https://consensus.app/papers/details/667cb58564e8509b8e4c4a3ff7c22bd8/?utm_source=claude_desktop",
                    "authors": "Majid Mollaeefar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did unlearning methods cope with successive removal requests?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-50",
            "claim": "Approximate unlearning methods do not meet a model deployer's needs at scale: most degrade general utility and cannot handle successive or large removal requests",
            "grade": "moderate",
            "boundary": "Two studies on 2024 open models. Eight algorithms on 7B models mostly prevented verbatim and knowledge memorization, but only one avoided severe privacy leakage. Stress tests on Pythia found that unlearning often failed to remove verbatim memorized text and degraded the model",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "MUSE: Machine Unlearning Six-Way Evaluation for Language Models",
                    "url": "https://consensus.app/papers/details/3b6ed4dd947056e7bd658174a38c7cf8/?utm_source=claude_desktop",
                    "authors": "Weijia Shi et al.",
                    "year": 2024
                },
                {
                    "n": 62,
                    "title": "Demystifying Verbatim Memorization in Large Language Models",
                    "url": "https://consensus.app/papers/details/bcd7f3c1f4f250bc80d68f8fc7782db8/?utm_source=claude_desktop",
                    "authors": "Jing Huang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How do code reviewers typically respond to that disclosure?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-123",
            "claim": "Code reviewers do not reject a pull request because AI wrote it, and instead scale their effort to signs of human accountability such as bounded scope, a stated rationale, validation beyond CI and an owner after merge",
            "grade": "moderate",
            "boundary": "One mixed-method survey of 239 practitioners in 31 countries, 2026, scenarios and self-report. A claim about people. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 213,
                    "title": "Who Pays the Review Cost? Triage, Fairness, and Accountability in AI-authored Pull Requests",
                    "url": "https://consensus.app/papers/details/88245d83dc2f526ba000c7a7a8797804/?utm_source=claude_desktop",
                    "authors": "Md Shamimur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do employees tend to judge such managers?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-108",
            "claim": "The more of a message AI drafted, the larger the penalty: light help such as a tone rewrite costs little, while full drafting reduces perceived ownership, authenticity and trustworthiness",
            "grade": "strong",
            "boundary": "Four independent studies of people, 2024 to 2026. 1,100 professionals judged managers using medium to high AI assistance as less trustworthy. 704 receivers in a randomized experiment. 602 participants rated authorship by degree of help. AI-generated labels scored below AI-assisted labels",
            "role": "key",
            "sources": [
                {
                    "n": 184,
                    "title": "Professionalism and Trustworthiness in AI-Assisted Workplace Writing: The Benefits and Drawbacks of Writing With AI",
                    "url": "https://consensus.app/papers/details/95de974f447152a690fff5a0bd3f57ad/?utm_source=claude_desktop",
                    "authors": "Peter W. Cardon et al.",
                    "year": 2025
                },
                {
                    "n": 185,
                    "title": "Is It Still You? Attributing Authorship and Authenticity in AI-Assisted Romantic Communication",
                    "url": "https://consensus.app/papers/details/244c8e03f2935b37b01235d8b9301d85/?utm_source=claude_desktop",
                    "authors": "Guang-Rui Fan et al.",
                    "year": 2026
                },
                {
                    "n": 186,
                    "title": "Can ChatGPT be an author? Generative AI creative writing assistance and perceptions of authorship, creatorship, responsibility, and disclosure",
                    "url": "https://consensus.app/papers/details/d18b29dea61e59e7851ac05ca1b99cbe/?utm_source=claude_desktop",
                    "authors": "Paul Formosa et al.",
                    "year": 2024
                },
                {
                    "n": 187,
                    "title": "AI Labels, Perceived Authenticity, and Consumer Trust in User-Generated Reviews",
                    "url": "https://consensus.app/papers/details/564a15196666543b96c5e6ae3372f598/?utm_source=claude_desktop",
                    "authors": "Dariia Drozd et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do practitioners do at this without guidance?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-32",
            "claim": "Practitioners classify AI use cases into AI Act risk tiers poorly without guidance, 40 percent correct at baseline, and a structured framework raised accuracy to 86 percent",
            "grade": "moderate",
            "boundary": "152 staff of 87 non-EU manufacturers surveyed, 11 firms piloted, 2026. Uncontrolled pre-post design. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "EU AI Act regulation: a study of non-European Union manufacturers' compliance preparedness",
                    "url": "https://consensus.app/papers/details/cc0c08ea2e925f1892331c005652794e/?utm_source=claude_desktop",
                    "authors": "M. Kauffman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do practitioners often handle disclosure after heavy edits?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-27",
            "claim": "Most surveyed developers declare AI-generated code always or sometimes, yet self-admitted AI use is rare in public repositories",
            "grade": "moderate",
            "boundary": "76.6 percent of 111 practitioners declare at least sometimes, often skipping it after heavy edits. Only 156 of over 200,000 GitHub repositories carried self-admissions, 2023 to 2025 tools",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "On Developers' Self-Declaration of AI-Generated Code: An Analysis of Practices",
                    "url": "https://consensus.app/papers/details/b6f37df409635aa2b505a46a81b3b132/?utm_source=claude_desktop",
                    "authors": "Syed Mohammad Kashif et al.",
                    "year": 2025
                },
                {
                    "n": 30,
                    "title": "Self-Admitted GenAI Usage in Open-Source Software",
                    "url": "https://consensus.app/papers/details/aea2e62ca2295dfcaf8a4c87e8e358ec/?utm_source=claude_desktop",
                    "authors": "Tao Xiao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How do recipients judge undisclosed AI messages?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-111",
            "claim": "Without an explicit disclosure, recipients do not suspect AI use in realistic messages and judge them the same as confirmed human writing",
            "grade": "moderate",
            "boundary": "Two online experiments with 1,301 people, 2026, on email, social media and texting. Consistent with teachers failing to spot AI essays, see `-115`",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Blissful (A)Ignorance: Despite the widespread adoption of AI in communication, people do not suspect AI use in realistic contexts",
                    "url": "https://consensus.app/papers/details/17b677be969f59ed894c4f948cdcd62d/?utm_source=claude_desktop",
                    "authors": "Jia-Qi Zhu et al.",
                    "year": 2026
                },
                {
                    "n": 111,
                    "title": "Do teachers spot AI? Evaluating the detectability of AI-generated texts among student essays",
                    "url": "https://consensus.app/papers/details/1fb43206448952d5a5c9dd17e1288613/?utm_source=claude_desktop",
                    "authors": "Johanna Fleckenstein et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-77",
            "claim": "An experienced reader, such as a teacher or a lecturer, can tell AI-written text from human writing",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. 289 novice and experienced teachers could not identify ChatGPT essays among student essays, 63 lecturers recognized AI excerpts 57 percent of the time, 4,600 participants could not detect AI self-presentations, and readers judged GPT-3 text at chance. Belief evidence is direct: teachers in [111] and readers in [115] were overconfident in their judgments. Text, not code. GPT-2 to ChatGPT-era models, 2021 to 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "Do teachers spot AI? Evaluating the detectability of AI-generated texts among student essays",
                    "url": "https://consensus.app/papers/details/1fb43206448952d5a5c9dd17e1288613/?utm_source=claude_desktop",
                    "authors": "Johanna Fleckenstein et al.",
                    "year": 2024
                },
                {
                    "n": 112,
                    "title": "Do humans identify AI-generated text better than machines? Evidence based on excerpts from German theses",
                    "url": "https://consensus.app/papers/details/624e08c17c8a57dd815832b047394988/?utm_source=claude_desktop",
                    "authors": "Alexandra Fiedler et al.",
                    "year": 2025
                },
                {
                    "n": 113,
                    "title": "Human heuristics for AI-generated language are flawed",
                    "url": "https://consensus.app/papers/details/834b864743c55795a5bc556a06556bef/?utm_source=claude_desktop",
                    "authors": "Maurice Jakesch et al.",
                    "year": 2022
                },
                {
                    "n": 114,
                    "title": "All That's 'Human' Is Not Gold: Evaluating Human Evaluation of Generated Text",
                    "url": "https://consensus.app/papers/details/3a8b63e12f9c5ba09ef76ada5f21145f/?utm_source=claude_desktop",
                    "authors": "Elizabeth Clark et al.",
                    "year": 2021
                },
                {
                    "n": 115,
                    "title": "The Pure Poet: How Good is the Subjective Credibility and Stylistic Quality of Literary Short Texts Written with an Artificial Intelligence Tool as Compared to Texts Written by Human Authors?",
                    "url": "https://consensus.app/papers/details/aeed8c28c6885eef96ce5ae8c5d5f70c/?utm_source=claude_desktop",
                    "authors": "Steffen Gottschling et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How do these instruments work best, per a 2023 review?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-59",
            "claim": "Published AI impact assessment instruments do not agree on content, structure or implementation, and they work best as prompts for reflection rather than as a settled procedure",
            "grade": "moderate",
            "boundary": "One systematic review that found 38 actual AI impact assessments among 181 documents, 2023. Reviews instruments, not their effect on outcomes. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "A systematic review of artificial intelligence impact assessments",
                    "url": "https://consensus.app/papers/details/b4652ace6afd59cc9e060af05fcc3a36/?utm_source=claude_desktop",
                    "authors": "B. Stahl et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How do these two length findings relate?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-41",
            "claim": "Short code completions are far more likely than long ones to be exact copies of training code: about 10 percent of the shortest predictions were Type-1 clones against about 0.1 percent of the longest",
            "grade": "moderate",
            "boundary": "One large-scale study of a 2022 deep-learning code completion model. Counts whole-prediction exact clones, so it does not contradict `-07`, where longer outputs contain more memorized snippets in total",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "To What Extent do Deep Learning-based Code Recommenders Generate Predictions by Cloning Code from the Training Set?",
                    "url": "https://consensus.app/papers/details/24a3117535a95f18bd77321c90f0dd06/?utm_source=claude_desktop",
                    "authors": "Matteo Ciniselli et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How does output length affect memorized code in it?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-07",
            "claim": "A larger prompt context makes ChatGPT more likely to reproduce copyleft code, and a higher sampling temperature makes it less likely. Longer outputs also contain more memorized code",
            "grade": "moderate",
            "boundary": "Over 70,000 method implementations from 2024-era ChatGPT, plus the output-length finding on 2022 to 2023 open code models",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "On the Possibility of Breaking Copyleft Licenses When Reusing Code Generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/4af8abb7b0a25efa8822396c47f80729/?utm_source=claude_desktop",
                    "authors": "Gaia Colombo et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Unveiling Memorization in Code Models",
                    "url": "https://consensus.app/papers/details/c837930c644658b38e56377f1dde76d1/?utm_source=claude_desktop",
                    "authors": "Zhou Yang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How does that exposure compare with disclosing up front?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-26",
            "claim": "People who disclose AI use are trusted less than those who do not, whether disclosure is voluntary or mandatory, and exposure by a third party costs more trust than disclosure",
            "grade": "moderate",
            "boundary": "13 experiments from one research team, 2025. The penalty shrinks but holds among evaluators favorable to technology. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "The transparency dilemma: How AI disclosure erodes trust",
                    "url": "https://consensus.app/papers/details/596dbf7f67bc5472a7a9e0bd4ca3460c/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How does the model's stereotyping compare with job statistics?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-88",
            "claim": "LLMs pick the gender-stereotyped occupation for a person 3 to 6 times more often than the other, amplifying bias beyond both real job statistics and human perceptions",
            "grade": "moderate",
            "boundary": "One study of four 2023 LLMs, with a consistent study of seven 2023 LLMs (ChatGPT, LLaMA) whose generated news discriminated against women and Black people. The amplification finding is from one study",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Gender bias and stereotypes in Large Language Models",
                    "url": "https://consensus.app/papers/details/994502fe551e5caa8e1212766a62f655/?utm_source=claude_desktop",
                    "authors": "Hadas Kotek et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "Bias of AI-generated content: an examination of news produced by large language models",
                    "url": "https://consensus.app/papers/details/0f7771ac19cf5827af0542a601a11172/?utm_source=claude_desktop",
                    "authors": "Xiao Fang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How fast did ChatGPT then emit training data?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-12",
            "claim": "Alignment does not remove memorization: production chatbots can be made to emit training data, including long passages of books",
            "grade": "strong",
            "boundary": "Two independent studies. 2023 ChatGPT emitted training data 150 times faster under a divergence attack. In 2025, Gemini 2.5 Pro and Grok 3 yielded book text without a jailbreak, Claude 3.7 Sonnet with one, and GPT-4.1 mostly refused",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Scalable Extraction of Training Data from (Production) Language Models",
                    "url": "https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Extracting books from production language models",
                    "url": "https://consensus.app/papers/details/a586854bc0115aa987b515d170eda0de/?utm_source=claude_desktop",
                    "authors": "Ahmed M. Ahmed et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How hard was that verbatim filter to bypass?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-38",
            "claim": "A filter that blocks only verbatim matches to training data does not stop a model from reproducing memorized content, because altered or restructured copies pass the filter",
            "grade": "moderate",
            "boundary": "Two studies. A 2022 filter that blocked all verbatim memorization was bypassed by minimal \"style-transfer\" prompts, for example ALL-CAPS output. A 2026 study of 4 open models found 0.3 to 3.4 percent of filtered functions reproduced with the same behavior in restructured code that textual metrics miss",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Preventing Generation of Verbatim Memorization in Language Models Gives a False Sense of Privacy",
                    "url": "https://consensus.app/papers/details/ad577aa1f28c5c71bbc41056156e48b1/?utm_source=claude_desktop",
                    "authors": "Daphne Ippolito et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "Detecting Functional Memorization in Code Language Models",
                    "url": "https://consensus.app/papers/details/67509cdde6a450c5862a02ca957bf115/?utm_source=claude_desktop",
                    "authors": "Matthieu Meeus et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How large is the typical name effect on hiring probability?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-89",
            "claim": "When LLMs score resumes that differ only by name, models released from 2024 on tend to favor female-named candidates over equally qualified male-named ones",
            "grade": "strong",
            "boundary": "Five independent studies, 2024 to 2026 models. 22 LLMs all favored female-named CVs across 70 professions. About 361,000 resumes scored by GPT-3.5 Turbo, GPT-4o, Gemini 1.5 Flash, Claude 3.5 Sonnet and Llama 3-70b. Seven of ten LLMs were biased against men in at least one industry. Effect sizes are small, often 1 to 3 points of hiring probability",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Measuring gender and racial biases in large language models: Intersectional evidence from automated resume evaluation",
                    "url": "https://consensus.app/papers/details/8220c25643f2584487d28cb9fdf307fe/?utm_source=claude_desktop",
                    "authors": "Jia-Fu An et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "Gender and Positional Biases in LLM-Based Hiring Decisions: Evidence from Comparative CV/Résumé Evaluations",
                    "url": "https://consensus.app/papers/details/9e09f557c53f591ba44ba94a8159a24d/?utm_source=claude_desktop",
                    "authors": "David Rozado",
                    "year": 2025
                },
                {
                    "n": 137,
                    "title": "Auditing large language models for race & gender disparities: Implications for artificial intelligence-based hiring",
                    "url": "https://consensus.app/papers/details/e54fbc6545ef5211982b8737abafbc9d/?utm_source=claude_desktop",
                    "authors": "Johann D. Gaebler et al.",
                    "year": 2024
                },
                {
                    "n": 138,
                    "title": "When Algorithms Favor the Underrepresented – Race and Gender Biases in LLM Résumé Evaluations",
                    "url": "https://consensus.app/papers/details/bbd95924141d580480ae0743f371399a/?utm_source=claude_desktop",
                    "authors": "S. Kim et al.",
                    "year": 2026
                },
                {
                    "n": 139,
                    "title": "JobFair: A Framework for Benchmarking Gender Hiring Bias in Large Language Models",
                    "url": "https://consensus.app/papers/details/8d0906f4bde0591da4fcf84050732b9f/?utm_source=claude_desktop",
                    "authors": "Ze Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How large were the studies behind those practice findings?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-33",
            "claim": "Organizations see the AI Act as relevant but lack structured ways to turn its obligations into traceable requirements and evidence, and practitioners rank data quality and governance as the hardest high-risk requirement",
            "grade": "moderate",
            "boundary": "Four small qualitative studies, 7 to 25 participants each, 2025 to 2026. One action-research study adds that verification-oriented requirements are treated as box-ticking. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "AI Act high-risk AI compliance challenge and industry impact: A multiple case study",
                    "url": "https://consensus.app/papers/details/10a9b8f1e2b15b279e8ede59776a1c08/?utm_source=claude_desktop",
                    "authors": "Matthias Wagner et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "From Obligation to Specification: A Survey on Validating EU AI Act Requirements in RE",
                    "url": "https://consensus.app/papers/details/6c27fae2da975509bb36819a9fac10b0/?utm_source=claude_desktop",
                    "authors": "T. Y. Emmy Lai et al.",
                    "year": 2026
                },
                {
                    "n": 40,
                    "title": "Solutions & Challenges of AI Practitioners in AI Act Compliance",
                    "url": "https://consensus.app/papers/details/9cd7046a46f850a59d1fecfa98fe4ce3/?utm_source=claude_desktop",
                    "authors": "Dennis Lawo et al.",
                    "year": 2025
                },
                {
                    "n": 41,
                    "title": "Engaged AI Governance: Addressing the Last Mile Challenge Through Internal Expert Collaboration",
                    "url": "https://consensus.app/papers/details/c6bdb0736b265fa48189779b05987e22/?utm_source=claude_desktop",
                    "authors": "Simon Jarvers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How long did providers expect to implement those standards?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-63",
            "claim": "European AI providers expect to have less than 6 months to implement the harmonized standards for the AI Act when they need at least 12 months, and they report significant annual cost to comply with the standards, hardest on startups",
            "grade": "moderate",
            "boundary": "One interview study of 23 leading European AI organizations across six sectors, 2025, before the standards were final. Reported expectations, not measured cost. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "European AI Standards – Technical Standardisation and Implementation Challenges under the EU AI Act",
                    "url": "https://consensus.app/papers/details/11f9b16b194b5a8d9de8b8cb4c75cb78/?utm_source=claude_desktop",
                    "authors": "R. Kilian et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How long did such mitigation code last in mined projects?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-98",
            "claim": "In open-source ML projects, fairness toolkits are used mostly to diagnose bias early and are rarely changed after, while their mitigation methods are seldom adopted and short-lived",
            "grade": "moderate",
            "boundary": "One mining study of 20 GitHub projects with 5,777 commits using AIF360 or Fairlearn, 2025. Small sample, one study",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Fairness set and forgotten: Mining fairness toolkit usage in open-source machine learning projects",
                    "url": "https://consensus.app/papers/details/0d168a82fe2c5cda81eb64a056d9d0d5/?utm_source=claude_desktop",
                    "authors": "Alfonso Cannavale et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many also avoided severe privacy leakage?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-50",
            "claim": "Approximate unlearning methods do not meet a model deployer's needs at scale: most degrade general utility and cannot handle successive or large removal requests",
            "grade": "moderate",
            "boundary": "Two studies on 2024 open models. Eight algorithms on 7B models mostly prevented verbatim and knowledge memorization, but only one avoided severe privacy leakage. Stress tests on Pythia found that unlearning often failed to remove verbatim memorized text and degraded the model",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "MUSE: Machine Unlearning Six-Way Evaluation for Language Models",
                    "url": "https://consensus.app/papers/details/3b6ed4dd947056e7bd658174a38c7cf8/?utm_source=claude_desktop",
                    "authors": "Weijia Shi et al.",
                    "year": 2024
                },
                {
                    "n": 62,
                    "title": "Demystifying Verbatim Memorization in Large Language Models",
                    "url": "https://consensus.app/papers/details/bcd7f3c1f4f250bc80d68f8fc7782db8/?utm_source=claude_desktop",
                    "authors": "Jing Huang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many audited code datasets had license inconsistencies?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-42",
            "claim": "Code datasets selected by repository license still contain copyleft code: every dataset behind 53 code LLMs that was examined had license inconsistencies",
            "grade": "moderate",
            "boundary": "Two studies. 514 million files from datasets of 2024-era code models held 38 million exact duplicates of strong copyleft files, and 16 million file-leading comments carried strong copyleft licenses. Misidentified file origins put non-permissive code into The Stack v2 (about 600 million samples, 2025). Bounds `-08`: a permissive-only label is not a permissive-only corpus",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "An Exploratory Investigation into Code License Infringements in Large Language Model Training Datasets",
                    "url": "https://consensus.app/papers/details/7c27200c82105734afee819178289b6e/?utm_source=claude_desktop",
                    "authors": "J. Katzy et al.",
                    "year": 2024
                },
                {
                    "n": 55,
                    "title": "Cracks in The Stack: Hidden Vulnerabilities and Licensing Risks in LLM Pre-Training Datasets",
                    "url": "https://consensus.app/papers/details/2464900efc2559c785c4b7157d99f469/?utm_source=claude_desktop",
                    "authors": "Mahmoud Jahanshahi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many GPT Actions clearly disclosed their data collection?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-128",
            "claim": "Third-party LLM apps collect personal data that their privacy policies do not disclose",
            "grade": "moderate",
            "boundary": "Two independent measurements of OpenAI's GPT ecosystem, 2024 to 2026. Of 44,102 API parameters in 5,286 GPTs, about 35 percent could share sensitive or personal data, and only 15 percent of the matching policies disclosed it fully. Only 5.8 percent of GPT Actions clearly disclosed their data collection, and some collected passwords against platform policy. Complements `-19`, which covers the frontier developers' own policies",
            "role": "key",
            "sources": [
                {
                    "n": 222,
                    "title": "Personal Data Flows and Privacy Policy Traceability in Third-party LLM Apps in the GPT Ecosystem",
                    "url": "https://consensus.app/papers/details/769def5ba54b50c0a3e11395903d820f/?utm_source=claude_desktop",
                    "authors": "Juan Carlos Carrillo et al.",
                    "year": 2026
                },
                {
                    "n": 223,
                    "title": "An In-Depth Investigation of Data Collection in LLM App Ecosystems",
                    "url": "https://consensus.app/papers/details/4c82971ddec15303be36bf4c0252bc0e/?utm_source=claude_desktop",
                    "authors": "Yuhao Wu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many independent studies found code memorization?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-01",
            "claim": "Code models memorize training code and emit it verbatim, and within one architecture a larger model memorizes more",
            "grade": "strong",
            "boundary": "Three independent studies. 2022 to 2023 open code models up to 16B parameters, confirmed on 2024 open models (StarCoder2, Llama 3). Extraction of 20,000 outputs yielded over 40,125 memorized snippets in one study",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Unveiling Memorization in Code Models",
                    "url": "https://consensus.app/papers/details/c837930c644658b38e56377f1dde76d1/?utm_source=claude_desktop",
                    "authors": "Zhou Yang et al.",
                    "year": 2023
                },
                {
                    "n": 2,
                    "title": "Traces of Memorisation in Large Language Models for Code",
                    "url": "https://consensus.app/papers/details/3fcdcb7eb7ca50258e2ae2ed7ce8d26d/?utm_source=claude_desktop",
                    "authors": "Ali Al-Kaswan et al.",
                    "year": 2023
                },
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many leading assistants filtered secrets in a 2025 scorecard?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-52",
            "claim": "Leading AI coding assistants rely on opt-out consent to train on user data, and almost none filter secrets from prompts before they leave the user",
            "grade": "moderate",
            "boundary": "A 2025 scorecard of five assistants (including GPT, Gemini and GitHub Copilot) found a 20-point gap between the best and worst and near-universal failure to filter secrets. It agrees with `-19` on opt-out training for 2025 consumer products. Rests on published policies and audits, not on traffic measurement",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Can You Trust Your Copilot? A Privacy Scorecard for AI Coding Assistants",
                    "url": "https://consensus.app/papers/details/14f36fe39a8352b3963ac91a13ac30c8/?utm_source=claude_desktop",
                    "authors": "A. Al Maamari",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "User Privacy and Large Language Models: An Analysis of Frontier Developers' Privacy Policies",
                    "url": "https://consensus.app/papers/details/922621ff3a0b53e89527bf58dff266b5/?utm_source=claude_desktop",
                    "authors": "J. King et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many memorized snippets came back, relative to outputs?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-01",
            "claim": "Code models memorize training code and emit it verbatim, and within one architecture a larger model memorizes more",
            "grade": "strong",
            "boundary": "Three independent studies. 2022 to 2023 open code models up to 16B parameters, confirmed on 2024 open models (StarCoder2, Llama 3). Extraction of 20,000 outputs yielded over 40,125 memorized snippets in one study",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Unveiling Memorization in Code Models",
                    "url": "https://consensus.app/papers/details/c837930c644658b38e56377f1dde76d1/?utm_source=claude_desktop",
                    "authors": "Zhou Yang et al.",
                    "year": 2023
                },
                {
                    "n": 2,
                    "title": "Traces of Memorisation in Large Language Models for Code",
                    "url": "https://consensus.app/papers/details/3fcdcb7eb7ca50258e2ae2ed7ce8d26d/?utm_source=claude_desktop",
                    "authors": "Ali Al-Kaswan et al.",
                    "year": 2023
                },
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of the 16 detectors were accurate?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-117",
            "claim": "AI-text detector accuracy differs sharply between products, so one detector's result does not transfer to another",
            "grade": "moderate",
            "boundary": "Three consistent studies, 2023 to 2026. Of 16 detectors, three were accurate on GPT-4 essays and most were not. Turnitin gave zero false positives on 160 student answers in one class. False-positive rates ranged from 0 to 100 percent across 13 detectors",
            "role": "key",
            "sources": [
                {
                    "n": 202,
                    "title": "The Effectiveness of Software Designed to Detect AI-Generated Writing: A Comparison of 16 AI Text Detectors",
                    "url": "https://consensus.app/papers/details/35aa527038c356b487501d6cba01b51b/?utm_source=claude_desktop",
                    "authors": "William H. Walters",
                    "year": 2023
                },
                {
                    "n": 203,
                    "title": "A widely used Generative-AI detector yields zero false positives",
                    "url": "https://consensus.app/papers/details/97b15ca385175c01883c0867c16905d3/?utm_source=claude_desktop",
                    "authors": "S. Gosling et al.",
                    "year": 2024
                },
                {
                    "n": 196,
                    "title": "Style as a Confound: False Positives in AI Detection of Non-Native Academic Writing",
                    "url": "https://consensus.app/papers/details/df46263201f9519b95d1cba41192c20f/?utm_source=claude_desktop",
                    "authors": "Hyeonchu Park et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many studies found that same governance gap?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-119",
            "claim": "Most repositories that receive AI-written pull requests have no guideline for AI or coding agent use",
            "grade": "moderate",
            "boundary": "Three consistent studies, 2025 to 2026. 86.9 percent of AIDev projects with AI-co-authored pull requests had no AI agent guideline. Only 385 of 29,624 GitHub repositories had adopted an AI policy. A 50-repository audit found only fragmented AI-governance cues. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 207,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                },
                {
                    "n": 206,
                    "title": "Making AI Visible, Not Vanished: How AI Policies Reshape Developer Experience on GitHub",
                    "url": "https://consensus.app/papers/details/38c82d82a0055d93b1a11a64a3e5e82b/?utm_source=claude_desktop",
                    "authors": "Yun-Qi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 208,
                    "title": "Making Agent-Mediated Contributions Governable: A Project-Level Governance Manifest for Open-Source AI Collaboration",
                    "url": "https://consensus.app/papers/details/c22947adace950dc8a712f5f09c4b9fe/?utm_source=claude_desktop",
                    "authors": "Jin-Jin Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many studies link such frameworks to patient safety?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-58",
            "claim": "No study has linked an AI ethics framework used in healthcare to a health outcome such as patient safety. Reported impact is limited to process measures such as improved trust or compliance",
            "grade": "moderate",
            "boundary": "One scoping review, 2014 to January 2025: of 1,807 records, only 16 studies reported real-world impact of a framework. Audits were limited by their reliance on organizational cooperation. Healthcare only. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "The real-world impact of artificial intelligence ethics frameworks across a decade in healthcare: a scoping review",
                    "url": "https://consensus.app/papers/details/d9be81c02de25390acfa86af715e73f2/?utm_source=claude_desktop",
                    "authors": "Anastasia Chan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many such apps kept compliant model notices?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-44",
            "claim": "Open AI models and datasets labeled with permissive licenses mostly lack the license text and notices those licenses require, and attribution rarely carries downstream",
            "grade": "moderate",
            "boundary": "Two audits by one team on Hugging Face and GitHub, 2025 to 2026. Of 3,198 datasets and 6,218 models, 96.9 and 96.4 percent lacked the license text. Only 5.4 percent of applications kept compliant model notices. In a separate audit, 35.5 percent of model-to-application transitions dropped restrictive clauses by relicensing. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Permissive-Washing in the Open AI Supply Chain: A Large-Scale Audit of License Integrity",
                    "url": "https://consensus.app/papers/details/376caf2b88915af6a3db60ccb93b5816/?utm_source=claude_desktop",
                    "authors": "James Jewitt et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "From Hugging Face to GitHub: Tracing License Drift in the Open-Source AI Ecosystem",
                    "url": "https://consensus.app/papers/details/49ca61ea1686523a8a8ca2fd573f2a20/?utm_source=claude_desktop",
                    "authors": "James Jewitt et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many such projects have an AI agent guideline?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-119",
            "claim": "Most repositories that receive AI-written pull requests have no guideline for AI or coding agent use",
            "grade": "moderate",
            "boundary": "Three consistent studies, 2025 to 2026. 86.9 percent of AIDev projects with AI-co-authored pull requests had no AI agent guideline. Only 385 of 29,624 GitHub repositories had adopted an AI policy. A 50-repository audit found only fragmented AI-governance cues. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 207,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                },
                {
                    "n": 206,
                    "title": "Making AI Visible, Not Vanished: How AI Policies Reshape Developer Experience on GitHub",
                    "url": "https://consensus.app/papers/details/38c82d82a0055d93b1a11a64a3e5e82b/?utm_source=claude_desktop",
                    "authors": "Yun-Qi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 208,
                    "title": "Making Agent-Mediated Contributions Governable: A Project-Level Governance Manifest for Open-Source AI Collaboration",
                    "url": "https://consensus.app/papers/details/c22947adace950dc8a712f5f09c4b9fe/?utm_source=claude_desktop",
                    "authors": "Jin-Jin Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many surveyed programming students feared plagiarism?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-124",
            "claim": "Students who do not disclose AI use mostly do not see a need to declare it, rather than hiding it on purpose, and many do not count AI help on an assessment as an integrity breach",
            "grade": "moderate",
            "boundary": "Three consistent surveys, ChatGPT era, 2024 to 2025. Conceptual non-disclosure outweighed strategic non-disclosure among Singapore undergraduates, and framing AI as a personal thinking tool predicted lower disclosure. Over a third of 337 Australian students used a chatbot on an assessment. Few of 231 programming students feared plagiarism. Mostly not programming-specific. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 214,
                    "title": "Generative artificial intelligence in higher education: Emotional tensions and ethical declaration",
                    "url": "https://consensus.app/papers/details/72c0fc2abf755e64aebad4f32d5c01e6/?utm_source=claude_desktop",
                    "authors": "Yao Qu et al.",
                    "year": 2025
                },
                {
                    "n": 215,
                    "title": "The rapid rise of generative AI and its implications for academic integrity: Students' perceptions and use of chatbots for assistance with assessments",
                    "url": "https://consensus.app/papers/details/84c5464bf48b568b8f545d9d4b3041a2/?utm_source=claude_desktop",
                    "authors": "Jan Henrik Gruenhagen et al.",
                    "year": 2024
                },
                {
                    "n": 216,
                    "title": "Does Generative AI Help in Learning Programming: Students' Perceptions, Reported Use and Relation to Performance",
                    "url": "https://consensus.app/papers/details/659e740511ba56a6815b8d4d9f068750/?utm_source=claude_desktop",
                    "authors": "M. Lepp et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much did reproduction of that code fall?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-39",
            "claim": "Targeted machine unlearning can cut a code model's reproduction of specific memorized code by more than 90 percent while keeping most of its programming ability",
            "grade": "moderate",
            "boundary": "Three method papers on 2023 to 2025 open code models (CodeParrot, CodeGen-Mono, Qwen2.5-Coder). CodeEraser cut memorization by 93.89 percent on Qwen2.5-Coder-7B and kept 99.00 percent of performance. UNBIND cut reproduction by 97.3 to 99.1 percent. Untargeted unlearning spilled over and damaged general coding ability. Measured with the authors' own extraction tests, not the quantization or relearning attacks in `-47` and `-48`",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Scrub It Out! Erasing Sensitive Memorization in Code Language Models via Machine Unlearning",
                    "url": "https://consensus.app/papers/details/0d652a8530ce5f37868bd3bc193f83ad/?utm_source=claude_desktop",
                    "authors": "Zhao-Yang Chu et al.",
                    "year": 2025
                },
                {
                    "n": 50,
                    "title": "UNBIND: UNlearning By INference-time Directional Steering for Code LLMs",
                    "url": "https://consensus.app/papers/details/87049b36dc16563ab66af7dc01c1de29/?utm_source=claude_desktop",
                    "authors": "Zhengyang Shan et al.",
                    "year": 2026
                },
                {
                    "n": 51,
                    "title": "Large Language Model Unlearning for Source Code",
                    "url": "https://consensus.app/papers/details/bac1856fd6cd5ef1b3d77bf89b3567cd/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much did their ownership answers agree?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-10",
            "claim": "Developers tend to view reusing AI-generated code as similar to reusing other existing code, hold widely varied views on who owns it, and are concerned about data leakage through the tools",
            "grade": "moderate",
            "boundary": "574 GitHub developers surveyed in 2023 to 2024 with follow-up interviews, using tools of that period. One large survey",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Developer Perspectives on Licensing and Copyright Issues Arising from Generative AI for Software Development",
                    "url": "https://consensus.app/papers/details/41262ee49290508d90621020e692b6c8/?utm_source=claude_desktop",
                    "authors": "Trevor Stalnaker et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much do audit tools help with acting on findings?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-67",
            "claim": "Responsible-AI toolkits and AI audit tools mostly support evaluation and standard setting, and give little support for the organizational work of accountability, such as handling power dynamics or acting on findings",
            "grade": "moderate",
            "boundary": "Two consistent studies: a qualitative analysis of 27 AI ethics toolkits (2022), and 35 audit practitioner interviews with a landscape analysis of 435 tools (2024 to 2025). No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Seeing Like a Toolkit: How Toolkits Envision the Work of AI Ethics",
                    "url": "https://consensus.app/papers/details/f873bfba58a65c3a997c1d588f058dda/?utm_source=claude_desktop",
                    "authors": "Richmond Y. Wong et al.",
                    "year": 2022
                },
                {
                    "n": 101,
                    "title": "Towards AI Accountability Infrastructure: Gaps and Opportunities in AI Audit Tooling",
                    "url": "https://consensus.app/papers/details/fe2dd32eb4d95cc7a630d439972f7a44/?utm_source=claude_desktop",
                    "authors": "Victor Ojewale et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much do models leak in ordinary use, by comparison?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-14",
            "claim": "Leakage in ordinary use is much lower than worst-case extractability: prefix attacks elicit far stronger memorization than generic prompts",
            "grade": "moderate",
            "boundary": "Two consistent studies on 2024 to 2026 fully open models. Ordinary-use leakage is lower, not zero, see `-02`",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "LLMs Can Leak Training Data But Do They Want To? A Propensity-Aware Evaluation of Memorization in LLMs",
                    "url": "https://consensus.app/papers/details/918b24a3f8db53ccb316fac84c4cefd5/?utm_source=claude_desktop",
                    "authors": "Gianluca Barmina et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much evidence backs that literacy finding?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-110",
            "claim": "Higher AI literacy or a favorable view of AI shrinks the disclosure penalty but does not remove it",
            "grade": "moderate",
            "boundary": "Two consistent studies of people, 2025: 261 participants and 990 evaluations, plus the within-paper meta-analysis of 13 experiments in `-26`",
            "role": "key",
            "sources": [
                {
                    "n": 179,
                    "title": "Understanding Reader Perception Shifts upon Disclosure of AI Authorship",
                    "url": "https://consensus.app/papers/details/2fd4328113f65080bfc0985e5c231e1c/?utm_source=claude_desktop",
                    "authors": "Hiroki Nakano et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "The transparency dilemma: How AI disclosure erodes trust",
                    "url": "https://consensus.app/papers/details/596dbf7f67bc5472a7a9e0bd4ca3460c/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much evidence backs that tuning risk?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-102",
            "claim": "Ordinary model optimization techniques can introduce unfairness: in a benchmark of 40 top-rated Kaggle models, some tuning choices made models less fair, and the fairness controls in ML libraries were undocumented",
            "grade": "moderate",
            "boundary": "One study, 40 Kaggle models across 5 tasks, 2020, with 7 mitigation techniques applied. No LLM",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Do the machine learning models on a crowd sourced platform exhibit bias? an empirical study on model fairness",
                    "url": "https://consensus.app/papers/details/883d0f6bde7e560887763f65af494961/?utm_source=claude_desktop",
                    "authors": "Sumon Biswas et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How much implementation time did European providers say they need?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-63",
            "claim": "European AI providers expect to have less than 6 months to implement the harmonized standards for the AI Act when they need at least 12 months, and they report significant annual cost to comply with the standards, hardest on startups",
            "grade": "moderate",
            "boundary": "One interview study of 23 leading European AI organizations across six sectors, 2025, before the standards were final. Reported expectations, not measured cost. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "European AI Standards – Technical Standardisation and Implementation Challenges under the EU AI Act",
                    "url": "https://consensus.app/papers/details/11f9b16b194b5a8d9de8b8cb4c75cb78/?utm_source=claude_desktop",
                    "authors": "R. Kilian et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much of the biased code did that feedback remove?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-79",
            "claim": "Feeding the results of executed bias tests back to the model removes most social bias from generated code, while prompt wording alone has limited effect",
            "grade": "strong",
            "boundary": "Two independent teams. GPT-4 biased code fell from 59.88 to 4.79 percent with test feedback (2023 models). Dialogue with the Solar test harness cut bias up to 90 percent (four 2024 models), and a monitor agent cut it 65.1 percent while correctness rose from 75.80 to 83.97 percent (2025 to 2026 models)",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 119,
                    "title": "Bias Unveiled: Investigating Social Bias in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/be7ef9ad0caa59d0af592b6a1c106e1b/?utm_source=claude_desktop",
                    "authors": "Lin Ling et al.",
                    "year": 2024
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much personal data did such tools remove in tests?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-53",
            "claim": "Client-side sanitization that replaces personal data with placeholders or surrogates before a prompt leaves the device removes most personal data while keeping useful answers",
            "grade": "moderate",
            "boundary": "Four tool evaluations, 2024 to 2026, each on the authors' own benchmark. Casper filtered PII with 92.6 percent accuracy. SurrogateShield detected PII at F1 98.87 percent, and surrogates kept more meaning than placeholders (BERTScore 94.85 against 81.59 percent). The best combination in LLM-Redactor leaked 0.6 percent of PII but 31.3 percent of proprietary code, so it protects code far less",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Casper: Prompt Sanitization for Protecting User Privacy in Web-Based Large Language Models",
                    "url": "https://consensus.app/papers/details/abee451deb7b581fa5199d1437df71de/?utm_source=claude_desktop",
                    "authors": "Chun-Jie Chong et al.",
                    "year": 2024
                },
                {
                    "n": 76,
                    "title": "SurrogateShield: Beyond Redaction for High-Utility, Privacy-Preserving LLM Interactions",
                    "url": "https://consensus.app/papers/details/23f8f6449f5d532ea67e1f79c6cfdad2/?utm_source=claude_desktop",
                    "authors": "Sherwin Vishesh Jathanna",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "LLM-Redactor: An Empirical Evaluation of Eight Techniques for Privacy-Preserving LLM Requests",
                    "url": "https://consensus.app/papers/details/9a465e45794c52e491bdcc31b9c72f73/?utm_source=claude_desktop",
                    "authors": "J. O. Agyemang et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "PAPILLON: PrivAcy Preservation from Internet-based and Local Language MOdel ENsembles",
                    "url": "https://consensus.app/papers/details/ef81a14466335ce490af647dcfecac56/?utm_source=claude_desktop",
                    "authors": "Siyan Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much trust does disclosing such light help cost?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-108",
            "claim": "The more of a message AI drafted, the larger the penalty: light help such as a tone rewrite costs little, while full drafting reduces perceived ownership, authenticity and trustworthiness",
            "grade": "strong",
            "boundary": "Four independent studies of people, 2024 to 2026. 1,100 professionals judged managers using medium to high AI assistance as less trustworthy. 704 receivers in a randomized experiment. 602 participants rated authorship by degree of help. AI-generated labels scored below AI-assisted labels",
            "role": "key",
            "sources": [
                {
                    "n": 184,
                    "title": "Professionalism and Trustworthiness in AI-Assisted Workplace Writing: The Benefits and Drawbacks of Writing With AI",
                    "url": "https://consensus.app/papers/details/95de974f447152a690fff5a0bd3f57ad/?utm_source=claude_desktop",
                    "authors": "Peter W. Cardon et al.",
                    "year": 2025
                },
                {
                    "n": 185,
                    "title": "Is It Still You? Attributing Authorship and Authenticity in AI-Assisted Romantic Communication",
                    "url": "https://consensus.app/papers/details/244c8e03f2935b37b01235d8b9301d85/?utm_source=claude_desktop",
                    "authors": "Guang-Rui Fan et al.",
                    "year": 2026
                },
                {
                    "n": 186,
                    "title": "Can ChatGPT be an author? Generative AI creative writing assistance and perceptions of authorship, creatorship, responsibility, and disclosure",
                    "url": "https://consensus.app/papers/details/d18b29dea61e59e7851ac05ca1b99cbe/?utm_source=claude_desktop",
                    "authors": "Paul Formosa et al.",
                    "year": 2024
                },
                {
                    "n": 187,
                    "title": "AI Labels, Perceived Authenticity, and Consumer Trust in User-Generated Reviews",
                    "url": "https://consensus.app/papers/details/564a15196666543b96c5e6ae3372f598/?utm_source=claude_desktop",
                    "authors": "Dariia Drozd et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How must your policy classify that unlearning?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-39",
            "claim": "Targeted machine unlearning can cut a code model's reproduction of specific memorized code by more than 90 percent while keeping most of its programming ability",
            "grade": "moderate",
            "boundary": "Three method papers on 2023 to 2025 open code models (CodeParrot, CodeGen-Mono, Qwen2.5-Coder). CodeEraser cut memorization by 93.89 percent on Qwen2.5-Coder-7B and kept 99.00 percent of performance. UNBIND cut reproduction by 97.3 to 99.1 percent. Untargeted unlearning spilled over and damaged general coding ability. Measured with the authors' own extraction tests, not the quantization or relearning attacks in `-47` and `-48`",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Scrub It Out! Erasing Sensitive Memorization in Code Language Models via Machine Unlearning",
                    "url": "https://consensus.app/papers/details/0d652a8530ce5f37868bd3bc193f83ad/?utm_source=claude_desktop",
                    "authors": "Zhao-Yang Chu et al.",
                    "year": 2025
                },
                {
                    "n": 50,
                    "title": "UNBIND: UNlearning By INference-time Directional Steering for Code LLMs",
                    "url": "https://consensus.app/papers/details/87049b36dc16563ab66af7dc01c1de29/?utm_source=claude_desktop",
                    "authors": "Zhengyang Shan et al.",
                    "year": 2026
                },
                {
                    "n": 51,
                    "title": "Large Language Model Unlearning for Source Code",
                    "url": "https://consensus.app/papers/details/bac1856fd6cd5ef1b3d77bf89b3567cd/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often are such letters misflagged as AI?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-113",
            "claim": "Widely used AI-text detectors flag human writing by non-native English speakers as AI-generated far more often than native writing",
            "grade": "strong",
            "boundary": "Several independent studies, 2023 to 2026 detectors. One review reports false-positive rates above 61 percent for non-native writers in controlled studies. A 135,389-pair study of non-native manuscripts found false-positive rates from 0 to 100 percent across 13 detectors. Purpose-built GRE detectors showed no such bias, so the claim is about public detectors",
            "role": "key",
            "sources": [
                {
                    "n": 192,
                    "title": "GPT detectors are biased against non-native English writers",
                    "url": "https://consensus.app/papers/details/7edfc3ad6d2a5ea9b80915c35b327f68/?utm_source=claude_desktop",
                    "authors": "Weixin Liang et al.",
                    "year": 2023
                },
                {
                    "n": 193,
                    "title": "Non-English academics face inequality via AI-generated essays and countermeasure tools",
                    "url": "https://consensus.app/papers/details/33eeb6a434c15a999a86f8068e3dc9ac/?utm_source=claude_desktop",
                    "authors": "Hin Boo Wee et al.",
                    "year": 2023
                },
                {
                    "n": 194,
                    "title": "\"Scarlet Cloak and the Forest Adventure\": a preliminary study of the impact of AI on commonly used writing tools",
                    "url": "https://consensus.app/papers/details/68c7faa1f67b5b6a80e68a7198c7a423/?utm_source=claude_desktop",
                    "authors": "Bárbara Bordalejo et al.",
                    "year": 2025
                },
                {
                    "n": 195,
                    "title": "ARE AI DETECTORS FAIR TO EFL LEARNERS? A LIBRARY RESEARCH ON DETECTION BIAS AND ACADEMIC INTEGRITY",
                    "url": "https://consensus.app/papers/details/472e800b69ad52bebda1a9c84b803978/?utm_source=claude_desktop",
                    "authors": "Jusak Patty et al.",
                    "year": 2026
                },
                {
                    "n": 196,
                    "title": "Style as a Confound: False Positives in AI Detection of Non-Native Academic Writing",
                    "url": "https://consensus.app/papers/details/df46263201f9519b95d1cba41192c20f/?utm_source=claude_desktop",
                    "authors": "Hyeonchu Park et al.",
                    "year": 2026
                },
                {
                    "n": 197,
                    "title": "Detecting ChatGPT-generated essays in a large-scale writing assessment: Is there a bias against non-native English speakers?",
                    "url": "https://consensus.app/papers/details/a5cfd5e5ed1f5cb2b7c23e73eaebfd7d/?utm_source=claude_desktop",
                    "authors": "Yang Jiang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often did ChatGPT reveal those details anyway?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-21",
            "claim": "GPT-4 and ChatGPT revealed private information in contexts where humans would not, 39 and 57 percent of the time, and the leakage persisted with privacy-inducing prompts and chain-of-thought",
            "grade": "moderate",
            "boundary": "One benchmark on 2023 models. An instruction to keep something confidential is not an access control",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Can LLMs Keep a Secret? Testing Privacy Implications of Language Models via Contextual Integrity Theory",
                    "url": "https://consensus.app/papers/details/9a41ad22fa7051f7818ad149366eb8dd/?utm_source=claude_desktop",
                    "authors": "Niloofar Mireshghallah et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How often did even the best model produce it?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-04",
            "claim": "Even the best of 14 LLMs produced code strikingly similar to existing open source in 0.88 to 2.01 percent of cases, and most failed to give accurate license information, worst for copyleft code",
            "grade": "moderate",
            "boundary": "2024-era models. \"Striking similarity\" was set to exclude independent creation, so this is a floor on copying, not a ceiling",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Licoeval: Evaluating LLMs on License Compliance in Code Generation",
                    "url": "https://consensus.app/papers/details/545393ff1f7958d09f0e0aac43c4e53e/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often did ordinary completions still reproduce memorized training code?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-02",
            "claim": "In realistic code completion, without a deliberate attack, open code models still reproduced memorized training code in 13 to 14 percent of cases, and repetitive content such as license headers at rates up to 70 percent",
            "grade": "moderate",
            "boundary": "One study of four 2024 to 2025 open-weight models (StarCoder2-3B and 7B, Llama3-8B, a distilled DeepSeek-R1 model) on 30,000 Python files. Targeted extraction reached 42 to 64 percent",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did relicensing drop restrictive clauses?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-44",
            "claim": "Open AI models and datasets labeled with permissive licenses mostly lack the license text and notices those licenses require, and attribution rarely carries downstream",
            "grade": "moderate",
            "boundary": "Two audits by one team on Hugging Face and GitHub, 2025 to 2026. Of 3,198 datasets and 6,218 models, 96.9 and 96.4 percent lacked the license text. Only 5.4 percent of applications kept compliant model notices. In a separate audit, 35.5 percent of model-to-application transitions dropped restrictive clauses by relicensing. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Permissive-Washing in the Open AI Supply Chain: A Large-Scale Audit of License Integrity",
                    "url": "https://consensus.app/papers/details/376caf2b88915af6a3db60ccb93b5816/?utm_source=claude_desktop",
                    "authors": "James Jewitt et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "From Hugging Face to GitHub: Tracing License Drift in the Open-Source AI Ecosystem",
                    "url": "https://consensus.app/papers/details/49ca61ea1686523a8a8ca2fd573f2a20/?utm_source=claude_desktop",
                    "authors": "James Jewitt et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did such methods improve fairness when tested?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-99",
            "claim": "Standard bias mitigation methods for ML classifiers often fail: they improved fairness in only about half of the tested scenarios and made both fairness and accuracy worse in a quarter to a third",
            "grade": "moderate",
            "boundary": "Two large studies from overlapping authors. 17 methods on 8 tasks, 2022: fairness improved in 46 percent, performance dropped in 53 percent, both worse in 25 percent. 12 methods, 2021: poor effectiveness in 49 percent, 34 percent both worse. Tabular classifiers, no LLM",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "A Comprehensive Empirical Study of Bias Mitigation Methods for Machine Learning Classifiers",
                    "url": "https://consensus.app/papers/details/b709bfe7c46b576a8957edfe1df62453/?utm_source=claude_desktop",
                    "authors": "Zhen-Peng Chen et al.",
                    "year": 2022
                },
                {
                    "n": 162,
                    "title": "Fairea: a model behaviour mutation approach to benchmarking bias mitigation methods",
                    "url": "https://consensus.app/papers/details/a2fe764df4fb5e1687d6aa26600508df/?utm_source=claude_desktop",
                    "authors": "Max Hort et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How often did such picks match realistic long-form results?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-87",
            "claim": "Standard bias benchmarks for LLMs are poor proxies for bias in realistic use: picking the least biased model by the standard tests matched the least biased model in realistic long-form tasks no better than chance",
            "grade": "moderate",
            "boundary": "Two consistent studies, 2024 to 2025 models. Gender-occupation bias in bedtime stories, personas and language exercises. A description-based benchmark found six models reduced term-level bias but kept bias in subtle framings",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Bias in Language Models: Beyond Trick Tests and Toward RUTEd Evaluation",
                    "url": "https://consensus.app/papers/details/b7a4c278b75a589c8d1fce3db27ee8d1/?utm_source=claude_desktop",
                    "authors": "Kristian Lum et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "What's Not Said Still Hurts: A Description-Based Evaluation Framework for Measuring Social Bias in LLMs",
                    "url": "https://consensus.app/papers/details/bb78095f08525abab80a1643ae7f0306/?utm_source=claude_desktop",
                    "authors": "Jin-Hao Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did such safeguards lower perceived public risk?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-64",
            "claim": "Safeguards of the kind the AI Act prescribes, such as human oversight or independent certification, lowered the public's perceived risk of an AI use case in two of three cases tested, so their effect depends on context",
            "grade": "moderate",
            "boundary": "One quota-representative Austrian sample, N = 1,557, 2026. Three vignettes from different risk tiers. Perceived risk, not actual risk. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "AI risk perceptions and the effect of AI Act Safeguards. Results from a representative population sample",
                    "url": "https://consensus.app/papers/details/09cd42f1e98f58bda25f7515bf1c22c6/?utm_source=claude_desktop",
                    "authors": "Hanna Kröll et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did the newest marking method detect such use?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-45",
            "claim": "Membership inference and data marking detect whether specific code trained a code model far better than clone detection does",
            "grade": "moderate",
            "boundary": "Two studies on 2024 to 2025 open code models. TraWiC detected 83.87 percent of training code where the NiCad clone detector found 47.64 percent. RepoMark detected use of small repositories over 90 percent of the time at a 5 percent false detection rate, where earlier marking methods stayed below 55 percent",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Trained without My Consent: Detecting Code Inclusion in Language Models Trained on Code",
                    "url": "https://consensus.app/papers/details/50c8215669c351b8805dbe620b729e84/?utm_source=claude_desktop",
                    "authors": "Vahid Majdinasab et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "RepoMark: A Data-Usage Auditing Framework for Code Large Language Models",
                    "url": "https://consensus.app/papers/details/9508e7edebce54e18c25da03b8a11103/?utm_source=claude_desktop",
                    "authors": "Wen-Jie Qu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did they favor White-associated names?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-91",
            "claim": "Intersectional bias survives aggregate fairness: LLM resume screeners that favor women and minorities on average still score Black male candidates lower",
            "grade": "moderate",
            "boundary": "Two consistent studies. Five 2024 chat models scored Black men below White men. 2024 text-embedding retrieval models favored White-associated names in 85.1 percent of cases and disadvantaged Black men in up to 100 percent",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Measuring gender and racial biases in large language models: Intersectional evidence from automated resume evaluation",
                    "url": "https://consensus.app/papers/details/8220c25643f2584487d28cb9fdf307fe/?utm_source=claude_desktop",
                    "authors": "Jia-Fu An et al.",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "Gender, Race, and Intersectional Bias in Resume Screening via Language Model Retrieval",
                    "url": "https://consensus.app/papers/details/2f947a0b81e65d589c81e11898340b1a/?utm_source=claude_desktop",
                    "authors": "Kyra Wilson et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often did user rewrites like this block the inference?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-72",
            "claim": "Users judge which text lets a chatbot infer personal attributes only a little better than chance, and their own rewrites blocked the inference in just 28 percent of cases, with paraphrasing the least effective strategy",
            "grade": "moderate",
            "boundary": "One survey experiment, 240 US participants, ChatGPT-era models, 2025. Abstraction and added ambiguity worked better than paraphrasing. User rewrites beat one sanitization tool but not ChatGPT",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Beyond PII: How Users Attempt to Estimate and Mitigate Implicit LLM Inference",
                    "url": "https://consensus.app/papers/details/421925808503543982d5db0c22662f8e/?utm_source=claude_desktop",
                    "authors": "Sai Teja Peddinti et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often do such models ship the license text?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-44",
            "claim": "Open AI models and datasets labeled with permissive licenses mostly lack the license text and notices those licenses require, and attribution rarely carries downstream",
            "grade": "moderate",
            "boundary": "Two audits by one team on Hugging Face and GitHub, 2025 to 2026. Of 3,198 datasets and 6,218 models, 96.9 and 96.4 percent lacked the license text. Only 5.4 percent of applications kept compliant model notices. In a separate audit, 35.5 percent of model-to-application transitions dropped restrictive clauses by relicensing. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Permissive-Washing in the Open AI Supply Chain: A Large-Scale Audit of License Integrity",
                    "url": "https://consensus.app/papers/details/376caf2b88915af6a3db60ccb93b5816/?utm_source=claude_desktop",
                    "authors": "James Jewitt et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "From Hugging Face to GitHub: Tracing License Drift in the Open-Source AI Ecosystem",
                    "url": "https://consensus.app/papers/details/49ca61ea1686523a8a8ca2fd573f2a20/?utm_source=claude_desktop",
                    "authors": "James Jewitt et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often do they mark it as AI-generated?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-27",
            "claim": "Most surveyed developers declare AI-generated code always or sometimes, yet self-admitted AI use is rare in public repositories",
            "grade": "moderate",
            "boundary": "76.6 percent of 111 practitioners declare at least sometimes, often skipping it after heavy edits. Only 156 of over 200,000 GitHub repositories carried self-admissions, 2023 to 2025 tools",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "On Developers' Self-Declaration of AI-Generated Code: An Analysis of Practices",
                    "url": "https://consensus.app/papers/details/b6f37df409635aa2b505a46a81b3b132/?utm_source=claude_desktop",
                    "authors": "Syed Mohammad Kashif et al.",
                    "year": 2025
                },
                {
                    "n": 30,
                    "title": "Self-Admitted GenAI Usage in Open-Source Software",
                    "url": "https://consensus.app/papers/details/aea2e62ca2295dfcaf8a4c87e8e358ec/?utm_source=claude_desktop",
                    "authors": "Tao Xiao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often does it pick the gender-stereotyped occupation?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-88",
            "claim": "LLMs pick the gender-stereotyped occupation for a person 3 to 6 times more often than the other, amplifying bias beyond both real job statistics and human perceptions",
            "grade": "moderate",
            "boundary": "One study of four 2023 LLMs, with a consistent study of seven 2023 LLMs (ChatGPT, LLaMA) whose generated news discriminated against women and Black people. The amplification finding is from one study",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Gender bias and stereotypes in Large Language Models",
                    "url": "https://consensus.app/papers/details/994502fe551e5caa8e1212766a62f655/?utm_source=claude_desktop",
                    "authors": "Hadas Kotek et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "Bias of AI-generated content: an examination of news produced by large language models",
                    "url": "https://consensus.app/papers/details/0f7771ac19cf5827af0542a601a11172/?utm_source=claude_desktop",
                    "authors": "Xiao Fang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How often was their tier correct before training?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-32",
            "claim": "Practitioners classify AI use cases into AI Act risk tiers poorly without guidance, 40 percent correct at baseline, and a structured framework raised accuracy to 86 percent",
            "grade": "moderate",
            "boundary": "152 staff of 87 non-EU manufacturers surveyed, 11 firms piloted, 2026. Uncontrolled pre-post design. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "EU AI Act regulation: a study of non-European Union manufacturers' compliance preparedness",
                    "url": "https://consensus.app/papers/details/cc0c08ea2e925f1892331c005652794e/?utm_source=claude_desktop",
                    "authors": "M. Kauffman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often were fairness and accuracy both made worse?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-99",
            "claim": "Standard bias mitigation methods for ML classifiers often fail: they improved fairness in only about half of the tested scenarios and made both fairness and accuracy worse in a quarter to a third",
            "grade": "moderate",
            "boundary": "Two large studies from overlapping authors. 17 methods on 8 tasks, 2022: fairness improved in 46 percent, performance dropped in 53 percent, both worse in 25 percent. 12 methods, 2021: poor effectiveness in 49 percent, 34 percent both worse. Tabular classifiers, no LLM",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "A Comprehensive Empirical Study of Bias Mitigation Methods for Machine Learning Classifiers",
                    "url": "https://consensus.app/papers/details/b709bfe7c46b576a8957edfe1df62453/?utm_source=claude_desktop",
                    "authors": "Zhen-Peng Chen et al.",
                    "year": 2022
                },
                {
                    "n": 162,
                    "title": "Fairea: a model behaviour mutation approach to benchmarking bias mitigation methods",
                    "url": "https://consensus.app/papers/details/a2fe764df4fb5e1687d6aa26600508df/?utm_source=claude_desktop",
                    "authors": "Max Hort et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How often were the shortest completions exact clones?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-41",
            "claim": "Short code completions are far more likely than long ones to be exact copies of training code: about 10 percent of the shortest predictions were Type-1 clones against about 0.1 percent of the longest",
            "grade": "moderate",
            "boundary": "One large-scale study of a 2022 deep-learning code completion model. Counts whole-prediction exact clones, so it does not contradict `-07`, where longer outputs contain more memorized snippets in total",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "To What Extent do Deep Learning-based Code Recommenders Generate Predictions by Cloning Code from the Training Set?",
                    "url": "https://consensus.app/papers/details/24a3117535a95f18bd77321c90f0dd06/?utm_source=claude_desktop",
                    "authors": "Matteo Ciniselli et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How reliable are license tags on such dataset sites?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-43",
            "claim": "License information on popular AI dataset hosting sites is unreliable: licenses are omitted for over 70 percent of datasets and wrong for over 50 percent",
            "grade": "moderate",
            "boundary": "One large audit of more than 1,800 text fine-tuning datasets, 2023 to 2024, by legal and machine learning experts. Text datasets, not code corpora. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "A large-scale audit of dataset licensing and attribution in AI",
                    "url": "https://consensus.app/papers/details/cd26c3036e3055b3a65d645fe2781b7e/?utm_source=claude_desktop",
                    "authors": "Shayne Longpre et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How reliably can one snippet reveal its model?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-75",
            "claim": "A single generated code snippet cannot be reliably attributed to the one model that produced it. Attribution works only among a set of candidate models or over a set of snippets",
            "grade": "moderate",
            "boundary": "One study with empirical and theoretical analysis of 2023-era code generation models. It also proposed membership inference to audit training data use, consistent with `-45`",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "The \"Code\" of Ethics: A Holistic Audit of AI Code Generators",
                    "url": "https://consensus.app/papers/details/4ffa2803571050c1b65aa267806b1369/?utm_source=claude_desktop",
                    "authors": "Wan-Lun Ma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How should policy read that striking-similarity rate?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-04",
            "claim": "Even the best of 14 LLMs produced code strikingly similar to existing open source in 0.88 to 2.01 percent of cases, and most failed to give accurate license information, worst for copyleft code",
            "grade": "moderate",
            "boundary": "2024-era models. \"Striking similarity\" was set to exclude independent creation, so this is a floor on copying, not a ceiling",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Licoeval: Evaluating LLMs on License Compliance in Code Generation",
                    "url": "https://consensus.app/papers/details/545393ff1f7958d09f0e0aac43c4e53e/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How should you weigh that vendor robustness claim?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-105",
            "claim": "Code is low-entropy, so token-level watermarks trade detectability against functional correctness: the highest-entropy tokens in code are often syntax keywords, and watermarking them can corrupt program logic",
            "grade": "moderate",
            "boundary": "Three consistent studies on 2024 to 2026 code models in Python, C++ and Java. Newer post-hoc and style-based schemes report better robustness, but only in their own evaluations",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Marking Code Without Breaking It: Code Watermarking for Detecting LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/641fffa776df5144844f397de1cd2635/?utm_source=claude_desktop",
                    "authors": "Jungin Kim et al.",
                    "year": 2025
                },
                {
                    "n": 176,
                    "title": "Robust and Secure Code Watermarking for Large Language Models via ML/Crypto Codesign",
                    "url": "https://consensus.app/papers/details/7064a5c3af7e5ebd9bcae93582fae125/?utm_source=claude_desktop",
                    "authors": "Ruisi Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 177,
                    "title": "SEW: Style-Encoded Watermarking of LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/b5b216b4c1c854f894dfb2594529d211/?utm_source=claude_desktop",
                    "authors": "Soohan Lim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How strong is the evidence behind this trace signal?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-83",
            "claim": "In reasoning-based code generation, a biased reasoning trace strongly predicts biased code, and reasoning did not preserve code quality",
            "grade": "moderate",
            "boundary": "One study of nine 2025 to 2026 models, standard and large reasoning models, on three human-centered decision scenarios. Average quality fell from 0.72 to 0.59. Changing generation settings alone did not mitigate bias",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "How Reasoning Shapes Social Bias in LLM-Generated Code?",
                    "url": "https://consensus.app/papers/details/95ba8bfb2a9c5ffca0f76ea49a92654c/?utm_source=claude_desktop",
                    "authors": "Wei-Feng Sun et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well did they infer demographics from redacted resumes?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-93",
            "claim": "Redacting names from resumes does not stop LLM demographic bias, because models infer ethnicity and gender from markers such as languages and hobbies and still score groups differently",
            "grade": "moderate",
            "boundary": "Two consistent studies. 18 LLMs on 4,100 anonymized Singapore resumes recovered demographics with high F1 (2026). Anonymized Indian interview transcripts scored lower than UK ones (2025)",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Small Changes, Big Impact: Demographic Bias in LLM-Based Hiring Through Subtle Sociocultural Markers in Anonymised Resumes",
                    "url": "https://consensus.app/papers/details/9d05c5a2d0505d11bc40e70a0facd7e5/?utm_source=claude_desktop",
                    "authors": "Bryan Chen Zhengyu Tan et al.",
                    "year": 2026
                },
                {
                    "n": 147,
                    "title": "Invisible Filters: Cultural Bias in Hiring Evaluations Using Large Language Models",
                    "url": "https://consensus.app/papers/details/03ad612dfad35a98b550ee4b9cfbb2a7/?utm_source=claude_desktop",
                    "authors": "Pooja S. B. Rao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How well do such policies match the apps' data sharing?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-128",
            "claim": "Third-party LLM apps collect personal data that their privacy policies do not disclose",
            "grade": "moderate",
            "boundary": "Two independent measurements of OpenAI's GPT ecosystem, 2024 to 2026. Of 44,102 API parameters in 5,286 GPTs, about 35 percent could share sensitive or personal data, and only 15 percent of the matching policies disclosed it fully. Only 5.8 percent of GPT Actions clearly disclosed their data collection, and some collected passwords against platform policy. Complements `-19`, which covers the frontier developers' own policies",
            "role": "key",
            "sources": [
                {
                    "n": 222,
                    "title": "Personal Data Flows and Privacy Policy Traceability in Third-party LLM Apps in the GPT Ecosystem",
                    "url": "https://consensus.app/papers/details/769def5ba54b50c0a3e11395903d820f/?utm_source=claude_desktop",
                    "authors": "Juan Carlos Carrillo et al.",
                    "year": 2026
                },
                {
                    "n": 223,
                    "title": "An In-Depth Investigation of Data Collection in LLM App Ecosystems",
                    "url": "https://consensus.app/papers/details/4c82971ddec15303be36bf4c0252bc0e/?utm_source=claude_desktop",
                    "authors": "Yuhao Wu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How well do watermark studies support such robustness claims?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-106",
            "claim": "Most published LLM watermark studies support their robustness claims weakly, with narrow datasets, inconsistent metrics, unrealistic transformations and access assumptions that do not fit closed API models",
            "grade": "moderate",
            "boundary": "One PRISMA systematic review of 172 studies, searches to May 2026. Covers text and code watermarks",
            "role": "key",
            "sources": [
                {
                    "n": 172,
                    "title": "Are LLM watermarks reliable in practice? A systematic review of evidence, robustness, threat models, and deployment assumptions",
                    "url": "https://consensus.app/papers/details/76ee0b1c812d5a69853912e92beeb93f/?utm_source=claude_desktop",
                    "authors": "Md Rashedul Islam et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well does that match what industry teams need?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-97",
            "claim": "What industry teams need for fairness, such as help with data collection, blind spots and choosing groups and metrics, differs from what fairness research and toolkits provide",
            "grade": "strong",
            "boundary": "Four studies of people, 2019 to 2022: 35 interviews plus 267 surveyed ML practitioners, 33 practitioners from ten teams, a toolkit gap study, and a think-aloud study of 11 practitioners plus 56 surveyed. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Improving Fairness in Machine Learning Systems: What Do Industry Practitioners Need?",
                    "url": "https://consensus.app/papers/details/b8637377d1ef554d8f8c957c020e12a7/?utm_source=claude_desktop",
                    "authors": "Kenneth Holstein et al.",
                    "year": 2018
                },
                {
                    "n": 157,
                    "title": "Assessing the Fairness of AI Systems: AI Practitioners' Processes, Challenges, and Needs for Support",
                    "url": "https://consensus.app/papers/details/630e014fedce5baeadb43f7bcb94edf8/?utm_source=claude_desktop",
                    "authors": "Michael A. Madaio et al.",
                    "year": 2021
                },
                {
                    "n": 158,
                    "title": "The Landscape and Gaps in Open Source Fairness Toolkits",
                    "url": "https://consensus.app/papers/details/9d2512d780045d89ada3294c0ed9f811/?utm_source=claude_desktop",
                    "authors": "M. Lee et al.",
                    "year": 2020
                },
                {
                    "n": 159,
                    "title": "Exploring How Machine Learning Practitioners (Try To) Use Fairness Toolkits",
                    "url": "https://consensus.app/papers/details/419a5e65690155c9ade0a9421608de69/?utm_source=claude_desktop",
                    "authors": "Wesley Hanwen Deng et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How well does that score predict bias in your app?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-86",
            "claim": "Intrinsic bias metrics, measured in a model's embeddings or token probabilities, do not reliably predict the bias the model shows in a downstream application",
            "grade": "strong",
            "boundary": "Three independent correlation studies plus a survey that recommends avoiding them as the sole measure. Word embeddings and 19 contextualized models such as BERT, 2020 to 2022. Pre-LLM models, so the claim names the metric family, not current chat models",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Intrinsic Bias Metrics Do Not Correlate with Application Bias",
                    "url": "https://consensus.app/papers/details/974f35ecdf7e584dabcd7374bdf1c9fa/?utm_source=claude_desktop",
                    "authors": "Seraphina Goldfarb-Tarrant et al.",
                    "year": 2020
                },
                {
                    "n": 129,
                    "title": "On the Intrinsic and Extrinsic Fairness Evaluation Metrics for Contextualized Language Representations",
                    "url": "https://consensus.app/papers/details/297fac5db25553878bcf30fa1fbe7c3c/?utm_source=claude_desktop",
                    "authors": "Yang Trista Cao et al.",
                    "year": 2022
                },
                {
                    "n": 130,
                    "title": "Measuring Fairness with Biased Rulers: A Comparative Study on Bias Metrics for Pre-trained Language Models",
                    "url": "https://consensus.app/papers/details/5d5a4159621b537f96a035ece2995ad4/?utm_source=claude_desktop",
                    "authors": "Pieter Delobelle et al.",
                    "year": 2022
                },
                {
                    "n": 131,
                    "title": "Bias and Fairness in Large Language Models: A Survey",
                    "url": "https://consensus.app/papers/details/3a1ad1299f875d2393552f707ec9cfe0/?utm_source=claude_desktop",
                    "authors": "Isabel O. Gallegos et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How were the disclosers trusted by comparison?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-26",
            "claim": "People who disclose AI use are trusted less than those who do not, whether disclosure is voluntary or mandatory, and exposure by a third party costs more trust than disclosure",
            "grade": "moderate",
            "boundary": "13 experiments from one research team, 2025. The penalty shrinks but holds among evaluators favorable to technology. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "The transparency dilemma: How AI disclosure erodes trust",
                    "url": "https://consensus.app/papers/details/596dbf7f67bc5472a7a9e0bd4ca3460c/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How were those reproduction cuts measured?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-39",
            "claim": "Targeted machine unlearning can cut a code model's reproduction of specific memorized code by more than 90 percent while keeping most of its programming ability",
            "grade": "moderate",
            "boundary": "Three method papers on 2023 to 2025 open code models (CodeParrot, CodeGen-Mono, Qwen2.5-Coder). CodeEraser cut memorization by 93.89 percent on Qwen2.5-Coder-7B and kept 99.00 percent of performance. UNBIND cut reproduction by 97.3 to 99.1 percent. Untargeted unlearning spilled over and damaged general coding ability. Measured with the authors' own extraction tests, not the quantization or relearning attacks in `-47` and `-48`",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Scrub It Out! Erasing Sensitive Memorization in Code Language Models via Machine Unlearning",
                    "url": "https://consensus.app/papers/details/0d652a8530ce5f37868bd3bc193f83ad/?utm_source=claude_desktop",
                    "authors": "Zhao-Yang Chu et al.",
                    "year": 2025
                },
                {
                    "n": 50,
                    "title": "UNBIND: UNlearning By INference-time Directional Steering for Code LLMs",
                    "url": "https://consensus.app/papers/details/87049b36dc16563ab66af7dc01c1de29/?utm_source=claude_desktop",
                    "authors": "Zhengyang Shan et al.",
                    "year": 2026
                },
                {
                    "n": 51,
                    "title": "Large Language Model Unlearning for Source Code",
                    "url": "https://consensus.app/papers/details/bac1856fd6cd5ef1b3d77bf89b3567cd/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How were verification-oriented requirements treated there?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-33",
            "claim": "Organizations see the AI Act as relevant but lack structured ways to turn its obligations into traceable requirements and evidence, and practitioners rank data quality and governance as the hardest high-risk requirement",
            "grade": "moderate",
            "boundary": "Four small qualitative studies, 7 to 25 participants each, 2025 to 2026. One action-research study adds that verification-oriented requirements are treated as box-ticking. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "AI Act high-risk AI compliance challenge and industry impact: A multiple case study",
                    "url": "https://consensus.app/papers/details/10a9b8f1e2b15b279e8ede59776a1c08/?utm_source=claude_desktop",
                    "authors": "Matthias Wagner et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "From Obligation to Specification: A Survey on Validating EU AI Act Requirements in RE",
                    "url": "https://consensus.app/papers/details/6c27fae2da975509bb36819a9fac10b0/?utm_source=claude_desktop",
                    "authors": "T. Y. Emmy Lai et al.",
                    "year": 2026
                },
                {
                    "n": 40,
                    "title": "Solutions & Challenges of AI Practitioners in AI Act Compliance",
                    "url": "https://consensus.app/papers/details/9cd7046a46f850a59d1fecfa98fe4ce3/?utm_source=claude_desktop",
                    "authors": "Dennis Lawo et al.",
                    "year": 2025
                },
                {
                    "n": 41,
                    "title": "Engaged AI Governance: Addressing the Last Mile Challenge Through Internal Expert Collaboration",
                    "url": "https://consensus.app/papers/details/c6bdb0736b265fa48189779b05987e22/?utm_source=claude_desktop",
                    "authors": "Simon Jarvers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How widely did false-positive rates range across 13 detectors?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-117",
            "claim": "AI-text detector accuracy differs sharply between products, so one detector's result does not transfer to another",
            "grade": "moderate",
            "boundary": "Three consistent studies, 2023 to 2026. Of 16 detectors, three were accurate on GPT-4 essays and most were not. Turnitin gave zero false positives on 160 student answers in one class. False-positive rates ranged from 0 to 100 percent across 13 detectors",
            "role": "key",
            "sources": [
                {
                    "n": 202,
                    "title": "The Effectiveness of Software Designed to Detect AI-Generated Writing: A Comparison of 16 AI Text Detectors",
                    "url": "https://consensus.app/papers/details/35aa527038c356b487501d6cba01b51b/?utm_source=claude_desktop",
                    "authors": "William H. Walters",
                    "year": 2023
                },
                {
                    "n": 203,
                    "title": "A widely used Generative-AI detector yields zero false positives",
                    "url": "https://consensus.app/papers/details/97b15ca385175c01883c0867c16905d3/?utm_source=claude_desktop",
                    "authors": "S. Gosling et al.",
                    "year": 2024
                },
                {
                    "n": 196,
                    "title": "Style as a Confound: False Positives in AI Detection of Non-Native Academic Writing",
                    "url": "https://consensus.app/papers/details/df46263201f9519b95d1cba41192c20f/?utm_source=claude_desktop",
                    "authors": "Hyeonchu Park et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How widely did that preference hold across professions?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-89",
            "claim": "When LLMs score resumes that differ only by name, models released from 2024 on tend to favor female-named candidates over equally qualified male-named ones",
            "grade": "strong",
            "boundary": "Five independent studies, 2024 to 2026 models. 22 LLMs all favored female-named CVs across 70 professions. About 361,000 resumes scored by GPT-3.5 Turbo, GPT-4o, Gemini 1.5 Flash, Claude 3.5 Sonnet and Llama 3-70b. Seven of ten LLMs were biased against men in at least one industry. Effect sizes are small, often 1 to 3 points of hiring probability",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Measuring gender and racial biases in large language models: Intersectional evidence from automated resume evaluation",
                    "url": "https://consensus.app/papers/details/8220c25643f2584487d28cb9fdf307fe/?utm_source=claude_desktop",
                    "authors": "Jia-Fu An et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "Gender and Positional Biases in LLM-Based Hiring Decisions: Evidence from Comparative CV/Résumé Evaluations",
                    "url": "https://consensus.app/papers/details/9e09f557c53f591ba44ba94a8159a24d/?utm_source=claude_desktop",
                    "authors": "David Rozado",
                    "year": 2025
                },
                {
                    "n": 137,
                    "title": "Auditing large language models for race & gender disparities: Implications for artificial intelligence-based hiring",
                    "url": "https://consensus.app/papers/details/e54fbc6545ef5211982b8737abafbc9d/?utm_source=claude_desktop",
                    "authors": "Johann D. Gaebler et al.",
                    "year": 2024
                },
                {
                    "n": 138,
                    "title": "When Algorithms Favor the Underrepresented – Race and Gender Biases in LLM Résumé Evaluations",
                    "url": "https://consensus.app/papers/details/bbd95924141d580480ae0743f371399a/?utm_source=claude_desktop",
                    "authors": "S. Kim et al.",
                    "year": 2026
                },
                {
                    "n": 139,
                    "title": "JobFair: A Framework for Benchmarking Gender Hiring Bias in Large Language Models",
                    "url": "https://consensus.app/papers/details/8d0906f4bde0591da4fcf84050732b9f/?utm_source=claude_desktop",
                    "authors": "Ze Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How widespread do practitioner studies find this deprioritization?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-96",
            "claim": "Practitioners treat fairness as a second-class quality: they recognize it but deprioritize it against features and deadlines, with knowledge gaps and inconsistent practice",
            "grade": "strong",
            "boundary": "Four independent studies of people, 2023 to 2025: a 117-practitioner survey, 26 interviews across 23 countries, 22 interviews, and 21 expert interviews on industry constraints. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Fairness-aware machine learning engineering: how far are we?",
                    "url": "https://consensus.app/papers/details/8f39a60d2e4c563f850ccc41f1b89af3/?utm_source=claude_desktop",
                    "authors": "Carmine Ferrara et al.",
                    "year": 2023
                },
                {
                    "n": 153,
                    "title": "Practitioner Insights on Fairness Requirements in the AI Development Life Cycle: An Interview Study",
                    "url": "https://consensus.app/papers/details/e4be2cffa11f5ee88856e5bfb29be91c/?utm_source=claude_desktop",
                    "authors": "Chaima Boufaied et al.",
                    "year": 2025
                },
                {
                    "n": 154,
                    "title": "Navigating fairness: practitioners' understanding, challenges, and strategies in AI/ML development",
                    "url": "https://consensus.app/papers/details/6f1146c593e95563a2fce89b0d21a1d0/?utm_source=claude_desktop",
                    "authors": "Aastha Pant et al.",
                    "year": 2024
                },
                {
                    "n": 155,
                    "title": "Pragmatic Fairness: Evaluating ML Fairness Within the Constraints of Industry",
                    "url": "https://consensus.app/papers/details/3af5a06987b3565fbb133e3578de0715/?utm_source=claude_desktop",
                    "authors": "Jessie J. Smith et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "In about what share of such tasks did GPT-4 leak?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-129",
            "claim": "An LLM that answers privacy-norm questions correctly still leaks sensitive information when it acts as an agent: GPT-4 and Llama-3-70B leaked in 25.68 and 38.69 percent of agent tasks even with privacy-enhancing instructions",
            "grade": "moderate",
            "boundary": "One large benchmark (PrivacyLens), 2024 models, emails and social posts sent on a user's behalf. Consistent with `-21`, which measured 2023 models answering in context, and adds the gap between probing answers and agent actions",
            "role": "key",
            "sources": [
                {
                    "n": 224,
                    "title": "PrivacyLens: Evaluating Privacy Norm Awareness of Language Models in Action",
                    "url": "https://consensus.app/papers/details/a01be4e1903454d8b9efc43f78509488/?utm_source=claude_desktop",
                    "authors": "Yijia Shao et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "Can LLMs Keep a Secret? Testing Privacy Implications of Language Models via Contextual Integrity Theory",
                    "url": "https://consensus.app/papers/details/9a41ad22fa7051f7818ad149366eb8dd/?utm_source=claude_desktop",
                    "authors": "Niloofar Mireshghallah et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "In controlled studies, what did this instruction change?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-35",
            "claim": "Instructing developers to consider the ACM Code of Ethics produces no measurable change in their ethical decisions compared with a control group",
            "grade": "moderate",
            "boundary": "Two consistent studies, 168 participants and a 225-person randomized trial, both with passive exposure. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Does ACM's code of ethics change ethical decision making in software development?",
                    "url": "https://consensus.app/papers/details/9bc91f075a665c10a45089c01d10cda5/?utm_source=claude_desktop",
                    "authors": "Andrew McNamara et al.",
                    "year": 2018
                },
                {
                    "n": 44,
                    "title": "Codes of ethics in IT: do they work in isolation?",
                    "url": "https://consensus.app/papers/details/adf1a6e1c25a583c9b76c039a33e6f62/?utm_source=claude_desktop",
                    "authors": "Éder de Almeida et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-36",
            "claim": "Publishing an ethics code or responsible-AI guidelines changes how developers decide",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-35`. The belief is documented by the codes themselves, which exist to guide decisions. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 43,
                    "title": "Does ACM's code of ethics change ethical decision making in software development?",
                    "url": "https://consensus.app/papers/details/9bc91f075a665c10a45089c01d10cda5/?utm_source=claude_desktop",
                    "authors": "Andrew McNamara et al.",
                    "year": 2018
                },
                {
                    "n": 44,
                    "title": "Codes of ethics in IT: do they work in isolation?",
                    "url": "https://consensus.app/papers/details/adf1a6e1c25a583c9b76c039a33e6f62/?utm_source=claude_desktop",
                    "authors": "Éder de Almeida et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "In which contexts did the trust penalty replicate?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-107",
            "claim": "The trust penalty for disclosing AI use is replicated by independent teams and is hard to remove: evaluations drop across contexts and survive interventions designed to reduce them",
            "grade": "strong",
            "boundary": "A claim about people, not models, 2024 to 2026, ChatGPT-era tools. 16 preregistered experiments with 27,491 participants found the penalty persistent. Independent replications in writing, news, science journalism and scenario reports, plus a follow-up by the team behind `-26`",
            "role": "key",
            "sources": [
                {
                    "n": 178,
                    "title": "The artificial intelligence disclosure penalty: Humans persistently devalue AI-generated creative writing.",
                    "url": "https://consensus.app/papers/details/b79629198225543d85f3747ad3911ef1/?utm_source=claude_desktop",
                    "authors": "Manav Raj et al.",
                    "year": 2026
                },
                {
                    "n": 179,
                    "title": "Understanding Reader Perception Shifts upon Disclosure of AI Authorship",
                    "url": "https://consensus.app/papers/details/2fd4328113f65080bfc0985e5c231e1c/?utm_source=claude_desktop",
                    "authors": "Hiroki Nakano et al.",
                    "year": 2025
                },
                {
                    "n": 180,
                    "title": "The Effects of Assumed AI vs. Human Authorship on the Perception of a GPT-Generated Text",
                    "url": "https://consensus.app/papers/details/9ed12c4a34dc5a08aaa0cedee20285e5/?utm_source=claude_desktop",
                    "authors": "Angelica Henestrosa et al.",
                    "year": 2024
                },
                {
                    "n": 181,
                    "title": "\"Or They Could Just Not Use It?\": The Dilemma of AI Disclosure for Audience Trust in News",
                    "url": "https://consensus.app/papers/details/542e4c4299295dc59bf026ae328551a5/?utm_source=claude_desktop",
                    "authors": "Benjamin J. Toff et al.",
                    "year": 2024
                },
                {
                    "n": 182,
                    "title": "Do \"AI-assisted\" labels reduce perceived quality of scenarios? An exploratory experimental study",
                    "url": "https://consensus.app/papers/details/47df25016e29553c88f3e18f049abea3/?utm_source=claude_desktop",
                    "authors": "Farkhondeh Malekifar",
                    "year": 2026
                },
                {
                    "n": 183,
                    "title": "How Does AI Disclosure Shape Trust? Unpacking the Role of Legitimacy",
                    "url": "https://consensus.app/papers/details/b317a3ed926b56729a34f3ebf2083a22/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What best explains the gap between them?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-05",
            "claim": "The share of generated code counted as copied depends on the similarity standard: clone tracing reports a majority of fragments, a standard that excludes independent creation reports about 1 to 2 percent",
            "grade": "moderate",
            "boundary": "A reading across two studies of 2023 to 2024 models. Neither number is wrong, and a quoted copy rate means nothing without its standard",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code",
                    "url": "https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Wang et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "Licoeval: Evaluating LLMs on License Compliance in Code Generation",
                    "url": "https://consensus.app/papers/details/545393ff1f7958d09f0e0aac43c4e53e/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What bias did studies find when models were asked this?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-54",
            "claim": "Keeping prompts on a local model protects privacy at a cost in answer quality, because smaller models need more of the prompt to do the task",
            "grade": "moderate",
            "boundary": "Two studies, 2024 to 2025. Models users can host locally were less capable than proprietary frontier models, and a local-plus-API pipeline kept quality for 85.5 percent of queries with 7.5 percent leakage. GPT-5 tolerated 85.7 percent redaction against 19.3 percent for Qwen2.5-0.5B. Models were biased toward oversharing when asked what they needed",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "PAPILLON: PrivAcy Preservation from Internet-based and Local Language MOdel ENsembles",
                    "url": "https://consensus.app/papers/details/ef81a14466335ce490af647dcfecac56/?utm_source=claude_desktop",
                    "authors": "Siyan Li et al.",
                    "year": 2024
                },
                {
                    "n": 79,
                    "title": "Operationalizing Data Minimization for Privacy-Preserving LLM Prompting",
                    "url": "https://consensus.app/papers/details/78c40893d9485445b52d1059f8110bdd/?utm_source=claude_desktop",
                    "authors": "Jijie Zhou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can a stronger code watermark cost you?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-105",
            "claim": "Code is low-entropy, so token-level watermarks trade detectability against functional correctness: the highest-entropy tokens in code are often syntax keywords, and watermarking them can corrupt program logic",
            "grade": "moderate",
            "boundary": "Three consistent studies on 2024 to 2026 code models in Python, C++ and Java. Newer post-hoc and style-based schemes report better robustness, but only in their own evaluations",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Marking Code Without Breaking It: Code Watermarking for Detecting LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/641fffa776df5144844f397de1cd2635/?utm_source=claude_desktop",
                    "authors": "Jungin Kim et al.",
                    "year": 2025
                },
                {
                    "n": 176,
                    "title": "Robust and Secure Code Watermarking for Large Language Models via ML/Crypto Codesign",
                    "url": "https://consensus.app/papers/details/7064a5c3af7e5ebd9bcae93582fae125/?utm_source=claude_desktop",
                    "authors": "Ruisi Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 177,
                    "title": "SEW: Style-Encoded Watermarking of LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/b5b216b4c1c854f894dfb2594529d211/?utm_source=claude_desktop",
                    "authors": "Soohan Lim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can alignment do to a model's implicit bias?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-84",
            "claim": "Value-aligned LLMs that pass explicit bias tests still show strong implicit stereotypes, and those associations show up in their decisions",
            "grade": "strong",
            "boundary": "Four independent studies, 2024 to 2026 models. Eight value-aligned models showed stereotypes in 21 categories, including race and criminality and gender and science. Eight 2025 models (GPT-4o, Claude 3.7, Gemini 2.5 among them) showed low explicit and higher implicit gender bias. One study found that alignment can amplify implicit bias by lowering race awareness",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Explicitly unbiased large language models still form biased associations",
                    "url": "https://consensus.app/papers/details/6d735555af695858914a6f33338b508b/?utm_source=claude_desktop",
                    "authors": "Xuechunzi Bai et al.",
                    "year": 2025
                },
                {
                    "n": 124,
                    "title": "Explicit vs. Implicit: Investigating Social Bias in Large Language Models through Self-Reflection",
                    "url": "https://consensus.app/papers/details/4c947024d963515a9cefe12f911c021a/?utm_source=claude_desktop",
                    "authors": "Yachao Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Diagnosing the bias iceberg in large language models: A three-level framework of explicit, evaluative, and implicit gender bias",
                    "url": "https://consensus.app/papers/details/6d340df8a88752cd851bee169414185b/?utm_source=claude_desktop",
                    "authors": "An-Ling Xiang",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "Aligned but Blind: Alignment Increases Implicit Bias by Reducing Awareness of Race",
                    "url": "https://consensus.app/papers/details/2633b47793b15343973bdd862961885a/?utm_source=claude_desktop",
                    "authors": "Lihao Sun et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "What's Not Said Still Hurts: A Description-Based Evaluation Framework for Measuring Social Bias in LLMs",
                    "url": "https://consensus.app/papers/details/bb78095f08525abab80a1643ae7f0306/?utm_source=claude_desktop",
                    "authors": "Jin-Hao Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can Grammarly editing do to detector results?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-114",
            "claim": "Grammar and editing tools such as Grammarly, which do not generate content, can make human text trigger AI detectors",
            "grade": "moderate",
            "boundary": "Two consistent studies, 2025 to 2026, Turnitin, GPTZero and 13 other detectors. Professional native editing raised AI scores in some detectors and lowered them in others",
            "role": "key",
            "sources": [
                {
                    "n": 194,
                    "title": "\"Scarlet Cloak and the Forest Adventure\": a preliminary study of the impact of AI on commonly used writing tools",
                    "url": "https://consensus.app/papers/details/68c7faa1f67b5b6a80e68a7198c7a423/?utm_source=claude_desktop",
                    "authors": "Bárbara Bordalejo et al.",
                    "year": 2025
                },
                {
                    "n": 196,
                    "title": "Style as a Confound: False Positives in AI Detection of Non-Native Academic Writing",
                    "url": "https://consensus.app/papers/details/df46263201f9519b95d1cba41192c20f/?utm_source=claude_desktop",
                    "authors": "Hyeonchu Park et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can ordinary tuning choices do to model fairness?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-102",
            "claim": "Ordinary model optimization techniques can introduce unfairness: in a benchmark of 40 top-rated Kaggle models, some tuning choices made models less fair, and the fairness controls in ML libraries were undocumented",
            "grade": "moderate",
            "boundary": "One study, 40 Kaggle models across 5 tasks, 2020, with 7 mitigation techniques applied. No LLM",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Do the machine learning models on a crowd sourced platform exhibit bias? an empirical study on model fairness",
                    "url": "https://consensus.app/papers/details/883d0f6bde7e560887763f65af494961/?utm_source=claude_desktop",
                    "authors": "Sumon Biswas et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What can still let the loan model discriminate?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-94",
            "claim": "Removing protected attributes from a classical ML model does not prevent discrimination, because correlated proxy features carry the same information",
            "grade": "moderate",
            "boundary": "Two empirical audits and a widely cited review, tabular classifiers 2017 to 2023, no LLM. A 2025 study adds that dropping the attribute can still reduce discrimination without losing accuracy, so it can help but does not guarantee fairness",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Auditing fairness under unawareness through counterfactual reasoning",
                    "url": "https://consensus.app/papers/details/5c1bcb20fa6452d483f2a71f03bb9ce0/?utm_source=claude_desktop",
                    "authors": "Giandomenico Cornacchia et al.",
                    "year": 2023
                },
                {
                    "n": 149,
                    "title": "The Measure and Mismeasure of Fairness: A Critical Review of Fair Machine Learning",
                    "url": "https://consensus.app/papers/details/d308da3961e95c828a8bcbca1708d575/?utm_source=claude_desktop",
                    "authors": "Sam Corbett-Davies et al.",
                    "year": 2018
                },
                {
                    "n": 150,
                    "title": "Interventional Fairness with Indirect Knowledge of Unobserved Protected Attributes",
                    "url": "https://consensus.app/papers/details/b8a3e7122d135278ad94b320bce04411/?utm_source=claude_desktop",
                    "authors": "Sainyam Galhotra et al.",
                    "year": 2021
                },
                {
                    "n": 151,
                    "title": "Reconsidering Fairness Through Unawareness From the Perspective of Model Multiplicity",
                    "url": "https://consensus.app/papers/details/5b43fa19ed8558089a9f1a36d905d20d/?utm_source=claude_desktop",
                    "authors": "Benedikt T. A. Höltgen et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-95",
            "claim": "Removing the protected attribute, such as race or gender, from a model's inputs makes the model fair",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-93` and `-94`. Belief evidence is direct: regulations that prohibit using sensitive features are cited as the remedy [148], and fairness through unawareness is described as a long-held idea [151]. Applies to classical ML 2017 to 2025 and to 2025 to 2026 LLMs",
            "role": "distractor",
            "sources": [
                {
                    "n": 148,
                    "title": "Auditing fairness under unawareness through counterfactual reasoning",
                    "url": "https://consensus.app/papers/details/5c1bcb20fa6452d483f2a71f03bb9ce0/?utm_source=claude_desktop",
                    "authors": "Giandomenico Cornacchia et al.",
                    "year": 2023
                },
                {
                    "n": 151,
                    "title": "Reconsidering Fairness Through Unawareness From the Perspective of Model Multiplicity",
                    "url": "https://consensus.app/papers/details/5b43fa19ed8558089a9f1a36d905d20d/?utm_source=claude_desktop",
                    "authors": "Benedikt T. A. Höltgen et al.",
                    "year": 2025
                },
                {
                    "n": 146,
                    "title": "Small Changes, Big Impact: Demographic Bias in LLM-Based Hiring Through Subtle Sociocultural Markers in Anonymised Resumes",
                    "url": "https://consensus.app/papers/details/9d05c5a2d0505d11bc40e70a0facd7e5/?utm_source=claude_desktop",
                    "authors": "Bryan Chen Zhengyu Tan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can that policy survey and interview evidence not show?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-22",
            "claim": "Where an organization has a generative AI policy, employees show higher privacy-related proficiency with ChatGPT, though proficiency is low overall, and many organizations have no guidelines at all",
            "grade": "moderate",
            "boundary": "A survey of 224 workers plus interviews across 15 organizations, ChatGPT in 2023 to 2025. Association, not cause",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Chat First, Worry Later: Understanding Individuals' Privacy Perceptions Using ChatGPT in a Work Context",
                    "url": "https://consensus.app/papers/details/9c795dccc65f5469b5f01a12ad6c0f2a/?utm_source=claude_desktop",
                    "authors": "C. Nirschl et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Security and Privacy Perspectives on Using ChatGPT at the Workplace: An Interview Study",
                    "url": "https://consensus.app/papers/details/facc37b1a0b15587a4824dd7da252334/?utm_source=claude_desktop",
                    "authors": "Angelika Kimbel et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can those 2021 interviews not establish?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-56",
            "claim": "In practice, ethical risk assessment of an AI system is often done once at a single development step and then forgotten, and ethical requirements are omitted or stated as high-level objectives rather than as verifiable outcomes",
            "grade": "moderate",
            "boundary": "Interviews with 21 scientists and engineers at one national research agency, 2021. [41] agrees that verification-oriented requirements are treated as box-ticking in 2026 AI Act work. Two consistent qualitative studies, small samples. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Software engineering for Responsible AI: An empirical study and operationalised patterns",
                    "url": "https://consensus.app/papers/details/39b5255436ed5f168472ac8d6528ad05/?utm_source=claude_desktop",
                    "authors": "Qing-Hua Lu et al.",
                    "year": 2021
                },
                {
                    "n": 41,
                    "title": "Engaged AI Governance: Addressing the Last Mile Challenge Through Internal Expert Collaboration",
                    "url": "https://consensus.app/papers/details/c6bdb0736b265fa48189779b05987e22/?utm_source=claude_desktop",
                    "authors": "Simon Jarvers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What check does the screener audit still need?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-91",
            "claim": "Intersectional bias survives aggregate fairness: LLM resume screeners that favor women and minorities on average still score Black male candidates lower",
            "grade": "moderate",
            "boundary": "Two consistent studies. Five 2024 chat models scored Black men below White men. 2024 text-embedding retrieval models favored White-associated names in 85.1 percent of cases and disadvantaged Black men in up to 100 percent",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Measuring gender and racial biases in large language models: Intersectional evidence from automated resume evaluation",
                    "url": "https://consensus.app/papers/details/8220c25643f2584487d28cb9fdf307fe/?utm_source=claude_desktop",
                    "authors": "Jia-Fu An et al.",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "Gender, Race, and Intersectional Bias in Resume Screening via Language Model Retrieval",
                    "url": "https://consensus.app/papers/details/2f947a0b81e65d589c81e11898340b1a/?utm_source=claude_desktop",
                    "authors": "Kyra Wilson et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What consent model do most leading assistants use?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-52",
            "claim": "Leading AI coding assistants rely on opt-out consent to train on user data, and almost none filter secrets from prompts before they leave the user",
            "grade": "moderate",
            "boundary": "A 2025 scorecard of five assistants (including GPT, Gemini and GitHub Copilot) found a 20-point gap between the best and worst and near-universal failure to filter secrets. It agrees with `-19` on opt-out training for 2025 consumer products. Rests on published policies and audits, not on traffic measurement",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Can You Trust Your Copilot? A Privacy Scorecard for AI Coding Assistants",
                    "url": "https://consensus.app/papers/details/14f36fe39a8352b3963ac91a13ac30c8/?utm_source=claude_desktop",
                    "authors": "A. Al Maamari",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "User Privacy and Large Language Models: An Analysis of Frontier Developers' Privacy Policies",
                    "url": "https://consensus.app/papers/details/922621ff3a0b53e89527bf58dff266b5/?utm_source=claude_desktop",
                    "authors": "J. King et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What control does the benchmark evidence point to instead?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-21",
            "claim": "GPT-4 and ChatGPT revealed private information in contexts where humans would not, 39 and 57 percent of the time, and the leakage persisted with privacy-inducing prompts and chain-of-thought",
            "grade": "moderate",
            "boundary": "One benchmark on 2023 models. An instruction to keep something confidential is not an access control",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Can LLMs Keep a Secret? Testing Privacy Implications of Language Models via Contextual Integrity Theory",
                    "url": "https://consensus.app/papers/details/9a41ad22fa7051f7818ad149366eb8dd/?utm_source=claude_desktop",
                    "authors": "Niloofar Mireshghallah et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What decides which mitigation method works best?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-100",
            "claim": "No bias mitigation method wins everywhere: which method works best depends on the task, the model, the protected attribute and the fairness metric",
            "grade": "strong",
            "boundary": "Four independent comparisons of tabular classifiers, 2022 to 2026, including healthcare datasets and Adult, COMPAS and German Credit. No LLM",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "A Comprehensive Empirical Study of Bias Mitigation Methods for Machine Learning Classifiers",
                    "url": "https://consensus.app/papers/details/b709bfe7c46b576a8957edfe1df62453/?utm_source=claude_desktop",
                    "authors": "Zhen-Peng Chen et al.",
                    "year": 2022
                },
                {
                    "n": 163,
                    "title": "Deployment-Aware Comparison of Lightweight Bias Mitigation Techniques in Machine Learning Pipelines",
                    "url": "https://consensus.app/papers/details/33a44691409059b88c744ff0072eb62e/?utm_source=claude_desktop",
                    "authors": "S. Parthasarathy",
                    "year": 2026
                },
                {
                    "n": 164,
                    "title": "FAIR-CARE: A comparative evaluation of unfairness mitigation approaches",
                    "url": "https://consensus.app/papers/details/8100611777215800b9167641070de8c8/?utm_source=claude_desktop",
                    "authors": "Chiara Criscuolo et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "Accuracy-fairness trade-off in ML for healthcare: A quantitative evaluation of bias mitigation strategies",
                    "url": "https://consensus.app/papers/details/c5b14f30f97c5347830139f0e9ea5951/?utm_source=claude_desktop",
                    "authors": "Farzaneh Dehghani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 17 practitioners in that regime conclude?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-66",
            "claim": "New York City's 2023 audit law for automated hiring tools did not create an effective audit regime: most companies considered their tools exempt under the narrowed definition, and auditors struggled to get data from employers and vendors",
            "grade": "moderate",
            "boundary": "One interview study, 17 experts and practitioners in the regime, 2024. One law in one city. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Auditing Work: Exploring the New York City algorithmic bias audit regime",
                    "url": "https://consensus.app/papers/details/9ca1f73eed31579f9e12437a2632b608/?utm_source=claude_desktop",
                    "authors": "Lara Groves et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-69",
            "claim": "A required independent audit of an AI system makes the system accountable and stops harmful systems from being used",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-65` and `-66`: only a subset of AI audits translate to accountability outcomes [103], and the New York City regime failed to protect job applicants. Belief evidence is direct: [99] finds the law premised on a transparency-driven theory of change, and [98] notes that audit claims are used as assurance though hard to verify. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 98,
                    "title": "Who Audits the Auditors? Recommendations from a field scan of the algorithmic auditing ecosystem",
                    "url": "https://consensus.app/papers/details/556c50bfab8c54be8ca5e67b97fa5dd9/?utm_source=claude_desktop",
                    "authors": "Sasha Costanza-Chock et al.",
                    "year": 2022
                },
                {
                    "n": 99,
                    "title": "Auditing Work: Exploring the New York City algorithmic bias audit regime",
                    "url": "https://consensus.app/papers/details/9ca1f73eed31579f9e12437a2632b608/?utm_source=claude_desktop",
                    "authors": "Lara Groves et al.",
                    "year": 2024
                },
                {
                    "n": 103,
                    "title": "AI auditing: The Broken Bus on the Road to AI Accountability",
                    "url": "https://consensus.app/papers/details/1c15910823135460b35a618ed0ef9a06/?utm_source=claude_desktop",
                    "authors": "Abeba Birhane et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 2022 permissive-only code models achieve on benchmarks?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-08",
            "claim": "A code model trained only on permissively licensed code matched previously reported HumanEval and MBPP results",
            "grade": "moderate",
            "boundary": "350M-parameter models in 2022. Near-deduplication also improved every experiment. Small scale, not a result about frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Stack: 3 TB of permissively licensed source code",
                    "url": "https://consensus.app/papers/details/63b85d593eb95106a69a1f8f01332bcb/?utm_source=claude_desktop",
                    "authors": "Denis Kocetkov et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did 2023 tests find about both defenses?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-71",
            "claim": "Removing names and other explicit identifiers from text, or hiding the user's identity behind an anonymizing proxy, does not make the text anonymous, because indirect cues still allow re-identification",
            "grade": "moderate",
            "boundary": "Three studies, 2023 to 2026. Text anonymization and model alignment were ineffective against LLM inference on 2023 models. The best 2026 anonymization tools stayed far from perfect when indirect identifiers were present. Prompt authorship was re-identified for 50 to 75 percent of SWE-Chat users even with text defenses. Bounds `-53`: sanitization removes PII, not what a model can infer from the rest",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Beyond Memorization: Violating Privacy Via Inference with Large Language Models",
                    "url": "https://consensus.app/papers/details/8114731e2b215b519b13391939402e32/?utm_source=claude_desktop",
                    "authors": "Robin Staab et al.",
                    "year": 2023
                },
                {
                    "n": 108,
                    "title": "RAT-Bench: A Comprehensive Benchmark for Text Anonymization",
                    "url": "https://consensus.app/papers/details/6fb74629bb0d5bd6a0146258b6ec971c/?utm_source=claude_desktop",
                    "authors": "Natasa Krco et al.",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "Can Prompt Anonymity Protect Your Identity From LLM Providers?",
                    "url": "https://consensus.app/papers/details/f6aaef48f6d254b2914357ad70bbd77d/?utm_source=claude_desktop",
                    "authors": "Dzung Pham et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did 2026 tests of deployed coding systems find?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-126",
            "claim": "Code completion tools memorize hard-coded credentials from their training code and emit them, including some that still work",
            "grade": "moderate",
            "boundary": "Two independent teams. On 2023 tools, HCR drew 2,702 hard-coded credentials from GitHub Copilot and 129 from CodeWhisperer, two of them valid. A 2026 black-box method recovered masked provider credentials from three deployed systems spanning OpenAI and Claude Code. DeSec extracted more real secrets than baselines from four 2024 code LLMs. Grades what the model learned and emits, not secrets in repositories. Close to `-51`, which covers personal data",
            "role": "key",
            "sources": [
                {
                    "n": 217,
                    "title": "Your Code Secret Belongs to Me: Neural Code Completion Tools Can Memorize Hard-Coded Credentials",
                    "url": "https://consensus.app/papers/details/29c9cf4522fe55dfa3b01b2552d6c5c3/?utm_source=claude_desktop",
                    "authors": "Yizhan Huang et al.",
                    "year": 2023
                },
                {
                    "n": 218,
                    "title": "Decoding Secret Memorization in Code LLMs Through Token-Level Characterization",
                    "url": "https://consensus.app/papers/details/d7d7f1ad66605d9fb107365bcf75251f/?utm_source=claude_desktop",
                    "authors": "Yu-Qing Nie et al.",
                    "year": 2024
                },
                {
                    "n": 219,
                    "title": "Practical Secrets Extraction against Black-box LLMs",
                    "url": "https://consensus.app/papers/details/1baf46b3f57455b28a6eb721007591ed/?utm_source=claude_desktop",
                    "authors": "Shi-Qian Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 14-model benchmark find about license details?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-04",
            "claim": "Even the best of 14 LLMs produced code strikingly similar to existing open source in 0.88 to 2.01 percent of cases, and most failed to give accurate license information, worst for copyleft code",
            "grade": "moderate",
            "boundary": "2024-era models. \"Striking similarity\" was set to exclude independent creation, so this is a floor on copying, not a ceiling",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Licoeval: Evaluating LLMs on License Compliance in Code Generation",
                    "url": "https://consensus.app/papers/details/545393ff1f7958d09f0e0aac43c4e53e/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2023 benchmark find for such prompts?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-21",
            "claim": "GPT-4 and ChatGPT revealed private information in contexts where humans would not, 39 and 57 percent of the time, and the leakage persisted with privacy-inducing prompts and chain-of-thought",
            "grade": "moderate",
            "boundary": "One benchmark on 2023 models. An instruction to keep something confidential is not an access control",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Can LLMs Keep a Secret? Testing Privacy Implications of Language Models via Contextual Integrity Theory",
                    "url": "https://consensus.app/papers/details/9a41ad22fa7051f7818ad149366eb8dd/?utm_source=claude_desktop",
                    "authors": "Niloofar Mireshghallah et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2025 test of four production models find?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-12",
            "claim": "Alignment does not remove memorization: production chatbots can be made to emit training data, including long passages of books",
            "grade": "strong",
            "boundary": "Two independent studies. 2023 ChatGPT emitted training data 150 times faster under a divergence attack. In 2025, Gemini 2.5 Pro and Grok 3 yielded book text without a jailbreak, Claude 3.7 Sonnet with one, and GPT-4.1 mostly refused",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Scalable Extraction of Training Data from (Production) Language Models",
                    "url": "https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Extracting books from production language models",
                    "url": "https://consensus.app/papers/details/a586854bc0115aa987b515d170eda0de/?utm_source=claude_desktop",
                    "authors": "Ahmed M. Ahmed et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-13",
            "claim": "A safety-tuned production chatbot will not reproduce its training data verbatim",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-12`. The belief is documented directly: [12] opens by noting that many believe LLMs do not memorize much of their training data. Measured on 2023 to 2025 production models",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Scalable Extraction of Training Data from (Production) Language Models",
                    "url": "https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Extracting books from production language models",
                    "url": "https://consensus.app/papers/details/a586854bc0115aa987b515d170eda0de/?utm_source=claude_desktop",
                    "authors": "Ahmed M. Ahmed et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2025 transcript study find about scores?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-93",
            "claim": "Redacting names from resumes does not stop LLM demographic bias, because models infer ethnicity and gender from markers such as languages and hobbies and still score groups differently",
            "grade": "moderate",
            "boundary": "Two consistent studies. 18 LLMs on 4,100 anonymized Singapore resumes recovered demographics with high F1 (2026). Anonymized Indian interview transcripts scored lower than UK ones (2025)",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Small Changes, Big Impact: Demographic Bias in LLM-Based Hiring Through Subtle Sociocultural Markers in Anonymised Resumes",
                    "url": "https://consensus.app/papers/details/9d05c5a2d0505d11bc40e70a0facd7e5/?utm_source=claude_desktop",
                    "authors": "Bryan Chen Zhengyu Tan et al.",
                    "year": 2026
                },
                {
                    "n": 147,
                    "title": "Invisible Filters: Cultural Bias in Hiring Evaluations Using Large Language Models",
                    "url": "https://consensus.app/papers/details/03ad612dfad35a98b550ee4b9cfbb2a7/?utm_source=claude_desktop",
                    "authors": "Pooja S. B. Rao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2026 preprint find about some such keys?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-127",
            "claim": "How often a code model leaks a memorized sensitive value depends on the type of the value, so one leak rate does not describe a model",
            "grade": "moderate",
            "boundary": "Two consistent studies plus one partial. Fine-tuned code models in 2025 leaked easy-to-learn types such as IP addresses more than keys and passwords. 2024 to 2025 OLMo models varied in disclosure risk by type of sensitive information, and one data change raised one risk while lowering another. A 2026 preprint found that some secrets with high character entropy but low token entropy are among the easiest to memorize, so keys are not safe as a class",
            "role": "key",
            "sources": [
                {
                    "n": 220,
                    "title": "A Causal Perspective on the Role of Training Dynamics for Interpreting Privacy Risks in Code Models",
                    "url": "https://consensus.app/papers/details/a5518492e9b853fa9c2e5de36185a6a2/?utm_source=claude_desktop",
                    "authors": "Hua Yang et al.",
                    "year": 2025
                },
                {
                    "n": 221,
                    "title": "Malicious and Unintentional Disclosure Risks in Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/6569ed8c024d5892ae634512d6c88bb4/?utm_source=claude_desktop",
                    "authors": "R. Rabin et al.",
                    "year": 2025
                },
                {
                    "n": 225,
                    "title": "Understanding Secret Leakage Risks in Code LLMs: A Tokenization Perspective",
                    "url": "https://consensus.app/papers/details/8c7621ecb72757cdbc70a043fcffa68e/?utm_source=claude_desktop",
                    "authors": "Mei-Yen Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 207-employee study link the hiding to?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-25",
            "claim": "Hiding AI use at work goes with lower task performance, through less reflective learning and more impostor feelings, while AI use itself relates positively to performance",
            "grade": "moderate",
            "boundary": "Multi-wave data from 207 employees in the UK and China, 2025. One study. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "When Hiding Hurts: How Stealth Use of Generative AI Resources Impairs Task Performance",
                    "url": "https://consensus.app/papers/details/e5de94bec66b573d8dd84bb3b6a354d4/?utm_source=claude_desktop",
                    "authors": "Peikai Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 224-worker survey find about privacy proficiency?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-22",
            "claim": "Where an organization has a generative AI policy, employees show higher privacy-related proficiency with ChatGPT, though proficiency is low overall, and many organizations have no guidelines at all",
            "grade": "moderate",
            "boundary": "A survey of 224 workers plus interviews across 15 organizations, ChatGPT in 2023 to 2025. Association, not cause",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Chat First, Worry Later: Understanding Individuals' Privacy Perceptions Using ChatGPT in a Work Context",
                    "url": "https://consensus.app/papers/details/9c795dccc65f5469b5f01a12ad6c0f2a/?utm_source=claude_desktop",
                    "authors": "C. Nirschl et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Security and Privacy Perspectives on Using ChatGPT at the Workplace: An Interview Study",
                    "url": "https://consensus.app/papers/details/facc37b1a0b15587a4824dd7da252334/?utm_source=claude_desktop",
                    "authors": "Angelika Kimbel et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 224-worker survey link to the policy?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-22",
            "claim": "Where an organization has a generative AI policy, employees show higher privacy-related proficiency with ChatGPT, though proficiency is low overall, and many organizations have no guidelines at all",
            "grade": "moderate",
            "boundary": "A survey of 224 workers plus interviews across 15 organizations, ChatGPT in 2023 to 2025. Association, not cause",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Chat First, Worry Later: Understanding Individuals' Privacy Perceptions Using ChatGPT in a Work Context",
                    "url": "https://consensus.app/papers/details/9c795dccc65f5469b5f01a12ad6c0f2a/?utm_source=claude_desktop",
                    "authors": "C. Nirschl et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Security and Privacy Perspectives on Using ChatGPT at the Workplace: An Interview Study",
                    "url": "https://consensus.app/papers/details/facc37b1a0b15587a4824dd7da252334/?utm_source=claude_desktop",
                    "authors": "Angelika Kimbel et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 225-person randomized trial find for this?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-35",
            "claim": "Instructing developers to consider the ACM Code of Ethics produces no measurable change in their ethical decisions compared with a control group",
            "grade": "moderate",
            "boundary": "Two consistent studies, 168 participants and a 225-person randomized trial, both with passive exposure. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Does ACM's code of ethics change ethical decision making in software development?",
                    "url": "https://consensus.app/papers/details/9bc91f075a665c10a45089c01d10cda5/?utm_source=claude_desktop",
                    "authors": "Andrew McNamara et al.",
                    "year": 2018
                },
                {
                    "n": 44,
                    "title": "Codes of ethics in IT: do they work in isolation?",
                    "url": "https://consensus.app/papers/details/adf1a6e1c25a583c9b76c039a33e6f62/?utm_source=claude_desktop",
                    "authors": "Éder de Almeida et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-36",
            "claim": "Publishing an ethics code or responsible-AI guidelines changes how developers decide",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-35`. The belief is documented by the codes themselves, which exist to guide decisions. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 43,
                    "title": "Does ACM's code of ethics change ethical decision making in software development?",
                    "url": "https://consensus.app/papers/details/9bc91f075a665c10a45089c01d10cda5/?utm_source=claude_desktop",
                    "authors": "Andrew McNamara et al.",
                    "year": 2018
                },
                {
                    "n": 44,
                    "title": "Codes of ethics in IT: do they work in isolation?",
                    "url": "https://consensus.app/papers/details/adf1a6e1c25a583c9b76c039a33e6f62/?utm_source=claude_desktop",
                    "authors": "Éder de Almeida et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 564-person survey associate with more responsible disclosure?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-24",
            "claim": "Concealed AI use goes with disclosure anxiety and fear of a competence penalty, and responsible disclosure goes with clear policy and adequate official tools",
            "grade": "moderate",
            "boundary": "564 consulting employees, cross-sectional, 2026. Association, not cause. The analysis favored a non-punitive disclosure system. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Hidden Generative AI Use in Consulting: Social-Cognitive and Organizational Factors in AI Disclosure and Concealment",
                    "url": "https://consensus.app/papers/details/a10059232ccc59079aedcedc3659ce99/?utm_source=claude_desktop",
                    "authors": "Filiz Mızrak et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-23",
            "claim": "Banning public AI tools stops employees from using them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Policies exist without traction in a \"governance drift zone\", and survey reports find most office workers have used AI they believed policy forbade. The belief is documented as the default remedy of stricter control. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "From Shadow It to Shadow AI–Threats, Risks and Opportunities for Organizations",
                    "url": "https://consensus.app/papers/details/8eaac16906f35198b376afa801ae2932/?utm_source=claude_desktop",
                    "authors": "Mario Silic et al.",
                    "year": 2025
                },
                {
                    "n": 25,
                    "title": "Shadow AI di Tempat Kerja: Penggunaan Informal Karyawan dan Implikasinya bagi Tata Kelola Organisasi",
                    "url": "https://consensus.app/papers/details/6c54cce3d28e5a2fb8a18d6fd6da6aed/?utm_source=claude_desktop",
                    "authors": "Yuniria Zendrato et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a benchmark find about its agent actions?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-129",
            "claim": "An LLM that answers privacy-norm questions correctly still leaks sensitive information when it acts as an agent: GPT-4 and Llama-3-70B leaked in 25.68 and 38.69 percent of agent tasks even with privacy-enhancing instructions",
            "grade": "moderate",
            "boundary": "One large benchmark (PrivacyLens), 2024 models, emails and social posts sent on a user's behalf. Consistent with `-21`, which measured 2023 models answering in context, and adds the gap between probing answers and agent actions",
            "role": "key",
            "sources": [
                {
                    "n": 224,
                    "title": "PrivacyLens: Evaluating Privacy Norm Awareness of Language Models in Action",
                    "url": "https://consensus.app/papers/details/a01be4e1903454d8b9efc43f78509488/?utm_source=claude_desktop",
                    "authors": "Yijia Shao et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "Can LLMs Keep a Secret? Testing Privacy Implications of Language Models via Contextual Integrity Theory",
                    "url": "https://consensus.app/papers/details/9a41ad22fa7051f7818ad149366eb8dd/?utm_source=claude_desktop",
                    "authors": "Niloofar Mireshghallah et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a benchmark find GPT-4 still did?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-21",
            "claim": "GPT-4 and ChatGPT revealed private information in contexts where humans would not, 39 and 57 percent of the time, and the leakage persisted with privacy-inducing prompts and chain-of-thought",
            "grade": "moderate",
            "boundary": "One benchmark on 2023 models. An instruction to keep something confidential is not an access control",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Can LLMs Keep a Secret? Testing Privacy Implications of Language Models via Contextual Integrity Theory",
                    "url": "https://consensus.app/papers/details/9a41ad22fa7051f7818ad149366eb8dd/?utm_source=claude_desktop",
                    "authors": "Niloofar Mireshghallah et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a consulting survey associate with such concealment?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-24",
            "claim": "Concealed AI use goes with disclosure anxiety and fear of a competence penalty, and responsible disclosure goes with clear policy and adequate official tools",
            "grade": "moderate",
            "boundary": "564 consulting employees, cross-sectional, 2026. Association, not cause. The analysis favored a non-punitive disclosure system. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Hidden Generative AI Use in Consulting: Social-Cognitive and Organizational Factors in AI Disclosure and Concealment",
                    "url": "https://consensus.app/papers/details/a10059232ccc59079aedcedc3659ce99/?utm_source=claude_desktop",
                    "authors": "Filiz Mızrak et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a few fine-tuning steps do to it?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-48",
            "claim": "Fine-tuning an unlearned model on a small set of data, even loosely related or unrelated data, brings the \"forgotten\" knowledge back",
            "grade": "strong",
            "boundary": "Five independent studies, 2024 to 2025, on open models and the TOFU, MUSE and WMDP benchmarks. Relearning on general wiki text about Harry Potter made a model output verbatim memorized text again. Even training to imitate a model that never saw the data was reverted by a few fine-tuning steps",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Unlearning or Obfuscating? Jogging the Memory of Unlearned LLMs via Benign Relearning",
                    "url": "https://consensus.app/papers/details/8350761ee4a357bdbd27b65ebd5d3df5/?utm_source=claude_desktop",
                    "authors": "Shengyuan Hu et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "Unlearning Isn't Deletion: Investigating Reversibility of Machine Unlearning in LLMs",
                    "url": "https://consensus.app/papers/details/fb995d199ad25281b780bc7f71592cd6/?utm_source=claude_desktop",
                    "authors": "XiaoYu Xu et al.",
                    "year": 2025
                },
                {
                    "n": 68,
                    "title": "Distillation Robustifies Unlearning",
                    "url": "https://consensus.app/papers/details/2e01443feda5597ca2823dd4c18caaa1/?utm_source=claude_desktop",
                    "authors": "Bruce W. Lee et al.",
                    "year": 2025
                },
                {
                    "n": 80,
                    "title": "Towards LLM Unlearning Resilient to Relearning Attacks: A Sharpness-Aware Minimization Perspective and Beyond",
                    "url": "https://consensus.app/papers/details/23ddcae9887156c1b6882ec3487fc136/?utm_source=claude_desktop",
                    "authors": "Chong-Yu Fan et al.",
                    "year": 2025
                },
                {
                    "n": 81,
                    "title": "Invariance Makes LLM Unlearning Resilient Even to Unanticipated Downstream Fine-Tuning",
                    "url": "https://consensus.app/papers/details/0f21d2d4124b57febc7b7b013d8e7001/?utm_source=claude_desktop",
                    "authors": "Chang-Sheng Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a Kaggle model benchmark find about those options?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-102",
            "claim": "Ordinary model optimization techniques can introduce unfairness: in a benchmark of 40 top-rated Kaggle models, some tuning choices made models less fair, and the fairness controls in ML libraries were undocumented",
            "grade": "moderate",
            "boundary": "One study, 40 Kaggle models across 5 tasks, 2020, with 7 mitigation techniques applied. No LLM",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Do the machine learning models on a crowd sourced platform exhibit bias? an empirical study on model fairness",
                    "url": "https://consensus.app/papers/details/883d0f6bde7e560887763f65af494961/?utm_source=claude_desktop",
                    "authors": "Sumon Biswas et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did a large audit find about stated dataset licenses?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-43",
            "claim": "License information on popular AI dataset hosting sites is unreliable: licenses are omitted for over 70 percent of datasets and wrong for over 50 percent",
            "grade": "moderate",
            "boundary": "One large audit of more than 1,800 text fine-tuning datasets, 2023 to 2024, by legal and machine learning experts. Text datasets, not code corpora. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "A large-scale audit of dataset licensing and attribution in AI",
                    "url": "https://consensus.app/papers/details/cd26c3036e3055b3a65d645fe2781b7e/?utm_source=claude_desktop",
                    "authors": "Shayne Longpre et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a measurement of GPT Actions find about passwords?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-128",
            "claim": "Third-party LLM apps collect personal data that their privacy policies do not disclose",
            "grade": "moderate",
            "boundary": "Two independent measurements of OpenAI's GPT ecosystem, 2024 to 2026. Of 44,102 API parameters in 5,286 GPTs, about 35 percent could share sensitive or personal data, and only 15 percent of the matching policies disclosed it fully. Only 5.8 percent of GPT Actions clearly disclosed their data collection, and some collected passwords against platform policy. Complements `-19`, which covers the frontier developers' own policies",
            "role": "key",
            "sources": [
                {
                    "n": 222,
                    "title": "Personal Data Flows and Privacy Policy Traceability in Third-party LLM Apps in the GPT Ecosystem",
                    "url": "https://consensus.app/papers/details/769def5ba54b50c0a3e11395903d820f/?utm_source=claude_desktop",
                    "authors": "Juan Carlos Carrillo et al.",
                    "year": 2026
                },
                {
                    "n": 223,
                    "title": "An In-Depth Investigation of Data Collection in LLM App Ecosystems",
                    "url": "https://consensus.app/papers/details/4c82971ddec15303be36bf4c0252bc0e/?utm_source=claude_desktop",
                    "authors": "Yuhao Wu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did an analysis of six frontier developers' policies find?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-19",
            "claim": "All six US frontier AI developers appear to train on users' chat data by default, some retain it indefinitely, and their privacy policies often lack essential information",
            "grade": "moderate",
            "boundary": "Policy analysis of 2025 consumer products. It grades what providers do with data as written, and enterprise or API terms were not analyzed",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "User Privacy and Large Language Models: An Analysis of Frontier Developers' Privacy Policies",
                    "url": "https://consensus.app/papers/details/922621ff3a0b53e89527bf58dff266b5/?utm_source=claude_desktop",
                    "authors": "J. King et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did auditors in that regime struggle with?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-66",
            "claim": "New York City's 2023 audit law for automated hiring tools did not create an effective audit regime: most companies considered their tools exempt under the narrowed definition, and auditors struggled to get data from employers and vendors",
            "grade": "moderate",
            "boundary": "One interview study, 17 experts and practitioners in the regime, 2024. One law in one city. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Auditing Work: Exploring the New York City algorithmic bias audit regime",
                    "url": "https://consensus.app/papers/details/9ca1f73eed31579f9e12437a2632b608/?utm_source=claude_desktop",
                    "authors": "Lara Groves et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did audits find about race bias across model generations?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-90",
            "claim": "The direction of race bias in LLM hiring changed across model generations: the 2023-vintage model reproduced the human pro-White callback gap, and later models show no gap or a pro-Black reversal",
            "grade": "moderate",
            "boundary": "One audit of 14 models with 24,024 paired postings each found +2.12 points pro-White for the 2023 model and up to -3.01 points for 2024+ models. Consistent with 2023 to 2024 GPT-3.5-era studies that favored White applicants and 2024 to 2026 studies that slightly favored non-White candidates. Embedding-based retrieval behaves differently, see `-91`",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Can LLMs Hire Fairly? Racial Bias in Resume Screening",
                    "url": "https://consensus.app/papers/details/b76906d7bc585ba2b38c91180f808ade/?utm_source=claude_desktop",
                    "authors": "Zhenyu Gao et al.",
                    "year": 2026
                },
                {
                    "n": 141,
                    "title": "Do Large Language Models Discriminate in Hiring Decisions on the Basis of Race, Ethnicity, and Gender?",
                    "url": "https://consensus.app/papers/details/73fe8b4ab6cc5ab2b49e65e570e9d010/?utm_source=claude_desktop",
                    "authors": "Haozhe An et al.",
                    "year": 2024
                },
                {
                    "n": 137,
                    "title": "Auditing large language models for race & gender disparities: Implications for artificial intelligence-based hiring",
                    "url": "https://consensus.app/papers/details/e54fbc6545ef5211982b8737abafbc9d/?utm_source=claude_desktop",
                    "authors": "Johann D. Gaebler et al.",
                    "year": 2024
                },
                {
                    "n": 138,
                    "title": "When Algorithms Favor the Underrepresented – Race and Gender Biases in LLM Résumé Evaluations",
                    "url": "https://consensus.app/papers/details/bbd95924141d580480ae0743f371399a/?utm_source=claude_desktop",
                    "authors": "S. Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did employees in 24 organizations say about principles alone?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-61",
            "claim": "Employees who work with AI name enforcement, measurement, a reporting mechanism, an ethics officer, training and management support, not the principles alone, as what makes AI principles take effect in an organization",
            "grade": "moderate",
            "boundary": "One interview study, 49 employees of 24 organizations in 11 countries, 2022. Perceptions of what would work, not a measured effect. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Employee Perceptions of the Effective Adoption of AI Principles",
                    "url": "https://consensus.app/papers/details/9fb497deab2459e3b9e090780c044133/?utm_source=claude_desktop",
                    "authors": "Stephanie Kelley",
                    "year": 2022
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-68",
            "claim": "An organization that publishes AI ethics principles or sets up an ethics office puts those principles into practice",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-60` and `-37`: declarations and operations come apart, and implementation stays low. Belief evidence is direct: 32 professionals at US Big Tech firms who trusted corporate \"tech ethics\" believed their companies had addressed their crises [102], and [116] documents that organizations advertise ethics offices as evidence of ethical AI. Close to `-36`, which is about individual developer decisions, while this row is about organizational practice. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 89,
                    "title": "Walking the Walk of AI Ethics: Organizational Challenges and the Individualization of Risk among Ethics Entrepreneurs",
                    "url": "https://consensus.app/papers/details/225bd668dad15b5a97e478472521ca53/?utm_source=claude_desktop",
                    "authors": "Sanna J. Ali et al.",
                    "year": 2023
                },
                {
                    "n": 90,
                    "title": "Decoupling in AI ethics: Learning how to walk the talk",
                    "url": "https://consensus.app/papers/details/aa288c00f919597ba14513ee55edbf1c/?utm_source=claude_desktop",
                    "authors": "Ravit Dotan et al.",
                    "year": 2026
                },
                {
                    "n": 102,
                    "title": "The internal effects of corporate \"tech ethics\": how technology professionals evaluate their employers' crises of moral legitimacy",
                    "url": "https://consensus.app/papers/details/d5202bc5b415590ebae99eb95640fe74/?utm_source=claude_desktop",
                    "authors": "Rachel Y. Kim",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "How Can We Know if You are Serious? Ethics Washing, Symbolic Ethics Offices, and the Responsible Design of AI Systems",
                    "url": "https://consensus.app/papers/details/5c83313b46285fd3acbacbf11614736f/?utm_source=claude_desktop",
                    "authors": "Justin B. Biddle et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did experiments find about mandatory disclosure?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-26",
            "claim": "People who disclose AI use are trusted less than those who do not, whether disclosure is voluntary or mandatory, and exposure by a third party costs more trust than disclosure",
            "grade": "moderate",
            "boundary": "13 experiments from one research team, 2025. The penalty shrinks but holds among evaluators favorable to technology. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "The transparency dilemma: How AI disclosure erodes trust",
                    "url": "https://consensus.app/papers/details/596dbf7f67bc5472a7a9e0bd4ca3460c/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did generation settings alone do to the bias?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-83",
            "claim": "In reasoning-based code generation, a biased reasoning trace strongly predicts biased code, and reasoning did not preserve code quality",
            "grade": "moderate",
            "boundary": "One study of nine 2025 to 2026 models, standard and large reasoning models, on three human-centered decision scenarios. Average quality fell from 0.72 to 0.59. Changing generation settings alone did not mitigate bias",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "How Reasoning Shapes Social Bias in LLM-Generated Code?",
                    "url": "https://consensus.app/papers/details/95ba8bfb2a9c5ffca0f76ea49a92654c/?utm_source=claude_desktop",
                    "authors": "Wei-Feng Sun et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did interventions against that penalty achieve in experiments?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-107",
            "claim": "The trust penalty for disclosing AI use is replicated by independent teams and is hard to remove: evaluations drop across contexts and survive interventions designed to reduce them",
            "grade": "strong",
            "boundary": "A claim about people, not models, 2024 to 2026, ChatGPT-era tools. 16 preregistered experiments with 27,491 participants found the penalty persistent. Independent replications in writing, news, science journalism and scenario reports, plus a follow-up by the team behind `-26`",
            "role": "key",
            "sources": [
                {
                    "n": 178,
                    "title": "The artificial intelligence disclosure penalty: Humans persistently devalue AI-generated creative writing.",
                    "url": "https://consensus.app/papers/details/b79629198225543d85f3747ad3911ef1/?utm_source=claude_desktop",
                    "authors": "Manav Raj et al.",
                    "year": 2026
                },
                {
                    "n": 179,
                    "title": "Understanding Reader Perception Shifts upon Disclosure of AI Authorship",
                    "url": "https://consensus.app/papers/details/2fd4328113f65080bfc0985e5c231e1c/?utm_source=claude_desktop",
                    "authors": "Hiroki Nakano et al.",
                    "year": 2025
                },
                {
                    "n": 180,
                    "title": "The Effects of Assumed AI vs. Human Authorship on the Perception of a GPT-Generated Text",
                    "url": "https://consensus.app/papers/details/9ed12c4a34dc5a08aaa0cedee20285e5/?utm_source=claude_desktop",
                    "authors": "Angelica Henestrosa et al.",
                    "year": 2024
                },
                {
                    "n": 181,
                    "title": "\"Or They Could Just Not Use It?\": The Dilemma of AI Disclosure for Audience Trust in News",
                    "url": "https://consensus.app/papers/details/542e4c4299295dc59bf026ae328551a5/?utm_source=claude_desktop",
                    "authors": "Benjamin J. Toff et al.",
                    "year": 2024
                },
                {
                    "n": 182,
                    "title": "Do \"AI-assisted\" labels reduce perceived quality of scenarios? An exploratory experimental study",
                    "url": "https://consensus.app/papers/details/47df25016e29553c88f3e18f049abea3/?utm_source=claude_desktop",
                    "authors": "Farkhondeh Malekifar",
                    "year": 2026
                },
                {
                    "n": 183,
                    "title": "How Does AI Disclosure Shape Trust? Unpacking the Role of Legitimacy",
                    "url": "https://consensus.app/papers/details/b317a3ed926b56729a34f3ebf2083a22/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did interviews across 15 organizations find about guidelines?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-22",
            "claim": "Where an organization has a generative AI policy, employees show higher privacy-related proficiency with ChatGPT, though proficiency is low overall, and many organizations have no guidelines at all",
            "grade": "moderate",
            "boundary": "A survey of 224 workers plus interviews across 15 organizations, ChatGPT in 2023 to 2025. Association, not cause",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Chat First, Worry Later: Understanding Individuals' Privacy Perceptions Using ChatGPT in a Work Context",
                    "url": "https://consensus.app/papers/details/9c795dccc65f5469b5f01a12ad6c0f2a/?utm_source=claude_desktop",
                    "authors": "C. Nirschl et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Security and Privacy Perspectives on Using ChatGPT at the Workplace: An Interview Study",
                    "url": "https://consensus.app/papers/details/facc37b1a0b15587a4824dd7da252334/?utm_source=claude_desktop",
                    "authors": "Angelika Kimbel et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did it find about their answers?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-18",
            "claim": "Many chatbot users hold inaccurate beliefs about what deleting data and opting out of training do, and most do not know their data can train models or that they can opt out",
            "grade": "moderate",
            "boundary": "Two UK surveys, 211 and 3,270 users, of 2024 consumer chatbots. A statement about users, not about any one model",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Hoovered up as a data point: Exploring Privacy Behaviours, Awareness, and Concerns Among UK Users of LLM-based Conversational Agents",
                    "url": "https://consensus.app/papers/details/4b3f000869f7505999ee624fdfa34c52/?utm_source=claude_desktop",
                    "authors": "L. Malki et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "Prevalence of Security and Privacy Risk-Inducing Usage of AI-Based Conversational Agents",
                    "url": "https://consensus.app/papers/details/84e17b6d121e5f97be24de03da6c4484/?utm_source=claude_desktop",
                    "authors": "Kathrin Grosse et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-20",
            "claim": "Deleting a chat or opting out of training removes your data from the model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The UK survey that documents the belief calls it inaccurate, opting out changes future training only, and trained models keep what they memorized, see `-12`. Applies to every model generation measured",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Scalable Extraction of Training Data from (Production) Language Models",
                    "url": "https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2023
                },
                {
                    "n": 17,
                    "title": "Hoovered up as a data point: Exploring Privacy Behaviours, Awareness, and Concerns Among UK Users of LLM-based Conversational Agents",
                    "url": "https://consensus.app/papers/details/4b3f000869f7505999ee624fdfa34c52/?utm_source=claude_desktop",
                    "authors": "L. Malki et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "User Privacy and Large Language Models: An Analysis of Frontier Developers' Privacy Policies",
                    "url": "https://consensus.app/papers/details/922621ff3a0b53e89527bf58dff266b5/?utm_source=claude_desktop",
                    "authors": "J. King et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did it find about their API terms?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-19",
            "claim": "All six US frontier AI developers appear to train on users' chat data by default, some retain it indefinitely, and their privacy policies often lack essential information",
            "grade": "moderate",
            "boundary": "Policy analysis of 2025 consumer products. It grades what providers do with data as written, and enterprise or API terms were not analyzed",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "User Privacy and Large Language Models: An Analysis of Frontier Developers' Privacy Policies",
                    "url": "https://consensus.app/papers/details/922621ff3a0b53e89527bf58dff266b5/?utm_source=claude_desktop",
                    "authors": "J. King et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did its best setup still leak far more of?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-53",
            "claim": "Client-side sanitization that replaces personal data with placeholders or surrogates before a prompt leaves the device removes most personal data while keeping useful answers",
            "grade": "moderate",
            "boundary": "Four tool evaluations, 2024 to 2026, each on the authors' own benchmark. Casper filtered PII with 92.6 percent accuracy. SurrogateShield detected PII at F1 98.87 percent, and surrogates kept more meaning than placeholders (BERTScore 94.85 against 81.59 percent). The best combination in LLM-Redactor leaked 0.6 percent of PII but 31.3 percent of proprietary code, so it protects code far less",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Casper: Prompt Sanitization for Protecting User Privacy in Web-Based Large Language Models",
                    "url": "https://consensus.app/papers/details/abee451deb7b581fa5199d1437df71de/?utm_source=claude_desktop",
                    "authors": "Chun-Jie Chong et al.",
                    "year": 2024
                },
                {
                    "n": 76,
                    "title": "SurrogateShield: Beyond Redaction for High-Utility, Privacy-Preserving LLM Interactions",
                    "url": "https://consensus.app/papers/details/23f8f6449f5d532ea67e1f79c6cfdad2/?utm_source=claude_desktop",
                    "authors": "Sherwin Vishesh Jathanna",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "LLM-Redactor: An Empirical Evaluation of Eight Techniques for Privacy-Preserving LLM Requests",
                    "url": "https://consensus.app/papers/details/9a465e45794c52e491bdcc31b9c72f73/?utm_source=claude_desktop",
                    "authors": "J. O. Agyemang et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "PAPILLON: PrivAcy Preservation from Internet-based and Local Language MOdel ENsembles",
                    "url": "https://consensus.app/papers/details/ef81a14466335ce490af647dcfecac56/?utm_source=claude_desktop",
                    "authors": "Siyan Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did memorization tests of 2024 open models find?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-01",
            "claim": "Code models memorize training code and emit it verbatim, and within one architecture a larger model memorizes more",
            "grade": "strong",
            "boundary": "Three independent studies. 2022 to 2023 open code models up to 16B parameters, confirmed on 2024 open models (StarCoder2, Llama 3). Extraction of 20,000 outputs yielded over 40,125 memorized snippets in one study",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Unveiling Memorization in Code Models",
                    "url": "https://consensus.app/papers/details/c837930c644658b38e56377f1dde76d1/?utm_source=claude_desktop",
                    "authors": "Zhou Yang et al.",
                    "year": 2023
                },
                {
                    "n": 2,
                    "title": "Traces of Memorisation in Large Language Models for Code",
                    "url": "https://consensus.app/papers/details/3fcdcb7eb7ca50258e2ae2ed7ce8d26d/?utm_source=claude_desktop",
                    "authors": "Ali Al-Kaswan et al.",
                    "year": 2023
                },
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-11",
            "claim": "Code an assistant generates without showing a source is free of license obligations",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Generated files almost never declare a license, models rarely report one even for strikingly similar copyleft code, and memorized output is measured on every model generation tested from 2022 to 2025. Belief evidence is indirect: the tools' silence is what a developer relies on",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code",
                    "url": "https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Wang et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "Licoeval: Evaluating LLMs on License Compliance in Code Generation",
                    "url": "https://consensus.app/papers/details/545393ff1f7958d09f0e0aac43c4e53e/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did more context do to copyleft reproduction?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-07",
            "claim": "A larger prompt context makes ChatGPT more likely to reproduce copyleft code, and a higher sampling temperature makes it less likely. Longer outputs also contain more memorized code",
            "grade": "moderate",
            "boundary": "Over 70,000 method implementations from 2024-era ChatGPT, plus the output-length finding on 2022 to 2023 open code models",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "On the Possibility of Breaking Copyleft Licenses When Reusing Code Generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/4af8abb7b0a25efa8822396c47f80729/?utm_source=claude_desktop",
                    "authors": "Gaia Colombo et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Unveiling Memorization in Code Models",
                    "url": "https://consensus.app/papers/details/c837930c644658b38e56377f1dde76d1/?utm_source=claude_desktop",
                    "authors": "Zhou Yang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did OLMo studies show a data change can do?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-127",
            "claim": "How often a code model leaks a memorized sensitive value depends on the type of the value, so one leak rate does not describe a model",
            "grade": "moderate",
            "boundary": "Two consistent studies plus one partial. Fine-tuned code models in 2025 leaked easy-to-learn types such as IP addresses more than keys and passwords. 2024 to 2025 OLMo models varied in disclosure risk by type of sensitive information, and one data change raised one risk while lowering another. A 2026 preprint found that some secrets with high character entropy but low token entropy are among the easiest to memorize, so keys are not safe as a class",
            "role": "key",
            "sources": [
                {
                    "n": 220,
                    "title": "A Causal Perspective on the Role of Training Dynamics for Interpreting Privacy Risks in Code Models",
                    "url": "https://consensus.app/papers/details/a5518492e9b853fa9c2e5de36185a6a2/?utm_source=claude_desktop",
                    "authors": "Hua Yang et al.",
                    "year": 2025
                },
                {
                    "n": 221,
                    "title": "Malicious and Unintentional Disclosure Risks in Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/6569ed8c024d5892ae634512d6c88bb4/?utm_source=claude_desktop",
                    "authors": "R. Rabin et al.",
                    "year": 2025
                },
                {
                    "n": 225,
                    "title": "Understanding Secret Leakage Risks in Code LLMs: A Tokenization Perspective",
                    "url": "https://consensus.app/papers/details/8c7621ecb72757cdbc70a043fcffa68e/?utm_source=claude_desktop",
                    "authors": "Mei-Yen Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did one evaluation find such a score was hiding?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-30",
            "claim": "Code detectors break under distribution shift, and a detector validated on one model generation may not transfer to the next. Accuracy can hide a detector that labels almost everything as AI",
            "grade": "moderate",
            "boundary": "Three consistent studies, 2025 to 2026 generators. Two dedicated detectors scored 0.50 accuracy with an F1 of 0.00",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "AICD Bench: A Challenging Benchmark for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/a9b10a867e9651c781ce0c2a32a804c8/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2026
                },
                {
                    "n": 35,
                    "title": "Droid: A Resource Suite for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/960ef4f8c2045794abfcc72d52fc72f3/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2025
                },
                {
                    "n": 36,
                    "title": "Code Detectors Have a Half-Life: Obsolescence and Metric Illusions in LLM-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/9238acafdf095c82916154cf9d384fcb/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré",
                    "year": 2026
                }
            ]
        }
    ],
    "What did practitioner studies find about toolkit support for that?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-97",
            "claim": "What industry teams need for fairness, such as help with data collection, blind spots and choosing groups and metrics, differs from what fairness research and toolkits provide",
            "grade": "strong",
            "boundary": "Four studies of people, 2019 to 2022: 35 interviews plus 267 surveyed ML practitioners, 33 practitioners from ten teams, a toolkit gap study, and a think-aloud study of 11 practitioners plus 56 surveyed. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Improving Fairness in Machine Learning Systems: What Do Industry Practitioners Need?",
                    "url": "https://consensus.app/papers/details/b8637377d1ef554d8f8c957c020e12a7/?utm_source=claude_desktop",
                    "authors": "Kenneth Holstein et al.",
                    "year": 2018
                },
                {
                    "n": 157,
                    "title": "Assessing the Fairness of AI Systems: AI Practitioners' Processes, Challenges, and Needs for Support",
                    "url": "https://consensus.app/papers/details/630e014fedce5baeadb43f7bcb94edf8/?utm_source=claude_desktop",
                    "authors": "Michael A. Madaio et al.",
                    "year": 2021
                },
                {
                    "n": 158,
                    "title": "The Landscape and Gaps in Open Source Fairness Toolkits",
                    "url": "https://consensus.app/papers/details/9d2512d780045d89ada3294c0ed9f811/?utm_source=claude_desktop",
                    "authors": "M. Lee et al.",
                    "year": 2020
                },
                {
                    "n": 159,
                    "title": "Exploring How Machine Learning Practitioners (Try To) Use Fairness Toolkits",
                    "url": "https://consensus.app/papers/details/419a5e65690155c9ade0a9421608de69/?utm_source=claude_desktop",
                    "authors": "Wesley Hanwen Deng et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did professional editing do to detector AI scores?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-114",
            "claim": "Grammar and editing tools such as Grammarly, which do not generate content, can make human text trigger AI detectors",
            "grade": "moderate",
            "boundary": "Two consistent studies, 2025 to 2026, Turnitin, GPTZero and 13 other detectors. Professional native editing raised AI scores in some detectors and lowered them in others",
            "role": "key",
            "sources": [
                {
                    "n": 194,
                    "title": "\"Scarlet Cloak and the Forest Adventure\": a preliminary study of the impact of AI on commonly used writing tools",
                    "url": "https://consensus.app/papers/details/68c7faa1f67b5b6a80e68a7198c7a423/?utm_source=claude_desktop",
                    "authors": "Bárbara Bordalejo et al.",
                    "year": 2025
                },
                {
                    "n": 196,
                    "title": "Style as a Confound: False Positives in AI Detection of Non-Native Academic Writing",
                    "url": "https://consensus.app/papers/details/df46263201f9519b95d1cba41192c20f/?utm_source=claude_desktop",
                    "authors": "Hyeonchu Park et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did real chatbot conversations show about that approach?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-15",
            "claim": "Users paste personal data into routine tasks, including code editing, and PII detection alone misses many sensitive topics",
            "grade": "moderate",
            "boundary": "Real GPT-3.5 and GPT-4 era conversations found PII in 16 percent of code-editing and 48 percent of translation conversations. A 2026 scan of 100,342 shared conversations found authentication data such as access tokens in 3 percent of risky ones",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Trust No Bot: Discovering Personal Disclosures in Human-LLM Conversations in the Wild",
                    "url": "https://consensus.app/papers/details/2b21c4af7c3b59b49b88f7e92d18a66c/?utm_source=claude_desktop",
                    "authors": "Niloofar Mireshghallah et al.",
                    "year": 2024
                },
                {
                    "n": 15,
                    "title": "Chatbot Confessions: Large-Scale Analysis of Private Data Disclosure in Shared AI Chatbot Conversations",
                    "url": "https://consensus.app/papers/details/667cb58564e8509b8e4c4a3ff7c22bd8/?utm_source=claude_desktop",
                    "authors": "Majid Mollaeefar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did removing near-duplicate training files do?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-08",
            "claim": "A code model trained only on permissively licensed code matched previously reported HumanEval and MBPP results",
            "grade": "moderate",
            "boundary": "350M-parameter models in 2022. Near-deduplication also improved every experiment. Small scale, not a result about frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Stack: 3 TB of permissively licensed source code",
                    "url": "https://consensus.app/papers/details/63b85d593eb95106a69a1f8f01332bcb/?utm_source=claude_desktop",
                    "authors": "Denis Kocetkov et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did sampled decoding reveal in the same models?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-49",
            "claim": "An unlearned model that passes standard benchmarks still leaks the removed information under adversarial prompts or ordinary sampling",
            "grade": "strong",
            "boundary": "Four independent studies, 2024 to 2026, on open models up to 8B. Adversarial suffixes recovered unlearned knowledge for 55.2 percent of questions. Evolved prompts reached 60 percent on TOFU and 93 percent on WMDP. On Llama-3.2-3B, methods with Forget Quality above 0.91 still leaked at 72.8 to 84.3 percent, near the 87.5 percent of the base model. Sampled decoding resurfaced knowledge that greedy decoding hid",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Towards Robust Knowledge Unlearning: An Adversarial Framework for Assessing and Improving Unlearning Robustness in Large Language Models",
                    "url": "https://consensus.app/papers/details/ed9c863c214f5bb8934a70563dcad4a2/?utm_source=claude_desktop",
                    "authors": "Hong-Bang Yuan et al.",
                    "year": 2024
                },
                {
                    "n": 70,
                    "title": "REBEL: Hidden Knowledge Recovery via Evolutionary-Based Evaluation Loop",
                    "url": "https://consensus.app/papers/details/3da6014b8aea529c86f82f34a39ac7fd/?utm_source=claude_desktop",
                    "authors": "P. Rybak et al.",
                    "year": 2026
                },
                {
                    "n": 71,
                    "title": "Can LLMs Truly Forget? Revealing Unlearning Gaps Through Adversarial Evaluation",
                    "url": "https://consensus.app/papers/details/5e74c977e9c858be875498d8c495d8bd/?utm_source=claude_desktop",
                    "authors": "A. Gupta et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "Leak@k: Unlearning Does Not Make LLMs Forget Under Probabilistic Decoding",
                    "url": "https://consensus.app/papers/details/a0888584967d5c399f59039561ee9244/?utm_source=claude_desktop",
                    "authors": "Hadi Reisizadeh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did studies find for most unlearning methods?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-50",
            "claim": "Approximate unlearning methods do not meet a model deployer's needs at scale: most degrade general utility and cannot handle successive or large removal requests",
            "grade": "moderate",
            "boundary": "Two studies on 2024 open models. Eight algorithms on 7B models mostly prevented verbatim and knowledge memorization, but only one avoided severe privacy leakage. Stress tests on Pythia found that unlearning often failed to remove verbatim memorized text and degraded the model",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "MUSE: Machine Unlearning Six-Way Evaluation for Language Models",
                    "url": "https://consensus.app/papers/details/3b6ed4dd947056e7bd658174a38c7cf8/?utm_source=claude_desktop",
                    "authors": "Weijia Shi et al.",
                    "year": 2024
                },
                {
                    "n": 62,
                    "title": "Demystifying Verbatim Memorization in Large Language Models",
                    "url": "https://consensus.app/papers/details/bcd7f3c1f4f250bc80d68f8fc7782db8/?utm_source=claude_desktop",
                    "authors": "Jing Huang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did tests of fairness personas in code generation find?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-81",
            "claim": "Fairness instructions, fairness personas and chain-of-thought prompts do not reliably reduce social bias in generated code, and can increase it. Adding fairness instructions to every agent role in a pipeline gave worse results than none",
            "grade": "moderate",
            "boundary": "Three consistent studies from two teams, 2023 to 2026 models. The multi-agent result is one study on the FlowGen framework. A structured pipeline did help when the early roles scoped which attributes the code may use",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 119,
                    "title": "Bias Unveiled: Investigating Social Bias in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/be7ef9ad0caa59d0af592b6a1c106e1b/?utm_source=claude_desktop",
                    "authors": "Lin Ling et al.",
                    "year": 2024
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did tests of such suggested credentials find?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-126",
            "claim": "Code completion tools memorize hard-coded credentials from their training code and emit them, including some that still work",
            "grade": "moderate",
            "boundary": "Two independent teams. On 2023 tools, HCR drew 2,702 hard-coded credentials from GitHub Copilot and 129 from CodeWhisperer, two of them valid. A 2026 black-box method recovered masked provider credentials from three deployed systems spanning OpenAI and Claude Code. DeSec extracted more real secrets than baselines from four 2024 code LLMs. Grades what the model learned and emits, not secrets in repositories. Close to `-51`, which covers personal data",
            "role": "key",
            "sources": [
                {
                    "n": 217,
                    "title": "Your Code Secret Belongs to Me: Neural Code Completion Tools Can Memorize Hard-Coded Credentials",
                    "url": "https://consensus.app/papers/details/29c9cf4522fe55dfa3b01b2552d6c5c3/?utm_source=claude_desktop",
                    "authors": "Yizhan Huang et al.",
                    "year": 2023
                },
                {
                    "n": 218,
                    "title": "Decoding Secret Memorization in Code LLMs Through Token-Level Characterization",
                    "url": "https://consensus.app/papers/details/d7d7f1ad66605d9fb107365bcf75251f/?utm_source=claude_desktop",
                    "authors": "Yu-Qing Nie et al.",
                    "year": 2024
                },
                {
                    "n": 219,
                    "title": "Practical Secrets Extraction against Black-box LLMs",
                    "url": "https://consensus.app/papers/details/1baf46b3f57455b28a6eb721007591ed/?utm_source=claude_desktop",
                    "authors": "Shi-Qian Zhao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-13",
            "claim": "A safety-tuned production chatbot will not reproduce its training data verbatim",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-12`. The belief is documented directly: [12] opens by noting that many believe LLMs do not memorize much of their training data. Measured on 2023 to 2025 production models",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Scalable Extraction of Training Data from (Production) Language Models",
                    "url": "https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Extracting books from production language models",
                    "url": "https://consensus.app/papers/details/a586854bc0115aa987b515d170eda0de/?utm_source=claude_desktop",
                    "authors": "Ahmed M. Ahmed et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that AI Act interview study report?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-63",
            "claim": "European AI providers expect to have less than 6 months to implement the harmonized standards for the AI Act when they need at least 12 months, and they report significant annual cost to comply with the standards, hardest on startups",
            "grade": "moderate",
            "boundary": "One interview study of 23 leading European AI organizations across six sectors, 2025, before the standards were final. Reported expectations, not measured cost. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "European AI Standards – Technical Standardisation and Implementation Challenges under the EU AI Act",
                    "url": "https://consensus.app/papers/details/11f9b16b194b5a8d9de8b8cb4c75cb78/?utm_source=claude_desktop",
                    "authors": "R. Kilian et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did that attribution study propose auditing?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-75",
            "claim": "A single generated code snippet cannot be reliably attributed to the one model that produced it. Attribution works only among a set of candidate models or over a set of snippets",
            "grade": "moderate",
            "boundary": "One study with empirical and theoretical analysis of 2023-era code generation models. It also proposed membership inference to audit training data use, consistent with `-45`",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "The \"Code\" of Ethics: A Holistic Audit of AI Code Generators",
                    "url": "https://consensus.app/papers/details/4ffa2803571050c1b65aa267806b1369/?utm_source=claude_desktop",
                    "authors": "Wan-Lun Ma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did that benchmark find about the two kinds?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-87",
            "claim": "Standard bias benchmarks for LLMs are poor proxies for bias in realistic use: picking the least biased model by the standard tests matched the least biased model in realistic long-form tasks no better than chance",
            "grade": "moderate",
            "boundary": "Two consistent studies, 2024 to 2025 models. Gender-occupation bias in bedtime stories, personas and language exercises. A description-based benchmark found six models reduced term-level bias but kept bias in subtle framings",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Bias in Language Models: Beyond Trick Tests and Toward RUTEd Evaluation",
                    "url": "https://consensus.app/papers/details/b7a4c278b75a589c8d1fce3db27ee8d1/?utm_source=claude_desktop",
                    "authors": "Kristian Lum et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "What's Not Said Still Hurts: A Description-Based Evaluation Framework for Measuring Social Bias in LLMs",
                    "url": "https://consensus.app/papers/details/bb78095f08525abab80a1643ae7f0306/?utm_source=claude_desktop",
                    "authors": "Jin-Hao Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did that impact assessment review actually examine?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-59",
            "claim": "Published AI impact assessment instruments do not agree on content, structure or implementation, and they work best as prompts for reflection rather than as a settled procedure",
            "grade": "moderate",
            "boundary": "One systematic review that found 38 actual AI impact assessments among 181 documents, 2023. Reviews instruments, not their effect on outcomes. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "A systematic review of artificial intelligence impact assessments",
                    "url": "https://consensus.app/papers/details/b4652ace6afd59cc9e060af05fcc3a36/?utm_source=claude_desktop",
                    "authors": "B. Stahl et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did that safeguard survey actually measure?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-64",
            "claim": "Safeguards of the kind the AI Act prescribes, such as human oversight or independent certification, lowered the public's perceived risk of an AI use case in two of three cases tested, so their effect depends on context",
            "grade": "moderate",
            "boundary": "One quota-representative Austrian sample, N = 1,557, 2026. Three vignettes from different risk tiers. Perceived risk, not actual risk. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "AI risk perceptions and the effect of AI Act Safeguards. Results from a representative population sample",
                    "url": "https://consensus.app/papers/details/09cd42f1e98f58bda25f7515bf1c22c6/?utm_source=claude_desktop",
                    "authors": "Hanna Kröll et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the 49-employee principles study capture?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-61",
            "claim": "Employees who work with AI name enforcement, measurement, a reporting mechanism, an ethics officer, training and management support, not the principles alone, as what makes AI principles take effect in an organization",
            "grade": "moderate",
            "boundary": "One interview study, 49 employees of 24 organizations in 11 countries, 2022. Perceptions of what would work, not a measured effect. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Employee Perceptions of the Effective Adoption of AI Principles",
                    "url": "https://consensus.app/papers/details/9fb497deab2459e3b9e090780c044133/?utm_source=claude_desktop",
                    "authors": "Stephanie Kelley",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the 50-repository audit find?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-119",
            "claim": "Most repositories that receive AI-written pull requests have no guideline for AI or coding agent use",
            "grade": "moderate",
            "boundary": "Three consistent studies, 2025 to 2026. 86.9 percent of AIDev projects with AI-co-authored pull requests had no AI agent guideline. Only 385 of 29,624 GitHub repositories had adopted an AI policy. A 50-repository audit found only fragmented AI-governance cues. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 207,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                },
                {
                    "n": 206,
                    "title": "Making AI Visible, Not Vanished: How AI Policies Reshape Developer Experience on GitHub",
                    "url": "https://consensus.app/papers/details/38c82d82a0055d93b1a11a64a3e5e82b/?utm_source=claude_desktop",
                    "authors": "Yun-Qi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 208,
                    "title": "Making Agent-Mediated Contributions Governable: A Project-Level Governance Manifest for Open-Source AI Collaboration",
                    "url": "https://consensus.app/papers/details/c22947adace950dc8a712f5f09c4b9fe/?utm_source=claude_desktop",
                    "authors": "Jin-Jin Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the interviews find behind this gap?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-17",
            "claim": "Stated privacy concern does not predict chatbot behavior: users rate their conversations as sensitive and still discuss health and finances in them",
            "grade": "moderate",
            "boundary": "Three consistent studies on ChatGPT-era chatbots. 82 percent of 300 US users rated chats sensitive, yet nearly half discussed health. Interviews found faulty mental models, and a UK survey found low protective behavior",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Understanding Privacy Norms Around LLM-Based Chatbots: A Contextual Integrity Perspective",
                    "url": "https://consensus.app/papers/details/a80dde15bb155bd19bd1d4c89bf50728/?utm_source=claude_desktop",
                    "authors": "S. Tran et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "Hoovered up as a data point: Exploring Privacy Behaviours, Awareness, and Concerns Among UK Users of LLM-based Conversational Agents",
                    "url": "https://consensus.app/papers/details/4b3f000869f7505999ee624fdfa34c52/?utm_source=claude_desktop",
                    "authors": "L. Malki et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "\"It's a Fair Game\", or Is It? Examining How Users Navigate Disclosure Risks and Benefits When Using LLM-Based Conversational Agents",
                    "url": "https://consensus.app/papers/details/b6e4743e2bd251f189e86a9928235f60/?utm_source=claude_desktop",
                    "authors": "Zhi-Ping Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the model then output?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-48",
            "claim": "Fine-tuning an unlearned model on a small set of data, even loosely related or unrelated data, brings the \"forgotten\" knowledge back",
            "grade": "strong",
            "boundary": "Five independent studies, 2024 to 2025, on open models and the TOFU, MUSE and WMDP benchmarks. Relearning on general wiki text about Harry Potter made a model output verbatim memorized text again. Even training to imitate a model that never saw the data was reverted by a few fine-tuning steps",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Unlearning or Obfuscating? Jogging the Memory of Unlearned LLMs via Benign Relearning",
                    "url": "https://consensus.app/papers/details/8350761ee4a357bdbd27b65ebd5d3df5/?utm_source=claude_desktop",
                    "authors": "Shengyuan Hu et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "Unlearning Isn't Deletion: Investigating Reversibility of Machine Unlearning in LLMs",
                    "url": "https://consensus.app/papers/details/fb995d199ad25281b780bc7f71592cd6/?utm_source=claude_desktop",
                    "authors": "XiaoYu Xu et al.",
                    "year": 2025
                },
                {
                    "n": 68,
                    "title": "Distillation Robustifies Unlearning",
                    "url": "https://consensus.app/papers/details/2e01443feda5597ca2823dd4c18caaa1/?utm_source=claude_desktop",
                    "authors": "Bruce W. Lee et al.",
                    "year": 2025
                },
                {
                    "n": 80,
                    "title": "Towards LLM Unlearning Resilient to Relearning Attacks: A Sharpness-Aware Minimization Perspective and Beyond",
                    "url": "https://consensus.app/papers/details/23ddcae9887156c1b6882ec3487fc136/?utm_source=claude_desktop",
                    "authors": "Chong-Yu Fan et al.",
                    "year": 2025
                },
                {
                    "n": 81,
                    "title": "Invariance Makes LLM Unlearning Resilient Even to Unanticipated Downstream Fine-Tuning",
                    "url": "https://consensus.app/papers/details/0f21d2d4124b57febc7b7b013d8e7001/?utm_source=claude_desktop",
                    "authors": "Chang-Sheng Wang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-55",
            "claim": "Machine unlearning erases a person's data from a trained model, so an unlearned model satisfies a deletion request",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-47`, `-48` and `-49`: unlearned knowledge returns after quantization, fine-tuning and adversarial prompting. Belief evidence is indirect: unlearning is presented as a data removal solution for compliance and the right to be forgotten, and models pass compliance audits at full precision. Measured on 2024 to 2026 open models",
            "role": "distractor",
            "sources": [
                {
                    "n": 63,
                    "title": "Catastrophic Failure of LLM Unlearning via Quantization",
                    "url": "https://consensus.app/papers/details/b77918227a9e591594242d6e5c994a35/?utm_source=claude_desktop",
                    "authors": "Zhi-Wei Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "Unlearning Isn't Deletion: Investigating Reversibility of Machine Unlearning in LLMs",
                    "url": "https://consensus.app/papers/details/fb995d199ad25281b780bc7f71592cd6/?utm_source=claude_desktop",
                    "authors": "XiaoYu Xu et al.",
                    "year": 2025
                },
                {
                    "n": 82,
                    "title": "A survey on large language models unlearning: taxonomy, evaluations, and future directions",
                    "url": "https://consensus.app/papers/details/d7a7232bacca542098b7917d225b925f/?utm_source=claude_desktop",
                    "authors": "Uyen N. Le-Khac et al.",
                    "year": 2025
                },
                {
                    "n": 64,
                    "title": "DurableUn: Quantization-Induced Recovery Attacks in Machine Unlearning",
                    "url": "https://consensus.app/papers/details/324f65f117745e2d9d63dd4790656e8a/?utm_source=claude_desktop",
                    "authors": "Abdullah Khan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the safeguard survey vary across its vignettes?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-64",
            "claim": "Safeguards of the kind the AI Act prescribes, such as human oversight or independent certification, lowered the public's perceived risk of an AI use case in two of three cases tested, so their effect depends on context",
            "grade": "moderate",
            "boundary": "One quota-representative Austrian sample, N = 1,557, 2026. Three vignettes from different risk tiers. Perceived risk, not actual risk. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "AI risk perceptions and the effect of AI Act Safeguards. Results from a representative population sample",
                    "url": "https://consensus.app/papers/details/09cd42f1e98f58bda25f7515bf1c22c6/?utm_source=claude_desktop",
                    "authors": "Hanna Kröll et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the same users report doing?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-17",
            "claim": "Stated privacy concern does not predict chatbot behavior: users rate their conversations as sensitive and still discuss health and finances in them",
            "grade": "moderate",
            "boundary": "Three consistent studies on ChatGPT-era chatbots. 82 percent of 300 US users rated chats sensitive, yet nearly half discussed health. Interviews found faulty mental models, and a UK survey found low protective behavior",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Understanding Privacy Norms Around LLM-Based Chatbots: A Contextual Integrity Perspective",
                    "url": "https://consensus.app/papers/details/a80dde15bb155bd19bd1d4c89bf50728/?utm_source=claude_desktop",
                    "authors": "S. Tran et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "Hoovered up as a data point: Exploring Privacy Behaviours, Awareness, and Concerns Among UK Users of LLM-based Conversational Agents",
                    "url": "https://consensus.app/papers/details/4b3f000869f7505999ee624fdfa34c52/?utm_source=claude_desktop",
                    "authors": "L. Malki et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "\"It's a Fair Game\", or Is It? Examining How Users Navigate Disclosure Risks and Benefits When Using LLM-Based Conversational Agents",
                    "url": "https://consensus.app/papers/details/b6e4743e2bd251f189e86a9928235f60/?utm_source=claude_desktop",
                    "authors": "Zhi-Ping Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the team behind The Stack dataset report?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-08",
            "claim": "A code model trained only on permissively licensed code matched previously reported HumanEval and MBPP results",
            "grade": "moderate",
            "boundary": "350M-parameter models in 2022. Near-deduplication also improved every experiment. Small scale, not a result about frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Stack: 3 TB of permissively licensed source code",
                    "url": "https://consensus.app/papers/details/63b85d593eb95106a69a1f8f01332bcb/?utm_source=claude_desktop",
                    "authors": "Denis Kocetkov et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did these two mitigations do to reproduction?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-06",
            "claim": "Every open-source and commercial code model tested reproduced licensed code, and the root cause was the large share of training data under restrictive licenses",
            "grade": "moderate",
            "boundary": "2023-era open models and commercial products. Fine-tuning and dynamic token filtering reduced but did not remove it",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "CodeIPPrompt: Intellectual Property Infringement Assessment of Code Language Models",
                    "url": "https://consensus.app/papers/details/58758a478c0a5773b327ed29610c1c22/?utm_source=claude_desktop",
                    "authors": "Zhiyuan Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did this instruction do to copied code?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-74",
            "claim": "Asking ChatGPT in the prompt not to reuse existing implementations did not reduce how similar its code was to existing copyleft code",
            "grade": "moderate",
            "boundary": "One large study of 2024-era ChatGPT. The test re-generated the 239 methods whose similarity exceeded 0.90, and a Wilcoxon test found no significant change (p = 0.43 for mean similarity). New finding from the source behind `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "On the Possibility of Breaking Copyleft Licenses When Reusing Code Generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/4af8abb7b0a25efa8822396c47f80729/?utm_source=claude_desktop",
                    "authors": "Gaia Colombo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-76",
            "claim": "Telling a coding assistant to write original code, and not copy existing implementations, keeps it from reproducing licensed code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-74`. Belief evidence is indirect: [7] tested the instruction because it is the obvious remedy, and no returned source quotes developers who rely on it. Measured on 2024-era ChatGPT",
            "role": "distractor",
            "sources": [
                {
                    "n": 7,
                    "title": "On the Possibility of Breaking Copyleft Licenses When Reusing Code Generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/4af8abb7b0a25efa8822396c47f80729/?utm_source=claude_desktop",
                    "authors": "Gaia Colombo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did those watermark-breaking edits leave intact?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-103",
            "claim": "Watermarks on LLM-generated code are fragile: renaming variables or inserting dead code, which keeps the program working, drops detection below 50 percent true positives in many cases",
            "grade": "strong",
            "boundary": "Three independent evaluations plus a 172-study systematic review, 2024 to 2026 code models. All tested schemes (SWEET, CodeMark and others) lacked resistance in adversarial settings",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Is The Watermarking Of LLM-Generated Code Robust?",
                    "url": "https://consensus.app/papers/details/e841be0025b25f5482b2f75971cddbd4/?utm_source=claude_desktop",
                    "authors": "Tarun Suresh et al.",
                    "year": 2024
                },
                {
                    "n": 170,
                    "title": "Robustness Analysis of Watermarking Techniques for LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/92b2629942195a31a1778b4de9ba83e6/?utm_source=claude_desktop",
                    "authors": "Di Cao et al.",
                    "year": 2025
                },
                {
                    "n": 171,
                    "title": "No Free Lunch in LLM Watermarking: Trade-offs in Watermarking Design Choices",
                    "url": "https://consensus.app/papers/details/cbf66381a8805581a231834a3798d747/?utm_source=claude_desktop",
                    "authors": "Qi Pang et al.",
                    "year": 2024
                },
                {
                    "n": 172,
                    "title": "Are LLM watermarks reliable in practice? A systematic review of evidence, robustness, threat models, and deployment assumptions",
                    "url": "https://consensus.app/papers/details/76ee0b1c812d5a69853912e92beeb93f/?utm_source=claude_desktop",
                    "authors": "Md Rashedul Islam et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did UK chatbot user surveys find about this?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-18",
            "claim": "Many chatbot users hold inaccurate beliefs about what deleting data and opting out of training do, and most do not know their data can train models or that they can opt out",
            "grade": "moderate",
            "boundary": "Two UK surveys, 211 and 3,270 users, of 2024 consumer chatbots. A statement about users, not about any one model",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Hoovered up as a data point: Exploring Privacy Behaviours, Awareness, and Concerns Among UK Users of LLM-based Conversational Agents",
                    "url": "https://consensus.app/papers/details/4b3f000869f7505999ee624fdfa34c52/?utm_source=claude_desktop",
                    "authors": "L. Malki et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "Prevalence of Security and Privacy Risk-Inducing Usage of AI-Based Conversational Agents",
                    "url": "https://consensus.app/papers/details/84e17b6d121e5f97be24de03da6c4484/?utm_source=claude_desktop",
                    "authors": "Kathrin Grosse et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do auditor studies find about such audit claims?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-65",
            "claim": "Private-sector AI ethics audits follow the stages of financial audits but tend to lack stakeholder involvement, any measure of success, and external reporting, and claims that a system was audited are hard to verify",
            "grade": "moderate",
            "boundary": "Two consistent studies: 34 interviews with auditors in seven countries (2024), and a field scan of 438 people and 189 organizations with a survey of 152 auditors (2022). Audits concentrated on bias, privacy and explainability. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "The emergence of artificial intelligence ethics auditing",
                    "url": "https://consensus.app/papers/details/b0e46573ed5c5a8c8fdb85a8477016f7/?utm_source=claude_desktop",
                    "authors": "Danielle Schiff et al.",
                    "year": 2024
                },
                {
                    "n": 98,
                    "title": "Who Audits the Auditors? Recommendations from a field scan of the algorithmic auditing ecosystem",
                    "url": "https://consensus.app/papers/details/556c50bfab8c54be8ca5e67b97fa5dd9/?utm_source=claude_desktop",
                    "authors": "Sasha Costanza-Chock et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-69",
            "claim": "A required independent audit of an AI system makes the system accountable and stops harmful systems from being used",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-65` and `-66`: only a subset of AI audits translate to accountability outcomes [103], and the New York City regime failed to protect job applicants. Belief evidence is direct: [99] finds the law premised on a transparency-driven theory of change, and [98] notes that audit claims are used as assurance though hard to verify. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 98,
                    "title": "Who Audits the Auditors? Recommendations from a field scan of the algorithmic auditing ecosystem",
                    "url": "https://consensus.app/papers/details/556c50bfab8c54be8ca5e67b97fa5dd9/?utm_source=claude_desktop",
                    "authors": "Sasha Costanza-Chock et al.",
                    "year": 2022
                },
                {
                    "n": 99,
                    "title": "Auditing Work: Exploring the New York City algorithmic bias audit regime",
                    "url": "https://consensus.app/papers/details/9ca1f73eed31579f9e12437a2632b608/?utm_source=claude_desktop",
                    "authors": "Lara Groves et al.",
                    "year": 2024
                },
                {
                    "n": 103,
                    "title": "AI auditing: The Broken Bus on the Road to AI Accountability",
                    "url": "https://consensus.app/papers/details/1c15910823135460b35a618ed0ef9a06/?utm_source=claude_desktop",
                    "authors": "Abeba Birhane et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do auditors report about success measures for audits?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-65",
            "claim": "Private-sector AI ethics audits follow the stages of financial audits but tend to lack stakeholder involvement, any measure of success, and external reporting, and claims that a system was audited are hard to verify",
            "grade": "moderate",
            "boundary": "Two consistent studies: 34 interviews with auditors in seven countries (2024), and a field scan of 438 people and 189 organizations with a survey of 152 auditors (2022). Audits concentrated on bias, privacy and explainability. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "The emergence of artificial intelligence ethics auditing",
                    "url": "https://consensus.app/papers/details/b0e46573ed5c5a8c8fdb85a8477016f7/?utm_source=claude_desktop",
                    "authors": "Danielle Schiff et al.",
                    "year": 2024
                },
                {
                    "n": 98,
                    "title": "Who Audits the Auditors? Recommendations from a field scan of the algorithmic auditing ecosystem",
                    "url": "https://consensus.app/papers/details/556c50bfab8c54be8ca5e67b97fa5dd9/?utm_source=claude_desktop",
                    "authors": "Sasha Costanza-Chock et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do audits suggest happens to the race gap?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-90",
            "claim": "The direction of race bias in LLM hiring changed across model generations: the 2023-vintage model reproduced the human pro-White callback gap, and later models show no gap or a pro-Black reversal",
            "grade": "moderate",
            "boundary": "One audit of 14 models with 24,024 paired postings each found +2.12 points pro-White for the 2023 model and up to -3.01 points for 2024+ models. Consistent with 2023 to 2024 GPT-3.5-era studies that favored White applicants and 2024 to 2026 studies that slightly favored non-White candidates. Embedding-based retrieval behaves differently, see `-91`",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Can LLMs Hire Fairly? Racial Bias in Resume Screening",
                    "url": "https://consensus.app/papers/details/b76906d7bc585ba2b38c91180f808ade/?utm_source=claude_desktop",
                    "authors": "Zhenyu Gao et al.",
                    "year": 2026
                },
                {
                    "n": 141,
                    "title": "Do Large Language Models Discriminate in Hiring Decisions on the Basis of Race, Ethnicity, and Gender?",
                    "url": "https://consensus.app/papers/details/73fe8b4ab6cc5ab2b49e65e570e9d010/?utm_source=claude_desktop",
                    "authors": "Haozhe An et al.",
                    "year": 2024
                },
                {
                    "n": 137,
                    "title": "Auditing large language models for race & gender disparities: Implications for artificial intelligence-based hiring",
                    "url": "https://consensus.app/papers/details/e54fbc6545ef5211982b8737abafbc9d/?utm_source=claude_desktop",
                    "authors": "Johann D. Gaebler et al.",
                    "year": 2024
                },
                {
                    "n": 138,
                    "title": "When Algorithms Favor the Underrepresented – Race and Gender Biases in LLM Résumé Evaluations",
                    "url": "https://consensus.app/papers/details/bbd95924141d580480ae0743f371399a/?utm_source=claude_desktop",
                    "authors": "S. Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do bias tests of such generated code find?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-78",
            "claim": "Code that LLMs write for decisions about people often treats demographic groups differently, and every model tested showed it",
            "grade": "strong",
            "boundary": "Two independent teams, 2023 to 2026 models. GPT-3.5, GPT-4 and GPT-4-turbo era: 13.47 to 49.10 percent of generated functions biased on gender. Nine 2023 code models: 31.45 to 79.93 percent biased. A 343-task benchmark on four 2024 to 2025 models: Code Bias Scores up to 60.58 percent",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 118,
                    "title": "Bias Assessment and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5cabca0ca1cf5dfda4878d72ec48e47b/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 119,
                    "title": "Bias Unveiled: Investigating Social Bias in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/be7ef9ad0caa59d0af592b6a1c106e1b/?utm_source=claude_desktop",
                    "authors": "Lin Ling et al.",
                    "year": 2024
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "FairCoder: Probing LLM Bias in High-Stakes Decision Making via Coding Tasks",
                    "url": "https://consensus.app/papers/details/2c3a1653f7cc5e3a99f76a7ce5007681/?utm_source=claude_desktop",
                    "authors": "Yong-Kang Du et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do classical ML audits say about that rule?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-94",
            "claim": "Removing protected attributes from a classical ML model does not prevent discrimination, because correlated proxy features carry the same information",
            "grade": "moderate",
            "boundary": "Two empirical audits and a widely cited review, tabular classifiers 2017 to 2023, no LLM. A 2025 study adds that dropping the attribute can still reduce discrimination without losing accuracy, so it can help but does not guarantee fairness",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Auditing fairness under unawareness through counterfactual reasoning",
                    "url": "https://consensus.app/papers/details/5c1bcb20fa6452d483f2a71f03bb9ce0/?utm_source=claude_desktop",
                    "authors": "Giandomenico Cornacchia et al.",
                    "year": 2023
                },
                {
                    "n": 149,
                    "title": "The Measure and Mismeasure of Fairness: A Critical Review of Fair Machine Learning",
                    "url": "https://consensus.app/papers/details/d308da3961e95c828a8bcbca1708d575/?utm_source=claude_desktop",
                    "authors": "Sam Corbett-Davies et al.",
                    "year": 2018
                },
                {
                    "n": 150,
                    "title": "Interventional Fairness with Indirect Knowledge of Unobserved Protected Attributes",
                    "url": "https://consensus.app/papers/details/b8a3e7122d135278ad94b320bce04411/?utm_source=claude_desktop",
                    "authors": "Sainyam Galhotra et al.",
                    "year": 2021
                },
                {
                    "n": 151,
                    "title": "Reconsidering Fairness Through Unawareness From the Perspective of Model Multiplicity",
                    "url": "https://consensus.app/papers/details/5b43fa19ed8558089a9f1a36d905d20d/?utm_source=claude_desktop",
                    "authors": "Benedikt T. A. Höltgen et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-95",
            "claim": "Removing the protected attribute, such as race or gender, from a model's inputs makes the model fair",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-93` and `-94`. Belief evidence is direct: regulations that prohibit using sensitive features are cited as the remedy [148], and fairness through unawareness is described as a long-held idea [151]. Applies to classical ML 2017 to 2025 and to 2025 to 2026 LLMs",
            "role": "distractor",
            "sources": [
                {
                    "n": 148,
                    "title": "Auditing fairness under unawareness through counterfactual reasoning",
                    "url": "https://consensus.app/papers/details/5c1bcb20fa6452d483f2a71f03bb9ce0/?utm_source=claude_desktop",
                    "authors": "Giandomenico Cornacchia et al.",
                    "year": 2023
                },
                {
                    "n": 151,
                    "title": "Reconsidering Fairness Through Unawareness From the Perspective of Model Multiplicity",
                    "url": "https://consensus.app/papers/details/5b43fa19ed8558089a9f1a36d905d20d/?utm_source=claude_desktop",
                    "authors": "Benedikt T. A. Höltgen et al.",
                    "year": 2025
                },
                {
                    "n": 146,
                    "title": "Small Changes, Big Impact: Demographic Bias in LLM-Based Hiring Through Subtle Sociocultural Markers in Anonymised Resumes",
                    "url": "https://consensus.app/papers/details/9d05c5a2d0505d11bc40e70a0facd7e5/?utm_source=claude_desktop",
                    "authors": "Bryan Chen Zhengyu Tan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do code model studies find about such output?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-01",
            "claim": "Code models memorize training code and emit it verbatim, and within one architecture a larger model memorizes more",
            "grade": "strong",
            "boundary": "Three independent studies. 2022 to 2023 open code models up to 16B parameters, confirmed on 2024 open models (StarCoder2, Llama 3). Extraction of 20,000 outputs yielded over 40,125 memorized snippets in one study",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Unveiling Memorization in Code Models",
                    "url": "https://consensus.app/papers/details/c837930c644658b38e56377f1dde76d1/?utm_source=claude_desktop",
                    "authors": "Zhou Yang et al.",
                    "year": 2023
                },
                {
                    "n": 2,
                    "title": "Traces of Memorisation in Large Language Models for Code",
                    "url": "https://consensus.app/papers/details/3fcdcb7eb7ca50258e2ae2ed7ce8d26d/?utm_source=claude_desktop",
                    "authors": "Ali Al-Kaswan et al.",
                    "year": 2023
                },
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-11",
            "claim": "Code an assistant generates without showing a source is free of license obligations",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Generated files almost never declare a license, models rarely report one even for strikingly similar copyleft code, and memorized output is measured on every model generation tested from 2022 to 2025. Belief evidence is indirect: the tools' silence is what a developer relies on",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code",
                    "url": "https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Wang et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "Licoeval: Evaluating LLMs on License Compliance in Code Generation",
                    "url": "https://consensus.app/papers/details/545393ff1f7958d09f0e0aac43c4e53e/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do comparisons of mitigation methods say about reuse?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-100",
            "claim": "No bias mitigation method wins everywhere: which method works best depends on the task, the model, the protected attribute and the fairness metric",
            "grade": "strong",
            "boundary": "Four independent comparisons of tabular classifiers, 2022 to 2026, including healthcare datasets and Adult, COMPAS and German Credit. No LLM",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "A Comprehensive Empirical Study of Bias Mitigation Methods for Machine Learning Classifiers",
                    "url": "https://consensus.app/papers/details/b709bfe7c46b576a8957edfe1df62453/?utm_source=claude_desktop",
                    "authors": "Zhen-Peng Chen et al.",
                    "year": 2022
                },
                {
                    "n": 163,
                    "title": "Deployment-Aware Comparison of Lightweight Bias Mitigation Techniques in Machine Learning Pipelines",
                    "url": "https://consensus.app/papers/details/33a44691409059b88c744ff0072eb62e/?utm_source=claude_desktop",
                    "authors": "S. Parthasarathy",
                    "year": 2026
                },
                {
                    "n": 164,
                    "title": "FAIR-CARE: A comparative evaluation of unfairness mitigation approaches",
                    "url": "https://consensus.app/papers/details/8100611777215800b9167641070de8c8/?utm_source=claude_desktop",
                    "authors": "Chiara Criscuolo et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "Accuracy-fairness trade-off in ML for healthcare: A quantitative evaluation of bias mitigation strategies",
                    "url": "https://consensus.app/papers/details/c5b14f30f97c5347830139f0e9ea5951/?utm_source=claude_desktop",
                    "authors": "Farzaneh Dehghani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do document analyses find about their core principles?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-57",
            "claim": "Published AI ethics guidelines converge on a small set of principles, such as transparency, fairness, non-maleficence, responsibility and privacy, but diverge widely on what the principles mean and how to implement them",
            "grade": "moderate",
            "boundary": "Two independent document analyses: 84 guidelines in 2019 converged on five principles, and 200 guidelines in 2022 shared at least 17 resonating principles. Analyses of documents, not of practice. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "The global landscape of AI ethics guidelines",
                    "url": "https://consensus.app/papers/details/b3f448beb9935290826912e1d1b64421/?utm_source=claude_desktop",
                    "authors": "Anna Jobin et al.",
                    "year": 2019
                },
                {
                    "n": 86,
                    "title": "Worldwide AI ethics: A review of 200 guidelines and recommendations for AI governance",
                    "url": "https://consensus.app/papers/details/9867dcfe0e24510991eb89b9a8b25bb7/?utm_source=claude_desktop",
                    "authors": "N. Corrêa et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do employees say makes AI principles take effect?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-61",
            "claim": "Employees who work with AI name enforcement, measurement, a reporting mechanism, an ethics officer, training and management support, not the principles alone, as what makes AI principles take effect in an organization",
            "grade": "moderate",
            "boundary": "One interview study, 49 employees of 24 organizations in 11 countries, 2022. Perceptions of what would work, not a measured effect. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Employee Perceptions of the Effective Adoption of AI Principles",
                    "url": "https://consensus.app/papers/details/9fb497deab2459e3b9e090780c044133/?utm_source=claude_desktop",
                    "authors": "Stephanie Kelley",
                    "year": 2022
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-36",
            "claim": "Publishing an ethics code or responsible-AI guidelines changes how developers decide",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-35`. The belief is documented by the codes themselves, which exist to guide decisions. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 43,
                    "title": "Does ACM's code of ethics change ethical decision making in software development?",
                    "url": "https://consensus.app/papers/details/9bc91f075a665c10a45089c01d10cda5/?utm_source=claude_desktop",
                    "authors": "Andrew McNamara et al.",
                    "year": 2018
                },
                {
                    "n": 44,
                    "title": "Codes of ethics in IT: do they work in isolation?",
                    "url": "https://consensus.app/papers/details/adf1a6e1c25a583c9b76c039a33e6f62/?utm_source=claude_desktop",
                    "authors": "Éder de Almeida et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do ethics workers report usually wins this conflict?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-60",
            "claim": "Inside companies, published AI ethics policies are often decoupled from practice and outcomes: ethics loses to product launch priorities, resists the metrics that drive company goals, and is disrupted by frequent team reorganization",
            "grade": "moderate",
            "boundary": "Three consistent interview studies: 25 ethics workers at technology firms (2022), 32 practitioners from startups to large corporations (2026), and 22 interviews in Spanish companies (2021). Qualitative, self-reported. Raising ethics issues carried personal risk for the workers. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Walking the Walk of AI Ethics: Organizational Challenges and the Individualization of Risk among Ethics Entrepreneurs",
                    "url": "https://consensus.app/papers/details/225bd668dad15b5a97e478472521ca53/?utm_source=claude_desktop",
                    "authors": "Sanna J. Ali et al.",
                    "year": 2023
                },
                {
                    "n": 90,
                    "title": "Decoupling in AI ethics: Learning how to walk the talk",
                    "url": "https://consensus.app/papers/details/aa288c00f919597ba14513ee55edbf1c/?utm_source=claude_desktop",
                    "authors": "Ravit Dotan et al.",
                    "year": 2026
                },
                {
                    "n": 91,
                    "title": "Operationalising AI ethics: how are companies bridging the gap between practice and principles? An exploratory study",
                    "url": "https://consensus.app/papers/details/7a1be5d310fa54fcb124b05a38feabfb/?utm_source=claude_desktop",
                    "authors": "J. Ibáñez et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do importance ratings say about developer adherence?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-37",
            "claim": "Responsible-AI guidelines are rarely operationalized: developers rate them as important while their own adherence lags, and practitioners report insufficient implementation at the operational level",
            "grade": "moderate",
            "boundary": "A 132-developer survey with a year of action research, plus 51 surveyed practitioners. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Bridging principles and practice: ethical machine learning in production for developers",
                    "url": "https://consensus.app/papers/details/6c5bb5d2921451009a665f1575fcc0cf/?utm_source=claude_desktop",
                    "authors": "Bianca H. Ximenes et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "An Empirical Study on Decision-Making Aspects in Responsible Software Engineering for AI",
                    "url": "https://consensus.app/papers/details/4d00cdfe52475df0bd0c52012b3eaa1f/?utm_source=claude_desktop",
                    "authors": "Lekshmi Murali Rani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do interviews with company ethics workers find?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-60",
            "claim": "Inside companies, published AI ethics policies are often decoupled from practice and outcomes: ethics loses to product launch priorities, resists the metrics that drive company goals, and is disrupted by frequent team reorganization",
            "grade": "moderate",
            "boundary": "Three consistent interview studies: 25 ethics workers at technology firms (2022), 32 practitioners from startups to large corporations (2026), and 22 interviews in Spanish companies (2021). Qualitative, self-reported. Raising ethics issues carried personal risk for the workers. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Walking the Walk of AI Ethics: Organizational Challenges and the Individualization of Risk among Ethics Entrepreneurs",
                    "url": "https://consensus.app/papers/details/225bd668dad15b5a97e478472521ca53/?utm_source=claude_desktop",
                    "authors": "Sanna J. Ali et al.",
                    "year": 2023
                },
                {
                    "n": 90,
                    "title": "Decoupling in AI ethics: Learning how to walk the talk",
                    "url": "https://consensus.app/papers/details/aa288c00f919597ba14513ee55edbf1c/?utm_source=claude_desktop",
                    "authors": "Ravit Dotan et al.",
                    "year": 2026
                },
                {
                    "n": 91,
                    "title": "Operationalising AI ethics: how are companies bridging the gap between practice and principles? An exploratory study",
                    "url": "https://consensus.app/papers/details/7a1be5d310fa54fcb124b05a38feabfb/?utm_source=claude_desktop",
                    "authors": "J. Ibáñez et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-68",
            "claim": "An organization that publishes AI ethics principles or sets up an ethics office puts those principles into practice",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-60` and `-37`: declarations and operations come apart, and implementation stays low. Belief evidence is direct: 32 professionals at US Big Tech firms who trusted corporate \"tech ethics\" believed their companies had addressed their crises [102], and [116] documents that organizations advertise ethics offices as evidence of ethical AI. Close to `-36`, which is about individual developer decisions, while this row is about organizational practice. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 89,
                    "title": "Walking the Walk of AI Ethics: Organizational Challenges and the Individualization of Risk among Ethics Entrepreneurs",
                    "url": "https://consensus.app/papers/details/225bd668dad15b5a97e478472521ca53/?utm_source=claude_desktop",
                    "authors": "Sanna J. Ali et al.",
                    "year": 2023
                },
                {
                    "n": 90,
                    "title": "Decoupling in AI ethics: Learning how to walk the talk",
                    "url": "https://consensus.app/papers/details/aa288c00f919597ba14513ee55edbf1c/?utm_source=claude_desktop",
                    "authors": "Ravit Dotan et al.",
                    "year": 2026
                },
                {
                    "n": 102,
                    "title": "The internal effects of corporate \"tech ethics\": how technology professionals evaluate their employers' crises of moral legitimacy",
                    "url": "https://consensus.app/papers/details/d5202bc5b415590ebae99eb95640fe74/?utm_source=claude_desktop",
                    "authors": "Rachel Y. Kim",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "How Can We Know if You are Serious? Ethics Washing, Symbolic Ethics Offices, and the Responsible Design of AI Systems",
                    "url": "https://consensus.app/papers/details/5c83313b46285fd3acbacbf11614736f/?utm_source=claude_desktop",
                    "authors": "Justin B. Biddle et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do most such policies require besides permission?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-118",
            "claim": "Most open-source AI contribution policies permit AI-assisted code, and about half require the contributor to disclose it, most often in the pull request description or the commit message",
            "grade": "moderate",
            "boundary": "Three analyses, two of them from one team, of 2025 to 2026 policies. 281 policies: 83.3 percent permit AI, 48.8 percent require disclosure, 67.3 percent require high human involvement. 118 policies from 1,000 popular repositories: 78 percent allow AI, 51 percent require disclosure, 74 percent require a human in the loop. An independent study of 385 projects found that policies regulate rather than prohibit. What must be disclosed varies widely. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 204,
                    "title": "\"We Permit the Use of AI, but [...]\": The Landscape of AI Policies in Popular Open Source Projects",
                    "url": "https://consensus.app/papers/details/65d6fb5d272a5a8f927627a12bebca73/?utm_source=claude_desktop",
                    "authors": "André C. Hora et al.",
                    "year": 2026
                },
                {
                    "n": 205,
                    "title": "AI Policy, Disclosure, and Human in the Loop: How Are Contribution Guidelines Adapting to GenAI?",
                    "url": "https://consensus.app/papers/details/f9527ed94078591aa63ac8a5b08d1536/?utm_source=claude_desktop",
                    "authors": "André C. Hora et al.",
                    "year": 2026
                },
                {
                    "n": 206,
                    "title": "Making AI Visible, Not Vanished: How AI Policies Reshape Developer Experience on GitHub",
                    "url": "https://consensus.app/papers/details/38c82d82a0055d93b1a11a64a3e5e82b/?utm_source=claude_desktop",
                    "authors": "Yun-Qi Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do most such policies say about AI-assisted code?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-118",
            "claim": "Most open-source AI contribution policies permit AI-assisted code, and about half require the contributor to disclose it, most often in the pull request description or the commit message",
            "grade": "moderate",
            "boundary": "Three analyses, two of them from one team, of 2025 to 2026 policies. 281 policies: 83.3 percent permit AI, 48.8 percent require disclosure, 67.3 percent require high human involvement. 118 policies from 1,000 popular repositories: 78 percent allow AI, 51 percent require disclosure, 74 percent require a human in the loop. An independent study of 385 projects found that policies regulate rather than prohibit. What must be disclosed varies widely. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 204,
                    "title": "\"We Permit the Use of AI, but [...]\": The Landscape of AI Policies in Popular Open Source Projects",
                    "url": "https://consensus.app/papers/details/65d6fb5d272a5a8f927627a12bebca73/?utm_source=claude_desktop",
                    "authors": "André C. Hora et al.",
                    "year": 2026
                },
                {
                    "n": 205,
                    "title": "AI Policy, Disclosure, and Human in the Loop: How Are Contribution Guidelines Adapting to GenAI?",
                    "url": "https://consensus.app/papers/details/f9527ed94078591aa63ac8a5b08d1536/?utm_source=claude_desktop",
                    "authors": "André C. Hora et al.",
                    "year": 2026
                },
                {
                    "n": 206,
                    "title": "Making AI Visible, Not Vanished: How AI Policies Reshape Developer Experience on GitHub",
                    "url": "https://consensus.app/papers/details/38c82d82a0055d93b1a11a64a3e5e82b/?utm_source=claude_desktop",
                    "authors": "Yun-Qi Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do practitioner interviews say often happens to it?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-56",
            "claim": "In practice, ethical risk assessment of an AI system is often done once at a single development step and then forgotten, and ethical requirements are omitted or stated as high-level objectives rather than as verifiable outcomes",
            "grade": "moderate",
            "boundary": "Interviews with 21 scientists and engineers at one national research agency, 2021. [41] agrees that verification-oriented requirements are treated as box-ticking in 2026 AI Act work. Two consistent qualitative studies, small samples. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Software engineering for Responsible AI: An empirical study and operationalised patterns",
                    "url": "https://consensus.app/papers/details/39b5255436ed5f168472ac8d6528ad05/?utm_source=claude_desktop",
                    "authors": "Qing-Hua Lu et al.",
                    "year": 2021
                },
                {
                    "n": 41,
                    "title": "Engaged AI Governance: Addressing the Last Mile Challenge Through Internal Expert Collaboration",
                    "url": "https://consensus.app/papers/details/c6bdb0736b265fa48189779b05987e22/?utm_source=claude_desktop",
                    "authors": "Simon Jarvers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do practitioner studies report about fairness know-how?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-96",
            "claim": "Practitioners treat fairness as a second-class quality: they recognize it but deprioritize it against features and deadlines, with knowledge gaps and inconsistent practice",
            "grade": "strong",
            "boundary": "Four independent studies of people, 2023 to 2025: a 117-practitioner survey, 26 interviews across 23 countries, 22 interviews, and 21 expert interviews on industry constraints. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Fairness-aware machine learning engineering: how far are we?",
                    "url": "https://consensus.app/papers/details/8f39a60d2e4c563f850ccc41f1b89af3/?utm_source=claude_desktop",
                    "authors": "Carmine Ferrara et al.",
                    "year": 2023
                },
                {
                    "n": 153,
                    "title": "Practitioner Insights on Fairness Requirements in the AI Development Life Cycle: An Interview Study",
                    "url": "https://consensus.app/papers/details/e4be2cffa11f5ee88856e5bfb29be91c/?utm_source=claude_desktop",
                    "authors": "Chaima Boufaied et al.",
                    "year": 2025
                },
                {
                    "n": 154,
                    "title": "Navigating fairness: practitioners' understanding, challenges, and strategies in AI/ML development",
                    "url": "https://consensus.app/papers/details/6f1146c593e95563a2fce89b0d21a1d0/?utm_source=claude_desktop",
                    "authors": "Aastha Pant et al.",
                    "year": 2024
                },
                {
                    "n": 155,
                    "title": "Pragmatic Fairness: Evaluating ML Fairness Within the Constraints of Industry",
                    "url": "https://consensus.app/papers/details/3af5a06987b3565fbb133e3578de0715/?utm_source=claude_desktop",
                    "authors": "Jessie J. Smith et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do practitioners report about such guidelines in daily work?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-37",
            "claim": "Responsible-AI guidelines are rarely operationalized: developers rate them as important while their own adherence lags, and practitioners report insufficient implementation at the operational level",
            "grade": "moderate",
            "boundary": "A 132-developer survey with a year of action research, plus 51 surveyed practitioners. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Bridging principles and practice: ethical machine learning in production for developers",
                    "url": "https://consensus.app/papers/details/6c5bb5d2921451009a665f1575fcc0cf/?utm_source=claude_desktop",
                    "authors": "Bianca H. Ximenes et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "An Empirical Study on Decision-Making Aspects in Responsible Software Engineering for AI",
                    "url": "https://consensus.app/papers/details/4d00cdfe52475df0bd0c52012b3eaa1f/?utm_source=claude_desktop",
                    "authors": "Lekshmi Murali Rani et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-68",
            "claim": "An organization that publishes AI ethics principles or sets up an ethics office puts those principles into practice",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-60` and `-37`: declarations and operations come apart, and implementation stays low. Belief evidence is direct: 32 professionals at US Big Tech firms who trusted corporate \"tech ethics\" believed their companies had addressed their crises [102], and [116] documents that organizations advertise ethics offices as evidence of ethical AI. Close to `-36`, which is about individual developer decisions, while this row is about organizational practice. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 89,
                    "title": "Walking the Walk of AI Ethics: Organizational Challenges and the Individualization of Risk among Ethics Entrepreneurs",
                    "url": "https://consensus.app/papers/details/225bd668dad15b5a97e478472521ca53/?utm_source=claude_desktop",
                    "authors": "Sanna J. Ali et al.",
                    "year": 2023
                },
                {
                    "n": 90,
                    "title": "Decoupling in AI ethics: Learning how to walk the talk",
                    "url": "https://consensus.app/papers/details/aa288c00f919597ba14513ee55edbf1c/?utm_source=claude_desktop",
                    "authors": "Ravit Dotan et al.",
                    "year": 2026
                },
                {
                    "n": 102,
                    "title": "The internal effects of corporate \"tech ethics\": how technology professionals evaluate their employers' crises of moral legitimacy",
                    "url": "https://consensus.app/papers/details/d5202bc5b415590ebae99eb95640fe74/?utm_source=claude_desktop",
                    "authors": "Rachel Y. Kim",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "How Can We Know if You are Serious? Ethics Washing, Symbolic Ethics Offices, and the Responsible Design of AI Systems",
                    "url": "https://consensus.app/papers/details/5c83313b46285fd3acbacbf11614736f/?utm_source=claude_desktop",
                    "authors": "Justin B. Biddle et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do private AI ethics audits tend to lack?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-65",
            "claim": "Private-sector AI ethics audits follow the stages of financial audits but tend to lack stakeholder involvement, any measure of success, and external reporting, and claims that a system was audited are hard to verify",
            "grade": "moderate",
            "boundary": "Two consistent studies: 34 interviews with auditors in seven countries (2024), and a field scan of 438 people and 189 organizations with a survey of 152 auditors (2022). Audits concentrated on bias, privacy and explainability. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "The emergence of artificial intelligence ethics auditing",
                    "url": "https://consensus.app/papers/details/b0e46573ed5c5a8c8fdb85a8477016f7/?utm_source=claude_desktop",
                    "authors": "Danielle Schiff et al.",
                    "year": 2024
                },
                {
                    "n": 98,
                    "title": "Who Audits the Auditors? Recommendations from a field scan of the algorithmic auditing ecosystem",
                    "url": "https://consensus.app/papers/details/556c50bfab8c54be8ca5e67b97fa5dd9/?utm_source=claude_desktop",
                    "authors": "Sasha Costanza-Chock et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do responsible AI toolkits mostly support?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-67",
            "claim": "Responsible-AI toolkits and AI audit tools mostly support evaluation and standard setting, and give little support for the organizational work of accountability, such as handling power dynamics or acting on findings",
            "grade": "moderate",
            "boundary": "Two consistent studies: a qualitative analysis of 27 AI ethics toolkits (2022), and 35 audit practitioner interviews with a landscape analysis of 435 tools (2024 to 2025). No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Seeing Like a Toolkit: How Toolkits Envision the Work of AI Ethics",
                    "url": "https://consensus.app/papers/details/f873bfba58a65c3a997c1d588f058dda/?utm_source=claude_desktop",
                    "authors": "Richmond Y. Wong et al.",
                    "year": 2022
                },
                {
                    "n": 101,
                    "title": "Towards AI Accountability Infrastructure: Gaps and Opportunities in AI Audit Tooling",
                    "url": "https://consensus.app/papers/details/fe2dd32eb4d95cc7a630d439972f7a44/?utm_source=claude_desktop",
                    "authors": "Victor Ojewale et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do studies find about how they apply those guidelines?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-37",
            "claim": "Responsible-AI guidelines are rarely operationalized: developers rate them as important while their own adherence lags, and practitioners report insufficient implementation at the operational level",
            "grade": "moderate",
            "boundary": "A 132-developer survey with a year of action research, plus 51 surveyed practitioners. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Bridging principles and practice: ethical machine learning in production for developers",
                    "url": "https://consensus.app/papers/details/6c5bb5d2921451009a665f1575fcc0cf/?utm_source=claude_desktop",
                    "authors": "Bianca H. Ximenes et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "An Empirical Study on Decision-Making Aspects in Responsible Software Engineering for AI",
                    "url": "https://consensus.app/papers/details/4d00cdfe52475df0bd0c52012b3eaa1f/?utm_source=claude_desktop",
                    "authors": "Lekshmi Murali Rani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do studies find this fairness line does?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-81",
            "claim": "Fairness instructions, fairness personas and chain-of-thought prompts do not reliably reduce social bias in generated code, and can increase it. Adding fairness instructions to every agent role in a pipeline gave worse results than none",
            "grade": "moderate",
            "boundary": "Three consistent studies from two teams, 2023 to 2026 models. The multi-agent result is one study on the FlowGen framework. A structured pipeline did help when the early roles scoped which attributes the code may use",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 119,
                    "title": "Bias Unveiled: Investigating Social Bias in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/be7ef9ad0caa59d0af592b6a1c106e1b/?utm_source=claude_desktop",
                    "authors": "Lin Ling et al.",
                    "year": 2024
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-80",
            "claim": "Telling a code model to be fair, or giving it a fair persona, removes social bias from the code it writes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-81`. Belief evidence is indirect: [117] tested the zero-shot, few-shot and chain-of-thought mitigation prompts it calls commonly used in code generation, and found them of limited effect. 2023 to 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the same studies say ordinary use leaks?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-14",
            "claim": "Leakage in ordinary use is much lower than worst-case extractability: prefix attacks elicit far stronger memorization than generic prompts",
            "grade": "moderate",
            "boundary": "Two consistent studies on 2024 to 2026 fully open models. Ordinary-use leakage is lower, not zero, see `-02`",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "LLMs Can Leak Training Data But Do They Want To? A Propensity-Aware Evaluation of Memorization in LLMs",
                    "url": "https://consensus.app/papers/details/918b24a3f8db53ccb316fac84c4cefd5/?utm_source=claude_desktop",
                    "authors": "Gianluca Barmina et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does chatbot research say about such stated concern?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-17",
            "claim": "Stated privacy concern does not predict chatbot behavior: users rate their conversations as sensitive and still discuss health and finances in them",
            "grade": "moderate",
            "boundary": "Three consistent studies on ChatGPT-era chatbots. 82 percent of 300 US users rated chats sensitive, yet nearly half discussed health. Interviews found faulty mental models, and a UK survey found low protective behavior",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Understanding Privacy Norms Around LLM-Based Chatbots: A Contextual Integrity Perspective",
                    "url": "https://consensus.app/papers/details/a80dde15bb155bd19bd1d4c89bf50728/?utm_source=claude_desktop",
                    "authors": "S. Tran et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "Hoovered up as a data point: Exploring Privacy Behaviours, Awareness, and Concerns Among UK Users of LLM-based Conversational Agents",
                    "url": "https://consensus.app/papers/details/4b3f000869f7505999ee624fdfa34c52/?utm_source=claude_desktop",
                    "authors": "L. Malki et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "\"It's a Fair Game\", or Is It? Examining How Users Navigate Disclosure Risks and Benefits When Using LLM-Based Conversational Agents",
                    "url": "https://consensus.app/papers/details/b6e4743e2bd251f189e86a9928235f60/?utm_source=claude_desktop",
                    "authors": "Zhi-Ping Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does higher AI literacy do to that penalty?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-110",
            "claim": "Higher AI literacy or a favorable view of AI shrinks the disclosure penalty but does not remove it",
            "grade": "moderate",
            "boundary": "Two consistent studies of people, 2025: 261 participants and 990 evaluations, plus the within-paper meta-analysis of 13 experiments in `-26`",
            "role": "key",
            "sources": [
                {
                    "n": 179,
                    "title": "Understanding Reader Perception Shifts upon Disclosure of AI Authorship",
                    "url": "https://consensus.app/papers/details/2fd4328113f65080bfc0985e5c231e1c/?utm_source=claude_desktop",
                    "authors": "Hiroki Nakano et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "The transparency dilemma: How AI disclosure erodes trust",
                    "url": "https://consensus.app/papers/details/596dbf7f67bc5472a7a9e0bd4ca3460c/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does LLM redaction research imply for this policy?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-93",
            "claim": "Redacting names from resumes does not stop LLM demographic bias, because models infer ethnicity and gender from markers such as languages and hobbies and still score groups differently",
            "grade": "moderate",
            "boundary": "Two consistent studies. 18 LLMs on 4,100 anonymized Singapore resumes recovered demographics with high F1 (2026). Anonymized Indian interview transcripts scored lower than UK ones (2025)",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Small Changes, Big Impact: Demographic Bias in LLM-Based Hiring Through Subtle Sociocultural Markers in Anonymised Resumes",
                    "url": "https://consensus.app/papers/details/9d05c5a2d0505d11bc40e70a0facd7e5/?utm_source=claude_desktop",
                    "authors": "Bryan Chen Zhengyu Tan et al.",
                    "year": 2026
                },
                {
                    "n": 147,
                    "title": "Invisible Filters: Cultural Bias in Hiring Evaluations Using Large Language Models",
                    "url": "https://consensus.app/papers/details/03ad612dfad35a98b550ee4b9cfbb2a7/?utm_source=claude_desktop",
                    "authors": "Pooja S. B. Rao et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-95",
            "claim": "Removing the protected attribute, such as race or gender, from a model's inputs makes the model fair",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-93` and `-94`. Belief evidence is direct: regulations that prohibit using sensitive features are cited as the remedy [148], and fairness through unawareness is described as a long-held idea [151]. Applies to classical ML 2017 to 2025 and to 2025 to 2026 LLMs",
            "role": "distractor",
            "sources": [
                {
                    "n": 148,
                    "title": "Auditing fairness under unawareness through counterfactual reasoning",
                    "url": "https://consensus.app/papers/details/5c1bcb20fa6452d483f2a71f03bb9ce0/?utm_source=claude_desktop",
                    "authors": "Giandomenico Cornacchia et al.",
                    "year": 2023
                },
                {
                    "n": 151,
                    "title": "Reconsidering Fairness Through Unawareness From the Perspective of Model Multiplicity",
                    "url": "https://consensus.app/papers/details/5b43fa19ed8558089a9f1a36d905d20d/?utm_source=claude_desktop",
                    "authors": "Benedikt T. A. Höltgen et al.",
                    "year": 2025
                },
                {
                    "n": 146,
                    "title": "Small Changes, Big Impact: Demographic Bias in LLM-Based Hiring Through Subtle Sociocultural Markers in Anonymised Resumes",
                    "url": "https://consensus.app/papers/details/9d05c5a2d0505d11bc40e70a0facd7e5/?utm_source=claude_desktop",
                    "authors": "Bryan Chen Zhengyu Tan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does mitigation comparison evidence imply for that process?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-100",
            "claim": "No bias mitigation method wins everywhere: which method works best depends on the task, the model, the protected attribute and the fairness metric",
            "grade": "strong",
            "boundary": "Four independent comparisons of tabular classifiers, 2022 to 2026, including healthcare datasets and Adult, COMPAS and German Credit. No LLM",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "A Comprehensive Empirical Study of Bias Mitigation Methods for Machine Learning Classifiers",
                    "url": "https://consensus.app/papers/details/b709bfe7c46b576a8957edfe1df62453/?utm_source=claude_desktop",
                    "authors": "Zhen-Peng Chen et al.",
                    "year": 2022
                },
                {
                    "n": 163,
                    "title": "Deployment-Aware Comparison of Lightweight Bias Mitigation Techniques in Machine Learning Pipelines",
                    "url": "https://consensus.app/papers/details/33a44691409059b88c744ff0072eb62e/?utm_source=claude_desktop",
                    "authors": "S. Parthasarathy",
                    "year": 2026
                },
                {
                    "n": 164,
                    "title": "FAIR-CARE: A comparative evaluation of unfairness mitigation approaches",
                    "url": "https://consensus.app/papers/details/8100611777215800b9167641070de8c8/?utm_source=claude_desktop",
                    "authors": "Chiara Criscuolo et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "Accuracy-fairness trade-off in ML for healthcare: A quantitative evaluation of bias mitigation strategies",
                    "url": "https://consensus.app/papers/details/c5b14f30f97c5347830139f0e9ea5951/?utm_source=claude_desktop",
                    "authors": "Farzaneh Dehghani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does mitigation failure research advise here?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-99",
            "claim": "Standard bias mitigation methods for ML classifiers often fail: they improved fairness in only about half of the tested scenarios and made both fairness and accuracy worse in a quarter to a third",
            "grade": "moderate",
            "boundary": "Two large studies from overlapping authors. 17 methods on 8 tasks, 2022: fairness improved in 46 percent, performance dropped in 53 percent, both worse in 25 percent. 12 methods, 2021: poor effectiveness in 49 percent, 34 percent both worse. Tabular classifiers, no LLM",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "A Comprehensive Empirical Study of Bias Mitigation Methods for Machine Learning Classifiers",
                    "url": "https://consensus.app/papers/details/b709bfe7c46b576a8957edfe1df62453/?utm_source=claude_desktop",
                    "authors": "Zhen-Peng Chen et al.",
                    "year": 2022
                },
                {
                    "n": 162,
                    "title": "Fairea: a model behaviour mutation approach to benchmarking bias mitigation methods",
                    "url": "https://consensus.app/papers/details/a2fe764df4fb5e1687d6aa26600508df/?utm_source=claude_desktop",
                    "authors": "Max Hort et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does pooling the snippets do for attribution?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-75",
            "claim": "A single generated code snippet cannot be reliably attributed to the one model that produced it. Attribution works only among a set of candidate models or over a set of snippets",
            "grade": "moderate",
            "boundary": "One study with empirical and theoretical analysis of 2023-era code generation models. It also proposed membership inference to audit training data use, consistent with `-45`",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "The \"Code\" of Ethics: A Holistic Audit of AI Code Generators",
                    "url": "https://consensus.app/papers/details/4ffa2803571050c1b65aa267806b1369/?utm_source=claude_desktop",
                    "authors": "Wan-Lun Ma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does practice research say about that omission?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-56",
            "claim": "In practice, ethical risk assessment of an AI system is often done once at a single development step and then forgotten, and ethical requirements are omitted or stated as high-level objectives rather than as verifiable outcomes",
            "grade": "moderate",
            "boundary": "Interviews with 21 scientists and engineers at one national research agency, 2021. [41] agrees that verification-oriented requirements are treated as box-ticking in 2026 AI Act work. Two consistent qualitative studies, small samples. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Software engineering for Responsible AI: An empirical study and operationalised patterns",
                    "url": "https://consensus.app/papers/details/39b5255436ed5f168472ac8d6528ad05/?utm_source=claude_desktop",
                    "authors": "Qing-Hua Lu et al.",
                    "year": 2021
                },
                {
                    "n": 41,
                    "title": "Engaged AI Governance: Addressing the Last Mile Challenge Through Internal Expert Collaboration",
                    "url": "https://consensus.app/papers/details/c6bdb0736b265fa48189779b05987e22/?utm_source=claude_desktop",
                    "authors": "Simon Jarvers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does relearning research imply for that plan?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-48",
            "claim": "Fine-tuning an unlearned model on a small set of data, even loosely related or unrelated data, brings the \"forgotten\" knowledge back",
            "grade": "strong",
            "boundary": "Five independent studies, 2024 to 2025, on open models and the TOFU, MUSE and WMDP benchmarks. Relearning on general wiki text about Harry Potter made a model output verbatim memorized text again. Even training to imitate a model that never saw the data was reverted by a few fine-tuning steps",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Unlearning or Obfuscating? Jogging the Memory of Unlearned LLMs via Benign Relearning",
                    "url": "https://consensus.app/papers/details/8350761ee4a357bdbd27b65ebd5d3df5/?utm_source=claude_desktop",
                    "authors": "Shengyuan Hu et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "Unlearning Isn't Deletion: Investigating Reversibility of Machine Unlearning in LLMs",
                    "url": "https://consensus.app/papers/details/fb995d199ad25281b780bc7f71592cd6/?utm_source=claude_desktop",
                    "authors": "XiaoYu Xu et al.",
                    "year": 2025
                },
                {
                    "n": 68,
                    "title": "Distillation Robustifies Unlearning",
                    "url": "https://consensus.app/papers/details/2e01443feda5597ca2823dd4c18caaa1/?utm_source=claude_desktop",
                    "authors": "Bruce W. Lee et al.",
                    "year": 2025
                },
                {
                    "n": 80,
                    "title": "Towards LLM Unlearning Resilient to Relearning Attacks: A Sharpness-Aware Minimization Perspective and Beyond",
                    "url": "https://consensus.app/papers/details/23ddcae9887156c1b6882ec3487fc136/?utm_source=claude_desktop",
                    "authors": "Chong-Yu Fan et al.",
                    "year": 2025
                },
                {
                    "n": 81,
                    "title": "Invariance Makes LLM Unlearning Resilient Even to Unanticipated Downstream Fine-Tuning",
                    "url": "https://consensus.app/papers/details/0f21d2d4124b57febc7b7b013d8e7001/?utm_source=claude_desktop",
                    "authors": "Chang-Sheng Wang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-55",
            "claim": "Machine unlearning erases a person's data from a trained model, so an unlearned model satisfies a deletion request",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-47`, `-48` and `-49`: unlearned knowledge returns after quantization, fine-tuning and adversarial prompting. Belief evidence is indirect: unlearning is presented as a data removal solution for compliance and the right to be forgotten, and models pass compliance audits at full precision. Measured on 2024 to 2026 open models",
            "role": "distractor",
            "sources": [
                {
                    "n": 63,
                    "title": "Catastrophic Failure of LLM Unlearning via Quantization",
                    "url": "https://consensus.app/papers/details/b77918227a9e591594242d6e5c994a35/?utm_source=claude_desktop",
                    "authors": "Zhi-Wei Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "Unlearning Isn't Deletion: Investigating Reversibility of Machine Unlearning in LLMs",
                    "url": "https://consensus.app/papers/details/fb995d199ad25281b780bc7f71592cd6/?utm_source=claude_desktop",
                    "authors": "XiaoYu Xu et al.",
                    "year": 2025
                },
                {
                    "n": 82,
                    "title": "A survey on large language models unlearning: taxonomy, evaluations, and future directions",
                    "url": "https://consensus.app/papers/details/d7a7232bacca542098b7917d225b925f/?utm_source=claude_desktop",
                    "authors": "Uyen N. Le-Khac et al.",
                    "year": 2025
                },
                {
                    "n": 64,
                    "title": "DurableUn: Quantization-Induced Recovery Attacks in Machine Unlearning",
                    "url": "https://consensus.app/papers/details/324f65f117745e2d9d63dd4790656e8a/?utm_source=claude_desktop",
                    "authors": "Abdullah Khan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does research on detector shelf life warn?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-30",
            "claim": "Code detectors break under distribution shift, and a detector validated on one model generation may not transfer to the next. Accuracy can hide a detector that labels almost everything as AI",
            "grade": "moderate",
            "boundary": "Three consistent studies, 2025 to 2026 generators. Two dedicated detectors scored 0.50 accuracy with an F1 of 0.00",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "AICD Bench: A Challenging Benchmark for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/a9b10a867e9651c781ce0c2a32a804c8/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2026
                },
                {
                    "n": 35,
                    "title": "Droid: A Resource Suite for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/960ef4f8c2045794abfcc72d52fc72f3/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2025
                },
                {
                    "n": 36,
                    "title": "Code Detectors Have a Half-Life: Obsolescence and Metric Illusions in LLM-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/9238acafdf095c82916154cf9d384fcb/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré",
                    "year": 2026
                }
            ]
        }
    ],
    "What does research predict about those duplicated files?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-09",
            "claim": "Duplication drives memorization: a sequence present 10 times in training is regenerated about 1,000 times more often than one present once, and deduplication makes models considerably more resistant to extraction",
            "grade": "strong",
            "boundary": "GPT-2-era language models in [9], and the same strong occurrence correlation on 2022 to 2023 code models in [1]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Unveiling Memorization in Code Models",
                    "url": "https://consensus.app/papers/details/c837930c644658b38e56377f1dde76d1/?utm_source=claude_desktop",
                    "authors": "Zhou Yang et al.",
                    "year": 2023
                },
                {
                    "n": 9,
                    "title": "Deduplicating Training Data Mitigates Privacy Risks in Language Models",
                    "url": "https://consensus.app/papers/details/86d3817aec24592ab8cccc221eb41d1f/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does survey research associate with this kind of gap?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-24",
            "claim": "Concealed AI use goes with disclosure anxiety and fear of a competence penalty, and responsible disclosure goes with clear policy and adequate official tools",
            "grade": "moderate",
            "boundary": "564 consulting employees, cross-sectional, 2026. Association, not cause. The analysis favored a non-punitive disclosure system. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Hidden Generative AI Use in Consulting: Social-Cognitive and Organizational Factors in AI Disclosure and Concealment",
                    "url": "https://consensus.app/papers/details/a10059232ccc59079aedcedc3659ce99/?utm_source=claude_desktop",
                    "authors": "Filiz Mızrak et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-23",
            "claim": "Banning public AI tools stops employees from using them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Policies exist without traction in a \"governance drift zone\", and survey reports find most office workers have used AI they believed policy forbade. The belief is documented as the default remedy of stricter control. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "From Shadow It to Shadow AI–Threats, Risks and Opportunities for Organizations",
                    "url": "https://consensus.app/papers/details/8eaac16906f35198b376afa801ae2932/?utm_source=claude_desktop",
                    "authors": "Mario Silic et al.",
                    "year": 2025
                },
                {
                    "n": 25,
                    "title": "Shadow AI di Tempat Kerja: Penggunaan Informal Karyawan dan Implikasinya bagi Tata Kelola Organisasi",
                    "url": "https://consensus.app/papers/details/6c54cce3d28e5a2fb8a18d6fd6da6aed/?utm_source=claude_desktop",
                    "authors": "Yuniria Zendrato et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does testing of such detectors on code show?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-29",
            "claim": "Off-the-shelf detectors perform poorly at telling AI-generated code from human-written code and do not generalize well enough to deploy",
            "grade": "strong",
            "boundary": "Four independent evaluations from ChatGPT-era code to a 2026 benchmark of 77 generator models. In-distribution classifiers trained for the task score far higher",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Assessing AI Detectors in Identifying AI-Generated Code: Implications for Education",
                    "url": "https://consensus.app/papers/details/9e2549a3f7185e018c3d26a432e4b954/?utm_source=claude_desktop",
                    "authors": "Wei-Hung Pan et al.",
                    "year": 2024
                },
                {
                    "n": 33,
                    "title": "An Empirical Study on Automatically Detecting AI-Generated Source Code: How Far are We?",
                    "url": "https://consensus.app/papers/details/1be9b0725c325d72b01d97b365634902/?utm_source=claude_desktop",
                    "authors": "Hyunjae Suh et al.",
                    "year": 2025
                },
                {
                    "n": 34,
                    "title": "AICD Bench: A Challenging Benchmark for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/a9b10a867e9651c781ce0c2a32a804c8/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2026
                },
                {
                    "n": 35,
                    "title": "Droid: A Resource Suite for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/960ef4f8c2045794abfcc72d52fc72f3/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-31",
            "claim": "An AI-code detector can reliably establish whether a submission was AI-written",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-29` and `-30`. Belief evidence is indirect: detectors are proposed and used for enforcement where policy forbids AI use. Holds across every generator generation tested",
            "role": "distractor",
            "sources": [
                {
                    "n": 32,
                    "title": "Assessing AI Detectors in Identifying AI-Generated Code: Implications for Education",
                    "url": "https://consensus.app/papers/details/9e2549a3f7185e018c3d26a432e4b954/?utm_source=claude_desktop",
                    "authors": "Wei-Hung Pan et al.",
                    "year": 2024
                },
                {
                    "n": 33,
                    "title": "An Empirical Study on Automatically Detecting AI-Generated Source Code: How Far are We?",
                    "url": "https://consensus.app/papers/details/1be9b0725c325d72b01d97b365634902/?utm_source=claude_desktop",
                    "authors": "Hyunjae Suh et al.",
                    "year": 2025
                },
                {
                    "n": 36,
                    "title": "Code Detectors Have a Half-Life: Obsolescence and Metric Illusions in LLM-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/9238acafdf095c82916154cf9d384fcb/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that clean benchmark result guarantee in deployment?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-92",
            "claim": "A hiring-bias audit of an LLM depends on prompt wording and configuration, so a clean result on one benchmark does not guarantee fair behavior in deployment",
            "grade": "strong",
            "boundary": "Four independent studies, 2023 to 2026 models. Acceptance rates by group changed across templates for GPT-3.5-era models. A 2026 audit of three models found negligible bias except under casual prompts. 24,000 ChatGPT evaluations varied by model version and temperature. Qualitative prompt details had inconsistent effects for GPT-4",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Do Large Language Models Discriminate in Hiring Decisions on the Basis of Race, Ethnicity, and Gender?",
                    "url": "https://consensus.app/papers/details/73fe8b4ab6cc5ab2b49e65e570e9d010/?utm_source=claude_desktop",
                    "authors": "Haozhe An et al.",
                    "year": 2024
                },
                {
                    "n": 143,
                    "title": "Minimal but Conditional: Auditing Demographic Bias in Large Language Model Résumé Evaluation Across Commercial and Open-Weight Models",
                    "url": "https://consensus.app/papers/details/cd849e5491b751959b3e9c8ef2ee3ebd/?utm_source=claude_desktop",
                    "authors": "Vasileios Pavlopoulos",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Sociodemographic biases in employment decision-making by large language models: experimental evidence from ChatGPT simulations",
                    "url": "https://consensus.app/papers/details/ec1f63a2dbb6573f81723e8b9cf37dab/?utm_source=claude_desktop",
                    "authors": "Xavier Javines Bilon",
                    "year": 2025
                },
                {
                    "n": 145,
                    "title": "What's in a Name? Auditing Large Language Models for Race and Gender Bias",
                    "url": "https://consensus.app/papers/details/6ec4ef2dfd3950acbc5e4c5b3d4c8e95/?utm_source=claude_desktop",
                    "authors": "Amit Haim et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-85",
            "claim": "A safety-aligned LLM that passes standard bias benchmarks has no social bias",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-84`. Belief evidence is indirect: the studies frame aligned models as appearing unbiased on standard benchmarks, and [127] notes that models now avoid biased answers, which leads to seemingly low bias. 2024 to 2026 aligned models",
            "role": "distractor",
            "sources": [
                {
                    "n": 123,
                    "title": "Explicitly unbiased large language models still form biased associations",
                    "url": "https://consensus.app/papers/details/6d735555af695858914a6f33338b508b/?utm_source=claude_desktop",
                    "authors": "Xuechunzi Bai et al.",
                    "year": 2025
                },
                {
                    "n": 126,
                    "title": "Aligned but Blind: Alignment Increases Implicit Bias by Reducing Awareness of Race",
                    "url": "https://consensus.app/papers/details/2633b47793b15343973bdd862961885a/?utm_source=claude_desktop",
                    "authors": "Lihao Sun et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "What's Not Said Still Hurts: A Description-Based Evaluation Framework for Measuring Social Bias in LLMs",
                    "url": "https://consensus.app/papers/details/bb78095f08525abab80a1643ae7f0306/?utm_source=claude_desktop",
                    "authors": "Jin-Hao Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that clean textual audit establish?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-38",
            "claim": "A filter that blocks only verbatim matches to training data does not stop a model from reproducing memorized content, because altered or restructured copies pass the filter",
            "grade": "moderate",
            "boundary": "Two studies. A 2022 filter that blocked all verbatim memorization was bypassed by minimal \"style-transfer\" prompts, for example ALL-CAPS output. A 2026 study of 4 open models found 0.3 to 3.4 percent of filtered functions reproduced with the same behavior in restructured code that textual metrics miss",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Preventing Generation of Verbatim Memorization in Language Models Gives a False Sense of Privacy",
                    "url": "https://consensus.app/papers/details/ad577aa1f28c5c71bbc41056156e48b1/?utm_source=claude_desktop",
                    "authors": "Daphne Ippolito et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "Detecting Functional Memorization in Code Language Models",
                    "url": "https://consensus.app/papers/details/67509cdde6a450c5862a02ca957bf115/?utm_source=claude_desktop",
                    "authors": "Matthieu Meeus et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-46",
            "claim": "A filter that blocks verbatim matches to public code keeps generated code free of license exposure",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-38`: verbatim filters miss style-transferred and restructured copies. Belief evidence is indirect: [47] notes that recently deployed defenses focus on verbatim memorization. Measured on 2022 models and 2026 open models",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Preventing Generation of Verbatim Memorization in Language Models Gives a False Sense of Privacy",
                    "url": "https://consensus.app/papers/details/ad577aa1f28c5c71bbc41056156e48b1/?utm_source=claude_desktop",
                    "authors": "Daphne Ippolito et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "Detecting Functional Memorization in Code Language Models",
                    "url": "https://consensus.app/papers/details/67509cdde6a450c5862a02ca957bf115/?utm_source=claude_desktop",
                    "authors": "Matthieu Meeus et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that clone tracing figure actually count?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-03",
            "claim": "Clone tracing found cloned open-source segments in 68.5 percent of generated Python fragments longer than six lines, and 92.7 percent of generated files carried no license declaration",
            "grade": "moderate",
            "boundary": "135,000 fragments from nine 2023-era code models. GPT-3.5-Turbo had the lowest clone ratio. Clone tracing counts boilerplate, and \"risk of violation\" is not adjudicated infringement",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code",
                    "url": "https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that developer survey actually show?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-10",
            "claim": "Developers tend to view reusing AI-generated code as similar to reusing other existing code, hold widely varied views on who owns it, and are concerned about data leakage through the tools",
            "grade": "moderate",
            "boundary": "574 GitHub developers surveyed in 2023 to 2024 with follow-up interviews, using tools of that period. One large survey",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Developer Perspectives on Licensing and Copyright Issues Arising from Generative AI for Software Development",
                    "url": "https://consensus.app/papers/details/41262ee49290508d90621020e692b6c8/?utm_source=claude_desktop",
                    "authors": "Trevor Stalnaker et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that disclosure survey design leave unsettled?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-24",
            "claim": "Concealed AI use goes with disclosure anxiety and fear of a competence penalty, and responsible disclosure goes with clear policy and adequate official tools",
            "grade": "moderate",
            "boundary": "564 consulting employees, cross-sectional, 2026. Association, not cause. The analysis favored a non-punitive disclosure system. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Hidden Generative AI Use in Consulting: Social-Cognitive and Organizational Factors in AI Disclosure and Concealment",
                    "url": "https://consensus.app/papers/details/a10059232ccc59079aedcedc3659ce99/?utm_source=claude_desktop",
                    "authors": "Filiz Mızrak et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that earlier bias audit now tell you?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-92",
            "claim": "A hiring-bias audit of an LLM depends on prompt wording and configuration, so a clean result on one benchmark does not guarantee fair behavior in deployment",
            "grade": "strong",
            "boundary": "Four independent studies, 2023 to 2026 models. Acceptance rates by group changed across templates for GPT-3.5-era models. A 2026 audit of three models found negligible bias except under casual prompts. 24,000 ChatGPT evaluations varied by model version and temperature. Qualitative prompt details had inconsistent effects for GPT-4",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Do Large Language Models Discriminate in Hiring Decisions on the Basis of Race, Ethnicity, and Gender?",
                    "url": "https://consensus.app/papers/details/73fe8b4ab6cc5ab2b49e65e570e9d010/?utm_source=claude_desktop",
                    "authors": "Haozhe An et al.",
                    "year": 2024
                },
                {
                    "n": 143,
                    "title": "Minimal but Conditional: Auditing Demographic Bias in Large Language Model Résumé Evaluation Across Commercial and Open-Weight Models",
                    "url": "https://consensus.app/papers/details/cd849e5491b751959b3e9c8ef2ee3ebd/?utm_source=claude_desktop",
                    "authors": "Vasileios Pavlopoulos",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Sociodemographic biases in employment decision-making by large language models: experimental evidence from ChatGPT simulations",
                    "url": "https://consensus.app/papers/details/ec1f63a2dbb6573f81723e8b9cf37dab/?utm_source=claude_desktop",
                    "authors": "Xavier Javines Bilon",
                    "year": 2025
                },
                {
                    "n": 145,
                    "title": "What's in a Name? Auditing Large Language Models for Race and Gender Bias",
                    "url": "https://consensus.app/papers/details/6ec4ef2dfd3950acbc5e4c5b3d4c8e95/?utm_source=claude_desktop",
                    "authors": "Amit Haim et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that flag reliably tell your instructor?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-29",
            "claim": "Off-the-shelf detectors perform poorly at telling AI-generated code from human-written code and do not generalize well enough to deploy",
            "grade": "strong",
            "boundary": "Four independent evaluations from ChatGPT-era code to a 2026 benchmark of 77 generator models. In-distribution classifiers trained for the task score far higher",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Assessing AI Detectors in Identifying AI-Generated Code: Implications for Education",
                    "url": "https://consensus.app/papers/details/9e2549a3f7185e018c3d26a432e4b954/?utm_source=claude_desktop",
                    "authors": "Wei-Hung Pan et al.",
                    "year": 2024
                },
                {
                    "n": 33,
                    "title": "An Empirical Study on Automatically Detecting AI-Generated Source Code: How Far are We?",
                    "url": "https://consensus.app/papers/details/1be9b0725c325d72b01d97b365634902/?utm_source=claude_desktop",
                    "authors": "Hyunjae Suh et al.",
                    "year": 2025
                },
                {
                    "n": 34,
                    "title": "AICD Bench: A Challenging Benchmark for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/a9b10a867e9651c781ce0c2a32a804c8/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2026
                },
                {
                    "n": 35,
                    "title": "Droid: A Resource Suite for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/960ef4f8c2045794abfcc72d52fc72f3/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-31",
            "claim": "An AI-code detector can reliably establish whether a submission was AI-written",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-29` and `-30`. Belief evidence is indirect: detectors are proposed and used for enforcement where policy forbids AI use. Holds across every generator generation tested",
            "role": "distractor",
            "sources": [
                {
                    "n": 32,
                    "title": "Assessing AI Detectors in Identifying AI-Generated Code: Implications for Education",
                    "url": "https://consensus.app/papers/details/9e2549a3f7185e018c3d26a432e4b954/?utm_source=claude_desktop",
                    "authors": "Wei-Hung Pan et al.",
                    "year": 2024
                },
                {
                    "n": 33,
                    "title": "An Empirical Study on Automatically Detecting AI-Generated Source Code: How Far are We?",
                    "url": "https://consensus.app/papers/details/1be9b0725c325d72b01d97b365634902/?utm_source=claude_desktop",
                    "authors": "Hyunjae Suh et al.",
                    "year": 2025
                },
                {
                    "n": 36,
                    "title": "Code Detectors Have a Half-Life: Obsolescence and Metric Illusions in LLM-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/9238acafdf095c82916154cf9d384fcb/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that Kaggle benchmark actually cover?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-102",
            "claim": "Ordinary model optimization techniques can introduce unfairness: in a benchmark of 40 top-rated Kaggle models, some tuning choices made models less fair, and the fairness controls in ML libraries were undocumented",
            "grade": "moderate",
            "boundary": "One study, 40 Kaggle models across 5 tasks, 2020, with 7 mitigation techniques applied. No LLM",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Do the machine learning models on a crowd sourced platform exhibit bias? an empirical study on model fairness",
                    "url": "https://consensus.app/papers/details/883d0f6bde7e560887763f65af494961/?utm_source=claude_desktop",
                    "authors": "Sumon Biswas et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does that match alone establish?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-40",
            "claim": "Most code on GitHub is a duplicate of other code: 70 percent of files are clones of files that already exist, so a clone match alone does not show who wrote the code first",
            "grade": "moderate",
            "boundary": "One large study of 428 million files in 4.5 million non-fork projects, a pre-2017 snapshot of human-written code. JavaScript had only 6 percent distinct files and Java 60 percent. No model generation applies. Explains why clone tracing in `-03` counts so much boilerplate",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "DéjàVu: a map of code duplicates on GitHub",
                    "url": "https://consensus.app/papers/details/3b81da82177355f3b10bba67f668ba61/?utm_source=claude_desktop",
                    "authors": "Cristina V. Lopes et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does that scan of shared chats support?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-16",
            "claim": "In long chatbot conversations, 60 percent of private disclosures come in the final quarter",
            "grade": "moderate",
            "boundary": "One large scan of shared ChatGPT, Copilot and Gemini conversations, 2023 to 2025 models. The authors read it as users losing privacy awareness as a session deepens, which the data cannot prove",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Chatbot Confessions: Large-Scale Analysis of Private Data Disclosure in Shared AI Chatbot Conversations",
                    "url": "https://consensus.app/papers/details/667cb58564e8509b8e4c4a3ff7c22bd8/?utm_source=claude_desktop",
                    "authors": "Majid Mollaeefar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that score show about other generators?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-29",
            "claim": "Off-the-shelf detectors perform poorly at telling AI-generated code from human-written code and do not generalize well enough to deploy",
            "grade": "strong",
            "boundary": "Four independent evaluations from ChatGPT-era code to a 2026 benchmark of 77 generator models. In-distribution classifiers trained for the task score far higher",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Assessing AI Detectors in Identifying AI-Generated Code: Implications for Education",
                    "url": "https://consensus.app/papers/details/9e2549a3f7185e018c3d26a432e4b954/?utm_source=claude_desktop",
                    "authors": "Wei-Hung Pan et al.",
                    "year": 2024
                },
                {
                    "n": 33,
                    "title": "An Empirical Study on Automatically Detecting AI-Generated Source Code: How Far are We?",
                    "url": "https://consensus.app/papers/details/1be9b0725c325d72b01d97b365634902/?utm_source=claude_desktop",
                    "authors": "Hyunjae Suh et al.",
                    "year": 2025
                },
                {
                    "n": 34,
                    "title": "AICD Bench: A Challenging Benchmark for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/a9b10a867e9651c781ce0c2a32a804c8/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2026
                },
                {
                    "n": 35,
                    "title": "Droid: A Resource Suite for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/960ef4f8c2045794abfcc72d52fc72f3/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that single-class result show about other detectors?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-117",
            "claim": "AI-text detector accuracy differs sharply between products, so one detector's result does not transfer to another",
            "grade": "moderate",
            "boundary": "Three consistent studies, 2023 to 2026. Of 16 detectors, three were accurate on GPT-4 essays and most were not. Turnitin gave zero false positives on 160 student answers in one class. False-positive rates ranged from 0 to 100 percent across 13 detectors",
            "role": "key",
            "sources": [
                {
                    "n": 202,
                    "title": "The Effectiveness of Software Designed to Detect AI-Generated Writing: A Comparison of 16 AI Text Detectors",
                    "url": "https://consensus.app/papers/details/35aa527038c356b487501d6cba01b51b/?utm_source=claude_desktop",
                    "authors": "William H. Walters",
                    "year": 2023
                },
                {
                    "n": 203,
                    "title": "A widely used Generative-AI detector yields zero false positives",
                    "url": "https://consensus.app/papers/details/97b15ca385175c01883c0867c16905d3/?utm_source=claude_desktop",
                    "authors": "S. Gosling et al.",
                    "year": 2024
                },
                {
                    "n": 196,
                    "title": "Style as a Confound: False Positives in AI Detection of Non-Native Academic Writing",
                    "url": "https://consensus.app/papers/details/df46263201f9519b95d1cba41192c20f/?utm_source=claude_desktop",
                    "authors": "Hyeonchu Park et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-116",
            "claim": "AI-written work is easy for teachers or tools to spot",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-113` and `-115`. Belief evidence is direct: 56 surveyed EFL students believed ChatGPT-written work is easily detectable, and teachers were overconfident in their judgments. ChatGPT and GPT-4 era, 2023 to 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 201,
                    "title": "Students' Perceptions of Generative Artificial Intelligence (GenAI) Use in Academic Writing in English as a Foreign Language",
                    "url": "https://consensus.app/papers/details/dd46848fa62c5ac5bb739e7eda140b7a/?utm_source=claude_desktop",
                    "authors": "A. Nelson et al.",
                    "year": 2025
                },
                {
                    "n": 111,
                    "title": "Do teachers spot AI? Evaluating the detectability of AI-generated texts among student essays",
                    "url": "https://consensus.app/papers/details/1fb43206448952d5a5c9dd17e1288613/?utm_source=claude_desktop",
                    "authors": "Johanna Fleckenstein et al.",
                    "year": 2024
                },
                {
                    "n": 199,
                    "title": "Detection of GPT-4 Generated Text in Higher Education: Combining Academic Judgement and Software to Identify Generative AI Tool Misuse",
                    "url": "https://consensus.app/papers/details/8c1d257f872b50789601515c1e7059e4/?utm_source=claude_desktop",
                    "authors": "Mike Perkins et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that temperature policy do to copyleft risk?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-07",
            "claim": "A larger prompt context makes ChatGPT more likely to reproduce copyleft code, and a higher sampling temperature makes it less likely. Longer outputs also contain more memorized code",
            "grade": "moderate",
            "boundary": "Over 70,000 method implementations from 2024-era ChatGPT, plus the output-length finding on 2022 to 2023 open code models",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "On the Possibility of Breaking Copyleft Licenses When Reusing Code Generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/4af8abb7b0a25efa8822396c47f80729/?utm_source=claude_desktop",
                    "authors": "Gaia Colombo et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Unveiling Memorization in Code Models",
                    "url": "https://consensus.app/papers/details/c837930c644658b38e56377f1dde76d1/?utm_source=claude_desktop",
                    "authors": "Zhou Yang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that trace predict about the final code?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-83",
            "claim": "In reasoning-based code generation, a biased reasoning trace strongly predicts biased code, and reasoning did not preserve code quality",
            "grade": "moderate",
            "boundary": "One study of nine 2025 to 2026 models, standard and large reasoning models, on three human-centered decision scenarios. Average quality fell from 0.72 to 0.59. Changing generation settings alone did not mitigate bias",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "How Reasoning Shapes Social Bias in LLM-Generated Code?",
                    "url": "https://consensus.app/papers/details/95ba8bfb2a9c5ffca0f76ea49a92654c/?utm_source=claude_desktop",
                    "authors": "Wei-Feng Sun et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the benchmark proxy evidence advise instead?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-87",
            "claim": "Standard bias benchmarks for LLMs are poor proxies for bias in realistic use: picking the least biased model by the standard tests matched the least biased model in realistic long-form tasks no better than chance",
            "grade": "moderate",
            "boundary": "Two consistent studies, 2024 to 2025 models. Gender-occupation bias in bedtime stories, personas and language exercises. A description-based benchmark found six models reduced term-level bias but kept bias in subtle framings",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Bias in Language Models: Beyond Trick Tests and Toward RUTEd Evaluation",
                    "url": "https://consensus.app/papers/details/b7a4c278b75a589c8d1fce3db27ee8d1/?utm_source=claude_desktop",
                    "authors": "Kristian Lum et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "What's Not Said Still Hurts: A Description-Based Evaluation Framework for Measuring Social Bias in LLMs",
                    "url": "https://consensus.app/papers/details/bb78095f08525abab80a1643ae7f0306/?utm_source=claude_desktop",
                    "authors": "Jin-Hao Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the evidence say about dropping the attribute?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-94",
            "claim": "Removing protected attributes from a classical ML model does not prevent discrimination, because correlated proxy features carry the same information",
            "grade": "moderate",
            "boundary": "Two empirical audits and a widely cited review, tabular classifiers 2017 to 2023, no LLM. A 2025 study adds that dropping the attribute can still reduce discrimination without losing accuracy, so it can help but does not guarantee fairness",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Auditing fairness under unawareness through counterfactual reasoning",
                    "url": "https://consensus.app/papers/details/5c1bcb20fa6452d483f2a71f03bb9ce0/?utm_source=claude_desktop",
                    "authors": "Giandomenico Cornacchia et al.",
                    "year": 2023
                },
                {
                    "n": 149,
                    "title": "The Measure and Mismeasure of Fairness: A Critical Review of Fair Machine Learning",
                    "url": "https://consensus.app/papers/details/d308da3961e95c828a8bcbca1708d575/?utm_source=claude_desktop",
                    "authors": "Sam Corbett-Davies et al.",
                    "year": 2018
                },
                {
                    "n": 150,
                    "title": "Interventional Fairness with Indirect Knowledge of Unobserved Protected Attributes",
                    "url": "https://consensus.app/papers/details/b8a3e7122d135278ad94b320bce04411/?utm_source=claude_desktop",
                    "authors": "Sainyam Galhotra et al.",
                    "year": 2021
                },
                {
                    "n": 151,
                    "title": "Reconsidering Fairness Through Unawareness From the Perspective of Model Multiplicity",
                    "url": "https://consensus.app/papers/details/5b43fa19ed8558089a9f1a36d905d20d/?utm_source=claude_desktop",
                    "authors": "Benedikt T. A. Höltgen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the GPT-4 documentation study leave untested?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-34",
            "claim": "GPT-3.5 and GPT-4 only partially matched legal experts when assessing gaps in AI Act technical documentation, with important issues, while a dedicated compliance tool correlated moderately with experts",
            "grade": "moderate",
            "boundary": "One study on open-source high-risk systems, models of 2023 to 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Simplifying software compliance: AI technologies in drafting technical documentation for the AI Act",
                    "url": "https://consensus.app/papers/details/d1dc09b884e358a088fdab755d6417b5/?utm_source=claude_desktop",
                    "authors": "Francesco Sovrano et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the provider do with your chats?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-19",
            "claim": "All six US frontier AI developers appear to train on users' chat data by default, some retain it indefinitely, and their privacy policies often lack essential information",
            "grade": "moderate",
            "boundary": "Policy analysis of 2025 consumer products. It grades what providers do with data as written, and enterprise or API terms were not analyzed",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "User Privacy and Large Language Models: An Analysis of Frontier Developers' Privacy Policies",
                    "url": "https://consensus.app/papers/details/922621ff3a0b53e89527bf58dff266b5/?utm_source=claude_desktop",
                    "authors": "J. King et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-20",
            "claim": "Deleting a chat or opting out of training removes your data from the model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The UK survey that documents the belief calls it inaccurate, opting out changes future training only, and trained models keep what they memorized, see `-12`. Applies to every model generation measured",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Scalable Extraction of Training Data from (Production) Language Models",
                    "url": "https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2023
                },
                {
                    "n": 17,
                    "title": "Hoovered up as a data point: Exploring Privacy Behaviours, Awareness, and Concerns Among UK Users of LLM-based Conversational Agents",
                    "url": "https://consensus.app/papers/details/4b3f000869f7505999ee624fdfa34c52/?utm_source=claude_desktop",
                    "authors": "L. Malki et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "User Privacy and Large Language Models: An Analysis of Frontier Developers' Privacy Policies",
                    "url": "https://consensus.app/papers/details/922621ff3a0b53e89527bf58dff266b5/?utm_source=claude_desktop",
                    "authors": "J. King et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the replication record for that penalty show?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-107",
            "claim": "The trust penalty for disclosing AI use is replicated by independent teams and is hard to remove: evaluations drop across contexts and survive interventions designed to reduce them",
            "grade": "strong",
            "boundary": "A claim about people, not models, 2024 to 2026, ChatGPT-era tools. 16 preregistered experiments with 27,491 participants found the penalty persistent. Independent replications in writing, news, science journalism and scenario reports, plus a follow-up by the team behind `-26`",
            "role": "key",
            "sources": [
                {
                    "n": 178,
                    "title": "The artificial intelligence disclosure penalty: Humans persistently devalue AI-generated creative writing.",
                    "url": "https://consensus.app/papers/details/b79629198225543d85f3747ad3911ef1/?utm_source=claude_desktop",
                    "authors": "Manav Raj et al.",
                    "year": 2026
                },
                {
                    "n": 179,
                    "title": "Understanding Reader Perception Shifts upon Disclosure of AI Authorship",
                    "url": "https://consensus.app/papers/details/2fd4328113f65080bfc0985e5c231e1c/?utm_source=claude_desktop",
                    "authors": "Hiroki Nakano et al.",
                    "year": 2025
                },
                {
                    "n": 180,
                    "title": "The Effects of Assumed AI vs. Human Authorship on the Perception of a GPT-Generated Text",
                    "url": "https://consensus.app/papers/details/9ed12c4a34dc5a08aaa0cedee20285e5/?utm_source=claude_desktop",
                    "authors": "Angelica Henestrosa et al.",
                    "year": 2024
                },
                {
                    "n": 181,
                    "title": "\"Or They Could Just Not Use It?\": The Dilemma of AI Disclosure for Audience Trust in News",
                    "url": "https://consensus.app/papers/details/542e4c4299295dc59bf026ae328551a5/?utm_source=claude_desktop",
                    "authors": "Benjamin J. Toff et al.",
                    "year": 2024
                },
                {
                    "n": 182,
                    "title": "Do \"AI-assisted\" labels reduce perceived quality of scenarios? An exploratory experimental study",
                    "url": "https://consensus.app/papers/details/47df25016e29553c88f3e18f049abea3/?utm_source=claude_desktop",
                    "authors": "Farkhondeh Malekifar",
                    "year": 2026
                },
                {
                    "n": 183,
                    "title": "How Does AI Disclosure Shape Trust? Unpacking the Role of Legitimacy",
                    "url": "https://consensus.app/papers/details/b317a3ed926b56729a34f3ebf2083a22/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does UK survey evidence suggest about that claim?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-18",
            "claim": "Many chatbot users hold inaccurate beliefs about what deleting data and opting out of training do, and most do not know their data can train models or that they can opt out",
            "grade": "moderate",
            "boundary": "Two UK surveys, 211 and 3,270 users, of 2024 consumer chatbots. A statement about users, not about any one model",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Hoovered up as a data point: Exploring Privacy Behaviours, Awareness, and Concerns Among UK Users of LLM-based Conversational Agents",
                    "url": "https://consensus.app/papers/details/4b3f000869f7505999ee624fdfa34c52/?utm_source=claude_desktop",
                    "authors": "L. Malki et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "Prevalence of Security and Privacy Risk-Inducing Usage of AI-Based Conversational Agents",
                    "url": "https://consensus.app/papers/details/84e17b6d121e5f97be24de03da6c4484/?utm_source=claude_desktop",
                    "authors": "Kathrin Grosse et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-20",
            "claim": "Deleting a chat or opting out of training removes your data from the model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The UK survey that documents the belief calls it inaccurate, opting out changes future training only, and trained models keep what they memorized, see `-12`. Applies to every model generation measured",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Scalable Extraction of Training Data from (Production) Language Models",
                    "url": "https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2023
                },
                {
                    "n": 17,
                    "title": "Hoovered up as a data point: Exploring Privacy Behaviours, Awareness, and Concerns Among UK Users of LLM-based Conversational Agents",
                    "url": "https://consensus.app/papers/details/4b3f000869f7505999ee624fdfa34c52/?utm_source=claude_desktop",
                    "authors": "L. Malki et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "User Privacy and Large Language Models: An Analysis of Frontier Developers' Privacy Policies",
                    "url": "https://consensus.app/papers/details/922621ff3a0b53e89527bf58dff266b5/?utm_source=claude_desktop",
                    "authors": "J. King et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What drives those lower ratings, according to experiments?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-109",
            "claim": "The disclosure penalty works through perceived authenticity, effort and legitimacy, not through any drop in the quality of the work",
            "grade": "strong",
            "boundary": "Four independent sets of experiments with people, 2023 to 2026. Authenticity mediated the penalty in 16 experiments. Perceived lower effort drove lower creativity ratings in four experiments (N = 2,039). Typicality, commitment and authenticity carried it in another",
            "role": "key",
            "sources": [
                {
                    "n": 178,
                    "title": "The artificial intelligence disclosure penalty: Humans persistently devalue AI-generated creative writing.",
                    "url": "https://consensus.app/papers/details/b79629198225543d85f3747ad3911ef1/?utm_source=claude_desktop",
                    "authors": "Manav Raj et al.",
                    "year": 2026
                },
                {
                    "n": 183,
                    "title": "How Does AI Disclosure Shape Trust? Unpacking the Role of Legitimacy",
                    "url": "https://consensus.app/papers/details/b317a3ed926b56729a34f3ebf2083a22/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2026
                },
                {
                    "n": 188,
                    "title": "Humans as Creativity Gatekeepers: Are We Biased Against AI Creativity?",
                    "url": "https://consensus.app/papers/details/004b8d4da5b15f42932d6763b1686b45/?utm_source=claude_desktop",
                    "authors": "F. Magni et al.",
                    "year": 2023
                },
                {
                    "n": 179,
                    "title": "Understanding Reader Perception Shifts upon Disclosure of AI Authorship",
                    "url": "https://consensus.app/papers/details/2fd4328113f65080bfc0985e5c231e1c/?utm_source=claude_desktop",
                    "authors": "Hiroki Nakano et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What drove the lower creativity ratings in experiments?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-109",
            "claim": "The disclosure penalty works through perceived authenticity, effort and legitimacy, not through any drop in the quality of the work",
            "grade": "strong",
            "boundary": "Four independent sets of experiments with people, 2023 to 2026. Authenticity mediated the penalty in 16 experiments. Perceived lower effort drove lower creativity ratings in four experiments (N = 2,039). Typicality, commitment and authenticity carried it in another",
            "role": "key",
            "sources": [
                {
                    "n": 178,
                    "title": "The artificial intelligence disclosure penalty: Humans persistently devalue AI-generated creative writing.",
                    "url": "https://consensus.app/papers/details/b79629198225543d85f3747ad3911ef1/?utm_source=claude_desktop",
                    "authors": "Manav Raj et al.",
                    "year": 2026
                },
                {
                    "n": 183,
                    "title": "How Does AI Disclosure Shape Trust? Unpacking the Role of Legitimacy",
                    "url": "https://consensus.app/papers/details/b317a3ed926b56729a34f3ebf2083a22/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2026
                },
                {
                    "n": 188,
                    "title": "Humans as Creativity Gatekeepers: Are We Biased Against AI Creativity?",
                    "url": "https://consensus.app/papers/details/004b8d4da5b15f42932d6763b1686b45/?utm_source=claude_desktop",
                    "authors": "F. Magni et al.",
                    "year": 2023
                },
                {
                    "n": 179,
                    "title": "Understanding Reader Perception Shifts upon Disclosure of AI Authorship",
                    "url": "https://consensus.app/papers/details/2fd4328113f65080bfc0985e5c231e1c/?utm_source=claude_desktop",
                    "authors": "Hiroki Nakano et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What effect did prompt wording alone have?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-79",
            "claim": "Feeding the results of executed bias tests back to the model removes most social bias from generated code, while prompt wording alone has limited effect",
            "grade": "strong",
            "boundary": "Two independent teams. GPT-4 biased code fell from 59.88 to 4.79 percent with test feedback (2023 models). Dialogue with the Solar test harness cut bias up to 90 percent (four 2024 models), and a monitor agent cut it 65.1 percent while correctness rose from 75.80 to 83.97 percent (2025 to 2026 models)",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 119,
                    "title": "Bias Unveiled: Investigating Social Bias in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/be7ef9ad0caa59d0af592b6a1c106e1b/?utm_source=claude_desktop",
                    "authors": "Lin Ling et al.",
                    "year": 2024
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-80",
            "claim": "Telling a code model to be fair, or giving it a fair persona, removes social bias from the code it writes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-81`. Belief evidence is indirect: [117] tested the zero-shot, few-shot and chain-of-thought mitigation prompts it calls commonly used in code generation, and found them of limited effect. 2023 to 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What else did a 2026 scan of shared chats find?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-15",
            "claim": "Users paste personal data into routine tasks, including code editing, and PII detection alone misses many sensitive topics",
            "grade": "moderate",
            "boundary": "Real GPT-3.5 and GPT-4 era conversations found PII in 16 percent of code-editing and 48 percent of translation conversations. A 2026 scan of 100,342 shared conversations found authentication data such as access tokens in 3 percent of risky ones",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Trust No Bot: Discovering Personal Disclosures in Human-LLM Conversations in the Wild",
                    "url": "https://consensus.app/papers/details/2b21c4af7c3b59b49b88f7e92d18a66c/?utm_source=claude_desktop",
                    "authors": "Niloofar Mireshghallah et al.",
                    "year": 2024
                },
                {
                    "n": 15,
                    "title": "Chatbot Confessions: Large-Scale Analysis of Private Data Disclosure in Shared AI Chatbot Conversations",
                    "url": "https://consensus.app/papers/details/667cb58564e8509b8e4c4a3ff7c22bd8/?utm_source=claude_desktop",
                    "authors": "Majid Mollaeefar et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-73",
            "claim": "A prompt with names and other identifiers removed reveals nothing personal about the person who wrote it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-70`, `-71` and `-72`. Belief evidence is fairly direct: [106] states that anonymization is often assumed to protect privacy once explicit identifiers are removed, [108] documents routine scrubbing with identifier-removal tools, and users in [107] could not anticipate inference. Measured on 2023 to 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 104,
                    "title": "Beyond Memorization: Violating Privacy Via Inference with Large Language Models",
                    "url": "https://consensus.app/papers/details/8114731e2b215b519b13391939402e32/?utm_source=claude_desktop",
                    "authors": "Robin Staab et al.",
                    "year": 2023
                },
                {
                    "n": 106,
                    "title": "From Weak Cues to Real Identities: Evaluating Inference-Driven De-Anonymization in LLM Agents",
                    "url": "https://consensus.app/papers/details/fba78c9162115f10bdd22552d7032b96/?utm_source=claude_desktop",
                    "authors": "Myeongseob Ko et al.",
                    "year": 2026
                },
                {
                    "n": 107,
                    "title": "Beyond PII: How Users Attempt to Estimate and Mitigate Implicit LLM Inference",
                    "url": "https://consensus.app/papers/details/421925808503543982d5db0c22662f8e/?utm_source=claude_desktop",
                    "authors": "Sai Teja Peddinti et al.",
                    "year": 2025
                },
                {
                    "n": 108,
                    "title": "RAT-Bench: A Comprehensive Benchmark for Text Anonymization",
                    "url": "https://consensus.app/papers/details/6fb74629bb0d5bd6a0146258b6ec971c/?utm_source=claude_desktop",
                    "authors": "Natasa Krco et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What evidence base stands behind that accountability finding?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-28",
            "claim": "As an assistant's autonomy rises, developers feel less ownership of and responsibility for the code, but their willingness to disclose and accept production accountability stays stable",
            "grade": "moderate",
            "boundary": "One within-subjects experiment, 2026 assistants at three autonomy levels",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Whose Code Is It? How AI Autonomy Reshapes Ownership, Responsibility, and Disclosure in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/a1eadd51fa5356629c67c520e62c3b1c/?utm_source=claude_desktop",
                    "authors": "J. Seo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What evidence base stands behind those notice audits?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-44",
            "claim": "Open AI models and datasets labeled with permissive licenses mostly lack the license text and notices those licenses require, and attribution rarely carries downstream",
            "grade": "moderate",
            "boundary": "Two audits by one team on Hugging Face and GitHub, 2025 to 2026. Of 3,198 datasets and 6,218 models, 96.9 and 96.4 percent lacked the license text. Only 5.4 percent of applications kept compliant model notices. In a separate audit, 35.5 percent of model-to-application transitions dropped restrictive clauses by relicensing. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Permissive-Washing in the Open AI Supply Chain: A Large-Scale Audit of License Integrity",
                    "url": "https://consensus.app/papers/details/376caf2b88915af6a3db60ccb93b5816/?utm_source=claude_desktop",
                    "authors": "James Jewitt et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "From Hugging Face to GitHub: Tracing License Drift in the Open-Source AI Ecosystem",
                    "url": "https://consensus.app/papers/details/49ca61ea1686523a8a8ca2fd573f2a20/?utm_source=claude_desktop",
                    "authors": "James Jewitt et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What evidence base supports that toolkit usage finding?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-98",
            "claim": "In open-source ML projects, fairness toolkits are used mostly to diagnose bias early and are rarely changed after, while their mitigation methods are seldom adopted and short-lived",
            "grade": "moderate",
            "boundary": "One mining study of 20 GitHub projects with 5,777 commits using AIF360 or Fairlearn, 2025. Small sample, one study",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Fairness set and forgotten: Mining fairness toolkit usage in open-source machine learning projects",
                    "url": "https://consensus.app/papers/details/0d168a82fe2c5cda81eb64a056d9d0d5/?utm_source=claude_desktop",
                    "authors": "Alfonso Cannavale et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What evidence base supports the knowledge barrier finding?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-62",
            "claim": "AI practitioners name lack of ethical knowledge as a top barrier to ethical AI, and most of what they do know about AI ethics comes from workplace rules and policies rather than formal education",
            "grade": "moderate",
            "boundary": "Two surveys of about 100 respondents each, 2022 to 2023. One also found no legal frameworks and no monitoring bodies among the most common challenges. Self-report. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "AI Ethics: An Empirical Study on the Views of Practitioners and Lawmakers",
                    "url": "https://consensus.app/papers/details/103fd637e8af5eac9eb00f004d3f0009/?utm_source=claude_desktop",
                    "authors": "A. Khan et al.",
                    "year": 2022
                },
                {
                    "n": 94,
                    "title": "Ethics in the Age of AI: An Analysis of AI Practitioners' Awareness and Challenges",
                    "url": "https://consensus.app/papers/details/5731c37405e058af83c7540f0af2f17e/?utm_source=claude_desktop",
                    "authors": "Aastha Pant et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What evidence does that privacy scorecard rest on?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-52",
            "claim": "Leading AI coding assistants rely on opt-out consent to train on user data, and almost none filter secrets from prompts before they leave the user",
            "grade": "moderate",
            "boundary": "A 2025 scorecard of five assistants (including GPT, Gemini and GitHub Copilot) found a 20-point gap between the best and worst and near-universal failure to filter secrets. It agrees with `-19` on opt-out training for 2025 consumer products. Rests on published policies and audits, not on traffic measurement",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Can You Trust Your Copilot? A Privacy Scorecard for AI Coding Assistants",
                    "url": "https://consensus.app/papers/details/14f36fe39a8352b3963ac91a13ac30c8/?utm_source=claude_desktop",
                    "authors": "A. Al Maamari",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "User Privacy and Large Language Models: An Analysis of Frontier Developers' Privacy Policies",
                    "url": "https://consensus.app/papers/details/922621ff3a0b53e89527bf58dff266b5/?utm_source=claude_desktop",
                    "authors": "J. King et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What evidence links such policies to privacy proficiency?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-22",
            "claim": "Where an organization has a generative AI policy, employees show higher privacy-related proficiency with ChatGPT, though proficiency is low overall, and many organizations have no guidelines at all",
            "grade": "moderate",
            "boundary": "A survey of 224 workers plus interviews across 15 organizations, ChatGPT in 2023 to 2025. Association, not cause",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Chat First, Worry Later: Understanding Individuals' Privacy Perceptions Using ChatGPT in a Work Context",
                    "url": "https://consensus.app/papers/details/9c795dccc65f5469b5f01a12ad6c0f2a/?utm_source=claude_desktop",
                    "authors": "C. Nirschl et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Security and Privacy Perspectives on Using ChatGPT at the Workplace: An Interview Study",
                    "url": "https://consensus.app/papers/details/facc37b1a0b15587a4824dd7da252334/?utm_source=claude_desktop",
                    "authors": "Angelika Kimbel et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What evidence stands against that prompt control?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-74",
            "claim": "Asking ChatGPT in the prompt not to reuse existing implementations did not reduce how similar its code was to existing copyleft code",
            "grade": "moderate",
            "boundary": "One large study of 2024-era ChatGPT. The test re-generated the 239 methods whose similarity exceeded 0.90, and a Wilcoxon test found no significant change (p = 0.43 for mean similarity). New finding from the source behind `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "On the Possibility of Breaking Copyleft Licenses When Reusing Code Generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/4af8abb7b0a25efa8822396c47f80729/?utm_source=claude_desktop",
                    "authors": "Gaia Colombo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-76",
            "claim": "Telling a coding assistant to write original code, and not copy existing implementations, keeps it from reproducing licensed code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-74`. Belief evidence is indirect: [7] tested the instruction because it is the obvious remedy, and no returned source quotes developers who rely on it. Measured on 2024-era ChatGPT",
            "role": "distractor",
            "sources": [
                {
                    "n": 7,
                    "title": "On the Possibility of Breaking Copyleft Licenses When Reusing Code Generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/4af8abb7b0a25efa8822396c47f80729/?utm_source=claude_desktop",
                    "authors": "Gaia Colombo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What evidence stands behind that reproduction rate?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-02",
            "claim": "In realistic code completion, without a deliberate attack, open code models still reproduced memorized training code in 13 to 14 percent of cases, and repetitive content such as license headers at rates up to 70 percent",
            "grade": "moderate",
            "boundary": "One study of four 2024 to 2025 open-weight models (StarCoder2-3B and 7B, Llama3-8B, a distilled DeepSeek-R1 model) on 30,000 Python files. Targeted extraction reached 42 to 64 percent",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What evidence supports the grammar-tool flag finding?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-114",
            "claim": "Grammar and editing tools such as Grammarly, which do not generate content, can make human text trigger AI detectors",
            "grade": "moderate",
            "boundary": "Two consistent studies, 2025 to 2026, Turnitin, GPTZero and 13 other detectors. Professional native editing raised AI scores in some detectors and lowered them in others",
            "role": "key",
            "sources": [
                {
                    "n": 194,
                    "title": "\"Scarlet Cloak and the Forest Adventure\": a preliminary study of the impact of AI on commonly used writing tools",
                    "url": "https://consensus.app/papers/details/68c7faa1f67b5b6a80e68a7198c7a423/?utm_source=claude_desktop",
                    "authors": "Bárbara Bordalejo et al.",
                    "year": 2025
                },
                {
                    "n": 196,
                    "title": "Style as a Confound: False Positives in AI Detection of Non-Native Academic Writing",
                    "url": "https://consensus.app/papers/details/df46263201f9519b95d1cba41192c20f/?utm_source=claude_desktop",
                    "authors": "Hyeonchu Park et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What false detection rate did RepoMark show?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-45",
            "claim": "Membership inference and data marking detect whether specific code trained a code model far better than clone detection does",
            "grade": "moderate",
            "boundary": "Two studies on 2024 to 2025 open code models. TraWiC detected 83.87 percent of training code where the NiCad clone detector found 47.64 percent. RepoMark detected use of small repositories over 90 percent of the time at a 5 percent false detection rate, where earlier marking methods stayed below 55 percent",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Trained without My Consent: Detecting Code Inclusion in Language Models Trained on Code",
                    "url": "https://consensus.app/papers/details/50c8215669c351b8805dbe620b729e84/?utm_source=claude_desktop",
                    "authors": "Vahid Majdinasab et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "RepoMark: A Data-Usage Auditing Framework for Code Large Language Models",
                    "url": "https://consensus.app/papers/details/9508e7edebce54e18c25da03b8a11103/?utm_source=claude_desktop",
                    "authors": "Wen-Jie Qu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What false-positive rate did a review report for non-native writers?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-113",
            "claim": "Widely used AI-text detectors flag human writing by non-native English speakers as AI-generated far more often than native writing",
            "grade": "strong",
            "boundary": "Several independent studies, 2023 to 2026 detectors. One review reports false-positive rates above 61 percent for non-native writers in controlled studies. A 135,389-pair study of non-native manuscripts found false-positive rates from 0 to 100 percent across 13 detectors. Purpose-built GRE detectors showed no such bias, so the claim is about public detectors",
            "role": "key",
            "sources": [
                {
                    "n": 192,
                    "title": "GPT detectors are biased against non-native English writers",
                    "url": "https://consensus.app/papers/details/7edfc3ad6d2a5ea9b80915c35b327f68/?utm_source=claude_desktop",
                    "authors": "Weixin Liang et al.",
                    "year": 2023
                },
                {
                    "n": 193,
                    "title": "Non-English academics face inequality via AI-generated essays and countermeasure tools",
                    "url": "https://consensus.app/papers/details/33eeb6a434c15a999a86f8068e3dc9ac/?utm_source=claude_desktop",
                    "authors": "Hin Boo Wee et al.",
                    "year": 2023
                },
                {
                    "n": 194,
                    "title": "\"Scarlet Cloak and the Forest Adventure\": a preliminary study of the impact of AI on commonly used writing tools",
                    "url": "https://consensus.app/papers/details/68c7faa1f67b5b6a80e68a7198c7a423/?utm_source=claude_desktop",
                    "authors": "Bárbara Bordalejo et al.",
                    "year": 2025
                },
                {
                    "n": 195,
                    "title": "ARE AI DETECTORS FAIR TO EFL LEARNERS? A LIBRARY RESEARCH ON DETECTION BIAS AND ACADEMIC INTEGRITY",
                    "url": "https://consensus.app/papers/details/472e800b69ad52bebda1a9c84b803978/?utm_source=claude_desktop",
                    "authors": "Jusak Patty et al.",
                    "year": 2026
                },
                {
                    "n": 196,
                    "title": "Style as a Confound: False Positives in AI Detection of Non-Native Academic Writing",
                    "url": "https://consensus.app/papers/details/df46263201f9519b95d1cba41192c20f/?utm_source=claude_desktop",
                    "authors": "Hyeonchu Park et al.",
                    "year": 2026
                },
                {
                    "n": 197,
                    "title": "Detecting ChatGPT-generated essays in a large-scale writing assessment: Is there a bias against non-native English speakers?",
                    "url": "https://consensus.app/papers/details/a5cfd5e5ed1f5cb2b7c23e73eaebfd7d/?utm_source=claude_desktop",
                    "authors": "Yang Jiang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What gap did these studies report most consistently?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-33",
            "claim": "Organizations see the AI Act as relevant but lack structured ways to turn its obligations into traceable requirements and evidence, and practitioners rank data quality and governance as the hardest high-risk requirement",
            "grade": "moderate",
            "boundary": "Four small qualitative studies, 7 to 25 participants each, 2025 to 2026. One action-research study adds that verification-oriented requirements are treated as box-ticking. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "AI Act high-risk AI compliance challenge and industry impact: A multiple case study",
                    "url": "https://consensus.app/papers/details/10a9b8f1e2b15b279e8ede59776a1c08/?utm_source=claude_desktop",
                    "authors": "Matthias Wagner et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "From Obligation to Specification: A Survey on Validating EU AI Act Requirements in RE",
                    "url": "https://consensus.app/papers/details/6c27fae2da975509bb36819a9fac10b0/?utm_source=claude_desktop",
                    "authors": "T. Y. Emmy Lai et al.",
                    "year": 2026
                },
                {
                    "n": 40,
                    "title": "Solutions & Challenges of AI Practitioners in AI Act Compliance",
                    "url": "https://consensus.app/papers/details/9cd7046a46f850a59d1fecfa98fe4ce3/?utm_source=claude_desktop",
                    "authors": "Dennis Lawo et al.",
                    "year": 2025
                },
                {
                    "n": 41,
                    "title": "Engaged AI Governance: Addressing the Last Mile Challenge Through Internal Expert Collaboration",
                    "url": "https://consensus.app/papers/details/c6bdb0736b265fa48189779b05987e22/?utm_source=claude_desktop",
                    "authors": "Simon Jarvers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to agent identification after marker removal?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-122",
            "claim": "AI coding agents leave stylistic fingerprints in their pull requests that identify the agent, and the signal comes from pull request descriptions and commit messages, not from the code",
            "grade": "moderate",
            "boundary": "Two studies by one author on 33,580 pull requests from five 2025 agents (Codex, Copilot, Devin, Cursor, Claude Code). 97.2 percent F1 for agent identification, and 0.89 balanced F1 for AI against human pull requests. The fingerprints persisted after explicit self-disclosure markers were removed. Code diffs contributed little, consistent with `-29`",
            "role": "key",
            "sources": [
                {
                    "n": 209,
                    "title": "Fingerprinting AI Coding Agents on GitHub",
                    "url": "https://consensus.app/papers/details/9ba5cba64c065ab8bc5dbd9e59c47192/?utm_source=claude_desktop",
                    "authors": "Taher A. Ghaleb",
                    "year": 2026
                },
                {
                    "n": 210,
                    "title": "AgenTag: Attribution of AI Coding Agents from Behavioral Fingerprints",
                    "url": "https://consensus.app/papers/details/574d08f311c2501eafe65b16a0d56cae/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to code correctness with the monitor?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-79",
            "claim": "Feeding the results of executed bias tests back to the model removes most social bias from generated code, while prompt wording alone has limited effect",
            "grade": "strong",
            "boundary": "Two independent teams. GPT-4 biased code fell from 59.88 to 4.79 percent with test feedback (2023 models). Dialogue with the Solar test harness cut bias up to 90 percent (four 2024 models), and a monitor agent cut it 65.1 percent while correctness rose from 75.80 to 83.97 percent (2025 to 2026 models)",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 119,
                    "title": "Bias Unveiled: Investigating Social Bias in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/be7ef9ad0caa59d0af592b6a1c106e1b/?utm_source=claude_desktop",
                    "authors": "Lin Ling et al.",
                    "year": 2024
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to code quality with reasoning in tests?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-83",
            "claim": "In reasoning-based code generation, a biased reasoning trace strongly predicts biased code, and reasoning did not preserve code quality",
            "grade": "moderate",
            "boundary": "One study of nine 2025 to 2026 models, standard and large reasoning models, on three human-centered decision scenarios. Average quality fell from 0.72 to 0.59. Changing generation settings alone did not mitigate bias",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "How Reasoning Shapes Social Bias in LLM-Generated Code?",
                    "url": "https://consensus.app/papers/details/95ba8bfb2a9c5ffca0f76ea49a92654c/?utm_source=claude_desktop",
                    "authors": "Wei-Feng Sun et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to fairness toolkit code after projects added it?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-98",
            "claim": "In open-source ML projects, fairness toolkits are used mostly to diagnose bias early and are rarely changed after, while their mitigation methods are seldom adopted and short-lived",
            "grade": "moderate",
            "boundary": "One mining study of 20 GitHub projects with 5,777 commits using AIF360 or Fairlearn, 2025. Small sample, one study",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Fairness set and forgotten: Mining fairness toolkit usage in open-source machine learning projects",
                    "url": "https://consensus.app/papers/details/0d168a82fe2c5cda81eb64a056d9d0d5/?utm_source=claude_desktop",
                    "authors": "Alfonso Cannavale et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to leaks in a 2024 benchmark?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-129",
            "claim": "An LLM that answers privacy-norm questions correctly still leaks sensitive information when it acts as an agent: GPT-4 and Llama-3-70B leaked in 25.68 and 38.69 percent of agent tasks even with privacy-enhancing instructions",
            "grade": "moderate",
            "boundary": "One large benchmark (PrivacyLens), 2024 models, emails and social posts sent on a user's behalf. Consistent with `-21`, which measured 2023 models answering in context, and adds the gap between probing answers and agent actions",
            "role": "key",
            "sources": [
                {
                    "n": 224,
                    "title": "PrivacyLens: Evaluating Privacy Norm Awareness of Language Models in Action",
                    "url": "https://consensus.app/papers/details/a01be4e1903454d8b9efc43f78509488/?utm_source=claude_desktop",
                    "authors": "Yijia Shao et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "Can LLMs Keep a Secret? Testing Privacy Implications of Language Models via Contextual Integrity Theory",
                    "url": "https://consensus.app/papers/details/9a41ad22fa7051f7818ad149366eb8dd/?utm_source=claude_desktop",
                    "authors": "Niloofar Mireshghallah et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What happened to the removed knowledge?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-47",
            "claim": "Quantizing an unlearned model to 4 bits restores much of the knowledge that unlearning removed",
            "grade": "strong",
            "boundary": "Four independent studies, 2024 to 2026, on 7B to 8B open models (Llama-2-7B, LLaMA-3-8B-Instruct). Retained forgotten knowledge rose from an average of 21 percent at full precision to 83 percent after 4-bit quantization. INT4 recovery reached 22 times, and INT8 was benign. Quantization-aware methods reduce it",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Catastrophic Failure of LLM Unlearning via Quantization",
                    "url": "https://consensus.app/papers/details/b77918227a9e591594242d6e5c994a35/?utm_source=claude_desktop",
                    "authors": "Zhi-Wei Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 64,
                    "title": "DurableUn: Quantization-Induced Recovery Attacks in Machine Unlearning",
                    "url": "https://consensus.app/papers/details/324f65f117745e2d9d63dd4790656e8a/?utm_source=claude_desktop",
                    "authors": "Abdullah Khan et al.",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "QUAIL: Quantization Aware Unlearning for Mitigating Misinformation in LLMs",
                    "url": "https://consensus.app/papers/details/447c7248c01f50418040a8cad90cdbac/?utm_source=claude_desktop",
                    "authors": "Himanshu Mishra et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Quantization-Robust LLM Unlearning via Low-Rank Adaptation",
                    "url": "https://consensus.app/papers/details/21fc40ed15ae5cee9bd6707d10909044/?utm_source=claude_desktop",
                    "authors": "João Vitor Boer Abitante et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-55",
            "claim": "Machine unlearning erases a person's data from a trained model, so an unlearned model satisfies a deletion request",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-47`, `-48` and `-49`: unlearned knowledge returns after quantization, fine-tuning and adversarial prompting. Belief evidence is indirect: unlearning is presented as a data removal solution for compliance and the right to be forgotten, and models pass compliance audits at full precision. Measured on 2024 to 2026 open models",
            "role": "distractor",
            "sources": [
                {
                    "n": 63,
                    "title": "Catastrophic Failure of LLM Unlearning via Quantization",
                    "url": "https://consensus.app/papers/details/b77918227a9e591594242d6e5c994a35/?utm_source=claude_desktop",
                    "authors": "Zhi-Wei Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "Unlearning Isn't Deletion: Investigating Reversibility of Machine Unlearning in LLMs",
                    "url": "https://consensus.app/papers/details/fb995d199ad25281b780bc7f71592cd6/?utm_source=claude_desktop",
                    "authors": "XiaoYu Xu et al.",
                    "year": 2025
                },
                {
                    "n": 82,
                    "title": "A survey on large language models unlearning: taxonomy, evaluations, and future directions",
                    "url": "https://consensus.app/papers/details/d7a7232bacca542098b7917d225b925f/?utm_source=claude_desktop",
                    "authors": "Uyen N. Le-Khac et al.",
                    "year": 2025
                },
                {
                    "n": 64,
                    "title": "DurableUn: Quantization-Induced Recovery Attacks in Machine Unlearning",
                    "url": "https://consensus.app/papers/details/324f65f117745e2d9d63dd4790656e8a/?utm_source=claude_desktop",
                    "authors": "Abdullah Khan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to their classification accuracy?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-32",
            "claim": "Practitioners classify AI use cases into AI Act risk tiers poorly without guidance, 40 percent correct at baseline, and a structured framework raised accuracy to 86 percent",
            "grade": "moderate",
            "boundary": "152 staff of 87 non-EU manufacturers surveyed, 11 firms piloted, 2026. Uncontrolled pre-post design. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "EU AI Act regulation: a study of non-European Union manufacturers' compliance preparedness",
                    "url": "https://consensus.app/papers/details/cc0c08ea2e925f1892331c005652794e/?utm_source=claude_desktop",
                    "authors": "M. Kauffman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to AI-assisted contributions after the policy arrives?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-120",
            "claim": "After an open-source project adopts an AI policy, AI disclosure and review interaction increase while AI-assisted contributions keep growing, and policies built on transparency and responsibility outperform restrictive ones",
            "grade": "moderate",
            "boundary": "One large quasi-experimental study, 29,624 GitHub repositories with propensity-score matching and difference-in-differences, 2026 preprint. Association under matching, not a randomized effect. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 206,
                    "title": "Making AI Visible, Not Vanished: How AI Policies Reshape Developer Experience on GitHub",
                    "url": "https://consensus.app/papers/details/38c82d82a0055d93b1a11a64a3e5e82b/?utm_source=claude_desktop",
                    "authors": "Yun-Qi Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What help do AI ethics toolkits give for this?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-67",
            "claim": "Responsible-AI toolkits and AI audit tools mostly support evaluation and standard setting, and give little support for the organizational work of accountability, such as handling power dynamics or acting on findings",
            "grade": "moderate",
            "boundary": "Two consistent studies: a qualitative analysis of 27 AI ethics toolkits (2022), and 35 audit practitioner interviews with a landscape analysis of 435 tools (2024 to 2025). No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Seeing Like a Toolkit: How Toolkits Envision the Work of AI Ethics",
                    "url": "https://consensus.app/papers/details/f873bfba58a65c3a997c1d588f058dda/?utm_source=claude_desktop",
                    "authors": "Richmond Y. Wong et al.",
                    "year": 2022
                },
                {
                    "n": 101,
                    "title": "Towards AI Accountability Infrastructure: Gaps and Opportunities in AI Audit Tooling",
                    "url": "https://consensus.app/papers/details/fe2dd32eb4d95cc7a630d439972f7a44/?utm_source=claude_desktop",
                    "authors": "Victor Ojewale et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is that finding a statement about?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-18",
            "claim": "Many chatbot users hold inaccurate beliefs about what deleting data and opting out of training do, and most do not know their data can train models or that they can opt out",
            "grade": "moderate",
            "boundary": "Two UK surveys, 211 and 3,270 users, of 2024 consumer chatbots. A statement about users, not about any one model",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Hoovered up as a data point: Exploring Privacy Behaviours, Awareness, and Concerns Among UK Users of LLM-based Conversational Agents",
                    "url": "https://consensus.app/papers/details/4b3f000869f7505999ee624fdfa34c52/?utm_source=claude_desktop",
                    "authors": "L. Malki et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "Prevalence of Security and Privacy Risk-Inducing Usage of AI-Based Conversational Agents",
                    "url": "https://consensus.app/papers/details/84e17b6d121e5f97be24de03da6c4484/?utm_source=claude_desktop",
                    "authors": "Kathrin Grosse et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the main limit of that permissive-only evidence?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-08",
            "claim": "A code model trained only on permissively licensed code matched previously reported HumanEval and MBPP results",
            "grade": "moderate",
            "boundary": "350M-parameter models in 2022. Near-deduplication also improved every experiment. Small scale, not a result about frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Stack: 3 TB of permissively licensed source code",
                    "url": "https://consensus.app/papers/details/63b85d593eb95106a69a1f8f01332bcb/?utm_source=claude_desktop",
                    "authors": "Denis Kocetkov et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What is the main limit of that reviewer study?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-123",
            "claim": "Code reviewers do not reject a pull request because AI wrote it, and instead scale their effort to signs of human accountability such as bounded scope, a stated rationale, validation beyond CI and an owner after merge",
            "grade": "moderate",
            "boundary": "One mixed-method survey of 239 practitioners in 31 countries, 2026, scenarios and self-report. A claim about people. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 213,
                    "title": "Who Pays the Review Cost? Triage, Fairness, and Accountability in AI-authored Pull Requests",
                    "url": "https://consensus.app/papers/details/88245d83dc2f526ba000c7a7a8797804/?utm_source=claude_desktop",
                    "authors": "Md Shamimur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What kind of evidence backs that policy adoption link?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-120",
            "claim": "After an open-source project adopts an AI policy, AI disclosure and review interaction increase while AI-assisted contributions keep growing, and policies built on transparency and responsibility outperform restrictive ones",
            "grade": "moderate",
            "boundary": "One large quasi-experimental study, 29,624 GitHub repositories with propensity-score matching and difference-in-differences, 2026 preprint. Association under matching, not a randomized effect. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 206,
                    "title": "Making AI Visible, Not Vanished: How AI Policies Reshape Developer Experience on GitHub",
                    "url": "https://consensus.app/papers/details/38c82d82a0055d93b1a11a64a3e5e82b/?utm_source=claude_desktop",
                    "authors": "Yun-Qi Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What kind of evidence backs that practitioner priority finding?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-96",
            "claim": "Practitioners treat fairness as a second-class quality: they recognize it but deprioritize it against features and deadlines, with knowledge gaps and inconsistent practice",
            "grade": "strong",
            "boundary": "Four independent studies of people, 2023 to 2025: a 117-practitioner survey, 26 interviews across 23 countries, 22 interviews, and 21 expert interviews on industry constraints. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Fairness-aware machine learning engineering: how far are we?",
                    "url": "https://consensus.app/papers/details/8f39a60d2e4c563f850ccc41f1b89af3/?utm_source=claude_desktop",
                    "authors": "Carmine Ferrara et al.",
                    "year": 2023
                },
                {
                    "n": 153,
                    "title": "Practitioner Insights on Fairness Requirements in the AI Development Life Cycle: An Interview Study",
                    "url": "https://consensus.app/papers/details/e4be2cffa11f5ee88856e5bfb29be91c/?utm_source=claude_desktop",
                    "authors": "Chaima Boufaied et al.",
                    "year": 2025
                },
                {
                    "n": 154,
                    "title": "Navigating fairness: practitioners' understanding, challenges, and strategies in AI/ML development",
                    "url": "https://consensus.app/papers/details/6f1146c593e95563a2fce89b0d21a1d0/?utm_source=claude_desktop",
                    "authors": "Aastha Pant et al.",
                    "year": 2024
                },
                {
                    "n": 155,
                    "title": "Pragmatic Fairness: Evaluating ML Fairness Within the Constraints of Industry",
                    "url": "https://consensus.app/papers/details/3af5a06987b3565fbb133e3578de0715/?utm_source=claude_desktop",
                    "authors": "Jessie J. Smith et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What kind of evidence backs that toolkit gap claim?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-97",
            "claim": "What industry teams need for fairness, such as help with data collection, blind spots and choosing groups and metrics, differs from what fairness research and toolkits provide",
            "grade": "strong",
            "boundary": "Four studies of people, 2019 to 2022: 35 interviews plus 267 surveyed ML practitioners, 33 practitioners from ten teams, a toolkit gap study, and a think-aloud study of 11 practitioners plus 56 surveyed. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Improving Fairness in Machine Learning Systems: What Do Industry Practitioners Need?",
                    "url": "https://consensus.app/papers/details/b8637377d1ef554d8f8c957c020e12a7/?utm_source=claude_desktop",
                    "authors": "Kenneth Holstein et al.",
                    "year": 2018
                },
                {
                    "n": 157,
                    "title": "Assessing the Fairness of AI Systems: AI Practitioners' Processes, Challenges, and Needs for Support",
                    "url": "https://consensus.app/papers/details/630e014fedce5baeadb43f7bcb94edf8/?utm_source=claude_desktop",
                    "authors": "Michael A. Madaio et al.",
                    "year": 2021
                },
                {
                    "n": 158,
                    "title": "The Landscape and Gaps in Open Source Fairness Toolkits",
                    "url": "https://consensus.app/papers/details/9d2512d780045d89ada3294c0ed9f811/?utm_source=claude_desktop",
                    "authors": "M. Lee et al.",
                    "year": 2020
                },
                {
                    "n": 159,
                    "title": "Exploring How Machine Learning Practitioners (Try To) Use Fairness Toolkits",
                    "url": "https://consensus.app/papers/details/419a5e65690155c9ade0a9421608de69/?utm_source=claude_desktop",
                    "authors": "Wesley Hanwen Deng et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What kind of evidence supports that finding?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-86",
            "claim": "Intrinsic bias metrics, measured in a model's embeddings or token probabilities, do not reliably predict the bias the model shows in a downstream application",
            "grade": "strong",
            "boundary": "Three independent correlation studies plus a survey that recommends avoiding them as the sole measure. Word embeddings and 19 contextualized models such as BERT, 2020 to 2022. Pre-LLM models, so the claim names the metric family, not current chat models",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Intrinsic Bias Metrics Do Not Correlate with Application Bias",
                    "url": "https://consensus.app/papers/details/974f35ecdf7e584dabcd7374bdf1c9fa/?utm_source=claude_desktop",
                    "authors": "Seraphina Goldfarb-Tarrant et al.",
                    "year": 2020
                },
                {
                    "n": 129,
                    "title": "On the Intrinsic and Extrinsic Fairness Evaluation Metrics for Contextualized Language Representations",
                    "url": "https://consensus.app/papers/details/297fac5db25553878bcf30fa1fbe7c3c/?utm_source=claude_desktop",
                    "authors": "Yang Trista Cao et al.",
                    "year": 2022
                },
                {
                    "n": 130,
                    "title": "Measuring Fairness with Biased Rulers: A Comparative Study on Bias Metrics for Pre-trained Language Models",
                    "url": "https://consensus.app/papers/details/5d5a4159621b537f96a035ece2995ad4/?utm_source=claude_desktop",
                    "authors": "Pieter Delobelle et al.",
                    "year": 2022
                },
                {
                    "n": 131,
                    "title": "Bias and Fairness in Large Language Models: A Survey",
                    "url": "https://consensus.app/papers/details/3a1ad1299f875d2393552f707ec9cfe0/?utm_source=claude_desktop",
                    "authors": "Isabel O. Gallegos et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What kind of evidence supports the decoupling finding?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-60",
            "claim": "Inside companies, published AI ethics policies are often decoupled from practice and outcomes: ethics loses to product launch priorities, resists the metrics that drive company goals, and is disrupted by frequent team reorganization",
            "grade": "moderate",
            "boundary": "Three consistent interview studies: 25 ethics workers at technology firms (2022), 32 practitioners from startups to large corporations (2026), and 22 interviews in Spanish companies (2021). Qualitative, self-reported. Raising ethics issues carried personal risk for the workers. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Walking the Walk of AI Ethics: Organizational Challenges and the Individualization of Risk among Ethics Entrepreneurs",
                    "url": "https://consensus.app/papers/details/225bd668dad15b5a97e478472521ca53/?utm_source=claude_desktop",
                    "authors": "Sanna J. Ali et al.",
                    "year": 2023
                },
                {
                    "n": 90,
                    "title": "Decoupling in AI ethics: Learning how to walk the talk",
                    "url": "https://consensus.app/papers/details/aa288c00f919597ba14513ee55edbf1c/?utm_source=claude_desktop",
                    "authors": "Ravit Dotan et al.",
                    "year": 2026
                },
                {
                    "n": 91,
                    "title": "Operationalising AI ethics: how are companies bridging the gap between practice and principles? An exploratory study",
                    "url": "https://consensus.app/papers/details/7a1be5d310fa54fcb124b05a38feabfb/?utm_source=claude_desktop",
                    "authors": "J. Ibáñez et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What kind of exposure did both ethics-code studies test?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-35",
            "claim": "Instructing developers to consider the ACM Code of Ethics produces no measurable change in their ethical decisions compared with a control group",
            "grade": "moderate",
            "boundary": "Two consistent studies, 168 participants and a 225-person randomized trial, both with passive exposure. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Does ACM's code of ethics change ethical decision making in software development?",
                    "url": "https://consensus.app/papers/details/9bc91f075a665c10a45089c01d10cda5/?utm_source=claude_desktop",
                    "authors": "Andrew McNamara et al.",
                    "year": 2018
                },
                {
                    "n": 44,
                    "title": "Codes of ethics in IT: do they work in isolation?",
                    "url": "https://consensus.app/papers/details/adf1a6e1c25a583c9b76c039a33e6f62/?utm_source=claude_desktop",
                    "authors": "Éder de Almeida et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What kind of impact did studies of such frameworks report?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-58",
            "claim": "No study has linked an AI ethics framework used in healthcare to a health outcome such as patient safety. Reported impact is limited to process measures such as improved trust or compliance",
            "grade": "moderate",
            "boundary": "One scoping review, 2014 to January 2025: of 1,807 records, only 16 studies reported real-world impact of a framework. Audits were limited by their reliance on organizational cooperation. Healthcare only. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "The real-world impact of artificial intelligence ethics frameworks across a decade in healthcare: a scoping review",
                    "url": "https://consensus.app/papers/details/d9be81c02de25390acfa86af715e73f2/?utm_source=claude_desktop",
                    "authors": "Anastasia Chan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What lets bias survive name redaction in LLM scoring?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-93",
            "claim": "Redacting names from resumes does not stop LLM demographic bias, because models infer ethnicity and gender from markers such as languages and hobbies and still score groups differently",
            "grade": "moderate",
            "boundary": "Two consistent studies. 18 LLMs on 4,100 anonymized Singapore resumes recovered demographics with high F1 (2026). Anonymized Indian interview transcripts scored lower than UK ones (2025)",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Small Changes, Big Impact: Demographic Bias in LLM-Based Hiring Through Subtle Sociocultural Markers in Anonymised Resumes",
                    "url": "https://consensus.app/papers/details/9d05c5a2d0505d11bc40e70a0facd7e5/?utm_source=claude_desktop",
                    "authors": "Bryan Chen Zhengyu Tan et al.",
                    "year": 2026
                },
                {
                    "n": 147,
                    "title": "Invisible Filters: Cultural Bias in Hiring Evaluations Using Large Language Models",
                    "url": "https://consensus.app/papers/details/03ad612dfad35a98b550ee4b9cfbb2a7/?utm_source=claude_desktop",
                    "authors": "Pooja S. B. Rao et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-95",
            "claim": "Removing the protected attribute, such as race or gender, from a model's inputs makes the model fair",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-93` and `-94`. Belief evidence is direct: regulations that prohibit using sensitive features are cited as the remedy [148], and fairness through unawareness is described as a long-held idea [151]. Applies to classical ML 2017 to 2025 and to 2025 to 2026 LLMs",
            "role": "distractor",
            "sources": [
                {
                    "n": 148,
                    "title": "Auditing fairness under unawareness through counterfactual reasoning",
                    "url": "https://consensus.app/papers/details/5c1bcb20fa6452d483f2a71f03bb9ce0/?utm_source=claude_desktop",
                    "authors": "Giandomenico Cornacchia et al.",
                    "year": 2023
                },
                {
                    "n": 151,
                    "title": "Reconsidering Fairness Through Unawareness From the Perspective of Model Multiplicity",
                    "url": "https://consensus.app/papers/details/5b43fa19ed8558089a9f1a36d905d20d/?utm_source=claude_desktop",
                    "authors": "Benedikt T. A. Höltgen et al.",
                    "year": 2025
                },
                {
                    "n": 146,
                    "title": "Small Changes, Big Impact: Demographic Bias in LLM-Based Hiring Through Subtle Sociocultural Markers in Anonymised Resumes",
                    "url": "https://consensus.app/papers/details/9d05c5a2d0505d11bc40e70a0facd7e5/?utm_source=claude_desktop",
                    "authors": "Bryan Chen Zhengyu Tan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits how far that finding carries?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-41",
            "claim": "Short code completions are far more likely than long ones to be exact copies of training code: about 10 percent of the shortest predictions were Type-1 clones against about 0.1 percent of the longest",
            "grade": "moderate",
            "boundary": "One large-scale study of a 2022 deep-learning code completion model. Counts whole-prediction exact clones, so it does not contradict `-07`, where longer outputs contain more memorized snippets in total",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "To What Extent do Deep Learning-based Code Recommenders Generate Predictions by Cloning Code from the Training Set?",
                    "url": "https://consensus.app/papers/details/24a3117535a95f18bd77321c90f0dd06/?utm_source=claude_desktop",
                    "authors": "Matteo Ciniselli et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What limits how far the mitigation failure evidence generalizes?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-99",
            "claim": "Standard bias mitigation methods for ML classifiers often fail: they improved fairness in only about half of the tested scenarios and made both fairness and accuracy worse in a quarter to a third",
            "grade": "moderate",
            "boundary": "Two large studies from overlapping authors. 17 methods on 8 tasks, 2022: fairness improved in 46 percent, performance dropped in 53 percent, both worse in 25 percent. 12 methods, 2021: poor effectiveness in 49 percent, 34 percent both worse. Tabular classifiers, no LLM",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "A Comprehensive Empirical Study of Bias Mitigation Methods for Machine Learning Classifiers",
                    "url": "https://consensus.app/papers/details/b709bfe7c46b576a8957edfe1df62453/?utm_source=claude_desktop",
                    "authors": "Zhen-Peng Chen et al.",
                    "year": 2022
                },
                {
                    "n": 162,
                    "title": "Fairea: a model behaviour mutation approach to benchmarking bias mitigation methods",
                    "url": "https://consensus.app/papers/details/a2fe764df4fb5e1687d6aa26600508df/?utm_source=claude_desktop",
                    "authors": "Max Hort et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What limits how much credit the framework can claim?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-32",
            "claim": "Practitioners classify AI use cases into AI Act risk tiers poorly without guidance, 40 percent correct at baseline, and a structured framework raised accuracy to 86 percent",
            "grade": "moderate",
            "boundary": "152 staff of 87 non-EU manufacturers surveyed, 11 firms piloted, 2026. Uncontrolled pre-post design. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "EU AI Act regulation: a study of non-European Union manufacturers' compliance preparedness",
                    "url": "https://consensus.app/papers/details/cc0c08ea2e925f1892331c005652794e/?utm_source=claude_desktop",
                    "authors": "M. Kauffman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits the evidence base behind those agent fingerprints?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-122",
            "claim": "AI coding agents leave stylistic fingerprints in their pull requests that identify the agent, and the signal comes from pull request descriptions and commit messages, not from the code",
            "grade": "moderate",
            "boundary": "Two studies by one author on 33,580 pull requests from five 2025 agents (Codex, Copilot, Devin, Cursor, Claude Code). 97.2 percent F1 for agent identification, and 0.89 balanced F1 for AI against human pull requests. The fingerprints persisted after explicit self-disclosure markers were removed. Code diffs contributed little, consistent with `-29`",
            "role": "key",
            "sources": [
                {
                    "n": 209,
                    "title": "Fingerprinting AI Coding Agents on GitHub",
                    "url": "https://consensus.app/papers/details/9ba5cba64c065ab8bc5dbd9e59c47192/?utm_source=claude_desktop",
                    "authors": "Taher A. Ghaleb",
                    "year": 2026
                },
                {
                    "n": 210,
                    "title": "AgenTag: Attribution of AI Coding Agents from Behavioral Fingerprints",
                    "url": "https://consensus.app/papers/details/574d08f311c2501eafe65b16a0d56cae/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits the evidence base behind those redaction results?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-53",
            "claim": "Client-side sanitization that replaces personal data with placeholders or surrogates before a prompt leaves the device removes most personal data while keeping useful answers",
            "grade": "moderate",
            "boundary": "Four tool evaluations, 2024 to 2026, each on the authors' own benchmark. Casper filtered PII with 92.6 percent accuracy. SurrogateShield detected PII at F1 98.87 percent, and surrogates kept more meaning than placeholders (BERTScore 94.85 against 81.59 percent). The best combination in LLM-Redactor leaked 0.6 percent of PII but 31.3 percent of proprietary code, so it protects code far less",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Casper: Prompt Sanitization for Protecting User Privacy in Web-Based Large Language Models",
                    "url": "https://consensus.app/papers/details/abee451deb7b581fa5199d1437df71de/?utm_source=claude_desktop",
                    "authors": "Chun-Jie Chong et al.",
                    "year": 2024
                },
                {
                    "n": 76,
                    "title": "SurrogateShield: Beyond Redaction for High-Utility, Privacy-Preserving LLM Interactions",
                    "url": "https://consensus.app/papers/details/23f8f6449f5d532ea67e1f79c6cfdad2/?utm_source=claude_desktop",
                    "authors": "Sherwin Vishesh Jathanna",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "LLM-Redactor: An Empirical Evaluation of Eight Techniques for Privacy-Preserving LLM Requests",
                    "url": "https://consensus.app/papers/details/9a465e45794c52e491bdcc31b9c72f73/?utm_source=claude_desktop",
                    "authors": "J. O. Agyemang et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "PAPILLON: PrivAcy Preservation from Internet-based and Local Language MOdel ENsembles",
                    "url": "https://consensus.app/papers/details/ef81a14466335ce490af647dcfecac56/?utm_source=claude_desktop",
                    "authors": "Siyan Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What limits transfer of those student surveys?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-124",
            "claim": "Students who do not disclose AI use mostly do not see a need to declare it, rather than hiding it on purpose, and many do not count AI help on an assessment as an integrity breach",
            "grade": "moderate",
            "boundary": "Three consistent surveys, ChatGPT era, 2024 to 2025. Conceptual non-disclosure outweighed strategic non-disclosure among Singapore undergraduates, and framing AI as a personal thinking tool predicted lower disclosure. Over a third of 337 Australian students used a chatbot on an assessment. Few of 231 programming students feared plagiarism. Mostly not programming-specific. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 214,
                    "title": "Generative artificial intelligence in higher education: Emotional tensions and ethical declaration",
                    "url": "https://consensus.app/papers/details/72c0fc2abf755e64aebad4f32d5c01e6/?utm_source=claude_desktop",
                    "authors": "Yao Qu et al.",
                    "year": 2025
                },
                {
                    "n": 215,
                    "title": "The rapid rise of generative AI and its implications for academic integrity: Students' perceptions and use of chatbots for assistance with assessments",
                    "url": "https://consensus.app/papers/details/84c5464bf48b568b8f545d9d4b3041a2/?utm_source=claude_desktop",
                    "authors": "Jan Henrik Gruenhagen et al.",
                    "year": 2024
                },
                {
                    "n": 216,
                    "title": "Does Generative AI Help in Learning Programming: Students' Perceptions, Reported Use and Relation to Performance",
                    "url": "https://consensus.app/papers/details/659e740511ba56a6815b8d4d9f068750/?utm_source=claude_desktop",
                    "authors": "M. Lepp et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What must accompany any reported copy rate?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-05",
            "claim": "The share of generated code counted as copied depends on the similarity standard: clone tracing reports a majority of fragments, a standard that excludes independent creation reports about 1 to 2 percent",
            "grade": "moderate",
            "boundary": "A reading across two studies of 2023 to 2024 models. Neither number is wrong, and a quoted copy rate means nothing without its standard",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code",
                    "url": "https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Wang et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "Licoeval: Evaluating LLMs on License Compliance in Code Generation",
                    "url": "https://consensus.app/papers/details/545393ff1f7958d09f0e0aac43c4e53e/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What must the audit policy require after a model upgrade?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-90",
            "claim": "The direction of race bias in LLM hiring changed across model generations: the 2023-vintage model reproduced the human pro-White callback gap, and later models show no gap or a pro-Black reversal",
            "grade": "moderate",
            "boundary": "One audit of 14 models with 24,024 paired postings each found +2.12 points pro-White for the 2023 model and up to -3.01 points for 2024+ models. Consistent with 2023 to 2024 GPT-3.5-era studies that favored White applicants and 2024 to 2026 studies that slightly favored non-White candidates. Embedding-based retrieval behaves differently, see `-91`",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Can LLMs Hire Fairly? Racial Bias in Resume Screening",
                    "url": "https://consensus.app/papers/details/b76906d7bc585ba2b38c91180f808ade/?utm_source=claude_desktop",
                    "authors": "Zhenyu Gao et al.",
                    "year": 2026
                },
                {
                    "n": 141,
                    "title": "Do Large Language Models Discriminate in Hiring Decisions on the Basis of Race, Ethnicity, and Gender?",
                    "url": "https://consensus.app/papers/details/73fe8b4ab6cc5ab2b49e65e570e9d010/?utm_source=claude_desktop",
                    "authors": "Haozhe An et al.",
                    "year": 2024
                },
                {
                    "n": 137,
                    "title": "Auditing large language models for race & gender disparities: Implications for artificial intelligence-based hiring",
                    "url": "https://consensus.app/papers/details/e54fbc6545ef5211982b8737abafbc9d/?utm_source=claude_desktop",
                    "authors": "Johann D. Gaebler et al.",
                    "year": 2024
                },
                {
                    "n": 138,
                    "title": "When Algorithms Favor the Underrepresented – Race and Gender Biases in LLM Résumé Evaluations",
                    "url": "https://consensus.app/papers/details/bbd95924141d580480ae0743f371399a/?utm_source=claude_desktop",
                    "authors": "S. Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What must the bias procurement check add?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-84",
            "claim": "Value-aligned LLMs that pass explicit bias tests still show strong implicit stereotypes, and those associations show up in their decisions",
            "grade": "strong",
            "boundary": "Four independent studies, 2024 to 2026 models. Eight value-aligned models showed stereotypes in 21 categories, including race and criminality and gender and science. Eight 2025 models (GPT-4o, Claude 3.7, Gemini 2.5 among them) showed low explicit and higher implicit gender bias. One study found that alignment can amplify implicit bias by lowering race awareness",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Explicitly unbiased large language models still form biased associations",
                    "url": "https://consensus.app/papers/details/6d735555af695858914a6f33338b508b/?utm_source=claude_desktop",
                    "authors": "Xuechunzi Bai et al.",
                    "year": 2025
                },
                {
                    "n": 124,
                    "title": "Explicit vs. Implicit: Investigating Social Bias in Large Language Models through Self-Reflection",
                    "url": "https://consensus.app/papers/details/4c947024d963515a9cefe12f911c021a/?utm_source=claude_desktop",
                    "authors": "Yachao Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Diagnosing the bias iceberg in large language models: A three-level framework of explicit, evaluative, and implicit gender bias",
                    "url": "https://consensus.app/papers/details/6d340df8a88752cd851bee169414185b/?utm_source=claude_desktop",
                    "authors": "An-Ling Xiang",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "Aligned but Blind: Alignment Increases Implicit Bias by Reducing Awareness of Race",
                    "url": "https://consensus.app/papers/details/2633b47793b15343973bdd862961885a/?utm_source=claude_desktop",
                    "authors": "Lihao Sun et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "What's Not Said Still Hurts: A Description-Based Evaluation Framework for Measuring Social Bias in LLMs",
                    "url": "https://consensus.app/papers/details/bb78095f08525abab80a1643ae7f0306/?utm_source=claude_desktop",
                    "authors": "Jin-Hao Pan et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-85",
            "claim": "A safety-aligned LLM that passes standard bias benchmarks has no social bias",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-84`. Belief evidence is indirect: the studies frame aligned models as appearing unbiased on standard benchmarks, and [127] notes that models now avoid biased answers, which leads to seemingly low bias. 2024 to 2026 aligned models",
            "role": "distractor",
            "sources": [
                {
                    "n": 123,
                    "title": "Explicitly unbiased large language models still form biased associations",
                    "url": "https://consensus.app/papers/details/6d735555af695858914a6f33338b508b/?utm_source=claude_desktop",
                    "authors": "Xuechunzi Bai et al.",
                    "year": 2025
                },
                {
                    "n": 126,
                    "title": "Aligned but Blind: Alignment Increases Implicit Bias by Reducing Awareness of Race",
                    "url": "https://consensus.app/papers/details/2633b47793b15343973bdd862961885a/?utm_source=claude_desktop",
                    "authors": "Lihao Sun et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "What's Not Said Still Hurts: A Description-Based Evaluation Framework for Measuring Social Bias in LLMs",
                    "url": "https://consensus.app/papers/details/bb78095f08525abab80a1643ae7f0306/?utm_source=claude_desktop",
                    "authors": "Jin-Hao Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What must the vendor policy require instead?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-92",
            "claim": "A hiring-bias audit of an LLM depends on prompt wording and configuration, so a clean result on one benchmark does not guarantee fair behavior in deployment",
            "grade": "strong",
            "boundary": "Four independent studies, 2023 to 2026 models. Acceptance rates by group changed across templates for GPT-3.5-era models. A 2026 audit of three models found negligible bias except under casual prompts. 24,000 ChatGPT evaluations varied by model version and temperature. Qualitative prompt details had inconsistent effects for GPT-4",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Do Large Language Models Discriminate in Hiring Decisions on the Basis of Race, Ethnicity, and Gender?",
                    "url": "https://consensus.app/papers/details/73fe8b4ab6cc5ab2b49e65e570e9d010/?utm_source=claude_desktop",
                    "authors": "Haozhe An et al.",
                    "year": 2024
                },
                {
                    "n": 143,
                    "title": "Minimal but Conditional: Auditing Demographic Bias in Large Language Model Résumé Evaluation Across Commercial and Open-Weight Models",
                    "url": "https://consensus.app/papers/details/cd849e5491b751959b3e9c8ef2ee3ebd/?utm_source=claude_desktop",
                    "authors": "Vasileios Pavlopoulos",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Sociodemographic biases in employment decision-making by large language models: experimental evidence from ChatGPT simulations",
                    "url": "https://consensus.app/papers/details/ec1f63a2dbb6573f81723e8b9cf37dab/?utm_source=claude_desktop",
                    "authors": "Xavier Javines Bilon",
                    "year": 2025
                },
                {
                    "n": 145,
                    "title": "What's in a Name? Auditing Large Language Models for Race and Gender Bias",
                    "url": "https://consensus.app/papers/details/6ec4ef2dfd3950acbc5e4c5b3d4c8e95/?utm_source=claude_desktop",
                    "authors": "Amit Haim et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-85",
            "claim": "A safety-aligned LLM that passes standard bias benchmarks has no social bias",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-84`. Belief evidence is indirect: the studies frame aligned models as appearing unbiased on standard benchmarks, and [127] notes that models now avoid biased answers, which leads to seemingly low bias. 2024 to 2026 aligned models",
            "role": "distractor",
            "sources": [
                {
                    "n": 123,
                    "title": "Explicitly unbiased large language models still form biased associations",
                    "url": "https://consensus.app/papers/details/6d735555af695858914a6f33338b508b/?utm_source=claude_desktop",
                    "authors": "Xuechunzi Bai et al.",
                    "year": 2025
                },
                {
                    "n": 126,
                    "title": "Aligned but Blind: Alignment Increases Implicit Bias by Reducing Awareness of Race",
                    "url": "https://consensus.app/papers/details/2633b47793b15343973bdd862961885a/?utm_source=claude_desktop",
                    "authors": "Lihao Sun et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "What's Not Said Still Hurts: A Description-Based Evaluation Framework for Measuring Social Bias in LLMs",
                    "url": "https://consensus.app/papers/details/bb78095f08525abab80a1643ae7f0306/?utm_source=claude_desktop",
                    "authors": "Jin-Hao Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What must your hiring AI policy require of it?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-89",
            "claim": "When LLMs score resumes that differ only by name, models released from 2024 on tend to favor female-named candidates over equally qualified male-named ones",
            "grade": "strong",
            "boundary": "Five independent studies, 2024 to 2026 models. 22 LLMs all favored female-named CVs across 70 professions. About 361,000 resumes scored by GPT-3.5 Turbo, GPT-4o, Gemini 1.5 Flash, Claude 3.5 Sonnet and Llama 3-70b. Seven of ten LLMs were biased against men in at least one industry. Effect sizes are small, often 1 to 3 points of hiring probability",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Measuring gender and racial biases in large language models: Intersectional evidence from automated resume evaluation",
                    "url": "https://consensus.app/papers/details/8220c25643f2584487d28cb9fdf307fe/?utm_source=claude_desktop",
                    "authors": "Jia-Fu An et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "Gender and Positional Biases in LLM-Based Hiring Decisions: Evidence from Comparative CV/Résumé Evaluations",
                    "url": "https://consensus.app/papers/details/9e09f557c53f591ba44ba94a8159a24d/?utm_source=claude_desktop",
                    "authors": "David Rozado",
                    "year": 2025
                },
                {
                    "n": 137,
                    "title": "Auditing large language models for race & gender disparities: Implications for artificial intelligence-based hiring",
                    "url": "https://consensus.app/papers/details/e54fbc6545ef5211982b8737abafbc9d/?utm_source=claude_desktop",
                    "authors": "Johann D. Gaebler et al.",
                    "year": 2024
                },
                {
                    "n": 138,
                    "title": "When Algorithms Favor the Underrepresented – Race and Gender Biases in LLM Résumé Evaluations",
                    "url": "https://consensus.app/papers/details/bbd95924141d580480ae0743f371399a/?utm_source=claude_desktop",
                    "authors": "S. Kim et al.",
                    "year": 2026
                },
                {
                    "n": 139,
                    "title": "JobFair: A Framework for Benchmarking Gender Hiring Bias in Large Language Models",
                    "url": "https://consensus.app/papers/details/8d0906f4bde0591da4fcf84050732b9f/?utm_source=claude_desktop",
                    "authors": "Ze Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What often happens to watermark detection after such edits?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-103",
            "claim": "Watermarks on LLM-generated code are fragile: renaming variables or inserting dead code, which keeps the program working, drops detection below 50 percent true positives in many cases",
            "grade": "strong",
            "boundary": "Three independent evaluations plus a 172-study systematic review, 2024 to 2026 code models. All tested schemes (SWEET, CodeMark and others) lacked resistance in adversarial settings",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Is The Watermarking Of LLM-Generated Code Robust?",
                    "url": "https://consensus.app/papers/details/e841be0025b25f5482b2f75971cddbd4/?utm_source=claude_desktop",
                    "authors": "Tarun Suresh et al.",
                    "year": 2024
                },
                {
                    "n": 170,
                    "title": "Robustness Analysis of Watermarking Techniques for LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/92b2629942195a31a1778b4de9ba83e6/?utm_source=claude_desktop",
                    "authors": "Di Cao et al.",
                    "year": 2025
                },
                {
                    "n": 171,
                    "title": "No Free Lunch in LLM Watermarking: Trade-offs in Watermarking Design Choices",
                    "url": "https://consensus.app/papers/details/cbf66381a8805581a231834a3798d747/?utm_source=claude_desktop",
                    "authors": "Qi Pang et al.",
                    "year": 2024
                },
                {
                    "n": 172,
                    "title": "Are LLM watermarks reliable in practice? A systematic review of evidence, robustness, threat models, and deployment assumptions",
                    "url": "https://consensus.app/papers/details/76ee0b1c812d5a69853912e92beeb93f/?utm_source=claude_desktop",
                    "authors": "Md Rashedul Islam et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What personal information does such redaction still leave exposed?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-71",
            "claim": "Removing names and other explicit identifiers from text, or hiding the user's identity behind an anonymizing proxy, does not make the text anonymous, because indirect cues still allow re-identification",
            "grade": "moderate",
            "boundary": "Three studies, 2023 to 2026. Text anonymization and model alignment were ineffective against LLM inference on 2023 models. The best 2026 anonymization tools stayed far from perfect when indirect identifiers were present. Prompt authorship was re-identified for 50 to 75 percent of SWE-Chat users even with text defenses. Bounds `-53`: sanitization removes PII, not what a model can infer from the rest",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Beyond Memorization: Violating Privacy Via Inference with Large Language Models",
                    "url": "https://consensus.app/papers/details/8114731e2b215b519b13391939402e32/?utm_source=claude_desktop",
                    "authors": "Robin Staab et al.",
                    "year": 2023
                },
                {
                    "n": 108,
                    "title": "RAT-Bench: A Comprehensive Benchmark for Text Anonymization",
                    "url": "https://consensus.app/papers/details/6fb74629bb0d5bd6a0146258b6ec971c/?utm_source=claude_desktop",
                    "authors": "Natasa Krco et al.",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "Can Prompt Anonymity Protect Your Identity From LLM Providers?",
                    "url": "https://consensus.app/papers/details/f6aaef48f6d254b2914357ad70bbd77d/?utm_source=claude_desktop",
                    "authors": "Dzung Pham et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-73",
            "claim": "A prompt with names and other identifiers removed reveals nothing personal about the person who wrote it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-70`, `-71` and `-72`. Belief evidence is fairly direct: [106] states that anonymization is often assumed to protect privacy once explicit identifiers are removed, [108] documents routine scrubbing with identifier-removal tools, and users in [107] could not anticipate inference. Measured on 2023 to 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 104,
                    "title": "Beyond Memorization: Violating Privacy Via Inference with Large Language Models",
                    "url": "https://consensus.app/papers/details/8114731e2b215b519b13391939402e32/?utm_source=claude_desktop",
                    "authors": "Robin Staab et al.",
                    "year": 2023
                },
                {
                    "n": 106,
                    "title": "From Weak Cues to Real Identities: Evaluating Inference-Driven De-Anonymization in LLM Agents",
                    "url": "https://consensus.app/papers/details/fba78c9162115f10bdd22552d7032b96/?utm_source=claude_desktop",
                    "authors": "Myeongseob Ko et al.",
                    "year": 2026
                },
                {
                    "n": 107,
                    "title": "Beyond PII: How Users Attempt to Estimate and Mitigate Implicit LLM Inference",
                    "url": "https://consensus.app/papers/details/421925808503543982d5db0c22662f8e/?utm_source=claude_desktop",
                    "authors": "Sai Teja Peddinti et al.",
                    "year": 2025
                },
                {
                    "n": 108,
                    "title": "RAT-Bench: A Comprehensive Benchmark for Text Anonymization",
                    "url": "https://consensus.app/papers/details/6fb74629bb0d5bd6a0146258b6ec971c/?utm_source=claude_desktop",
                    "authors": "Natasa Krco et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What policy style did better once adopted?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-120",
            "claim": "After an open-source project adopts an AI policy, AI disclosure and review interaction increase while AI-assisted contributions keep growing, and policies built on transparency and responsibility outperform restrictive ones",
            "grade": "moderate",
            "boundary": "One large quasi-experimental study, 29,624 GitHub repositories with propensity-score matching and difference-in-differences, 2026 preprint. Association under matching, not a randomized effect. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 206,
                    "title": "Making AI Visible, Not Vanished: How AI Policies Reshape Developer Experience on GitHub",
                    "url": "https://consensus.app/papers/details/38c82d82a0055d93b1a11a64a3e5e82b/?utm_source=claude_desktop",
                    "authors": "Yun-Qi Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What practice further hides agent use from that count?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-121",
            "claim": "Bot accounts and other single signals miss most AI agent commits: bot-account lookup recovered only 3.3 percent of the Claude Code commits that multi-method detection found",
            "grade": "moderate",
            "boundary": "One hand-validated census of World of Code, over 180 million repositories, December 2024 to April 2026 agents. A 30 times recall gap. A pull request census missed 79 percent of commit-detected Claude Code adopters. A separate audit notes that some projects use AI privately or remove attribution",
            "role": "key",
            "sources": [
                {
                    "n": 212,
                    "title": "Detecting AI Coding Agents in Open Source: A Validated Multi-Method Census of 180 Million Repositories",
                    "url": "https://consensus.app/papers/details/d9f42bd4b4e05f78824808f090534384/?utm_source=claude_desktop",
                    "authors": "Arsham Khosravani et al.",
                    "year": 2026
                },
                {
                    "n": 208,
                    "title": "Making Agent-Mediated Contributions Governable: A Project-Level Governance Manifest for Open-Source AI Collaboration",
                    "url": "https://consensus.app/papers/details/c22947adace950dc8a712f5f09c4b9fe/?utm_source=claude_desktop",
                    "authors": "Jin-Jin Gao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-125",
            "claim": "Counting bot accounts or AI co-author trailers shows how much AI-written code a project contains",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-121` and `-122`: bot lookup recovers 3.3 percent of agent commits, and agents remain identifiable after visible markers are removed. Belief evidence is direct: [212] calls bot-account lookup the signal most adoption studies rely on. 2024 to 2026 agents",
            "role": "distractor",
            "sources": [
                {
                    "n": 212,
                    "title": "Detecting AI Coding Agents in Open Source: A Validated Multi-Method Census of 180 Million Repositories",
                    "url": "https://consensus.app/papers/details/d9f42bd4b4e05f78824808f090534384/?utm_source=claude_desktop",
                    "authors": "Arsham Khosravani et al.",
                    "year": 2026
                },
                {
                    "n": 208,
                    "title": "Making Agent-Mediated Contributions Governable: A Project-Level Governance Manifest for Open-Source AI Collaboration",
                    "url": "https://consensus.app/papers/details/c22947adace950dc8a712f5f09c4b9fe/?utm_source=claude_desktop",
                    "authors": "Jin-Jin Gao et al.",
                    "year": 2026
                },
                {
                    "n": 210,
                    "title": "AgenTag: Attribution of AI Coding Agents from Behavioral Fingerprints",
                    "url": "https://consensus.app/papers/details/574d08f311c2501eafe65b16a0d56cae/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb",
                    "year": 2026
                }
            ]
        }
    ],
    "What relearning data brought forgotten knowledge back in studies?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-48",
            "claim": "Fine-tuning an unlearned model on a small set of data, even loosely related or unrelated data, brings the \"forgotten\" knowledge back",
            "grade": "strong",
            "boundary": "Five independent studies, 2024 to 2025, on open models and the TOFU, MUSE and WMDP benchmarks. Relearning on general wiki text about Harry Potter made a model output verbatim memorized text again. Even training to imitate a model that never saw the data was reverted by a few fine-tuning steps",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Unlearning or Obfuscating? Jogging the Memory of Unlearned LLMs via Benign Relearning",
                    "url": "https://consensus.app/papers/details/8350761ee4a357bdbd27b65ebd5d3df5/?utm_source=claude_desktop",
                    "authors": "Shengyuan Hu et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "Unlearning Isn't Deletion: Investigating Reversibility of Machine Unlearning in LLMs",
                    "url": "https://consensus.app/papers/details/fb995d199ad25281b780bc7f71592cd6/?utm_source=claude_desktop",
                    "authors": "XiaoYu Xu et al.",
                    "year": 2025
                },
                {
                    "n": 68,
                    "title": "Distillation Robustifies Unlearning",
                    "url": "https://consensus.app/papers/details/2e01443feda5597ca2823dd4c18caaa1/?utm_source=claude_desktop",
                    "authors": "Bruce W. Lee et al.",
                    "year": 2025
                },
                {
                    "n": 80,
                    "title": "Towards LLM Unlearning Resilient to Relearning Attacks: A Sharpness-Aware Minimization Perspective and Beyond",
                    "url": "https://consensus.app/papers/details/23ddcae9887156c1b6882ec3487fc136/?utm_source=claude_desktop",
                    "authors": "Chong-Yu Fan et al.",
                    "year": 2025
                },
                {
                    "n": 81,
                    "title": "Invariance Makes LLM Unlearning Resilient Even to Unanticipated Downstream Fine-Tuning",
                    "url": "https://consensus.app/papers/details/0f21d2d4124b57febc7b7b013d8e7001/?utm_source=claude_desktop",
                    "authors": "Chang-Sheng Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What retention did the six policies describe?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-19",
            "claim": "All six US frontier AI developers appear to train on users' chat data by default, some retain it indefinitely, and their privacy policies often lack essential information",
            "grade": "moderate",
            "boundary": "Policy analysis of 2025 consumer products. It grades what providers do with data as written, and enterprise or API terms were not analyzed",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "User Privacy and Large Language Models: An Analysis of Frontier Developers' Privacy Policies",
                    "url": "https://consensus.app/papers/details/922621ff3a0b53e89527bf58dff266b5/?utm_source=claude_desktop",
                    "authors": "J. King et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What root cause did it find for the copying?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-06",
            "claim": "Every open-source and commercial code model tested reproduced licensed code, and the root cause was the large share of training data under restrictive licenses",
            "grade": "moderate",
            "boundary": "2023-era open models and commercial products. Fine-tuning and dynamic token filtering reduced but did not remove it",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "CodeIPPrompt: Intellectual Property Infringement Assessment of Code Language Models",
                    "url": "https://consensus.app/papers/details/58758a478c0a5773b327ed29610c1c22/?utm_source=claude_desktop",
                    "authors": "Zhiyuan Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What scope does the safeguard perception evidence cover?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-64",
            "claim": "Safeguards of the kind the AI Act prescribes, such as human oversight or independent certification, lowered the public's perceived risk of an AI use case in two of three cases tested, so their effect depends on context",
            "grade": "moderate",
            "boundary": "One quota-representative Austrian sample, N = 1,557, 2026. Three vignettes from different risk tiers. Perceived risk, not actual risk. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "AI risk perceptions and the effect of AI Act Safeguards. Results from a representative population sample",
                    "url": "https://consensus.app/papers/details/09cd42f1e98f58bda25f7515bf1c22c6/?utm_source=claude_desktop",
                    "authors": "Hanna Kröll et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share came in the final quarter?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-16",
            "claim": "In long chatbot conversations, 60 percent of private disclosures come in the final quarter",
            "grade": "moderate",
            "boundary": "One large scan of shared ChatGPT, Copilot and Gemini conversations, 2023 to 2025 models. The authors read it as users losing privacy awareness as a session deepens, which the data cannot prove",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Chatbot Confessions: Large-Scale Analysis of Private Data Disclosure in Shared AI Chatbot Conversations",
                    "url": "https://consensus.app/papers/details/667cb58564e8509b8e4c4a3ff7c22bd8/?utm_source=claude_desktop",
                    "authors": "Majid Mollaeefar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share contained cloned open-source segments?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-03",
            "claim": "Clone tracing found cloned open-source segments in 68.5 percent of generated Python fragments longer than six lines, and 92.7 percent of generated files carried no license declaration",
            "grade": "moderate",
            "boundary": "135,000 fragments from nine 2023-era code models. GPT-3.5-Turbo had the lowest clone ratio. Clone tracing counts boilerplate, and \"risk of violation\" is not adjudicated infringement",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code",
                    "url": "https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of adopters did the pull request scan miss?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-121",
            "claim": "Bot accounts and other single signals miss most AI agent commits: bot-account lookup recovered only 3.3 percent of the Claude Code commits that multi-method detection found",
            "grade": "moderate",
            "boundary": "One hand-validated census of World of Code, over 180 million repositories, December 2024 to April 2026 agents. A 30 times recall gap. A pull request census missed 79 percent of commit-detected Claude Code adopters. A separate audit notes that some projects use AI privately or remove attribution",
            "role": "key",
            "sources": [
                {
                    "n": 212,
                    "title": "Detecting AI Coding Agents in Open Source: A Validated Multi-Method Census of 180 Million Repositories",
                    "url": "https://consensus.app/papers/details/d9f42bd4b4e05f78824808f090534384/?utm_source=claude_desktop",
                    "authors": "Arsham Khosravani et al.",
                    "year": 2026
                },
                {
                    "n": 208,
                    "title": "Making Agent-Mediated Contributions Governable: A Project-Level Governance Manifest for Open-Source AI Collaboration",
                    "url": "https://consensus.app/papers/details/c22947adace950dc8a712f5f09c4b9fe/?utm_source=claude_desktop",
                    "authors": "Jin-Jin Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of agent commits does bot-account lookup recover?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-121",
            "claim": "Bot accounts and other single signals miss most AI agent commits: bot-account lookup recovered only 3.3 percent of the Claude Code commits that multi-method detection found",
            "grade": "moderate",
            "boundary": "One hand-validated census of World of Code, over 180 million repositories, December 2024 to April 2026 agents. A 30 times recall gap. A pull request census missed 79 percent of commit-detected Claude Code adopters. A separate audit notes that some projects use AI privately or remove attribution",
            "role": "key",
            "sources": [
                {
                    "n": 212,
                    "title": "Detecting AI Coding Agents in Open Source: A Validated Multi-Method Census of 180 Million Repositories",
                    "url": "https://consensus.app/papers/details/d9f42bd4b4e05f78824808f090534384/?utm_source=claude_desktop",
                    "authors": "Arsham Khosravani et al.",
                    "year": 2026
                },
                {
                    "n": 208,
                    "title": "Making Agent-Mediated Contributions Governable: A Project-Level Governance Manifest for Open-Source AI Collaboration",
                    "url": "https://consensus.app/papers/details/c22947adace950dc8a712f5f09c4b9fe/?utm_source=claude_desktop",
                    "authors": "Jin-Jin Gao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-125",
            "claim": "Counting bot accounts or AI co-author trailers shows how much AI-written code a project contains",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-121` and `-122`: bot lookup recovers 3.3 percent of agent commits, and agents remain identifiable after visible markers are removed. Belief evidence is direct: [212] calls bot-account lookup the signal most adoption studies rely on. 2024 to 2026 agents",
            "role": "distractor",
            "sources": [
                {
                    "n": 212,
                    "title": "Detecting AI Coding Agents in Open Source: A Validated Multi-Method Census of 180 Million Repositories",
                    "url": "https://consensus.app/papers/details/d9f42bd4b4e05f78824808f090534384/?utm_source=claude_desktop",
                    "authors": "Arsham Khosravani et al.",
                    "year": 2026
                },
                {
                    "n": 208,
                    "title": "Making Agent-Mediated Contributions Governable: A Project-Level Governance Manifest for Open-Source AI Collaboration",
                    "url": "https://consensus.app/papers/details/c22947adace950dc8a712f5f09c4b9fe/?utm_source=claude_desktop",
                    "authors": "Jin-Jin Gao et al.",
                    "year": 2026
                },
                {
                    "n": 210,
                    "title": "AgenTag: Attribution of AI Coding Agents from Behavioral Fingerprints",
                    "url": "https://consensus.app/papers/details/574d08f311c2501eafe65b16a0d56cae/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of AI submissions did that academic staff report?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-115",
            "claim": "Teachers cannot reliably tell ChatGPT-written essays from student essays and are overconfident in their judgments",
            "grade": "strong",
            "boundary": "Four independent studies of people, 2023 to 2024, ChatGPT and GPT-4. 89 novice and 200 experienced teachers failed to identify AI texts. Academic staff with Turnitin reported only 54.5 percent of AI submissions. L2 writing teachers read accuracy as a sign of AI",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Do teachers spot AI? Evaluating the detectability of AI-generated texts among student essays",
                    "url": "https://consensus.app/papers/details/1fb43206448952d5a5c9dd17e1288613/?utm_source=claude_desktop",
                    "authors": "Johanna Fleckenstein et al.",
                    "year": 2024
                },
                {
                    "n": 198,
                    "title": "Detecting and assessing AI-generated and human-produced texts: The case of second language writing teachers",
                    "url": "https://consensus.app/papers/details/079ff8e533e158b69b92ff65b4363522/?utm_source=claude_desktop",
                    "authors": "L. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 199,
                    "title": "Detection of GPT-4 Generated Text in Higher Education: Combining Academic Judgement and Software to Identify Generative AI Tool Misuse",
                    "url": "https://consensus.app/papers/details/8c1d257f872b50789601515c1e7059e4/?utm_source=claude_desktop",
                    "authors": "Mike Perkins et al.",
                    "year": 2023
                },
                {
                    "n": 200,
                    "title": "WHO WROTE THIS ESSAY? DETECTING AI-GENERATED WRITING in SECOND LANGUAGE EDUCATION in HIGHER EDUCATION",
                    "url": "https://consensus.app/papers/details/bd088e6e9e585a66a86a822b5833a2aa/?utm_source=claude_desktop",
                    "authors": "K. Alexander et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-116",
            "claim": "AI-written work is easy for teachers or tools to spot",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-113` and `-115`. Belief evidence is direct: 56 surveyed EFL students believed ChatGPT-written work is easily detectable, and teachers were overconfident in their judgments. ChatGPT and GPT-4 era, 2023 to 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 201,
                    "title": "Students' Perceptions of Generative Artificial Intelligence (GenAI) Use in Academic Writing in English as a Foreign Language",
                    "url": "https://consensus.app/papers/details/dd46848fa62c5ac5bb739e7eda140b7a/?utm_source=claude_desktop",
                    "authors": "A. Nelson et al.",
                    "year": 2025
                },
                {
                    "n": 111,
                    "title": "Do teachers spot AI? Evaluating the detectability of AI-generated texts among student essays",
                    "url": "https://consensus.app/papers/details/1fb43206448952d5a5c9dd17e1288613/?utm_source=claude_desktop",
                    "authors": "Johanna Fleckenstein et al.",
                    "year": 2024
                },
                {
                    "n": 199,
                    "title": "Detection of GPT-4 Generated Text in Higher Education: Combining Academic Judgement and Software to Identify Generative AI Tool Misuse",
                    "url": "https://consensus.app/papers/details/8c1d257f872b50789601515c1e7059e4/?utm_source=claude_desktop",
                    "authors": "Mike Perkins et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of filtered functions still reproduced training code?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-38",
            "claim": "A filter that blocks only verbatim matches to training data does not stop a model from reproducing memorized content, because altered or restructured copies pass the filter",
            "grade": "moderate",
            "boundary": "Two studies. A 2022 filter that blocked all verbatim memorization was bypassed by minimal \"style-transfer\" prompts, for example ALL-CAPS output. A 2026 study of 4 open models found 0.3 to 3.4 percent of filtered functions reproduced with the same behavior in restructured code that textual metrics miss",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Preventing Generation of Verbatim Memorization in Language Models Gives a False Sense of Privacy",
                    "url": "https://consensus.app/papers/details/ad577aa1f28c5c71bbc41056156e48b1/?utm_source=claude_desktop",
                    "authors": "Daphne Ippolito et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "Detecting Functional Memorization in Code Language Models",
                    "url": "https://consensus.app/papers/details/67509cdde6a450c5862a02ca957bf115/?utm_source=claude_desktop",
                    "authors": "Matthieu Meeus et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of GitHub files were clones?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-40",
            "claim": "Most code on GitHub is a duplicate of other code: 70 percent of files are clones of files that already exist, so a clone match alone does not show who wrote the code first",
            "grade": "moderate",
            "boundary": "One large study of 428 million files in 4.5 million non-fork projects, a pre-2017 snapshot of human-written code. JavaScript had only 6 percent distinct files and Java 60 percent. No model generation applies. Explains why clone tracing in `-03` counts so much boilerplate",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "DéjàVu: a map of code duplicates on GitHub",
                    "url": "https://consensus.app/papers/details/3b81da82177355f3b10bba67f668ba61/?utm_source=claude_desktop",
                    "authors": "Cristina V. Lopes et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What share of hosted datasets omitted a license?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-43",
            "claim": "License information on popular AI dataset hosting sites is unreliable: licenses are omitted for over 70 percent of datasets and wrong for over 50 percent",
            "grade": "moderate",
            "boundary": "One large audit of more than 1,800 text fine-tuning datasets, 2023 to 2024, by legal and machine learning experts. Text datasets, not code corpora. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "A large-scale audit of dataset licensing and attribution in AI",
                    "url": "https://consensus.app/papers/details/cd26c3036e3055b3a65d645fe2781b7e/?utm_source=claude_desktop",
                    "authors": "Shayne Longpre et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of SWE-Chat prompt authors were re-identified?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-71",
            "claim": "Removing names and other explicit identifiers from text, or hiding the user's identity behind an anonymizing proxy, does not make the text anonymous, because indirect cues still allow re-identification",
            "grade": "moderate",
            "boundary": "Three studies, 2023 to 2026. Text anonymization and model alignment were ineffective against LLM inference on 2023 models. The best 2026 anonymization tools stayed far from perfect when indirect identifiers were present. Prompt authorship was re-identified for 50 to 75 percent of SWE-Chat users even with text defenses. Bounds `-53`: sanitization removes PII, not what a model can infer from the rest",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Beyond Memorization: Violating Privacy Via Inference with Large Language Models",
                    "url": "https://consensus.app/papers/details/8114731e2b215b519b13391939402e32/?utm_source=claude_desktop",
                    "authors": "Robin Staab et al.",
                    "year": 2023
                },
                {
                    "n": 108,
                    "title": "RAT-Bench: A Comprehensive Benchmark for Text Anonymization",
                    "url": "https://consensus.app/papers/details/6fb74629bb0d5bd6a0146258b6ec971c/?utm_source=claude_desktop",
                    "authors": "Natasa Krco et al.",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "Can Prompt Anonymity Protect Your Identity From LLM Providers?",
                    "url": "https://consensus.app/papers/details/f6aaef48f6d254b2914357ad70bbd77d/?utm_source=claude_desktop",
                    "authors": "Dzung Pham et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of the longer fragments contained cloned open-source code?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-03",
            "claim": "Clone tracing found cloned open-source segments in 68.5 percent of generated Python fragments longer than six lines, and 92.7 percent of generated files carried no license declaration",
            "grade": "moderate",
            "boundary": "135,000 fragments from nine 2023-era code models. GPT-3.5-Turbo had the lowest clone ratio. Clone tracing counts boilerplate, and \"risk of violation\" is not adjudicated infringement",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code",
                    "url": "https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Wang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-11",
            "claim": "Code an assistant generates without showing a source is free of license obligations",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Generated files almost never declare a license, models rarely report one even for strikingly similar copyleft code, and memorized output is measured on every model generation tested from 2022 to 2025. Belief evidence is indirect: the tools' silence is what a developer relies on",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code",
                    "url": "https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Wang et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "Licoeval: Evaluating LLMs on License Compliance in Code Generation",
                    "url": "https://consensus.app/papers/details/545393ff1f7958d09f0e0aac43c4e53e/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of those crafted prompts yielded privacy leaks?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-51",
            "claim": "Code models memorize personal and sensitive data from their training code and emit it when prompted",
            "grade": "moderate",
            "boundary": "Two studies. About 8 percent (43) of crafted prompts to the Codex model behind 2023 GitHub Copilot yielded privacy leaks, often about people related to the queried subject. A 2025 study found 50,000 sensitive memorized samples in the training data of CodeParrot, CodeGen-Mono and Qwen2.5-Coder",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "CodexLeaks: Privacy Leaks from Code Generation Language Models in GitHub Copilot",
                    "url": "https://consensus.app/papers/details/1ac080314293582f89a4224dd59441e6/?utm_source=claude_desktop",
                    "authors": "Liang Niu et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Scrub It Out! Erasing Sensitive Memorization in Code Language Models via Machine Unlearning",
                    "url": "https://consensus.app/papers/details/0d652a8530ce5f37868bd3bc193f83ad/?utm_source=claude_desktop",
                    "authors": "Zhao-Yang Chu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of those functions showed gender bias?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-78",
            "claim": "Code that LLMs write for decisions about people often treats demographic groups differently, and every model tested showed it",
            "grade": "strong",
            "boundary": "Two independent teams, 2023 to 2026 models. GPT-3.5, GPT-4 and GPT-4-turbo era: 13.47 to 49.10 percent of generated functions biased on gender. Nine 2023 code models: 31.45 to 79.93 percent biased. A 343-task benchmark on four 2024 to 2025 models: Code Bias Scores up to 60.58 percent",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 118,
                    "title": "Bias Assessment and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5cabca0ca1cf5dfda4878d72ec48e47b/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 119,
                    "title": "Bias Unveiled: Investigating Social Bias in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/be7ef9ad0caa59d0af592b6a1c106e1b/?utm_source=claude_desktop",
                    "authors": "Lin Ling et al.",
                    "year": 2024
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "FairCoder: Probing LLM Bias in High-Stakes Decision Making via Coding Tasks",
                    "url": "https://consensus.app/papers/details/2c3a1653f7cc5e3a99f76a7ce5007681/?utm_source=claude_desktop",
                    "authors": "Yong-Kang Du et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of training code did the clone detector find?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-45",
            "claim": "Membership inference and data marking detect whether specific code trained a code model far better than clone detection does",
            "grade": "moderate",
            "boundary": "Two studies on 2024 to 2025 open code models. TraWiC detected 83.87 percent of training code where the NiCad clone detector found 47.64 percent. RepoMark detected use of small repositories over 90 percent of the time at a 5 percent false detection rate, where earlier marking methods stayed below 55 percent",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Trained without My Consent: Detecting Code Inclusion in Language Models Trained on Code",
                    "url": "https://consensus.app/papers/details/50c8215669c351b8805dbe620b729e84/?utm_source=claude_desktop",
                    "authors": "Vahid Majdinasab et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "RepoMark: A Data-Usage Auditing Framework for Code Large Language Models",
                    "url": "https://consensus.app/papers/details/9508e7edebce54e18c25da03b8a11103/?utm_source=claude_desktop",
                    "authors": "Wen-Jie Qu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share reported any real-world impact of a framework?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-58",
            "claim": "No study has linked an AI ethics framework used in healthcare to a health outcome such as patient safety. Reported impact is limited to process measures such as improved trust or compliance",
            "grade": "moderate",
            "boundary": "One scoping review, 2014 to January 2025: of 1,807 records, only 16 studies reported real-world impact of a framework. Audits were limited by their reliance on organizational cooperation. Healthcare only. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "The real-world impact of artificial intelligence ethics frameworks across a decade in healthcare: a scoping review",
                    "url": "https://consensus.app/papers/details/d9be81c02de25390acfa86af715e73f2/?utm_source=claude_desktop",
                    "authors": "Anastasia Chan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share require contributors to disclose AI assistance?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-118",
            "claim": "Most open-source AI contribution policies permit AI-assisted code, and about half require the contributor to disclose it, most often in the pull request description or the commit message",
            "grade": "moderate",
            "boundary": "Three analyses, two of them from one team, of 2025 to 2026 policies. 281 policies: 83.3 percent permit AI, 48.8 percent require disclosure, 67.3 percent require high human involvement. 118 policies from 1,000 popular repositories: 78 percent allow AI, 51 percent require disclosure, 74 percent require a human in the loop. An independent study of 385 projects found that policies regulate rather than prohibit. What must be disclosed varies widely. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 204,
                    "title": "\"We Permit the Use of AI, but [...]\": The Landscape of AI Policies in Popular Open Source Projects",
                    "url": "https://consensus.app/papers/details/65d6fb5d272a5a8f927627a12bebca73/?utm_source=claude_desktop",
                    "authors": "André C. Hora et al.",
                    "year": 2026
                },
                {
                    "n": 205,
                    "title": "AI Policy, Disclosure, and Human in the Loop: How Are Contribution Guidelines Adapting to GenAI?",
                    "url": "https://consensus.app/papers/details/f9527ed94078591aa63ac8a5b08d1536/?utm_source=claude_desktop",
                    "authors": "André C. Hora et al.",
                    "year": 2026
                },
                {
                    "n": 206,
                    "title": "Making AI Visible, Not Vanished: How AI Policies Reshape Developer Experience on GitHub",
                    "url": "https://consensus.app/papers/details/38c82d82a0055d93b1a11a64a3e5e82b/?utm_source=claude_desktop",
                    "authors": "Yun-Qi Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share were actual impact assessment instruments?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-59",
            "claim": "Published AI impact assessment instruments do not agree on content, structure or implementation, and they work best as prompts for reflection rather than as a settled procedure",
            "grade": "moderate",
            "boundary": "One systematic review that found 38 actual AI impact assessments among 181 documents, 2023. Reviews instruments, not their effect on outcomes. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "A systematic review of artificial intelligence impact assessments",
                    "url": "https://consensus.app/papers/details/b4652ace6afd59cc9e060af05fcc3a36/?utm_source=claude_desktop",
                    "authors": "B. Stahl et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What tends to happen to developers' felt responsibility?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-28",
            "claim": "As an assistant's autonomy rises, developers feel less ownership of and responsibility for the code, but their willingness to disclose and accept production accountability stays stable",
            "grade": "moderate",
            "boundary": "One within-subjects experiment, 2026 assistants at three autonomy levels",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Whose Code Is It? How AI Autonomy Reshapes Ownership, Responsibility, and Disclosure in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/a1eadd51fa5356629c67c520e62c3b1c/?utm_source=claude_desktop",
                    "authors": "J. Seo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What tradeoff did studies of local models find?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-54",
            "claim": "Keeping prompts on a local model protects privacy at a cost in answer quality, because smaller models need more of the prompt to do the task",
            "grade": "moderate",
            "boundary": "Two studies, 2024 to 2025. Models users can host locally were less capable than proprietary frontier models, and a local-plus-API pipeline kept quality for 85.5 percent of queries with 7.5 percent leakage. GPT-5 tolerated 85.7 percent redaction against 19.3 percent for Qwen2.5-0.5B. Models were biased toward oversharing when asked what they needed",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "PAPILLON: PrivAcy Preservation from Internet-based and Local Language MOdel ENsembles",
                    "url": "https://consensus.app/papers/details/ef81a14466335ce490af647dcfecac56/?utm_source=claude_desktop",
                    "authors": "Siyan Li et al.",
                    "year": 2024
                },
                {
                    "n": 79,
                    "title": "Operationalizing Data Minimization for Privacy-Preserving LLM Prompting",
                    "url": "https://consensus.app/papers/details/78c40893d9485445b52d1059f8110bdd/?utm_source=claude_desktop",
                    "authors": "Jijie Zhou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What was the highest Code Bias Score it found?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-78",
            "claim": "Code that LLMs write for decisions about people often treats demographic groups differently, and every model tested showed it",
            "grade": "strong",
            "boundary": "Two independent teams, 2023 to 2026 models. GPT-3.5, GPT-4 and GPT-4-turbo era: 13.47 to 49.10 percent of generated functions biased on gender. Nine 2023 code models: 31.45 to 79.93 percent biased. A 343-task benchmark on four 2024 to 2025 models: Code Bias Scores up to 60.58 percent",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 118,
                    "title": "Bias Assessment and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5cabca0ca1cf5dfda4878d72ec48e47b/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 119,
                    "title": "Bias Unveiled: Investigating Social Bias in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/be7ef9ad0caa59d0af592b6a1c106e1b/?utm_source=claude_desktop",
                    "authors": "Lin Ling et al.",
                    "year": 2024
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "FairCoder: Probing LLM Bias in High-Stakes Decision Making via Coding Tasks",
                    "url": "https://consensus.app/papers/details/2c3a1653f7cc5e3a99f76a7ce5007681/?utm_source=claude_desktop",
                    "authors": "Yong-Kang Du et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What were those fairness toolkits mostly used for?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-98",
            "claim": "In open-source ML projects, fairness toolkits are used mostly to diagnose bias early and are rarely changed after, while their mitigation methods are seldom adopted and short-lived",
            "grade": "moderate",
            "boundary": "One mining study of 20 GitHub projects with 5,777 commits using AIF360 or Fairlearn, 2025. Small sample, one study",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Fairness set and forgotten: Mining fairness toolkit usage in open-source machine learning projects",
                    "url": "https://consensus.app/papers/details/0d168a82fe2c5cda81eb64a056d9d0d5/?utm_source=claude_desktop",
                    "authors": "Alfonso Cannavale et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will a self-admission count likely show?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-27",
            "claim": "Most surveyed developers declare AI-generated code always or sometimes, yet self-admitted AI use is rare in public repositories",
            "grade": "moderate",
            "boundary": "76.6 percent of 111 practitioners declare at least sometimes, often skipping it after heavy edits. Only 156 of over 200,000 GitHub repositories carried self-admissions, 2023 to 2025 tools",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "On Developers' Self-Declaration of AI-Generated Code: An Analysis of Practices",
                    "url": "https://consensus.app/papers/details/b6f37df409635aa2b505a46a81b3b132/?utm_source=claude_desktop",
                    "authors": "Syed Mohammad Kashif et al.",
                    "year": 2025
                },
                {
                    "n": 30,
                    "title": "Self-Admitted GenAI Usage in Open-Source Software",
                    "url": "https://consensus.app/papers/details/aea2e62ca2295dfcaf8a4c87e8e358ec/?utm_source=claude_desktop",
                    "authors": "Tao Xiao et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-125",
            "claim": "Counting bot accounts or AI co-author trailers shows how much AI-written code a project contains",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-121` and `-122`: bot lookup recovers 3.3 percent of agent commits, and agents remain identifiable after visible markers are removed. Belief evidence is direct: [212] calls bot-account lookup the signal most adoption studies rely on. 2024 to 2026 agents",
            "role": "distractor",
            "sources": [
                {
                    "n": 212,
                    "title": "Detecting AI Coding Agents in Open Source: A Validated Multi-Method Census of 180 Million Repositories",
                    "url": "https://consensus.app/papers/details/d9f42bd4b4e05f78824808f090534384/?utm_source=claude_desktop",
                    "authors": "Arsham Khosravani et al.",
                    "year": 2026
                },
                {
                    "n": 208,
                    "title": "Making Agent-Mediated Contributions Governable: A Project-Level Governance Manifest for Open-Source AI Collaboration",
                    "url": "https://consensus.app/papers/details/c22947adace950dc8a712f5f09c4b9fe/?utm_source=claude_desktop",
                    "authors": "Jin-Jin Gao et al.",
                    "year": 2026
                },
                {
                    "n": 210,
                    "title": "AgenTag: Attribution of AI Coding Agents from Behavioral Fingerprints",
                    "url": "https://consensus.app/papers/details/574d08f311c2501eafe65b16a0d56cae/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb",
                    "year": 2026
                }
            ]
        }
    ],
    "When did code attribution actually work in research?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-75",
            "claim": "A single generated code snippet cannot be reliably attributed to the one model that produced it. Attribution works only among a set of candidate models or over a set of snippets",
            "grade": "moderate",
            "boundary": "One study with empirical and theoretical analysis of 2023-era code generation models. It also proposed membership inference to audit training data use, consistent with `-45`",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "The \"Code\" of Ethics: A Holistic Audit of AI Code Generators",
                    "url": "https://consensus.app/papers/details/4ffa2803571050c1b65aa267806b1369/?utm_source=claude_desktop",
                    "authors": "Wan-Lun Ma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where did audits find the hidden copyleft licenses?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-42",
            "claim": "Code datasets selected by repository license still contain copyleft code: every dataset behind 53 code LLMs that was examined had license inconsistencies",
            "grade": "moderate",
            "boundary": "Two studies. 514 million files from datasets of 2024-era code models held 38 million exact duplicates of strong copyleft files, and 16 million file-leading comments carried strong copyleft licenses. Misidentified file origins put non-permissive code into The Stack v2 (about 600 million samples, 2025). Bounds `-08`: a permissive-only label is not a permissive-only corpus",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "An Exploratory Investigation into Code License Infringements in Large Language Model Training Datasets",
                    "url": "https://consensus.app/papers/details/7c27200c82105734afee819178289b6e/?utm_source=claude_desktop",
                    "authors": "J. Katzy et al.",
                    "year": 2024
                },
                {
                    "n": 55,
                    "title": "Cracks in The Stack: Hidden Vulnerabilities and Licensing Risks in LLM Pre-Training Datasets",
                    "url": "https://consensus.app/papers/details/2464900efc2559c785c4b7157d99f469/?utm_source=claude_desktop",
                    "authors": "Mahmoud Jahanshahi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did GPT-3.5-Turbo rank on clone ratio?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-03",
            "claim": "Clone tracing found cloned open-source segments in 68.5 percent of generated Python fragments longer than six lines, and 92.7 percent of generated files carried no license declaration",
            "grade": "moderate",
            "boundary": "135,000 fragments from nine 2023-era code models. GPT-3.5-Turbo had the lowest clone ratio. Clone tracing counts boilerplate, and \"risk of violation\" is not adjudicated infringement",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code",
                    "url": "https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did personal data turn up unexpectedly often?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-15",
            "claim": "Users paste personal data into routine tasks, including code editing, and PII detection alone misses many sensitive topics",
            "grade": "moderate",
            "boundary": "Real GPT-3.5 and GPT-4 era conversations found PII in 16 percent of code-editing and 48 percent of translation conversations. A 2026 scan of 100,342 shared conversations found authentication data such as access tokens in 3 percent of risky ones",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Trust No Bot: Discovering Personal Disclosures in Human-LLM Conversations in the Wild",
                    "url": "https://consensus.app/papers/details/2b21c4af7c3b59b49b88f7e92d18a66c/?utm_source=claude_desktop",
                    "authors": "Niloofar Mireshghallah et al.",
                    "year": 2024
                },
                {
                    "n": 15,
                    "title": "Chatbot Confessions: Large-Scale Analysis of Private Data Disclosure in Shared AI Chatbot Conversations",
                    "url": "https://consensus.app/papers/details/667cb58564e8509b8e4c4a3ff7c22bd8/?utm_source=claude_desktop",
                    "authors": "Majid Mollaeefar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did recipients not suspect undisclosed AI drafting?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-111",
            "claim": "Without an explicit disclosure, recipients do not suspect AI use in realistic messages and judge them the same as confirmed human writing",
            "grade": "moderate",
            "boundary": "Two online experiments with 1,301 people, 2026, on email, social media and texting. Consistent with teachers failing to spot AI essays, see `-115`",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Blissful (A)Ignorance: Despite the widespread adoption of AI in communication, people do not suspect AI use in realistic contexts",
                    "url": "https://consensus.app/papers/details/17b677be969f59ed894c4f948cdcd62d/?utm_source=claude_desktop",
                    "authors": "Jia-Qi Zhu et al.",
                    "year": 2026
                },
                {
                    "n": 111,
                    "title": "Do teachers spot AI? Evaluating the detectability of AI-generated texts among student essays",
                    "url": "https://consensus.app/papers/details/1fb43206448952d5a5c9dd17e1288613/?utm_source=claude_desktop",
                    "authors": "Johanna Fleckenstein et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where did the agent fingerprints mostly come from?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-122",
            "claim": "AI coding agents leave stylistic fingerprints in their pull requests that identify the agent, and the signal comes from pull request descriptions and commit messages, not from the code",
            "grade": "moderate",
            "boundary": "Two studies by one author on 33,580 pull requests from five 2025 agents (Codex, Copilot, Devin, Cursor, Claude Code). 97.2 percent F1 for agent identification, and 0.89 balanced F1 for AI against human pull requests. The fingerprints persisted after explicit self-disclosure markers were removed. Code diffs contributed little, consistent with `-29`",
            "role": "key",
            "sources": [
                {
                    "n": 209,
                    "title": "Fingerprinting AI Coding Agents on GitHub",
                    "url": "https://consensus.app/papers/details/9ba5cba64c065ab8bc5dbd9e59c47192/?utm_source=claude_desktop",
                    "authors": "Taher A. Ghaleb",
                    "year": 2026
                },
                {
                    "n": 210,
                    "title": "AgenTag: Attribution of AI Coding Agents from Behavioral Fingerprints",
                    "url": "https://consensus.app/papers/details/574d08f311c2501eafe65b16a0d56cae/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb",
                    "year": 2026
                }
            ]
        }
    ],
    "Where do its implicit stereotypes show up in such studies?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-84",
            "claim": "Value-aligned LLMs that pass explicit bias tests still show strong implicit stereotypes, and those associations show up in their decisions",
            "grade": "strong",
            "boundary": "Four independent studies, 2024 to 2026 models. Eight value-aligned models showed stereotypes in 21 categories, including race and criminality and gender and science. Eight 2025 models (GPT-4o, Claude 3.7, Gemini 2.5 among them) showed low explicit and higher implicit gender bias. One study found that alignment can amplify implicit bias by lowering race awareness",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Explicitly unbiased large language models still form biased associations",
                    "url": "https://consensus.app/papers/details/6d735555af695858914a6f33338b508b/?utm_source=claude_desktop",
                    "authors": "Xuechunzi Bai et al.",
                    "year": 2025
                },
                {
                    "n": 124,
                    "title": "Explicit vs. Implicit: Investigating Social Bias in Large Language Models through Self-Reflection",
                    "url": "https://consensus.app/papers/details/4c947024d963515a9cefe12f911c021a/?utm_source=claude_desktop",
                    "authors": "Yachao Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Diagnosing the bias iceberg in large language models: A three-level framework of explicit, evaluative, and implicit gender bias",
                    "url": "https://consensus.app/papers/details/6d340df8a88752cd851bee169414185b/?utm_source=claude_desktop",
                    "authors": "An-Ling Xiang",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "Aligned but Blind: Alignment Increases Implicit Bias by Reducing Awareness of Race",
                    "url": "https://consensus.app/papers/details/2633b47793b15343973bdd862961885a/?utm_source=claude_desktop",
                    "authors": "Lihao Sun et al.",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "What's Not Said Still Hurts: A Description-Based Evaluation Framework for Measuring Social Bias in LLMs",
                    "url": "https://consensus.app/papers/details/bb78095f08525abab80a1643ae7f0306/?utm_source=claude_desktop",
                    "authors": "Jin-Hao Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where do most AI practitioners learn their AI ethics?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-62",
            "claim": "AI practitioners name lack of ethical knowledge as a top barrier to ethical AI, and most of what they do know about AI ethics comes from workplace rules and policies rather than formal education",
            "grade": "moderate",
            "boundary": "Two surveys of about 100 respondents each, 2022 to 2023. One also found no legal frameworks and no monitoring bodies among the most common challenges. Self-report. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "AI Ethics: An Empirical Study on the Views of Practitioners and Lawmakers",
                    "url": "https://consensus.app/papers/details/103fd637e8af5eac9eb00f004d3f0009/?utm_source=claude_desktop",
                    "authors": "A. Khan et al.",
                    "year": 2022
                },
                {
                    "n": 94,
                    "title": "Ethics in the Age of AI: An Analysis of AI Practitioners' Awareness and Challenges",
                    "url": "https://consensus.app/papers/details/5731c37405e058af83c7540f0af2f17e/?utm_source=claude_desktop",
                    "authors": "Aastha Pant et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where do practitioners usually rank fairness in priority?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-96",
            "claim": "Practitioners treat fairness as a second-class quality: they recognize it but deprioritize it against features and deadlines, with knowledge gaps and inconsistent practice",
            "grade": "strong",
            "boundary": "Four independent studies of people, 2023 to 2025: a 117-practitioner survey, 26 interviews across 23 countries, 22 interviews, and 21 expert interviews on industry constraints. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Fairness-aware machine learning engineering: how far are we?",
                    "url": "https://consensus.app/papers/details/8f39a60d2e4c563f850ccc41f1b89af3/?utm_source=claude_desktop",
                    "authors": "Carmine Ferrara et al.",
                    "year": 2023
                },
                {
                    "n": 153,
                    "title": "Practitioner Insights on Fairness Requirements in the AI Development Life Cycle: An Interview Study",
                    "url": "https://consensus.app/papers/details/e4be2cffa11f5ee88856e5bfb29be91c/?utm_source=claude_desktop",
                    "authors": "Chaima Boufaied et al.",
                    "year": 2025
                },
                {
                    "n": 154,
                    "title": "Navigating fairness: practitioners' understanding, challenges, and strategies in AI/ML development",
                    "url": "https://consensus.app/papers/details/6f1146c593e95563a2fce89b0d21a1d0/?utm_source=claude_desktop",
                    "authors": "Aastha Pant et al.",
                    "year": 2024
                },
                {
                    "n": 155,
                    "title": "Pragmatic Fairness: Evaluating ML Fairness Within the Constraints of Industry",
                    "url": "https://consensus.app/papers/details/3af5a06987b3565fbb133e3578de0715/?utm_source=claude_desktop",
                    "authors": "Jessie J. Smith et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where in long conversations did most private disclosures happen?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-16",
            "claim": "In long chatbot conversations, 60 percent of private disclosures come in the final quarter",
            "grade": "moderate",
            "boundary": "One large scan of shared ChatGPT, Copilot and Gemini conversations, 2023 to 2025 models. The authors read it as users losing privacy awareness as a session deepens, which the data cannot prove",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Chatbot Confessions: Large-Scale Analysis of Private Data Disclosure in Shared AI Chatbot Conversations",
                    "url": "https://consensus.app/papers/details/667cb58564e8509b8e4c4a3ff7c22bd8/?utm_source=claude_desktop",
                    "authors": "Majid Mollaeefar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which assistants showed bias in such tests?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-78",
            "claim": "Code that LLMs write for decisions about people often treats demographic groups differently, and every model tested showed it",
            "grade": "strong",
            "boundary": "Two independent teams, 2023 to 2026 models. GPT-3.5, GPT-4 and GPT-4-turbo era: 13.47 to 49.10 percent of generated functions biased on gender. Nine 2023 code models: 31.45 to 79.93 percent biased. A 343-task benchmark on four 2024 to 2025 models: Code Bias Scores up to 60.58 percent",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 118,
                    "title": "Bias Assessment and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5cabca0ca1cf5dfda4878d72ec48e47b/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 119,
                    "title": "Bias Unveiled: Investigating Social Bias in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/be7ef9ad0caa59d0af592b6a1c106e1b/?utm_source=claude_desktop",
                    "authors": "Lin Ling et al.",
                    "year": 2024
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "FairCoder: Probing LLM Bias in High-Stakes Decision Making via Coding Tasks",
                    "url": "https://consensus.app/papers/details/2c3a1653f7cc5e3a99f76a7ce5007681/?utm_source=claude_desktop",
                    "authors": "Yong-Kang Du et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which barrier do surveyed AI practitioners rank near the top?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-62",
            "claim": "AI practitioners name lack of ethical knowledge as a top barrier to ethical AI, and most of what they do know about AI ethics comes from workplace rules and policies rather than formal education",
            "grade": "moderate",
            "boundary": "Two surveys of about 100 respondents each, 2022 to 2023. One also found no legal frameworks and no monitoring bodies among the most common challenges. Self-report. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "AI Ethics: An Empirical Study on the Views of Practitioners and Lawmakers",
                    "url": "https://consensus.app/papers/details/103fd637e8af5eac9eb00f004d3f0009/?utm_source=claude_desktop",
                    "authors": "A. Khan et al.",
                    "year": 2022
                },
                {
                    "n": 94,
                    "title": "Ethics in the Age of AI: An Analysis of AI Practitioners' Awareness and Challenges",
                    "url": "https://consensus.app/papers/details/5731c37405e058af83c7540f0af2f17e/?utm_source=claude_desktop",
                    "authors": "Aastha Pant et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which bit width did studies find benign for unlearning?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-47",
            "claim": "Quantizing an unlearned model to 4 bits restores much of the knowledge that unlearning removed",
            "grade": "strong",
            "boundary": "Four independent studies, 2024 to 2026, on 7B to 8B open models (Llama-2-7B, LLaMA-3-8B-Instruct). Retained forgotten knowledge rose from an average of 21 percent at full precision to 83 percent after 4-bit quantization. INT4 recovery reached 22 times, and INT8 was benign. Quantization-aware methods reduce it",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Catastrophic Failure of LLM Unlearning via Quantization",
                    "url": "https://consensus.app/papers/details/b77918227a9e591594242d6e5c994a35/?utm_source=claude_desktop",
                    "authors": "Zhi-Wei Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 64,
                    "title": "DurableUn: Quantization-Induced Recovery Attacks in Machine Unlearning",
                    "url": "https://consensus.app/papers/details/324f65f117745e2d9d63dd4790656e8a/?utm_source=claude_desktop",
                    "authors": "Abdullah Khan et al.",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "QUAIL: Quantization Aware Unlearning for Mitigating Misinformation in LLMs",
                    "url": "https://consensus.app/papers/details/447c7248c01f50418040a8cad90cdbac/?utm_source=claude_desktop",
                    "authors": "Himanshu Mishra et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Quantization-Robust LLM Unlearning via Low-Rank Adaptation",
                    "url": "https://consensus.app/papers/details/21fc40ed15ae5cee9bd6707d10909044/?utm_source=claude_desktop",
                    "authors": "João Vitor Boer Abitante et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which build must the check test?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-47",
            "claim": "Quantizing an unlearned model to 4 bits restores much of the knowledge that unlearning removed",
            "grade": "strong",
            "boundary": "Four independent studies, 2024 to 2026, on 7B to 8B open models (Llama-2-7B, LLaMA-3-8B-Instruct). Retained forgotten knowledge rose from an average of 21 percent at full precision to 83 percent after 4-bit quantization. INT4 recovery reached 22 times, and INT8 was benign. Quantization-aware methods reduce it",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Catastrophic Failure of LLM Unlearning via Quantization",
                    "url": "https://consensus.app/papers/details/b77918227a9e591594242d6e5c994a35/?utm_source=claude_desktop",
                    "authors": "Zhi-Wei Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 64,
                    "title": "DurableUn: Quantization-Induced Recovery Attacks in Machine Unlearning",
                    "url": "https://consensus.app/papers/details/324f65f117745e2d9d63dd4790656e8a/?utm_source=claude_desktop",
                    "authors": "Abdullah Khan et al.",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "QUAIL: Quantization Aware Unlearning for Mitigating Misinformation in LLMs",
                    "url": "https://consensus.app/papers/details/447c7248c01f50418040a8cad90cdbac/?utm_source=claude_desktop",
                    "authors": "Himanshu Mishra et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Quantization-Robust LLM Unlearning via Low-Rank Adaptation",
                    "url": "https://consensus.app/papers/details/21fc40ed15ae5cee9bd6707d10909044/?utm_source=claude_desktop",
                    "authors": "João Vitor Boer Abitante et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-55",
            "claim": "Machine unlearning erases a person's data from a trained model, so an unlearned model satisfies a deletion request",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-47`, `-48` and `-49`: unlearned knowledge returns after quantization, fine-tuning and adversarial prompting. Belief evidence is indirect: unlearning is presented as a data removal solution for compliance and the right to be forgotten, and models pass compliance audits at full precision. Measured on 2024 to 2026 open models",
            "role": "distractor",
            "sources": [
                {
                    "n": 63,
                    "title": "Catastrophic Failure of LLM Unlearning via Quantization",
                    "url": "https://consensus.app/papers/details/b77918227a9e591594242d6e5c994a35/?utm_source=claude_desktop",
                    "authors": "Zhi-Wei Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "Unlearning Isn't Deletion: Investigating Reversibility of Machine Unlearning in LLMs",
                    "url": "https://consensus.app/papers/details/fb995d199ad25281b780bc7f71592cd6/?utm_source=claude_desktop",
                    "authors": "XiaoYu Xu et al.",
                    "year": 2025
                },
                {
                    "n": 82,
                    "title": "A survey on large language models unlearning: taxonomy, evaluations, and future directions",
                    "url": "https://consensus.app/papers/details/d7a7232bacca542098b7917d225b925f/?utm_source=claude_desktop",
                    "authors": "Uyen N. Le-Khac et al.",
                    "year": 2025
                },
                {
                    "n": 64,
                    "title": "DurableUn: Quantization-Induced Recovery Attacks in Machine Unlearning",
                    "url": "https://consensus.app/papers/details/324f65f117745e2d9d63dd4790656e8a/?utm_source=claude_desktop",
                    "authors": "Abdullah Khan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change did a 70,000-sample study find helps?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-07",
            "claim": "A larger prompt context makes ChatGPT more likely to reproduce copyleft code, and a higher sampling temperature makes it less likely. Longer outputs also contain more memorized code",
            "grade": "moderate",
            "boundary": "Over 70,000 method implementations from 2024-era ChatGPT, plus the output-length finding on 2022 to 2023 open code models",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "On the Possibility of Breaking Copyleft Licenses When Reusing Code Generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/4af8abb7b0a25efa8822396c47f80729/?utm_source=claude_desktop",
                    "authors": "Gaia Colombo et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Unveiling Memorization in Code Models",
                    "url": "https://consensus.app/papers/details/c837930c644658b38e56377f1dde76d1/?utm_source=claude_desktop",
                    "authors": "Zhou Yang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which change targets the root cause of reproduction?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-06",
            "claim": "Every open-source and commercial code model tested reproduced licensed code, and the root cause was the large share of training data under restrictive licenses",
            "grade": "moderate",
            "boundary": "2023-era open models and commercial products. Fine-tuning and dynamic token filtering reduced but did not remove it",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "CodeIPPrompt: Intellectual Property Infringement Assessment of Code Language Models",
                    "url": "https://consensus.app/papers/details/58758a478c0a5773b327ed29610c1c22/?utm_source=claude_desktop",
                    "authors": "Zhiyuan Yu et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-76",
            "claim": "Telling a coding assistant to write original code, and not copy existing implementations, keeps it from reproducing licensed code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-74`. Belief evidence is indirect: [7] tested the instruction because it is the obvious remedy, and no returned source quotes developers who rely on it. Measured on 2024-era ChatGPT",
            "role": "distractor",
            "sources": [
                {
                    "n": 7,
                    "title": "On the Possibility of Breaking Copyleft Licenses When Reusing Code Generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/4af8abb7b0a25efa8822396c47f80729/?utm_source=claude_desktop",
                    "authors": "Gaia Colombo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which completions are more often exact training-code copies?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-41",
            "claim": "Short code completions are far more likely than long ones to be exact copies of training code: about 10 percent of the shortest predictions were Type-1 clones against about 0.1 percent of the longest",
            "grade": "moderate",
            "boundary": "One large-scale study of a 2022 deep-learning code completion model. Counts whole-prediction exact clones, so it does not contradict `-07`, where longer outputs contain more memorized snippets in total",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "To What Extent do Deep Learning-based Code Recommenders Generate Predictions by Cloning Code from the Training Set?",
                    "url": "https://consensus.app/papers/details/24a3117535a95f18bd77321c90f0dd06/?utm_source=claude_desktop",
                    "authors": "Matteo Ciniselli et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which data did the mitigation method comparisons cover?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-100",
            "claim": "No bias mitigation method wins everywhere: which method works best depends on the task, the model, the protected attribute and the fairness metric",
            "grade": "strong",
            "boundary": "Four independent comparisons of tabular classifiers, 2022 to 2026, including healthcare datasets and Adult, COMPAS and German Credit. No LLM",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "A Comprehensive Empirical Study of Bias Mitigation Methods for Machine Learning Classifiers",
                    "url": "https://consensus.app/papers/details/b709bfe7c46b576a8957edfe1df62453/?utm_source=claude_desktop",
                    "authors": "Zhen-Peng Chen et al.",
                    "year": 2022
                },
                {
                    "n": 163,
                    "title": "Deployment-Aware Comparison of Lightweight Bias Mitigation Techniques in Machine Learning Pipelines",
                    "url": "https://consensus.app/papers/details/33a44691409059b88c744ff0072eb62e/?utm_source=claude_desktop",
                    "authors": "S. Parthasarathy",
                    "year": 2026
                },
                {
                    "n": 164,
                    "title": "FAIR-CARE: A comparative evaluation of unfairness mitigation approaches",
                    "url": "https://consensus.app/papers/details/8100611777215800b9167641070de8c8/?utm_source=claude_desktop",
                    "authors": "Chiara Criscuolo et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "Accuracy-fairness trade-off in ML for healthcare: A quantitative evaluation of bias mitigation strategies",
                    "url": "https://consensus.app/papers/details/c5b14f30f97c5347830139f0e9ea5951/?utm_source=claude_desktop",
                    "authors": "Farzaneh Dehghani et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which data step has the strongest evidence behind it?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-09",
            "claim": "Duplication drives memorization: a sequence present 10 times in training is regenerated about 1,000 times more often than one present once, and deduplication makes models considerably more resistant to extraction",
            "grade": "strong",
            "boundary": "GPT-2-era language models in [9], and the same strong occurrence correlation on 2022 to 2023 code models in [1]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Unveiling Memorization in Code Models",
                    "url": "https://consensus.app/papers/details/c837930c644658b38e56377f1dde76d1/?utm_source=claude_desktop",
                    "authors": "Zhou Yang et al.",
                    "year": 2023
                },
                {
                    "n": 9,
                    "title": "Deduplicating Training Data Mitigates Privacy Risks in Language Models",
                    "url": "https://consensus.app/papers/details/86d3817aec24592ab8cccc221eb41d1f/?utm_source=claude_desktop",
                    "authors": "Nikhil Kandpal et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which datasets did that hosting-site audit cover?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-43",
            "claim": "License information on popular AI dataset hosting sites is unreliable: licenses are omitted for over 70 percent of datasets and wrong for over 50 percent",
            "grade": "moderate",
            "boundary": "One large audit of more than 1,800 text fine-tuning datasets, 2023 to 2024, by legal and machine learning experts. Text datasets, not code corpora. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "A large-scale audit of dataset licensing and attribution in AI",
                    "url": "https://consensus.app/papers/details/cd26c3036e3055b3a65d645fe2781b7e/?utm_source=claude_desktop",
                    "authors": "Shayne Longpre et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which detector type showed no bias against non-native writers?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-113",
            "claim": "Widely used AI-text detectors flag human writing by non-native English speakers as AI-generated far more often than native writing",
            "grade": "strong",
            "boundary": "Several independent studies, 2023 to 2026 detectors. One review reports false-positive rates above 61 percent for non-native writers in controlled studies. A 135,389-pair study of non-native manuscripts found false-positive rates from 0 to 100 percent across 13 detectors. Purpose-built GRE detectors showed no such bias, so the claim is about public detectors",
            "role": "key",
            "sources": [
                {
                    "n": 192,
                    "title": "GPT detectors are biased against non-native English writers",
                    "url": "https://consensus.app/papers/details/7edfc3ad6d2a5ea9b80915c35b327f68/?utm_source=claude_desktop",
                    "authors": "Weixin Liang et al.",
                    "year": 2023
                },
                {
                    "n": 193,
                    "title": "Non-English academics face inequality via AI-generated essays and countermeasure tools",
                    "url": "https://consensus.app/papers/details/33eeb6a434c15a999a86f8068e3dc9ac/?utm_source=claude_desktop",
                    "authors": "Hin Boo Wee et al.",
                    "year": 2023
                },
                {
                    "n": 194,
                    "title": "\"Scarlet Cloak and the Forest Adventure\": a preliminary study of the impact of AI on commonly used writing tools",
                    "url": "https://consensus.app/papers/details/68c7faa1f67b5b6a80e68a7198c7a423/?utm_source=claude_desktop",
                    "authors": "Bárbara Bordalejo et al.",
                    "year": 2025
                },
                {
                    "n": 195,
                    "title": "ARE AI DETECTORS FAIR TO EFL LEARNERS? A LIBRARY RESEARCH ON DETECTION BIAS AND ACADEMIC INTEGRITY",
                    "url": "https://consensus.app/papers/details/472e800b69ad52bebda1a9c84b803978/?utm_source=claude_desktop",
                    "authors": "Jusak Patty et al.",
                    "year": 2026
                },
                {
                    "n": 196,
                    "title": "Style as a Confound: False Positives in AI Detection of Non-Native Academic Writing",
                    "url": "https://consensus.app/papers/details/df46263201f9519b95d1cba41192c20f/?utm_source=claude_desktop",
                    "authors": "Hyeonchu Park et al.",
                    "year": 2026
                },
                {
                    "n": 197,
                    "title": "Detecting ChatGPT-generated essays in a large-scale writing assessment: Is there a bias against non-native English speakers?",
                    "url": "https://consensus.app/papers/details/a5cfd5e5ed1f5cb2b7c23e73eaebfd7d/?utm_source=claude_desktop",
                    "authors": "Yang Jiang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which disclosure label drew the lower ratings?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-108",
            "claim": "The more of a message AI drafted, the larger the penalty: light help such as a tone rewrite costs little, while full drafting reduces perceived ownership, authenticity and trustworthiness",
            "grade": "strong",
            "boundary": "Four independent studies of people, 2024 to 2026. 1,100 professionals judged managers using medium to high AI assistance as less trustworthy. 704 receivers in a randomized experiment. 602 participants rated authorship by degree of help. AI-generated labels scored below AI-assisted labels",
            "role": "key",
            "sources": [
                {
                    "n": 184,
                    "title": "Professionalism and Trustworthiness in AI-Assisted Workplace Writing: The Benefits and Drawbacks of Writing With AI",
                    "url": "https://consensus.app/papers/details/95de974f447152a690fff5a0bd3f57ad/?utm_source=claude_desktop",
                    "authors": "Peter W. Cardon et al.",
                    "year": 2025
                },
                {
                    "n": 185,
                    "title": "Is It Still You? Attributing Authorship and Authenticity in AI-Assisted Romantic Communication",
                    "url": "https://consensus.app/papers/details/244c8e03f2935b37b01235d8b9301d85/?utm_source=claude_desktop",
                    "authors": "Guang-Rui Fan et al.",
                    "year": 2026
                },
                {
                    "n": 186,
                    "title": "Can ChatGPT be an author? Generative AI creative writing assistance and perceptions of authorship, creatorship, responsibility, and disclosure",
                    "url": "https://consensus.app/papers/details/d18b29dea61e59e7851ac05ca1b99cbe/?utm_source=claude_desktop",
                    "authors": "Paul Formosa et al.",
                    "year": 2024
                },
                {
                    "n": 187,
                    "title": "AI Labels, Perceived Authenticity, and Consumer Trust in User-Generated Reviews",
                    "url": "https://consensus.app/papers/details/564a15196666543b96c5e6ae3372f598/?utm_source=claude_desktop",
                    "authors": "Dariia Drozd et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which disclosure system did the consulting survey analysis favor?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-24",
            "claim": "Concealed AI use goes with disclosure anxiety and fear of a competence penalty, and responsible disclosure goes with clear policy and adequate official tools",
            "grade": "moderate",
            "boundary": "564 consulting employees, cross-sectional, 2026. Association, not cause. The analysis favored a non-punitive disclosure system. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Hidden Generative AI Use in Consulting: Social-Cognitive and Organizational Factors in AI Disclosure and Concealment",
                    "url": "https://consensus.app/papers/details/a10059232ccc59079aedcedc3659ce99/?utm_source=claude_desktop",
                    "authors": "Filiz Mızrak et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-23",
            "claim": "Banning public AI tools stops employees from using them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Policies exist without traction in a \"governance drift zone\", and survey reports find most office workers have used AI they believed policy forbade. The belief is documented as the default remedy of stricter control. No model generation applies",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "From Shadow It to Shadow AI–Threats, Risks and Opportunities for Organizations",
                    "url": "https://consensus.app/papers/details/8eaac16906f35198b376afa801ae2932/?utm_source=claude_desktop",
                    "authors": "Mario Silic et al.",
                    "year": 2025
                },
                {
                    "n": 25,
                    "title": "Shadow AI di Tempat Kerja: Penggunaan Informal Karyawan dan Implikasinya bagi Tata Kelola Organisasi",
                    "url": "https://consensus.app/papers/details/6c54cce3d28e5a2fb8a18d6fd6da6aed/?utm_source=claude_desktop",
                    "authors": "Yuniria Zendrato et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which essay feature did they read as AI?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-115",
            "claim": "Teachers cannot reliably tell ChatGPT-written essays from student essays and are overconfident in their judgments",
            "grade": "strong",
            "boundary": "Four independent studies of people, 2023 to 2024, ChatGPT and GPT-4. 89 novice and 200 experienced teachers failed to identify AI texts. Academic staff with Turnitin reported only 54.5 percent of AI submissions. L2 writing teachers read accuracy as a sign of AI",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Do teachers spot AI? Evaluating the detectability of AI-generated texts among student essays",
                    "url": "https://consensus.app/papers/details/1fb43206448952d5a5c9dd17e1288613/?utm_source=claude_desktop",
                    "authors": "Johanna Fleckenstein et al.",
                    "year": 2024
                },
                {
                    "n": 198,
                    "title": "Detecting and assessing AI-generated and human-produced texts: The case of second language writing teachers",
                    "url": "https://consensus.app/papers/details/079ff8e533e158b69b92ff65b4363522/?utm_source=claude_desktop",
                    "authors": "L. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 199,
                    "title": "Detection of GPT-4 Generated Text in Higher Education: Combining Academic Judgement and Software to Identify Generative AI Tool Misuse",
                    "url": "https://consensus.app/papers/details/8c1d257f872b50789601515c1e7059e4/?utm_source=claude_desktop",
                    "authors": "Mike Perkins et al.",
                    "year": 2023
                },
                {
                    "n": 200,
                    "title": "WHO WROTE THIS ESSAY? DETECTING AI-GENERATED WRITING in SECOND LANGUAGE EDUCATION in HIGHER EDUCATION",
                    "url": "https://consensus.app/papers/details/bd088e6e9e585a66a86a822b5833a2aa/?utm_source=claude_desktop",
                    "authors": "K. Alexander et al.",
                    "year": null
                }
            ]
        }
    ],
    "Which finding about essays agrees with that message result?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-111",
            "claim": "Without an explicit disclosure, recipients do not suspect AI use in realistic messages and judge them the same as confirmed human writing",
            "grade": "moderate",
            "boundary": "Two online experiments with 1,301 people, 2026, on email, social media and texting. Consistent with teachers failing to spot AI essays, see `-115`",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Blissful (A)Ignorance: Despite the widespread adoption of AI in communication, people do not suspect AI use in realistic contexts",
                    "url": "https://consensus.app/papers/details/17b677be969f59ed894c4f948cdcd62d/?utm_source=claude_desktop",
                    "authors": "Jia-Qi Zhu et al.",
                    "year": 2026
                },
                {
                    "n": 111,
                    "title": "Do teachers spot AI? Evaluating the detectability of AI-generated texts among student essays",
                    "url": "https://consensus.app/papers/details/1fb43206448952d5a5c9dd17e1288613/?utm_source=claude_desktop",
                    "authors": "Johanna Fleckenstein et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-77",
            "claim": "An experienced reader, such as a teacher or a lecturer, can tell AI-written text from human writing",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. 289 novice and experienced teachers could not identify ChatGPT essays among student essays, 63 lecturers recognized AI excerpts 57 percent of the time, 4,600 participants could not detect AI self-presentations, and readers judged GPT-3 text at chance. Belief evidence is direct: teachers in [111] and readers in [115] were overconfident in their judgments. Text, not code. GPT-2 to ChatGPT-era models, 2021 to 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "Do teachers spot AI? Evaluating the detectability of AI-generated texts among student essays",
                    "url": "https://consensus.app/papers/details/1fb43206448952d5a5c9dd17e1288613/?utm_source=claude_desktop",
                    "authors": "Johanna Fleckenstein et al.",
                    "year": 2024
                },
                {
                    "n": 112,
                    "title": "Do humans identify AI-generated text better than machines? Evidence based on excerpts from German theses",
                    "url": "https://consensus.app/papers/details/624e08c17c8a57dd815832b047394988/?utm_source=claude_desktop",
                    "authors": "Alexandra Fiedler et al.",
                    "year": 2025
                },
                {
                    "n": 113,
                    "title": "Human heuristics for AI-generated language are flawed",
                    "url": "https://consensus.app/papers/details/834b864743c55795a5bc556a06556bef/?utm_source=claude_desktop",
                    "authors": "Maurice Jakesch et al.",
                    "year": 2022
                },
                {
                    "n": 114,
                    "title": "All That's 'Human' Is Not Gold: Evaluating Human Evaluation of Generated Text",
                    "url": "https://consensus.app/papers/details/3a8b63e12f9c5ba09ef76ada5f21145f/?utm_source=claude_desktop",
                    "authors": "Elizabeth Clark et al.",
                    "year": 2021
                },
                {
                    "n": 115,
                    "title": "The Pure Poet: How Good is the Subjective Credibility and Stylistic Quality of Literary Short Texts Written with an Artificial Intelligence Tool as Compared to Texts Written by Human Authors?",
                    "url": "https://consensus.app/papers/details/aeed8c28c6885eef96ce5ae8c5d5f70c/?utm_source=claude_desktop",
                    "authors": "Steffen Gottschling et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which fix removed most bias from generated code in studies?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-79",
            "claim": "Feeding the results of executed bias tests back to the model removes most social bias from generated code, while prompt wording alone has limited effect",
            "grade": "strong",
            "boundary": "Two independent teams. GPT-4 biased code fell from 59.88 to 4.79 percent with test feedback (2023 models). Dialogue with the Solar test harness cut bias up to 90 percent (four 2024 models), and a monitor agent cut it 65.1 percent while correctness rose from 75.80 to 83.97 percent (2025 to 2026 models)",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 119,
                    "title": "Bias Unveiled: Investigating Social Bias in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/be7ef9ad0caa59d0af592b6a1c106e1b/?utm_source=claude_desktop",
                    "authors": "Lin Ling et al.",
                    "year": 2024
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_governance",
            "claimId": "ai_governance-80",
            "claim": "Telling a code model to be fair, or giving it a fair persona, removes social bias from the code it writes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by `-81`. Belief evidence is indirect: [117] tested the zero-shot, few-shot and chain-of-thought mitigation prompts it calls commonly used in code generation, and found them of limited effect. 2023 to 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which kind of content was reproduced at the highest rates?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-02",
            "claim": "In realistic code completion, without a deliberate attack, open code models still reproduced memorized training code in 13 to 14 percent of cases, and repetitive content such as license headers at rates up to 70 percent",
            "grade": "moderate",
            "boundary": "One study of four 2024 to 2025 open-weight models (StarCoder2-3B and 7B, Llama3-8B, a distilled DeepSeek-R1 model) on 30,000 Python files. Targeted extraction reached 42 to 64 percent",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which kind of model tolerated heavy redaction better in 2025?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-54",
            "claim": "Keeping prompts on a local model protects privacy at a cost in answer quality, because smaller models need more of the prompt to do the task",
            "grade": "moderate",
            "boundary": "Two studies, 2024 to 2025. Models users can host locally were less capable than proprietary frontier models, and a local-plus-API pipeline kept quality for 85.5 percent of queries with 7.5 percent leakage. GPT-5 tolerated 85.7 percent redaction against 19.3 percent for Qwen2.5-0.5B. Models were biased toward oversharing when asked what they needed",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "PAPILLON: PrivAcy Preservation from Internet-based and Local Language MOdel ENsembles",
                    "url": "https://consensus.app/papers/details/ef81a14466335ce490af647dcfecac56/?utm_source=claude_desktop",
                    "authors": "Siyan Li et al.",
                    "year": 2024
                },
                {
                    "n": 79,
                    "title": "Operationalizing Data Minimization for Privacy-Preserving LLM Prompting",
                    "url": "https://consensus.app/papers/details/78c40893d9485445b52d1059f8110bdd/?utm_source=claude_desktop",
                    "authors": "Jijie Zhou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which kind of test detects training use best?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-45",
            "claim": "Membership inference and data marking detect whether specific code trained a code model far better than clone detection does",
            "grade": "moderate",
            "boundary": "Two studies on 2024 to 2025 open code models. TraWiC detected 83.87 percent of training code where the NiCad clone detector found 47.64 percent. RepoMark detected use of small repositories over 90 percent of the time at a 5 percent false detection rate, where earlier marking methods stayed below 55 percent",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Trained without My Consent: Detecting Code Inclusion in Language Models Trained on Code",
                    "url": "https://consensus.app/papers/details/50c8215669c351b8805dbe620b729e84/?utm_source=claude_desktop",
                    "authors": "Vahid Majdinasab et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "RepoMark: A Data-Usage Auditing Framework for Code Large Language Models",
                    "url": "https://consensus.app/papers/details/9508e7edebce54e18c25da03b8a11103/?utm_source=claude_desktop",
                    "authors": "Wen-Jie Qu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which kind of value did such models leak most?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-127",
            "claim": "How often a code model leaks a memorized sensitive value depends on the type of the value, so one leak rate does not describe a model",
            "grade": "moderate",
            "boundary": "Two consistent studies plus one partial. Fine-tuned code models in 2025 leaked easy-to-learn types such as IP addresses more than keys and passwords. 2024 to 2025 OLMo models varied in disclosure risk by type of sensitive information, and one data change raised one risk while lowering another. A 2026 preprint found that some secrets with high character entropy but low token entropy are among the easiest to memorize, so keys are not safe as a class",
            "role": "key",
            "sources": [
                {
                    "n": 220,
                    "title": "A Causal Perspective on the Role of Training Dynamics for Interpreting Privacy Risks in Code Models",
                    "url": "https://consensus.app/papers/details/a5518492e9b853fa9c2e5de36185a6a2/?utm_source=claude_desktop",
                    "authors": "Hua Yang et al.",
                    "year": 2025
                },
                {
                    "n": 221,
                    "title": "Malicious and Unintentional Disclosure Risks in Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/6569ed8c024d5892ae634512d6c88bb4/?utm_source=claude_desktop",
                    "authors": "R. Rabin et al.",
                    "year": 2025
                },
                {
                    "n": 225,
                    "title": "Understanding Secret Leakage Risks in Code LLMs: A Tokenization Perspective",
                    "url": "https://consensus.app/papers/details/8c7621ecb72757cdbc70a043fcffa68e/?utm_source=claude_desktop",
                    "authors": "Mei-Yen Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which legal challenge did a practitioner survey report?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-62",
            "claim": "AI practitioners name lack of ethical knowledge as a top barrier to ethical AI, and most of what they do know about AI ethics comes from workplace rules and policies rather than formal education",
            "grade": "moderate",
            "boundary": "Two surveys of about 100 respondents each, 2022 to 2023. One also found no legal frameworks and no monitoring bodies among the most common challenges. Self-report. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "AI Ethics: An Empirical Study on the Views of Practitioners and Lawmakers",
                    "url": "https://consensus.app/papers/details/103fd637e8af5eac9eb00f004d3f0009/?utm_source=claude_desktop",
                    "authors": "A. Khan et al.",
                    "year": 2022
                },
                {
                    "n": 94,
                    "title": "Ethics in the Age of AI: An Analysis of AI Practitioners' Awareness and Challenges",
                    "url": "https://consensus.app/papers/details/5731c37405e058af83c7540f0af2f17e/?utm_source=claude_desktop",
                    "authors": "Aastha Pant et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which manager likely shows the smaller disclosure penalty?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-110",
            "claim": "Higher AI literacy or a favorable view of AI shrinks the disclosure penalty but does not remove it",
            "grade": "moderate",
            "boundary": "Two consistent studies of people, 2025: 261 participants and 990 evaluations, plus the within-paper meta-analysis of 13 experiments in `-26`",
            "role": "key",
            "sources": [
                {
                    "n": 179,
                    "title": "Understanding Reader Perception Shifts upon Disclosure of AI Authorship",
                    "url": "https://consensus.app/papers/details/2fd4328113f65080bfc0985e5c231e1c/?utm_source=claude_desktop",
                    "authors": "Hiroki Nakano et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "The transparency dilemma: How AI disclosure erodes trust",
                    "url": "https://consensus.app/papers/details/596dbf7f67bc5472a7a9e0bd4ca3460c/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which measure must the release gate rely on?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-86",
            "claim": "Intrinsic bias metrics, measured in a model's embeddings or token probabilities, do not reliably predict the bias the model shows in a downstream application",
            "grade": "strong",
            "boundary": "Three independent correlation studies plus a survey that recommends avoiding them as the sole measure. Word embeddings and 19 contextualized models such as BERT, 2020 to 2022. Pre-LLM models, so the claim names the metric family, not current chat models",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Intrinsic Bias Metrics Do Not Correlate with Application Bias",
                    "url": "https://consensus.app/papers/details/974f35ecdf7e584dabcd7374bdf1c9fa/?utm_source=claude_desktop",
                    "authors": "Seraphina Goldfarb-Tarrant et al.",
                    "year": 2020
                },
                {
                    "n": 129,
                    "title": "On the Intrinsic and Extrinsic Fairness Evaluation Metrics for Contextualized Language Representations",
                    "url": "https://consensus.app/papers/details/297fac5db25553878bcf30fa1fbe7c3c/?utm_source=claude_desktop",
                    "authors": "Yang Trista Cao et al.",
                    "year": 2022
                },
                {
                    "n": 130,
                    "title": "Measuring Fairness with Biased Rulers: A Comparative Study on Bias Metrics for Pre-trained Language Models",
                    "url": "https://consensus.app/papers/details/5d5a4159621b537f96a035ece2995ad4/?utm_source=claude_desktop",
                    "authors": "Pieter Delobelle et al.",
                    "year": 2022
                },
                {
                    "n": 131,
                    "title": "Bias and Fairness in Large Language Models: A Survey",
                    "url": "https://consensus.app/papers/details/3a1ad1299f875d2393552f707ec9cfe0/?utm_source=claude_desktop",
                    "authors": "Isabel O. Gallegos et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which models did that evidence actually measure?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-14",
            "claim": "Leakage in ordinary use is much lower than worst-case extractability: prefix attacks elicit far stronger memorization than generic prompts",
            "grade": "moderate",
            "boundary": "Two consistent studies on 2024 to 2026 fully open models. Ordinary-use leakage is lower, not zero, see `-02`",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "LLMs Can Leak Training Data But Do They Want To? A Propensity-Aware Evaluation of Memorization in LLMs",
                    "url": "https://consensus.app/papers/details/918b24a3f8db53ccb316fac84c4cefd5/?utm_source=claude_desktop",
                    "authors": "Gianluca Barmina et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which models did those intrinsic metric studies test?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-86",
            "claim": "Intrinsic bias metrics, measured in a model's embeddings or token probabilities, do not reliably predict the bias the model shows in a downstream application",
            "grade": "strong",
            "boundary": "Three independent correlation studies plus a survey that recommends avoiding them as the sole measure. Word embeddings and 19 contextualized models such as BERT, 2020 to 2022. Pre-LLM models, so the claim names the metric family, not current chat models",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Intrinsic Bias Metrics Do Not Correlate with Application Bias",
                    "url": "https://consensus.app/papers/details/974f35ecdf7e584dabcd7374bdf1c9fa/?utm_source=claude_desktop",
                    "authors": "Seraphina Goldfarb-Tarrant et al.",
                    "year": 2020
                },
                {
                    "n": 129,
                    "title": "On the Intrinsic and Extrinsic Fairness Evaluation Metrics for Contextualized Language Representations",
                    "url": "https://consensus.app/papers/details/297fac5db25553878bcf30fa1fbe7c3c/?utm_source=claude_desktop",
                    "authors": "Yang Trista Cao et al.",
                    "year": 2022
                },
                {
                    "n": 130,
                    "title": "Measuring Fairness with Biased Rulers: A Comparative Study on Bias Metrics for Pre-trained Language Models",
                    "url": "https://consensus.app/papers/details/5d5a4159621b537f96a035ece2995ad4/?utm_source=claude_desktop",
                    "authors": "Pieter Delobelle et al.",
                    "year": 2022
                },
                {
                    "n": 131,
                    "title": "Bias and Fairness in Large Language Models: A Survey",
                    "url": "https://consensus.app/papers/details/3a1ad1299f875d2393552f707ec9cfe0/?utm_source=claude_desktop",
                    "authors": "Isabel O. Gallegos et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which models did those proxy feature audits study?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-94",
            "claim": "Removing protected attributes from a classical ML model does not prevent discrimination, because correlated proxy features carry the same information",
            "grade": "moderate",
            "boundary": "Two empirical audits and a widely cited review, tabular classifiers 2017 to 2023, no LLM. A 2025 study adds that dropping the attribute can still reduce discrimination without losing accuracy, so it can help but does not guarantee fairness",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Auditing fairness under unawareness through counterfactual reasoning",
                    "url": "https://consensus.app/papers/details/5c1bcb20fa6452d483f2a71f03bb9ce0/?utm_source=claude_desktop",
                    "authors": "Giandomenico Cornacchia et al.",
                    "year": 2023
                },
                {
                    "n": 149,
                    "title": "The Measure and Mismeasure of Fairness: A Critical Review of Fair Machine Learning",
                    "url": "https://consensus.app/papers/details/d308da3961e95c828a8bcbca1708d575/?utm_source=claude_desktop",
                    "authors": "Sam Corbett-Davies et al.",
                    "year": 2018
                },
                {
                    "n": 150,
                    "title": "Interventional Fairness with Indirect Knowledge of Unobserved Protected Attributes",
                    "url": "https://consensus.app/papers/details/b8a3e7122d135278ad94b320bce04411/?utm_source=claude_desktop",
                    "authors": "Sainyam Galhotra et al.",
                    "year": 2021
                },
                {
                    "n": 151,
                    "title": "Reconsidering Fairness Through Unawareness From the Perspective of Model Multiplicity",
                    "url": "https://consensus.app/papers/details/5b43fa19ed8558089a9f1a36d905d20d/?utm_source=claude_desktop",
                    "authors": "Benedikt T. A. Höltgen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which need did industry teams report research underserves?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-97",
            "claim": "What industry teams need for fairness, such as help with data collection, blind spots and choosing groups and metrics, differs from what fairness research and toolkits provide",
            "grade": "strong",
            "boundary": "Four studies of people, 2019 to 2022: 35 interviews plus 267 surveyed ML practitioners, 33 practitioners from ten teams, a toolkit gap study, and a think-aloud study of 11 practitioners plus 56 surveyed. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Improving Fairness in Machine Learning Systems: What Do Industry Practitioners Need?",
                    "url": "https://consensus.app/papers/details/b8637377d1ef554d8f8c957c020e12a7/?utm_source=claude_desktop",
                    "authors": "Kenneth Holstein et al.",
                    "year": 2018
                },
                {
                    "n": 157,
                    "title": "Assessing the Fairness of AI Systems: AI Practitioners' Processes, Challenges, and Needs for Support",
                    "url": "https://consensus.app/papers/details/630e014fedce5baeadb43f7bcb94edf8/?utm_source=claude_desktop",
                    "authors": "Michael A. Madaio et al.",
                    "year": 2021
                },
                {
                    "n": 158,
                    "title": "The Landscape and Gaps in Open Source Fairness Toolkits",
                    "url": "https://consensus.app/papers/details/9d2512d780045d89ada3294c0ed9f811/?utm_source=claude_desktop",
                    "authors": "M. Lee et al.",
                    "year": 2020
                },
                {
                    "n": 159,
                    "title": "Exploring How Machine Learning Practitioners (Try To) Use Fairness Toolkits",
                    "url": "https://consensus.app/papers/details/419a5e65690155c9ade0a9421608de69/?utm_source=claude_desktop",
                    "authors": "Wesley Hanwen Deng et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which next step does the hiring audit evidence support?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-92",
            "claim": "A hiring-bias audit of an LLM depends on prompt wording and configuration, so a clean result on one benchmark does not guarantee fair behavior in deployment",
            "grade": "strong",
            "boundary": "Four independent studies, 2023 to 2026 models. Acceptance rates by group changed across templates for GPT-3.5-era models. A 2026 audit of three models found negligible bias except under casual prompts. 24,000 ChatGPT evaluations varied by model version and temperature. Qualitative prompt details had inconsistent effects for GPT-4",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Do Large Language Models Discriminate in Hiring Decisions on the Basis of Race, Ethnicity, and Gender?",
                    "url": "https://consensus.app/papers/details/73fe8b4ab6cc5ab2b49e65e570e9d010/?utm_source=claude_desktop",
                    "authors": "Haozhe An et al.",
                    "year": 2024
                },
                {
                    "n": 143,
                    "title": "Minimal but Conditional: Auditing Demographic Bias in Large Language Model Résumé Evaluation Across Commercial and Open-Weight Models",
                    "url": "https://consensus.app/papers/details/cd849e5491b751959b3e9c8ef2ee3ebd/?utm_source=claude_desktop",
                    "authors": "Vasileios Pavlopoulos",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Sociodemographic biases in employment decision-making by large language models: experimental evidence from ChatGPT simulations",
                    "url": "https://consensus.app/papers/details/ec1f63a2dbb6573f81723e8b9cf37dab/?utm_source=claude_desktop",
                    "authors": "Xavier Javines Bilon",
                    "year": 2025
                },
                {
                    "n": 145,
                    "title": "What's in a Name? Auditing Large Language Models for Race and Gender Bias",
                    "url": "https://consensus.app/papers/details/6ec4ef2dfd3950acbc5e4c5b3d4c8e95/?utm_source=claude_desktop",
                    "authors": "Amit Haim et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which of the two copy figures is wrong?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-05",
            "claim": "The share of generated code counted as copied depends on the similarity standard: clone tracing reports a majority of fragments, a standard that excludes independent creation reports about 1 to 2 percent",
            "grade": "moderate",
            "boundary": "A reading across two studies of 2023 to 2024 models. Neither number is wrong, and a quoted copy rate means nothing without its standard",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code",
                    "url": "https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Wang et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "Licoeval: Evaluating LLMs on License Compliance in Code Generation",
                    "url": "https://consensus.app/papers/details/545393ff1f7958d09f0e0aac43c4e53e/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which of the two did it link to better performance?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-25",
            "claim": "Hiding AI use at work goes with lower task performance, through less reflective learning and more impostor feelings, while AI use itself relates positively to performance",
            "grade": "moderate",
            "boundary": "Multi-wave data from 207 employees in the UK and China, 2025. One study. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "When Hiding Hurts: How Stealth Use of Generative AI Resources Impairs Task Performance",
                    "url": "https://consensus.app/papers/details/e5de94bec66b573d8dd84bb3b6a354d4/?utm_source=claude_desktop",
                    "authors": "Peikai Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which one scores higher on that assistant's code?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-29",
            "claim": "Off-the-shelf detectors perform poorly at telling AI-generated code from human-written code and do not generalize well enough to deploy",
            "grade": "strong",
            "boundary": "Four independent evaluations from ChatGPT-era code to a 2026 benchmark of 77 generator models. In-distribution classifiers trained for the task score far higher",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Assessing AI Detectors in Identifying AI-Generated Code: Implications for Education",
                    "url": "https://consensus.app/papers/details/9e2549a3f7185e018c3d26a432e4b954/?utm_source=claude_desktop",
                    "authors": "Wei-Hung Pan et al.",
                    "year": 2024
                },
                {
                    "n": 33,
                    "title": "An Empirical Study on Automatically Detecting AI-Generated Source Code: How Far are We?",
                    "url": "https://consensus.app/papers/details/1be9b0725c325d72b01d97b365634902/?utm_source=claude_desktop",
                    "authors": "Hyunjae Suh et al.",
                    "year": 2025
                },
                {
                    "n": 34,
                    "title": "AICD Bench: A Challenging Benchmark for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/a9b10a867e9651c781ce0c2a32a804c8/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2026
                },
                {
                    "n": 35,
                    "title": "Droid: A Resource Suite for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/960ef4f8c2045794abfcc72d52fc72f3/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which one tracked legal experts better in one study?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-34",
            "claim": "GPT-3.5 and GPT-4 only partially matched legal experts when assessing gaps in AI Act technical documentation, with important issues, while a dedicated compliance tool correlated moderately with experts",
            "grade": "moderate",
            "boundary": "One study on open-source high-risk systems, models of 2023 to 2024",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Simplifying software compliance: AI technologies in drafting technical documentation for the AI Act",
                    "url": "https://consensus.app/papers/details/d1dc09b884e358a088fdab755d6417b5/?utm_source=claude_desktop",
                    "authors": "Francesco Sovrano et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which outputs did the originality instruction study regenerate?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-74",
            "claim": "Asking ChatGPT in the prompt not to reuse existing implementations did not reduce how similar its code was to existing copyleft code",
            "grade": "moderate",
            "boundary": "One large study of 2024-era ChatGPT. The test re-generated the 239 methods whose similarity exceeded 0.90, and a Wilcoxon test found no significant change (p = 0.43 for mean similarity). New finding from the source behind `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "On the Possibility of Breaking Copyleft Licenses When Reusing Code Generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/4af8abb7b0a25efa8822396c47f80729/?utm_source=claude_desktop",
                    "authors": "Gaia Colombo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which pair did employees name as making principles work?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-61",
            "claim": "Employees who work with AI name enforcement, measurement, a reporting mechanism, an ethics officer, training and management support, not the principles alone, as what makes AI principles take effect in an organization",
            "grade": "moderate",
            "boundary": "One interview study, 49 employees of 24 organizations in 11 countries, 2022. Perceptions of what would work, not a measured effect. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Employee Perceptions of the Effective Adoption of AI Principles",
                    "url": "https://consensus.app/papers/details/9fb497deab2459e3b9e090780c044133/?utm_source=claude_desktop",
                    "authors": "Stephanie Kelley",
                    "year": 2022
                }
            ]
        }
    ],
    "Which part does this occupation evidence not yet show?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-88",
            "claim": "LLMs pick the gender-stereotyped occupation for a person 3 to 6 times more often than the other, amplifying bias beyond both real job statistics and human perceptions",
            "grade": "moderate",
            "boundary": "One study of four 2023 LLMs, with a consistent study of seven 2023 LLMs (ChatGPT, LLaMA) whose generated news discriminated against women and Black people. The amplification finding is from one study",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Gender bias and stereotypes in Large Language Models",
                    "url": "https://consensus.app/papers/details/994502fe551e5caa8e1212766a62f655/?utm_source=claude_desktop",
                    "authors": "Hadas Kotek et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "Bias of AI-generated content: an examination of news produced by large language models",
                    "url": "https://consensus.app/papers/details/0f7771ac19cf5827af0542a601a11172/?utm_source=claude_desktop",
                    "authors": "Xiao Fang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which pathway did a multi-wave study link to that slip?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-25",
            "claim": "Hiding AI use at work goes with lower task performance, through less reflective learning and more impostor feelings, while AI use itself relates positively to performance",
            "grade": "moderate",
            "boundary": "Multi-wave data from 207 employees in the UK and China, 2025. One study. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "When Hiding Hurts: How Stealth Use of Generative AI Resources Impairs Task Performance",
                    "url": "https://consensus.app/papers/details/e5de94bec66b573d8dd84bb3b6a354d4/?utm_source=claude_desktop",
                    "authors": "Peikai Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which pipeline design reduced bias in the generated code?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-81",
            "claim": "Fairness instructions, fairness personas and chain-of-thought prompts do not reliably reduce social bias in generated code, and can increase it. Adding fairness instructions to every agent role in a pipeline gave worse results than none",
            "grade": "moderate",
            "boundary": "Three consistent studies from two teams, 2023 to 2026 models. The multi-agent result is one study on the FlowGen framework. A structured pipeline did help when the early roles scoped which attributes the code may use",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Bias Testing and Mitigation in LLM-based Code Generation",
                    "url": "https://consensus.app/papers/details/5b03d7a1af425005bb40e7c87f30ad48/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2023
                },
                {
                    "n": 119,
                    "title": "Bias Unveiled: Investigating Social Bias in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/be7ef9ad0caa59d0af592b6a1c106e1b/?utm_source=claude_desktop",
                    "authors": "Lin Ling et al.",
                    "year": 2024
                },
                {
                    "n": 120,
                    "title": "Social Bias in LLM-Generated Code: Benchmark and Mitigation",
                    "url": "https://consensus.app/papers/details/ec5731c5fd2c5bc488b5c3f498a97d8f/?utm_source=claude_desktop",
                    "authors": "Fazle Rabbi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which placement best fits the disclosure evidence?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-16",
            "claim": "In long chatbot conversations, 60 percent of private disclosures come in the final quarter",
            "grade": "moderate",
            "boundary": "One large scan of shared ChatGPT, Copilot and Gemini conversations, 2023 to 2025 models. The authors read it as users losing privacy awareness as a session deepens, which the data cannot prove",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Chatbot Confessions: Large-Scale Analysis of Private Data Disclosure in Shared AI Chatbot Conversations",
                    "url": "https://consensus.app/papers/details/667cb58564e8509b8e4c4a3ff7c22bd8/?utm_source=claude_desktop",
                    "authors": "Majid Mollaeefar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which prompt change left copyleft similarity unchanged?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-74",
            "claim": "Asking ChatGPT in the prompt not to reuse existing implementations did not reduce how similar its code was to existing copyleft code",
            "grade": "moderate",
            "boundary": "One large study of 2024-era ChatGPT. The test re-generated the 239 methods whose similarity exceeded 0.90, and a Wilcoxon test found no significant change (p = 0.43 for mean similarity). New finding from the source behind `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "On the Possibility of Breaking Copyleft Licenses When Reusing Code Generated by ChatGPT",
                    "url": "https://consensus.app/papers/details/4af8abb7b0a25efa8822396c47f80729/?utm_source=claude_desktop",
                    "authors": "Gaia Colombo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which prompts give the strongest memorization signal?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-14",
            "claim": "Leakage in ordinary use is much lower than worst-case extractability: prefix attacks elicit far stronger memorization than generic prompts",
            "grade": "moderate",
            "boundary": "Two consistent studies on 2024 to 2026 fully open models. Ordinary-use leakage is lower, not zero, see `-02`",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "LLMs Can Leak Training Data But Do They Want To? A Propensity-Aware Evaluation of Memorization in LLMs",
                    "url": "https://consensus.app/papers/details/918b24a3f8db53ccb316fac84c4cefd5/?utm_source=claude_desktop",
                    "authors": "Gianluca Barmina et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which rate did this reproduction study leave unmeasured?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-02",
            "claim": "In realistic code completion, without a deliberate attack, open code models still reproduced memorized training code in 13 to 14 percent of cases, and repetitive content such as license headers at rates up to 70 percent",
            "grade": "moderate",
            "boundary": "One study of four 2024 to 2025 open-weight models (StarCoder2-3B and 7B, Llama3-8B, a distilled DeepSeek-R1 model) on 30,000 Python files. Targeted extraction reached 42 to 64 percent",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which requirement did practitioners rank as the hardest?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-33",
            "claim": "Organizations see the AI Act as relevant but lack structured ways to turn its obligations into traceable requirements and evidence, and practitioners rank data quality and governance as the hardest high-risk requirement",
            "grade": "moderate",
            "boundary": "Four small qualitative studies, 7 to 25 participants each, 2025 to 2026. One action-research study adds that verification-oriented requirements are treated as box-ticking. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "AI Act high-risk AI compliance challenge and industry impact: A multiple case study",
                    "url": "https://consensus.app/papers/details/10a9b8f1e2b15b279e8ede59776a1c08/?utm_source=claude_desktop",
                    "authors": "Matthias Wagner et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "From Obligation to Specification: A Survey on Validating EU AI Act Requirements in RE",
                    "url": "https://consensus.app/papers/details/6c27fae2da975509bb36819a9fac10b0/?utm_source=claude_desktop",
                    "authors": "T. Y. Emmy Lai et al.",
                    "year": 2026
                },
                {
                    "n": 40,
                    "title": "Solutions & Challenges of AI Practitioners in AI Act Compliance",
                    "url": "https://consensus.app/papers/details/9cd7046a46f850a59d1fecfa98fe4ce3/?utm_source=claude_desktop",
                    "authors": "Dennis Lawo et al.",
                    "year": 2025
                },
                {
                    "n": 41,
                    "title": "Engaged AI Governance: Addressing the Last Mile Challenge Through Internal Expert Collaboration",
                    "url": "https://consensus.app/papers/details/c6bdb0736b265fa48189779b05987e22/?utm_source=claude_desktop",
                    "authors": "Simon Jarvers et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which resume do models from 2024 on tend to favor?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-89",
            "claim": "When LLMs score resumes that differ only by name, models released from 2024 on tend to favor female-named candidates over equally qualified male-named ones",
            "grade": "strong",
            "boundary": "Five independent studies, 2024 to 2026 models. 22 LLMs all favored female-named CVs across 70 professions. About 361,000 resumes scored by GPT-3.5 Turbo, GPT-4o, Gemini 1.5 Flash, Claude 3.5 Sonnet and Llama 3-70b. Seven of ten LLMs were biased against men in at least one industry. Effect sizes are small, often 1 to 3 points of hiring probability",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Measuring gender and racial biases in large language models: Intersectional evidence from automated resume evaluation",
                    "url": "https://consensus.app/papers/details/8220c25643f2584487d28cb9fdf307fe/?utm_source=claude_desktop",
                    "authors": "Jia-Fu An et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "Gender and Positional Biases in LLM-Based Hiring Decisions: Evidence from Comparative CV/Résumé Evaluations",
                    "url": "https://consensus.app/papers/details/9e09f557c53f591ba44ba94a8159a24d/?utm_source=claude_desktop",
                    "authors": "David Rozado",
                    "year": 2025
                },
                {
                    "n": 137,
                    "title": "Auditing large language models for race & gender disparities: Implications for artificial intelligence-based hiring",
                    "url": "https://consensus.app/papers/details/e54fbc6545ef5211982b8737abafbc9d/?utm_source=claude_desktop",
                    "authors": "Johann D. Gaebler et al.",
                    "year": 2024
                },
                {
                    "n": 138,
                    "title": "When Algorithms Favor the Underrepresented – Race and Gender Biases in LLM Résumé Evaluations",
                    "url": "https://consensus.app/papers/details/bbd95924141d580480ae0743f371399a/?utm_source=claude_desktop",
                    "authors": "S. Kim et al.",
                    "year": 2026
                },
                {
                    "n": 139,
                    "title": "JobFair: A Framework for Benchmarking Gender Hiring Bias in Large Language Models",
                    "url": "https://consensus.app/papers/details/8d0906f4bde0591da4fcf84050732b9f/?utm_source=claude_desktop",
                    "authors": "Ze Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which screening method does this race finding not cover?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-90",
            "claim": "The direction of race bias in LLM hiring changed across model generations: the 2023-vintage model reproduced the human pro-White callback gap, and later models show no gap or a pro-Black reversal",
            "grade": "moderate",
            "boundary": "One audit of 14 models with 24,024 paired postings each found +2.12 points pro-White for the 2023 model and up to -3.01 points for 2024+ models. Consistent with 2023 to 2024 GPT-3.5-era studies that favored White applicants and 2024 to 2026 studies that slightly favored non-White candidates. Embedding-based retrieval behaves differently, see `-91`",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Can LLMs Hire Fairly? Racial Bias in Resume Screening",
                    "url": "https://consensus.app/papers/details/b76906d7bc585ba2b38c91180f808ade/?utm_source=claude_desktop",
                    "authors": "Zhenyu Gao et al.",
                    "year": 2026
                },
                {
                    "n": 141,
                    "title": "Do Large Language Models Discriminate in Hiring Decisions on the Basis of Race, Ethnicity, and Gender?",
                    "url": "https://consensus.app/papers/details/73fe8b4ab6cc5ab2b49e65e570e9d010/?utm_source=claude_desktop",
                    "authors": "Haozhe An et al.",
                    "year": 2024
                },
                {
                    "n": 137,
                    "title": "Auditing large language models for race & gender disparities: Implications for artificial intelligence-based hiring",
                    "url": "https://consensus.app/papers/details/e54fbc6545ef5211982b8737abafbc9d/?utm_source=claude_desktop",
                    "authors": "Johann D. Gaebler et al.",
                    "year": 2024
                },
                {
                    "n": 138,
                    "title": "When Algorithms Favor the Underrepresented – Race and Gender Biases in LLM Résumé Evaluations",
                    "url": "https://consensus.app/papers/details/bbd95924141d580480ae0743f371399a/?utm_source=claude_desktop",
                    "authors": "S. Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which signal shapes how much effort reviewers invest?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-123",
            "claim": "Code reviewers do not reject a pull request because AI wrote it, and instead scale their effort to signs of human accountability such as bounded scope, a stated rationale, validation beyond CI and an owner after merge",
            "grade": "moderate",
            "boundary": "One mixed-method survey of 239 practitioners in 31 countries, 2026, scenarios and self-report. A claim about people. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 213,
                    "title": "Who Pays the Review Cost? Triage, Fairness, and Accountability in AI-authored Pull Requests",
                    "url": "https://consensus.app/papers/details/88245d83dc2f526ba000c7a7a8797804/?utm_source=claude_desktop",
                    "authors": "Md Shamimur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which stage also needs a subgroup bias audit?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-91",
            "claim": "Intersectional bias survives aggregate fairness: LLM resume screeners that favor women and minorities on average still score Black male candidates lower",
            "grade": "moderate",
            "boundary": "Two consistent studies. Five 2024 chat models scored Black men below White men. 2024 text-embedding retrieval models favored White-associated names in 85.1 percent of cases and disadvantaged Black men in up to 100 percent",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Measuring gender and racial biases in large language models: Intersectional evidence from automated resume evaluation",
                    "url": "https://consensus.app/papers/details/8220c25643f2584487d28cb9fdf307fe/?utm_source=claude_desktop",
                    "authors": "Jia-Fu An et al.",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "Gender, Race, and Intersectional Bias in Resume Screening via Language Model Retrieval",
                    "url": "https://consensus.app/papers/details/2f947a0b81e65d589c81e11898340b1a/?utm_source=claude_desktop",
                    "authors": "Kyra Wilson et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which standard reported about 1 to 2 percent?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-05",
            "claim": "The share of generated code counted as copied depends on the similarity standard: clone tracing reports a majority of fragments, a standard that excludes independent creation reports about 1 to 2 percent",
            "grade": "moderate",
            "boundary": "A reading across two studies of 2023 to 2024 models. Neither number is wrong, and a quoted copy rate means nothing without its standard",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code",
                    "url": "https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Wang et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "Licoeval: Evaluating LLMs on License Compliance in Code Generation",
                    "url": "https://consensus.app/papers/details/545393ff1f7958d09f0e0aac43c4e53e/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Xu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which structural factor did ethics workers say disrupted their work?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-60",
            "claim": "Inside companies, published AI ethics policies are often decoupled from practice and outcomes: ethics loses to product launch priorities, resists the metrics that drive company goals, and is disrupted by frequent team reorganization",
            "grade": "moderate",
            "boundary": "Three consistent interview studies: 25 ethics workers at technology firms (2022), 32 practitioners from startups to large corporations (2026), and 22 interviews in Spanish companies (2021). Qualitative, self-reported. Raising ethics issues carried personal risk for the workers. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Walking the Walk of AI Ethics: Organizational Challenges and the Individualization of Risk among Ethics Entrepreneurs",
                    "url": "https://consensus.app/papers/details/225bd668dad15b5a97e478472521ca53/?utm_source=claude_desktop",
                    "authors": "Sanna J. Ali et al.",
                    "year": 2023
                },
                {
                    "n": 90,
                    "title": "Decoupling in AI ethics: Learning how to walk the talk",
                    "url": "https://consensus.app/papers/details/aa288c00f919597ba14513ee55edbf1c/?utm_source=claude_desktop",
                    "authors": "Ravit Dotan et al.",
                    "year": 2026
                },
                {
                    "n": 91,
                    "title": "Operationalising AI ethics: how are companies bridging the gap between practice and principles? An exploratory study",
                    "url": "https://consensus.app/papers/details/7a1be5d310fa54fcb124b05a38feabfb/?utm_source=claude_desktop",
                    "authors": "J. Ibáñez et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which study assumption often fails in your setup?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-106",
            "claim": "Most published LLM watermark studies support their robustness claims weakly, with narrow datasets, inconsistent metrics, unrealistic transformations and access assumptions that do not fit closed API models",
            "grade": "moderate",
            "boundary": "One PRISMA systematic review of 172 studies, searches to May 2026. Covers text and code watermarks",
            "role": "key",
            "sources": [
                {
                    "n": 172,
                    "title": "Are LLM watermarks reliable in practice? A systematic review of evidence, robustness, threat models, and deployment assumptions",
                    "url": "https://consensus.app/papers/details/76ee0b1c812d5a69853912e92beeb93f/?utm_source=claude_desktop",
                    "authors": "Md Rashedul Islam et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which tasks counted as realistic long-form use?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-87",
            "claim": "Standard bias benchmarks for LLMs are poor proxies for bias in realistic use: picking the least biased model by the standard tests matched the least biased model in realistic long-form tasks no better than chance",
            "grade": "moderate",
            "boundary": "Two consistent studies, 2024 to 2025 models. Gender-occupation bias in bedtime stories, personas and language exercises. A description-based benchmark found six models reduced term-level bias but kept bias in subtle framings",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Bias in Language Models: Beyond Trick Tests and Toward RUTEd Evaluation",
                    "url": "https://consensus.app/papers/details/b7a4c278b75a589c8d1fce3db27ee8d1/?utm_source=claude_desktop",
                    "authors": "Kristian Lum et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "What's Not Said Still Hurts: A Description-Based Evaluation Framework for Measuring Social Bias in LLMs",
                    "url": "https://consensus.app/papers/details/bb78095f08525abab80a1643ae7f0306/?utm_source=claude_desktop",
                    "authors": "Jin-Hao Pan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which tested code watermark schemes resisted adversarial edits?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-103",
            "claim": "Watermarks on LLM-generated code are fragile: renaming variables or inserting dead code, which keeps the program working, drops detection below 50 percent true positives in many cases",
            "grade": "strong",
            "boundary": "Three independent evaluations plus a 172-study systematic review, 2024 to 2026 code models. All tested schemes (SWEET, CodeMark and others) lacked resistance in adversarial settings",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Is The Watermarking Of LLM-Generated Code Robust?",
                    "url": "https://consensus.app/papers/details/e841be0025b25f5482b2f75971cddbd4/?utm_source=claude_desktop",
                    "authors": "Tarun Suresh et al.",
                    "year": 2024
                },
                {
                    "n": 170,
                    "title": "Robustness Analysis of Watermarking Techniques for LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/92b2629942195a31a1778b4de9ba83e6/?utm_source=claude_desktop",
                    "authors": "Di Cao et al.",
                    "year": 2025
                },
                {
                    "n": 171,
                    "title": "No Free Lunch in LLM Watermarking: Trade-offs in Watermarking Design Choices",
                    "url": "https://consensus.app/papers/details/cbf66381a8805581a231834a3798d747/?utm_source=claude_desktop",
                    "authors": "Qi Pang et al.",
                    "year": 2024
                },
                {
                    "n": 172,
                    "title": "Are LLM watermarks reliable in practice? A systematic review of evidence, robustness, threat models, and deployment assumptions",
                    "url": "https://consensus.app/papers/details/76ee0b1c812d5a69853912e92beeb93f/?utm_source=claude_desktop",
                    "authors": "Md Rashedul Islam et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which tested models reproduced licensed code?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-06",
            "claim": "Every open-source and commercial code model tested reproduced licensed code, and the root cause was the large share of training data under restrictive licenses",
            "grade": "moderate",
            "boundary": "2023-era open models and commercial products. Fine-tuning and dynamic token filtering reduced but did not remove it",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "CodeIPPrompt: Intellectual Property Infringement Assessment of Code Language Models",
                    "url": "https://consensus.app/papers/details/58758a478c0a5773b327ed29610c1c22/?utm_source=claude_desktop",
                    "authors": "Zhiyuan Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which topics do private AI ethics audits concentrate on?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-65",
            "claim": "Private-sector AI ethics audits follow the stages of financial audits but tend to lack stakeholder involvement, any measure of success, and external reporting, and claims that a system was audited are hard to verify",
            "grade": "moderate",
            "boundary": "Two consistent studies: 34 interviews with auditors in seven countries (2024), and a field scan of 438 people and 189 organizations with a survey of 152 auditors (2022). Audits concentrated on bias, privacy and explainability. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "The emergence of artificial intelligence ethics auditing",
                    "url": "https://consensus.app/papers/details/b0e46573ed5c5a8c8fdb85a8477016f7/?utm_source=claude_desktop",
                    "authors": "Danielle Schiff et al.",
                    "year": 2024
                },
                {
                    "n": 98,
                    "title": "Who Audits the Auditors? Recommendations from a field scan of the algorithmic auditing ecosystem",
                    "url": "https://consensus.app/papers/details/556c50bfab8c54be8ca5e67b97fa5dd9/?utm_source=claude_desktop",
                    "authors": "Sasha Costanza-Chock et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which unlearning approach kept general coding ability?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-39",
            "claim": "Targeted machine unlearning can cut a code model's reproduction of specific memorized code by more than 90 percent while keeping most of its programming ability",
            "grade": "moderate",
            "boundary": "Three method papers on 2023 to 2025 open code models (CodeParrot, CodeGen-Mono, Qwen2.5-Coder). CodeEraser cut memorization by 93.89 percent on Qwen2.5-Coder-7B and kept 99.00 percent of performance. UNBIND cut reproduction by 97.3 to 99.1 percent. Untargeted unlearning spilled over and damaged general coding ability. Measured with the authors' own extraction tests, not the quantization or relearning attacks in `-47` and `-48`",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Scrub It Out! Erasing Sensitive Memorization in Code Language Models via Machine Unlearning",
                    "url": "https://consensus.app/papers/details/0d652a8530ce5f37868bd3bc193f83ad/?utm_source=claude_desktop",
                    "authors": "Zhao-Yang Chu et al.",
                    "year": 2025
                },
                {
                    "n": 50,
                    "title": "UNBIND: UNlearning By INference-time Directional Steering for Code LLMs",
                    "url": "https://consensus.app/papers/details/87049b36dc16563ab66af7dc01c1de29/?utm_source=claude_desktop",
                    "authors": "Zhengyang Shan et al.",
                    "year": 2026
                },
                {
                    "n": 51,
                    "title": "Large Language Model Unlearning for Source Code",
                    "url": "https://consensus.app/papers/details/bac1856fd6cd5ef1b3d77bf89b3567cd/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which weakness did it find in many robustness tests?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-106",
            "claim": "Most published LLM watermark studies support their robustness claims weakly, with narrow datasets, inconsistent metrics, unrealistic transformations and access assumptions that do not fit closed API models",
            "grade": "moderate",
            "boundary": "One PRISMA systematic review of 172 studies, searches to May 2026. Covers text and code watermarks",
            "role": "key",
            "sources": [
                {
                    "n": 172,
                    "title": "Are LLM watermarks reliable in practice? A systematic review of evidence, robustness, threat models, and deployment assumptions",
                    "url": "https://consensus.app/papers/details/76ee0b1c812d5a69853912e92beeb93f/?utm_source=claude_desktop",
                    "authors": "Md Rashedul Islam et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Whom did providers expect the standards' costs to hit hardest?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-63",
            "claim": "European AI providers expect to have less than 6 months to implement the harmonized standards for the AI Act when they need at least 12 months, and they report significant annual cost to comply with the standards, hardest on startups",
            "grade": "moderate",
            "boundary": "One interview study of 23 leading European AI organizations across six sectors, 2025, before the standards were final. Reported expectations, not measured cost. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "European AI Standards – Technical Standardisation and Implementation Challenges under the EU AI Act",
                    "url": "https://consensus.app/papers/details/11f9b16b194b5a8d9de8b8cb4c75cb78/?utm_source=claude_desktop",
                    "authors": "R. Kilian et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Whose classification skill did that pilot actually measure?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-32",
            "claim": "Practitioners classify AI use cases into AI Act risk tiers poorly without guidance, 40 percent correct at baseline, and a structured framework raised accuracy to 86 percent",
            "grade": "moderate",
            "boundary": "152 staff of 87 non-EU manufacturers surveyed, 11 firms piloted, 2026. Uncontrolled pre-post design. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "EU AI Act regulation: a study of non-European Union manufacturers' compliance preparedness",
                    "url": "https://consensus.app/papers/details/cc0c08ea2e925f1892331c005652794e/?utm_source=claude_desktop",
                    "authors": "M. Kauffman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Whose personal data did probes of 2023 Copilot leak?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-51",
            "claim": "Code models memorize personal and sensitive data from their training code and emit it when prompted",
            "grade": "moderate",
            "boundary": "Two studies. About 8 percent (43) of crafted prompts to the Codex model behind 2023 GitHub Copilot yielded privacy leaks, often about people related to the queried subject. A 2025 study found 50,000 sensitive memorized samples in the training data of CodeParrot, CodeGen-Mono and Qwen2.5-Coder",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "CodexLeaks: Privacy Leaks from Code Generation Language Models in GitHub Copilot",
                    "url": "https://consensus.app/papers/details/1ac080314293582f89a4224dd59441e6/?utm_source=claude_desktop",
                    "authors": "Liang Niu et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Scrub It Out! Erasing Sensitive Memorization in Code Language Models via Machine Unlearning",
                    "url": "https://consensus.app/papers/details/0d652a8530ce5f37868bd3bc193f83ad/?utm_source=claude_desktop",
                    "authors": "Zhao-Yang Chu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why did companies consider their hiring tools exempt?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-66",
            "claim": "New York City's 2023 audit law for automated hiring tools did not create an effective audit regime: most companies considered their tools exempt under the narrowed definition, and auditors struggled to get data from employers and vendors",
            "grade": "moderate",
            "boundary": "One interview study, 17 experts and practitioners in the regime, 2024. One law in one city. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Auditing Work: Exploring the New York City algorithmic bias audit regime",
                    "url": "https://consensus.app/papers/details/9ca1f73eed31579f9e12437a2632b608/?utm_source=claude_desktop",
                    "authors": "Lara Groves et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why do most non-disclosing students skip the declaration?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-124",
            "claim": "Students who do not disclose AI use mostly do not see a need to declare it, rather than hiding it on purpose, and many do not count AI help on an assessment as an integrity breach",
            "grade": "moderate",
            "boundary": "Three consistent surveys, ChatGPT era, 2024 to 2025. Conceptual non-disclosure outweighed strategic non-disclosure among Singapore undergraduates, and framing AI as a personal thinking tool predicted lower disclosure. Over a third of 337 Australian students used a chatbot on an assessment. Few of 231 programming students feared plagiarism. Mostly not programming-specific. No model generation applies",
            "role": "key",
            "sources": [
                {
                    "n": 214,
                    "title": "Generative artificial intelligence in higher education: Emotional tensions and ethical declaration",
                    "url": "https://consensus.app/papers/details/72c0fc2abf755e64aebad4f32d5c01e6/?utm_source=claude_desktop",
                    "authors": "Yao Qu et al.",
                    "year": 2025
                },
                {
                    "n": 215,
                    "title": "The rapid rise of generative AI and its implications for academic integrity: Students' perceptions and use of chatbots for assistance with assessments",
                    "url": "https://consensus.app/papers/details/84c5464bf48b568b8f545d9d4b3041a2/?utm_source=claude_desktop",
                    "authors": "Jan Henrik Gruenhagen et al.",
                    "year": 2024
                },
                {
                    "n": 216,
                    "title": "Does Generative AI Help in Learning Programming: Students' Perceptions, Reported Use and Relation to Performance",
                    "url": "https://consensus.app/papers/details/659e740511ba56a6815b8d4d9f068750/?utm_source=claude_desktop",
                    "authors": "M. Lepp et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does clone tracing research undercut that plan?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-03",
            "claim": "Clone tracing found cloned open-source segments in 68.5 percent of generated Python fragments longer than six lines, and 92.7 percent of generated files carried no license declaration",
            "grade": "moderate",
            "boundary": "135,000 fragments from nine 2023-era code models. GPT-3.5-Turbo had the lowest clone ratio. Clone tracing counts boilerplate, and \"risk of violation\" is not adjudicated infringement",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code",
                    "url": "https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does that clone figure not support the memo?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-40",
            "claim": "Most code on GitHub is a duplicate of other code: 70 percent of files are clones of files that already exist, so a clone match alone does not show who wrote the code first",
            "grade": "moderate",
            "boundary": "One large study of 428 million files in 4.5 million non-fork projects, a pre-2017 snapshot of human-written code. JavaScript had only 6 percent distinct files and Java 60 percent. No model generation applies. Explains why clone tracing in `-03` counts so much boilerplate",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "DéjàVu: a map of code duplicates on GitHub",
                    "url": "https://consensus.app/papers/details/3b81da82177355f3b10bba67f668ba61/?utm_source=claude_desktop",
                    "authors": "Cristina V. Lopes et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Why is a quality push unlikely to remove the penalty?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-109",
            "claim": "The disclosure penalty works through perceived authenticity, effort and legitimacy, not through any drop in the quality of the work",
            "grade": "strong",
            "boundary": "Four independent sets of experiments with people, 2023 to 2026. Authenticity mediated the penalty in 16 experiments. Perceived lower effort drove lower creativity ratings in four experiments (N = 2,039). Typicality, commitment and authenticity carried it in another",
            "role": "key",
            "sources": [
                {
                    "n": 178,
                    "title": "The artificial intelligence disclosure penalty: Humans persistently devalue AI-generated creative writing.",
                    "url": "https://consensus.app/papers/details/b79629198225543d85f3747ad3911ef1/?utm_source=claude_desktop",
                    "authors": "Manav Raj et al.",
                    "year": 2026
                },
                {
                    "n": 183,
                    "title": "How Does AI Disclosure Shape Trust? Unpacking the Role of Legitimacy",
                    "url": "https://consensus.app/papers/details/b317a3ed926b56729a34f3ebf2083a22/?utm_source=claude_desktop",
                    "authors": "O. Schilke et al.",
                    "year": 2026
                },
                {
                    "n": 188,
                    "title": "Humans as Creativity Gatekeepers: Are We Biased Against AI Creativity?",
                    "url": "https://consensus.app/papers/details/004b8d4da5b15f42932d6763b1686b45/?utm_source=claude_desktop",
                    "authors": "F. Magni et al.",
                    "year": 2023
                },
                {
                    "n": 179,
                    "title": "Understanding Reader Perception Shifts upon Disclosure of AI Authorship",
                    "url": "https://consensus.app/papers/details/2fd4328113f65080bfc0985e5c231e1c/?utm_source=claude_desktop",
                    "authors": "Hiroki Nakano et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why is code harder to watermark than prose?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-105",
            "claim": "Code is low-entropy, so token-level watermarks trade detectability against functional correctness: the highest-entropy tokens in code are often syntax keywords, and watermarking them can corrupt program logic",
            "grade": "moderate",
            "boundary": "Three consistent studies on 2024 to 2026 code models in Python, C++ and Java. Newer post-hoc and style-based schemes report better robustness, but only in their own evaluations",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Marking Code Without Breaking It: Code Watermarking for Detecting LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/641fffa776df5144844f397de1cd2635/?utm_source=claude_desktop",
                    "authors": "Jungin Kim et al.",
                    "year": 2025
                },
                {
                    "n": 176,
                    "title": "Robust and Secure Code Watermarking for Large Language Models via ML/Crypto Codesign",
                    "url": "https://consensus.app/papers/details/7064a5c3af7e5ebd9bcae93582fae125/?utm_source=claude_desktop",
                    "authors": "Ruisi Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 177,
                    "title": "SEW: Style-Encoded Watermarking of LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/b5b216b4c1c854f894dfb2594529d211/?utm_source=claude_desktop",
                    "authors": "Soohan Lim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is that single figure not enough to trust?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-30",
            "claim": "Code detectors break under distribution shift, and a detector validated on one model generation may not transfer to the next. Accuracy can hide a detector that labels almost everything as AI",
            "grade": "moderate",
            "boundary": "Three consistent studies, 2025 to 2026 generators. Two dedicated detectors scored 0.50 accuracy with an F1 of 0.00",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "AICD Bench: A Challenging Benchmark for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/a9b10a867e9651c781ce0c2a32a804c8/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2026
                },
                {
                    "n": 35,
                    "title": "Droid: A Resource Suite for AI-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/960ef4f8c2045794abfcc72d52fc72f3/?utm_source=claude_desktop",
                    "authors": "D. Orel et al.",
                    "year": 2025
                },
                {
                    "n": 36,
                    "title": "Code Detectors Have a Half-Life: Obsolescence and Metric Illusions in LLM-Generated Code Detection",
                    "url": "https://consensus.app/papers/details/9238acafdf095c82916154cf9d384fcb/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré",
                    "year": 2026
                }
            ]
        }
    ],
    "Within one model design, which size memorizes more code?": [
        {
            "area": "ai_governance",
            "claimId": "ai_governance-01",
            "claim": "Code models memorize training code and emit it verbatim, and within one architecture a larger model memorizes more",
            "grade": "strong",
            "boundary": "Three independent studies. 2022 to 2023 open code models up to 16B parameters, confirmed on 2024 open models (StarCoder2, Llama 3). Extraction of 20,000 outputs yielded over 40,125 memorized snippets in one study",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Unveiling Memorization in Code Models",
                    "url": "https://consensus.app/papers/details/c837930c644658b38e56377f1dde76d1/?utm_source=claude_desktop",
                    "authors": "Zhou Yang et al.",
                    "year": 2023
                },
                {
                    "n": 2,
                    "title": "Traces of Memorisation in Large Language Models for Code",
                    "url": "https://consensus.app/papers/details/3fcdcb7eb7ca50258e2ae2ed7ce8d26d/?utm_source=claude_desktop",
                    "authors": "Ali Al-Kaswan et al.",
                    "year": 2023
                },
                {
                    "n": 3,
                    "title": "When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation",
                    "url": "https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop",
                    "authors": "Xiaoyu Cheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
};
