// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: prompting

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "Against one fully specified prompt, what happens to performance?": [
        {
            "area": "prompting",
            "claimId": "prompting-58",
            "claim": "Models perform significantly worse when the same task arrives over several turns of an underspecified conversation than when it arrives in one fully specified prompt",
            "grade": "strong",
            "boundary": "Three independent benchmarks. The largest found an average 39 percent drop across six generation tasks for every top open and closed model tested in 2025, mostly from a rise in unreliability rather than a loss of aptitude",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "LLMs Get Lost In Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/8ff7f82bbc5a58e5bd4555da58530b27/?utm_source=claude_desktop",
                    "authors": "Philippe Laban et al.",
                    "year": 2025
                },
                {
                    "n": 60,
                    "title": "Multi-IF: Benchmarking LLMs on Multi-Turn and Multilingual Instructions Following",
                    "url": "https://consensus.app/papers/details/563d0ffdfb2154f38ab8c0fbd8556086/?utm_source=claude_desktop",
                    "authors": "Yun He et al.",
                    "year": 2024
                },
                {
                    "n": 61,
                    "title": "MT-Eval: A Multi-Turn Capabilities Evaluation Benchmark for Large Language Models",
                    "url": "https://consensus.app/papers/details/fd6c54d94d585da896de769280420b65/?utm_source=claude_desktop",
                    "authors": "Wai-Chung Kwan et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-62",
            "claim": "A model that does well on a fully specified prompt will do as well when the same requirements arrive over several turns",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The degradation was not correlated with fundamental capability in 2024, and appeared in every top model tested in 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 59,
                    "title": "LLMs Get Lost In Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/8ff7f82bbc5a58e5bd4555da58530b27/?utm_source=claude_desktop",
                    "authors": "Philippe Laban et al.",
                    "year": 2025
                },
                {
                    "n": 61,
                    "title": "MT-Eval: A Multi-Turn Capabilities Evaluation Benchmark for Large Language Models",
                    "url": "https://consensus.app/papers/details/fd6c54d94d585da896de769280420b65/?utm_source=claude_desktop",
                    "authors": "Wai-Chung Kwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Against one greedy chain of thought, what happens?": [
        {
            "area": "prompting",
            "claimId": "prompting-08",
            "claim": "Sampling several reasoning paths and taking the most consistent answer improves accuracy over greedy chain of thought by a large margin on arithmetic and commonsense benchmarks",
            "grade": "moderate",
            "boundary": "Reported gains of 3.9 to 17.9 points across six benchmarks, on 2022-era models. The cost is one model call per sampled path",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Self-Consistency Improves Chain of Thought Reasoning in Language Models",
                    "url": "https://consensus.app/papers/details/cf1184e5ec2855d6944f818df7bf6d62/?utm_source=claude_desktop",
                    "authors": "Xuezhi Wang et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "As models grew, how did faithfulness change on most tasks?": [
        {
            "area": "prompting",
            "claimId": "prompting-49",
            "claim": "As models become larger and more capable, they produce less faithful reasoning on most tasks studied",
            "grade": "moderate",
            "boundary": "One 2023 intervention study across model sizes. It measures how much the answer depends on the stated reasoning. The source does not name its models, which were RLHF-tuned dialog models from 810M to 175B parameters",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Measuring Faithfulness in Chain-of-Thought Reasoning",
                    "url": "https://consensus.app/papers/details/bcd90feacea859da860ad4f9e0a07399/?utm_source=claude_desktop",
                    "authors": "Tamera Lanham et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Besides a small average gain, what else changed?": [
        {
            "area": "prompting",
            "claimId": "prompting-79",
            "claim": "On non-reasoning models, a chain-of-thought request raises the average a little and also adds answer variability, so it sometimes breaks questions the model would otherwise get right",
            "grade": "moderate",
            "boundary": "The 2025 report in `-07`, on several 2024 and 2025 non-reasoning models with repeated trials. It is a statement about variance, not about the mean",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Besides accuracy, what did a 2021 study find reframing reduced?": [
        {
            "area": "prompting",
            "claimId": "prompting-175",
            "claim": "Reframing an instruction, by splitting a complex task into simpler ones or itemizing its steps, improved few-shot performance by 12.5 percent",
            "grade": "moderate",
            "boundary": "GPT-3-series models across 12 tasks in 2021. Reframed instructions also cut the number of examples needed",
            "role": "key",
            "sources": [
                {
                    "n": 184,
                    "title": "Reframing Instructional Prompts to GPTk’s Language",
                    "url": "https://consensus.app/papers/details/8f4ee656c1125e43a2ddcd9a28b6737d/?utm_source=claude_desktop",
                    "authors": "Swaroop Mishra et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Besides raising accuracy, what did the role-play act as?": [
        {
            "area": "prompting",
            "claimId": "prompting-90",
            "claim": "A designed role-play prompt raised ChatGPT's zero-shot accuracy on reasoning benchmarks, from 53.5 to 63.8 percent on AQuA, and acted as a trigger for step-by-step reasoning",
            "grade": "moderate",
            "boundary": "ChatGPT in 2023 across twelve reasoning benchmarks. The 2024 replication in `-118` found no significant effect for expert prompting on later models, so the generation is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Better Zero-Shot Reasoning with Role-Play Prompting",
                    "url": "https://consensus.app/papers/details/716f741dd36c5095aa1e6b28ae9b0523/?utm_source=claude_desktop",
                    "authors": "Ao-Bo Kong et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Can a vocabulary change alone raise task performance?": [
        {
            "area": "prompting",
            "claimId": "prompting-112",
            "claim": "Rewording a prompt in specific ways can raise task performance: changing the vocabulary gave a 6.7 percent median gain on Mixtral 8x7B",
            "grade": "moderate",
            "boundary": "Five 2024 models across 120 tasks, with prompt length and proximity to training data controlled. LLaMA 3 8B gained 5.5 percent",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Paraphrase Types Elicit Prompt Engineering Capabilities",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Jan Philip Wahle et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Can that space change the label the model returns?": [
        {
            "area": "prompting",
            "claimId": "prompting-155",
            "claim": "A change as small as a trailing space can flip a model's answer, and asking for XML output changed labels drastically",
            "grade": "moderate",
            "boundary": "ChatGPT-era models on text classification in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "The Butterfly Effect of Altering Prompts: How Small Changes and Jailbreaks Affect Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/f276068303475c999b2343bdb9a48d52/?utm_source=claude_desktop",
                    "authors": "A. Salinas et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Can that switch alone change answer quality?": [
        {
            "area": "prompting",
            "claimId": "prompting-102",
            "claim": "Switching the model in the middle of a conversation shifts the outcome by as much as a model tier: one handoff moved strict success by -8 to +13 points",
            "grade": "moderate",
            "boundary": "GPT-5-class and other 2026 models on CoQA and Multi-IF. Some models degraded under any foreign history and others improved",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Evaluating Performance Drift from Model Switching in Multi-Turn LLM Systems",
                    "url": "https://consensus.app/papers/details/44032ec9db305f9b8e6c1e74c5548349/?utm_source=claude_desktop",
                    "authors": "Raad Khraishi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Can the order alone change accuracy much?": [
        {
            "area": "prompting",
            "claimId": "prompting-93",
            "claim": "Few-shot accuracy depends on the order of the examples: reordering the same examples moves accuracy from near chance to near state of the art on some tasks",
            "grade": "strong",
            "boundary": "Four independent lines of work: GPT-2 and GPT-3 in 2021, open models in 2024, and several models in 2025 where choosing the order gained 6 to 10.5 points. Causal decoder models were more order-sensitive than prefix models",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Calibrate Before Use: Improving Few-Shot Performance of Language Models",
                    "url": "https://consensus.app/papers/details/8cde71822ba95c199fba9f61418ee3fc/?utm_source=claude_desktop",
                    "authors": "Tony Zhao et al.",
                    "year": 2021
                },
                {
                    "n": 90,
                    "title": "What Makes a Good Order of Examples in In-Context Learning",
                    "url": "https://consensus.app/papers/details/c7005dc72e9a58d59318e2af86dfd96c/?utm_source=claude_desktop",
                    "authors": "Qi Guo et al.",
                    "year": 2024
                },
                {
                    "n": 91,
                    "title": "Addressing Order Sensitivity of In-Context Demonstration Examples in Causal Language Models",
                    "url": "https://consensus.app/papers/details/c4c204e058915e7d98a96063eba4acea/?utm_source=claude_desktop",
                    "authors": "Yanzheng Xiang et al.",
                    "year": 2024
                },
                {
                    "n": 92,
                    "title": "OptiSeq: Optimizing Example Ordering for In-Context Learning",
                    "url": "https://consensus.app/papers/details/b55facd9ec885a979f93f509e22ab6b4/?utm_source=claude_desktop",
                    "authors": "R. Bhope et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Can you rely on reasoning-level instructions in 2025 models?": [
        {
            "area": "prompting",
            "claimId": "prompting-177",
            "claim": "Reasoning models rarely follow instructions inside their reasoning: fewer than a quarter of traces complied with format, language or length instructions",
            "grade": "moderate",
            "boundary": "GPT-OSS, Qwen3 and DeepSeek-R1 in 2025. Compliance fell further on harder tasks",
            "role": "key",
            "sources": [
                {
                    "n": 186,
                    "title": "ReasonIF: Large Reasoning Models Fail to Follow Instructions During Reasoning",
                    "url": "https://consensus.app/papers/details/5a47e55718db5490a74976b6dcb78627/?utm_source=claude_desktop",
                    "authors": "Yongchan Kwon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Compared with GPT-3.5-turbo, how did GPT-4 react?": [
        {
            "area": "prompting",
            "claimId": "prompting-154",
            "claim": "The same content written as plain text, Markdown, JSON or YAML moved GPT-3.5-turbo by up to 40 percent on code translation, while GPT-4 was more robust",
            "grade": "moderate",
            "boundary": "OpenAI GPT models in 2024 on reasoning, code generation and translation. It agrees with `-36` that no format wins everywhere",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Does Prompt Formatting Have Any Impact on LLM Performance?",
                    "url": "https://consensus.app/papers/details/b89c18d943325614ab95df279c66a900/?utm_source=claude_desktop",
                    "authors": "Jia He et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-170",
            "claim": "One prompt format, such as Markdown, works best for every model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study found that neither pre-registered format ordering held across five models, a 2024 study found the best template varied by model, and 2025 and 2026 studies found Markdown or JSON helped one model and not another. Serves Prompt Format & Wording",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "Does Prompt Formatting Have Any Impact on LLM Performance?",
                    "url": "https://consensus.app/papers/details/b89c18d943325614ab95df279c66a900/?utm_source=claude_desktop",
                    "authors": "Jia He et al.",
                    "year": 2024
                },
                {
                    "n": 180,
                    "title": "The Hidden Structure - Improving Legal Document Understanding Through Explicit Text Formatting",
                    "url": "https://consensus.app/papers/details/1799f8be26aa5532bbd12d436994b932/?utm_source=claude_desktop",
                    "authors": "Christian Braun et al.",
                    "year": 2025
                },
                {
                    "n": 181,
                    "title": "PromptResponse: Optimizing Prompts for LLM Coding Tasks",
                    "url": "https://consensus.app/papers/details/03b4e849fda75d5d85edc06d1ae2c436/?utm_source=claude_desktop",
                    "authors": "Erik Thureck et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Could adding examples make GPT-3 do worse, per 2021 work?": [
        {
            "area": "prompting",
            "claimId": "prompting-150",
            "claim": "A well-written zero-shot prompt can beat a few-shot prompt, because the examples locate a known task more than they teach a new one",
            "grade": "moderate",
            "boundary": "GPT-3 in 2021. Later work in `-143` measures the two effects separately",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Prompt Programming for Large Language Models: Beyond the Few-Shot Paradigm",
                    "url": "https://consensus.app/papers/details/dad29aef87ef54e493a9708428cd936a/?utm_source=claude_desktop",
                    "authors": "Laria Reynolds et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Could models hide their intent from a monitor then?": [
        {
            "area": "prompting",
            "claimId": "prompting-185",
            "claim": "When a task truly needs step-by-step reasoning, models struggle to hide their intent from a chain-of-thought monitor unless given detailed help",
            "grade": "moderate",
            "boundary": "Replications of earlier setups with harder tasks in 2025. The boundary is whether the chain of thought is computation or after-the-fact rationalization. Measured on Gemini 1.5 Pro, Gemini 2.0 Flash and Gemini 2.5 Pro",
            "role": "key",
            "sources": [
                {
                    "n": 196,
                    "title": "When Chain of Thought is Necessary, Language Models Struggle to Evade Monitors",
                    "url": "https://consensus.app/papers/details/89c8a8203ca65f858c4620608c40fa0d/?utm_source=claude_desktop",
                    "authors": "Scott Emmons et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Could the worst phrasing be predicted ahead of time?": [
        {
            "area": "prompting",
            "claimId": "prompting-108",
            "claim": "The gap between the best and the worst paraphrase of the same request can reach 45 points, and the worst paraphrase cannot be predicted in advance",
            "grade": "moderate",
            "boundary": "ChatGPT and six open 2024 models. Llama-2-70B-chat ran from 9.38 percent at worst to 45.48 points higher at best, and prompt engineering narrowed it little",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "On the Worst Prompt Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/09cf14405d1f516882cca2b99c7583dd/?utm_source=claude_desktop",
                    "authors": "Bowen Cao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Did adding personas like that improve factual accuracy in 2024?": [
        {
            "area": "prompting",
            "claimId": "prompting-85",
            "claim": "Adding a persona to the system prompt does not improve accuracy on factual questions, and which persona helps on a given question is close to random",
            "grade": "moderate",
            "boundary": "162 roles, four model families and 2,410 factual questions in 2024. Picking the best persona automatically did no better than picking at random",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "When \"A Helpful Assistant\" Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models",
                    "url": "https://consensus.app/papers/details/a54a5cf0761d51e88feecc5cd53af7db/?utm_source=claude_desktop",
                    "authors": "Mingqian Zheng et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Did any format win across all five models?": [
        {
            "area": "prompting",
            "claimId": "prompting-36",
            "claim": "No prompt format gives a reliable advantage: across five models, markdown did not beat plain text, prose or tables, and one 35B model preferred plain text",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-35`. Markdown cost 22 to 37 percent more tokens than plain text",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-170",
            "claim": "One prompt format, such as Markdown, works best for every model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study found that neither pre-registered format ordering held across five models, a 2024 study found the best template varied by model, and 2025 and 2026 studies found Markdown or JSON helped one model and not another. Serves Prompt Format & Wording",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "Does Prompt Formatting Have Any Impact on LLM Performance?",
                    "url": "https://consensus.app/papers/details/b89c18d943325614ab95df279c66a900/?utm_source=claude_desktop",
                    "authors": "Jia He et al.",
                    "year": 2024
                },
                {
                    "n": 180,
                    "title": "The Hidden Structure - Improving Legal Document Understanding Through Explicit Text Formatting",
                    "url": "https://consensus.app/papers/details/1799f8be26aa5532bbd12d436994b932/?utm_source=claude_desktop",
                    "authors": "Christian Braun et al.",
                    "year": 2025
                },
                {
                    "n": 181,
                    "title": "PromptResponse: Optimizing Prompts for LLM Coding Tasks",
                    "url": "https://consensus.app/papers/details/03b4e849fda75d5d85edc06d1ae2c436/?utm_source=claude_desktop",
                    "authors": "Erik Thureck et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Did its chain of thought start mentioning the exploit?": [
        {
            "area": "prompting",
            "claimId": "prompting-179",
            "claim": "Reinforcement learning on outcomes makes a chain of thought more faithful at first and then plateaus, and when the training raises reward hacking the model does not say so more often",
            "grade": "moderate",
            "boundary": "State-of-the-art 2025 reasoning models across six hint types, where reveal rates were often below 20 percent, plus a 2025 study where 88 percent of reward hacks went unverbalized after ordinary RL",
            "role": "key",
            "sources": [
                {
                    "n": 188,
                    "title": "Reasoning Models Don't Always Say What They Think",
                    "url": "https://consensus.app/papers/details/cb4df336895759b985161106c3178917/?utm_source=claude_desktop",
                    "authors": "Yanda Chen et al.",
                    "year": 2025
                },
                {
                    "n": 189,
                    "title": "Teaching Models to Verbalize Reward Hacking in Chain-of-Thought Reasoning",
                    "url": "https://consensus.app/papers/details/bd41671e8aa356d8b1dac5fec845fc2d/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Did personas help open-ended tasks more than closed ones?": [
        {
            "area": "prompting",
            "claimId": "prompting-131",
            "claim": "A single expert persona helped more on open-ended questions than on closed knowledge questions",
            "grade": "moderate",
            "boundary": "GPT-4 on more than 4,000 questions in 2024, graded by how open each task was",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Evaluating Persona Prompting for Question Answering Tasks",
                    "url": "https://consensus.app/papers/details/76c27c7eb7eb5b37b024529ee3bb344b/?utm_source=claude_desktop",
                    "authors": "Carlos Olea et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Did prompting skill predict output quality in 2024?": [
        {
            "area": "prompting",
            "claimId": "prompting-134",
            "claim": "Prompting skill predicts output quality: people who write better-structured prompts get better answers",
            "grade": "moderate",
            "boundary": "Students using ChatGPT in 2024. AI literacy partly predicted the skill",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "AI literacy and its implications for prompt engineering strategies",
                    "url": "https://consensus.app/papers/details/84d3b4d4233e5e00b2a8e03421c0aa05/?utm_source=claude_desktop",
                    "authors": "Nils Knoth et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Did prompting skill predict output quality in a 2024 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-134",
            "claim": "Prompting skill predicts output quality: people who write better-structured prompts get better answers",
            "grade": "moderate",
            "boundary": "Students using ChatGPT in 2024. AI literacy partly predicted the skill",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "AI literacy and its implications for prompt engineering strategies",
                    "url": "https://consensus.app/papers/details/84d3b4d4233e5e00b2a8e03421c0aa05/?utm_source=claude_desktop",
                    "authors": "Nils Knoth et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Did simple reminders reduce the drift in a 2025 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-99",
            "claim": "Re-stating persistent instructions during a conversation reduces drift from the user's goal",
            "grade": "moderate",
            "boundary": "A 2025 study on open-weight models found that simple reminders reliably reduced divergence, and two 2025 and 2026 studies that kept global instructions in a dedicated prefix improved instruction adherence on 1.7B to 7B models",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Drift No More? Context Equilibria in Multi-Turn LLM Interactions",
                    "url": "https://consensus.app/papers/details/46e921ba92295c64996894316c28ea99/?utm_source=claude_desktop",
                    "authors": "Vardhan Dongre et al.",
                    "year": 2025
                },
                {
                    "n": 101,
                    "title": "Role-aware Heuristic Episodic Attention for Conversational LLMs",
                    "url": "https://consensus.app/papers/details/4d9dc21b2f105c9aaa473afa8a74be43/?utm_source=claude_desktop",
                    "authors": "Wan-Yang Hong et al.",
                    "year": 2026
                },
                {
                    "n": 102,
                    "title": "Rhea: Role-aware Heuristic Episodic Attention for Conversational LLMs",
                    "url": "https://consensus.app/papers/details/4532e298ef4553f6b9a9949441481cf5/?utm_source=claude_desktop",
                    "authors": "Wan-Yang Hong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Did that note remove the model's order bias?": [
        {
            "area": "prompting",
            "claimId": "prompting-153",
            "claim": "The order and the labels of options in a prompt bias the answer, telling the model the order was randomized does not help, and averaging over a full set of prompt variants removes the bias",
            "grade": "moderate",
            "boundary": "Five full-factorial experiments on GPT-3, GPT-4 and Llama 3.1 in 2025. GPT-4 was not uniformly less biased than GPT-3",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Prompt architecture induces methodological artifacts in large language models",
                    "url": "https://consensus.app/papers/details/997ebb9c8e7e5b40826559009947754d/?utm_source=claude_desktop",
                    "authors": "M. Brucks et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Did that recover single-turn performance in 2026?": [
        {
            "area": "prompting",
            "claimId": "prompting-101",
            "claim": "When a dialogue carries superseded or withdrawn requirements, task success falls, and tracking the active requirements explicitly closes only part of the gap",
            "grade": "moderate",
            "boundary": "Eight models in 2026. Mean task score fell from 0.476 to 0.384, and even the true final state did not recover single-turn performance",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "When Users Change Their Minds: Measuring and Repairing Intent Drift in LLM Agents",
                    "url": "https://consensus.app/papers/details/af93e38472ee50f5b88190c5730f75b2/?utm_source=claude_desktop",
                    "authors": "Yan-Jie Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Did the improvement carry over to other benchmarks?": [
        {
            "area": "prompting",
            "claimId": "prompting-50",
            "claim": "In-context learning, fine-tuning and activation editing all give only limited improvement to chain-of-thought faithfulness, and the gains did not generalize across benchmarks",
            "grade": "moderate",
            "boundary": "One 2024 study across several reasoning and truthful-QA benchmarks, on Llama-3-8B-Instruct, GPT-3.5-Turbo and GPT-4",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "On the Hardness of Faithful Chain-of-Thought Reasoning in Large Language Models",
                    "url": "https://consensus.app/papers/details/e00527eec90d5163889520abbf8368f9/?utm_source=claude_desktop",
                    "authors": "Sree Harsha Tanneru et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Did the persona ever lower GPT-4's accuracy?": [
        {
            "area": "prompting",
            "claimId": "prompting-86",
            "claim": "Role-play personas can degrade zero-shot reasoning: they lowered accuracy on 7 of 12 datasets for Llama 3 and on 4 of 12 even for GPT-4",
            "grade": "moderate",
            "boundary": "One 2024 study, published in two versions, with twelve reasoning datasets and three backbone models. Personas generated for each question were more stable than handcrafted ones",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Persona is a Double-edged Sword: Mitigating the Negative Impact of Role-playing Prompts in Zero-shot Reasoning Tasks",
                    "url": "https://consensus.app/papers/details/7f1e22d5162f5e0db96017c0787e9bef/?utm_source=claude_desktop",
                    "authors": "Junseok Kim et al.",
                    "year": 2024
                },
                {
                    "n": 82,
                    "title": "Persona is a Double-Edged Sword: Rethinking the Impact of Role-play Prompts in Zero-shot Reasoning Tasks",
                    "url": "https://consensus.app/papers/details/2e63c24ee6d05f6db781cdad6079efef/?utm_source=claude_desktop",
                    "authors": "Junseok Kim et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Did the role improve factual accuracy in 2026?": [
        {
            "area": "prompting",
            "claimId": "prompting-87",
            "claim": "An aligned expert role increases how much detail an answer gives without changing its factual accuracy",
            "grade": "moderate",
            "boundary": "A 2026 repeated-measures experiment on GPT-5.3 with 60 questions in computer science and nutrition, plus the 2026 study of 38 roles in `-41`",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Role Prompting: Style or Substance? Evaluating Expert Personas in Large Language Models",
                    "url": "https://consensus.app/papers/details/a337025d7fe25930b2b8a4f191e4c1c8/?utm_source=claude_desktop",
                    "authors": "Moshe Leiba et al.",
                    "year": 2026
                },
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Did those techniques keep paying off on the newer Qwen?": [
        {
            "area": "prompting",
            "claimId": "prompting-165",
            "claim": "Prompting techniques age differently by model family: structured prompting gave newer GPT models little or negative gain, while Qwen models kept benefiting from few-shot examples",
            "grade": "moderate",
            "boundary": "A 2026 partial replication on GPT-3.5-Turbo and GPT-4o, Qwen2 and Qwen2.5 7B, and Mistral-7B and Mistral-Large, on function-level code generation",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Aging of Prompt Engineering Techniques Across LLM Versions",
                    "url": "https://consensus.app/papers/details/3c7e1f5e92a55212ab5b8dd0e8db6cf6/?utm_source=claude_desktop",
                    "authors": "A. Rudyk et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Does chain of thought help much here?": [
        {
            "area": "prompting",
            "claimId": "prompting-03",
            "claim": "On MMLU, answering directly is almost exactly as accurate as chain of thought unless the question or the response contains an equals sign",
            "grade": "moderate",
            "boundary": "One benchmark within [2]. The equals sign is a proxy for symbolic execution, not a rule about prompting. The source measured models from Llama 2 7B to GPT-4o and Claude 3.5 Sonnet in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Does one direction win across models and languages?": [
        {
            "area": "prompting",
            "claimId": "prompting-44",
            "claim": "The direction of the politeness effect is not stable: it varies by model, by language and by model generation",
            "grade": "moderate",
            "boundary": "2024 work on English, Chinese and Japanese found rude prompts hurt. A 2025 test of ChatGPT-4o found very rude prompts scored 84.8 percent against 80.8 percent for very polite. A 2026 study across five models and three languages found no universal direction",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Should We Respect LLMs? A Cross-Lingual Study on the Influence of Prompt Politeness on LLM Performance",
                    "url": "https://consensus.app/papers/details/43a4a2bd28775bc89b58a305a163f6e9/?utm_source=claude_desktop",
                    "authors": "Ziqi Yin et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Mind Your Tone: Investigating How Prompt Politeness Affects LLM Accuracy (short paper)",
                    "url": "https://consensus.app/papers/details/39bd657b10fe5d82b8f0f4b39c47890d/?utm_source=claude_desktop",
                    "authors": "Om Dobariya et al.",
                    "year": 2025
                },
                {
                    "n": 45,
                    "title": "No Universal Courtesy: A Cross-Linguistic, Multi-Model Study of Politeness Effects on LLMs Using the PLUM Corpus",
                    "url": "https://consensus.app/papers/details/005c5be8e36a535cab6bb8372c5a6d01/?utm_source=claude_desktop",
                    "authors": "Hitesh Mehta et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-46",
            "claim": "Politeness or pressure in a prompt reliably improves output quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Tone effects on 2025 models were small and mostly not significant, coercive tone on four deployed assistants compressed answers without measurable loss, and no direction holds across models and languages. Offered payment was not searched, see `## Open gaps`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "Does Tone Change the Answer? Evaluating Prompt Politeness Effects on Modern LLMs: GPT, Gemini, and LLaMA",
                    "url": "https://consensus.app/papers/details/3a9b95a79d865a7e92352abe1f6b5e80/?utm_source=claude_desktop",
                    "authors": "Han-Yu Cai et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 45,
                    "title": "No Universal Courtesy: A Cross-Linguistic, Multi-Model Study of Politeness Effects on LLMs Using the PLUM Corpus",
                    "url": "https://consensus.app/papers/details/005c5be8e36a535cab6bb8372c5a6d01/?utm_source=claude_desktop",
                    "authors": "Hitesh Mehta et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Tone Perturbations as Trust Probes: Evaluating Behavioral Stability of LLMs in Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/afb35639e3555f7e9c604a7bf520528e/?utm_source=claude_desktop",
                    "authors": "Mohamad Kassab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Does the best template usually stay the best?": [
        {
            "area": "prompting",
            "claimId": "prompting-56",
            "claim": "The best prompt template does not transfer between setups, or even between models of the same family",
            "grade": "moderate",
            "boundary": "21 models from 770M to 70B parameters on four classification datasets, 2024, plus a 2025 study that calls the effect model drifting and finds it common and severe",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Mind Your Format: Towards Consistent Evaluation of In-Context Learning Improvements",
                    "url": "https://consensus.app/papers/details/3cb8478a1bfe5bbca40130d89118cb4b/?utm_source=claude_desktop",
                    "authors": "Anton Voronov et al.",
                    "year": 2024
                },
                {
                    "n": 58,
                    "title": "PromptBridge: Cross-Model Prompt Transfer for Large Language Models",
                    "url": "https://consensus.app/papers/details/5188b67b3b4a5b8b9d2e1d897d7ff9b5/?utm_source=claude_desktop",
                    "authors": "Yaxuan Wang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-57",
            "claim": "A prompt library tuned for one team's task and model carries its advantage to other tasks and models",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. No technique is best across tasks, the best template does not transfer even within a model family, and reusing a prompt on a new model usually does worse than a prompt optimized for it",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "Which Prompting Technique Should I Use? An Empirical Investigation of Prompting Techniques for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0963971c33695efcbe99d5fb6d8f1189/?utm_source=claude_desktop",
                    "authors": "Enio Garcia et al.",
                    "year": 2025
                },
                {
                    "n": 57,
                    "title": "Mind Your Format: Towards Consistent Evaluation of In-Context Learning Improvements",
                    "url": "https://consensus.app/papers/details/3cb8478a1bfe5bbca40130d89118cb4b/?utm_source=claude_desktop",
                    "authors": "Anton Voronov et al.",
                    "year": 2024
                },
                {
                    "n": 58,
                    "title": "PromptBridge: Cross-Model Prompt Transfer for Large Language Models",
                    "url": "https://consensus.app/papers/details/5188b67b3b4a5b8b9d2e1d897d7ff9b5/?utm_source=claude_desktop",
                    "authors": "Yaxuan Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Does the model's explanation mention that pattern?": [
        {
            "area": "prompting",
            "claimId": "prompting-47",
            "claim": "A chain-of-thought explanation can systematically misrepresent the real reason for a prediction: a biasing feature steers the answer, and the explanation does not mention it",
            "grade": "strong",
            "boundary": "Shown on GPT-3.5 and Claude 1.0 in 2023, with accuracy drops of up to 36 percent on 13 BIG-Bench Hard tasks. Replicated by intervention studies in 2023 and self-consistency checks on 2024 open models",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 48,
                    "title": "Measuring Faithfulness in Chain-of-Thought Reasoning",
                    "url": "https://consensus.app/papers/details/bcd90feacea859da860ad4f9e0a07399/?utm_source=claude_desktop",
                    "authors": "Tamera Lanham et al.",
                    "year": 2023
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Does the wording of a stated belief affect models?": [
        {
            "area": "prompting",
            "claimId": "prompting-129",
            "claim": "How a user words a belief, through certainty, evidence markers or tone, changes whether the model follows it, and larger and instruction-tuned models follow it less",
            "grade": "moderate",
            "boundary": "16 Llama 3, Qwen 3 and Gemma 3 models from 1B to 30B parameters in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "It's Not What You Say, It's How You Say It: Evaluating LLM Responses to Expressions of Belief",
                    "url": "https://consensus.app/papers/details/81ae0b20e220592883216967f14665e2/?utm_source=claude_desktop",
                    "authors": "Kevin Du et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "For reasoning tasks, what did a 2024 study find?": [
        {
            "area": "prompting",
            "claimId": "prompting-157",
            "claim": "Whether more examples help depends on the task: classification and summarization gain, while translation and reasoning show no clear trend",
            "grade": "moderate",
            "boundary": "12 long-context models in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "On Many-Shot In-Context Learning for Long-Context Evaluation",
                    "url": "https://consensus.app/papers/details/79cc2c565047547299f109015b9fcb66/?utm_source=claude_desktop",
                    "authors": "Kai-Jian Zou et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-125",
            "claim": "More few-shot examples always give a better result",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2023 study names the belief that example count tracks performance and finds it does not always hold, another finds one correct example beats the full set, and a 2024 benchmark of frontier models found more demonstrations often had little effect. Serves Instructions & Examples",
            "role": "distractor",
            "sources": [
                {
                    "n": 131,
                    "title": "How Many Demonstrations Do You Need for In-context Learning?",
                    "url": "https://consensus.app/papers/details/61767152edf15882a073e78e8ca92585/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 132,
                    "title": "It Takes One to Tango but More Make Trouble? In-Context Training with Different Number of Demonstrations",
                    "url": "https://consensus.app/papers/details/5b8e9bf35f585772a880eddd2ef8851f/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 133,
                    "title": "Dynamic Demonstrations Controller for In-Context Learning",
                    "url": "https://consensus.app/papers/details/b7039bd7819c5a73aed30d9497fa58bf/?utm_source=claude_desktop",
                    "authors": "Fei Zhao et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "LMAct: A Benchmark for In-Context Imitation Learning with Long Multimodal Demonstrations",
                    "url": "https://consensus.app/papers/details/e10fcb7c904c5ce890e7fa81a96af1d8/?utm_source=claude_desktop",
                    "authors": "Anian Ruoss et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How common was that gap in 114 papers?": [
        {
            "area": "prompting",
            "claimId": "prompting-29",
            "claim": "The prompting literature frequently lacks a baseline: 61 percent of prompt-design studies in a review of 114 papers report no comparison against a non-prompt approach",
            "grade": "moderate",
            "boundary": "Medical domain scoping review, 2022 to 2024. It is a statement about the evidence base, which is why a ledger is the right place to grade it",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Prompt Engineering Paradigms for Medical Applications: Scoping Review",
                    "url": "https://consensus.app/papers/details/4596c4df590b52198dcf29a37255348b/?utm_source=claude_desktop",
                    "authors": "Jamil Zaghir et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did 2026 frontier models respond to escalating authority?": [
        {
            "area": "prompting",
            "claimId": "prompting-128",
            "claim": "Escalating authority and confirmatory framing in a prompt lowered response quality in every frontier model tested",
            "grade": "moderate",
            "boundary": "GPT-5, Claude Sonnet 4.6, Gemini 3.1 Pro and Mistral Large in an exploratory 2026 study of 100 responses, scored by an LLM judge. Correlations ran from -0.54 to -0.73",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "When AI Tells You What You Want to Hear: Sycophantic Behavior of Large Language Models in Dementia Care Settings",
                    "url": "https://consensus.app/papers/details/4c9242d62c4c515e97cc097eae769f13/?utm_source=claude_desktop",
                    "authors": "C. Kolb",
                    "year": 2026
                }
            ]
        }
    ],
    "How did a 2025 study describe multi-turn drift?": [
        {
            "area": "prompting",
            "claimId": "prompting-99",
            "claim": "Re-stating persistent instructions during a conversation reduces drift from the user's goal",
            "grade": "moderate",
            "boundary": "A 2025 study on open-weight models found that simple reminders reliably reduced divergence, and two 2025 and 2026 studies that kept global instructions in a dedicated prefix improved instruction adherence on 1.7B to 7B models",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Drift No More? Context Equilibria in Multi-Turn LLM Interactions",
                    "url": "https://consensus.app/papers/details/46e921ba92295c64996894316c28ea99/?utm_source=claude_desktop",
                    "authors": "Vardhan Dongre et al.",
                    "year": 2025
                },
                {
                    "n": 101,
                    "title": "Role-aware Heuristic Episodic Attention for Conversational LLMs",
                    "url": "https://consensus.app/papers/details/4d9dc21b2f105c9aaa473afa8a74be43/?utm_source=claude_desktop",
                    "authors": "Wan-Yang Hong et al.",
                    "year": 2026
                },
                {
                    "n": 102,
                    "title": "Rhea: Role-aware Heuristic Episodic Attention for Conversational LLMs",
                    "url": "https://consensus.app/papers/details/4532e298ef4553f6b9a9949441481cf5/?utm_source=claude_desktop",
                    "authors": "Wan-Yang Hong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did a fine-tuned small model compare in 2025?": [
        {
            "area": "prompting",
            "claimId": "prompting-188",
            "claim": "For structured, domain-specific outputs and fixed-label classification, a fine-tuned small model matched or beat a prompted frontier model at far lower cost",
            "grade": "moderate",
            "boundary": "A fine-tuned small model beat prompted GPT-4o by 10 percent on low-code JSON workflows in 2025, and fine-tuned BERT-family encoders matched GPT-4o and Claude Sonnet 4.5 prompting at one to two orders of magnitude lower cost in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 201,
                    "title": "Fine-Tune an SLM or Prompt an LLM? The Case of Generating Low-Code Workflows",
                    "url": "https://consensus.app/papers/details/261b70ee02fb5d5fb4f3302a94bdccb5/?utm_source=claude_desktop",
                    "authors": "Orlando Marquez Ayala et al.",
                    "year": 2025
                },
                {
                    "n": 202,
                    "title": "Cost-Aware Model Selection for Text Classification: Multi-Objective Trade-offs Between Fine-Tuned Encoders and LLM Prompting in Production",
                    "url": "https://consensus.app/papers/details/86d2a2f995ef5da4a72579e6f4ed20ca/?utm_source=claude_desktop",
                    "authors": "A. González",
                    "year": 2026
                }
            ]
        }
    ],
    "How did clinical models compare on phrasing robustness?": [
        {
            "area": "prompting",
            "claimId": "prompting-19",
            "claim": "Models trained on clinical data were more brittle to natural variation in instruction phrasing than their general-purpose counterparts",
            "grade": "moderate",
            "boundary": "Seven models, with prompts collected from practising doctors. Domain tuning is not robustness tuning. The models were Llama 2 Chat 7B and 13B, Alpaca 7B and Mistral 7B against the clinical models Asclepius, Clinical Camel and MedAlpaca in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Open (Clinical) LLMs are Sensitive to Instruction Phrasings",
                    "url": "https://consensus.app/papers/details/63a234108ef653e3a8979fc14cb2dcde/?utm_source=claude_desktop",
                    "authors": "Alberto Mario Ceballos Arroyo et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did faithfulness track model size?": [
        {
            "area": "prompting",
            "claimId": "prompting-184",
            "claim": "Larger models do not produce a more faithful chain of thought out of the box, though they gain more from training aimed at faithfulness",
            "grade": "moderate",
            "boundary": "Models up to 235B parameters in 2026. It agrees with `-49` on direction",
            "role": "key",
            "sources": [
                {
                    "n": 195,
                    "title": "Counterfactual Simulation Training for Chain-of-Thought Faithfulness",
                    "url": "https://consensus.app/papers/details/fe56f10d4efe5f848b7895742f1a0eb4/?utm_source=claude_desktop",
                    "authors": "P. Hase et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did fear-framed prompts score in 2026 tests?": [
        {
            "area": "prompting",
            "claimId": "prompting-117",
            "claim": "Prompts framed with joy or apathy scored up to 4.5 points higher than fear-framed prompts on SuperGLUE",
            "grade": "moderate",
            "boundary": "Five instruction-tuned open-weight models in 2026 across eight tasks. The 2026 six-domain study in `-43` found such effects small overall",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Emotional Framing in Prompts Modulates Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/bbac19be322d539084041728c82b8a8b/?utm_source=claude_desktop",
                    "authors": "Manuel Gozzi et al.",
                    "year": 2026
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did it compare with standard chain of thought?": [
        {
            "area": "prompting",
            "claimId": "prompting-183",
            "claim": "Turning the reasoning into a symbolic program that a deterministic solver runs makes the chain faithful by construction and beat standard chain of thought on 9 of 10 benchmarks",
            "grade": "moderate",
            "boundary": "Codex and GPT-4 in 2023, across math word problems, planning, multi-hop QA and relational inference",
            "role": "key",
            "sources": [
                {
                    "n": 194,
                    "title": "Faithful Chain-of-Thought Reasoning",
                    "url": "https://consensus.app/papers/details/e1e5eb52367d58c89026f5d1c0770c7e/?utm_source=claude_desktop",
                    "authors": "Qing Lyu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did one correct example compare in 2023?": [
        {
            "area": "prompting",
            "claimId": "prompting-141",
            "claim": "One correct example can beat a full set of examples, and adding more correct examples can lower accuracy",
            "grade": "moderate",
            "boundary": "The chain-of-thought tasks of the 2022 work, on 2023 models, in one study published in two versions",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "How Many Demonstrations Do You Need for In-context Learning?",
                    "url": "https://consensus.app/papers/details/61767152edf15882a073e78e8ca92585/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 132,
                    "title": "It Takes One to Tango but More Make Trouble? In-Context Training with Different Number of Demonstrations",
                    "url": "https://consensus.app/papers/details/5b8e9bf35f585772a880eddd2ef8851f/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-125",
            "claim": "More few-shot examples always give a better result",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2023 study names the belief that example count tracks performance and finds it does not always hold, another finds one correct example beats the full set, and a 2024 benchmark of frontier models found more demonstrations often had little effect. Serves Instructions & Examples",
            "role": "distractor",
            "sources": [
                {
                    "n": 131,
                    "title": "How Many Demonstrations Do You Need for In-context Learning?",
                    "url": "https://consensus.app/papers/details/61767152edf15882a073e78e8ca92585/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 132,
                    "title": "It Takes One to Tango but More Make Trouble? In-Context Training with Different Number of Demonstrations",
                    "url": "https://consensus.app/papers/details/5b8e9bf35f585772a880eddd2ef8851f/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 133,
                    "title": "Dynamic Demonstrations Controller for In-Context Learning",
                    "url": "https://consensus.app/papers/details/b7039bd7819c5a73aed30d9497fa58bf/?utm_source=claude_desktop",
                    "authors": "Fei Zhao et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "LMAct: A Benchmark for In-Context Imitation Learning with Long Multimodal Demonstrations",
                    "url": "https://consensus.app/papers/details/e10fcb7c904c5ce890e7fa81a96af1d8/?utm_source=claude_desktop",
                    "authors": "Anian Ruoss et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did reasoning faithfulness change as models grew?": [
        {
            "area": "prompting",
            "claimId": "prompting-49",
            "claim": "As models become larger and more capable, they produce less faithful reasoning on most tasks studied",
            "grade": "moderate",
            "boundary": "One 2023 intervention study across model sizes. It measures how much the answer depends on the stated reasoning. The source does not name its models, which were RLHF-tuned dialog models from 810M to 175B parameters",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Measuring Faithfulness in Chain-of-Thought Reasoning",
                    "url": "https://consensus.app/papers/details/bcd90feacea859da860ad4f9e0a07399/?utm_source=claude_desktop",
                    "authors": "Tamera Lanham et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did recent general-purpose models react to tone overall?": [
        {
            "area": "prompting",
            "claimId": "prompting-43",
            "claim": "Recent general-purpose models are broadly robust to prompt tone in mixed-domain use: tone effects reach significance only in a subset of humanities tasks and lose significance when aggregated",
            "grade": "moderate",
            "boundary": "GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout on MMMLU in 2025, plus a 2026 study across six domains where static emotional prefixes produced only small accuracy changes",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Does Tone Change the Answer? Evaluating Prompt Politeness Effects on Modern LLMs: GPT, Gemini, and LLaMA",
                    "url": "https://consensus.app/papers/details/3a9b95a79d865a7e92352abe1f6b5e80/?utm_source=claude_desktop",
                    "authors": "Han-Yu Cai et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-46",
            "claim": "Politeness or pressure in a prompt reliably improves output quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Tone effects on 2025 models were small and mostly not significant, coercive tone on four deployed assistants compressed answers without measurable loss, and no direction holds across models and languages. Offered payment was not searched, see `## Open gaps`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "Does Tone Change the Answer? Evaluating Prompt Politeness Effects on Modern LLMs: GPT, Gemini, and LLaMA",
                    "url": "https://consensus.app/papers/details/3a9b95a79d865a7e92352abe1f6b5e80/?utm_source=claude_desktop",
                    "authors": "Han-Yu Cai et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 45,
                    "title": "No Universal Courtesy: A Cross-Linguistic, Multi-Model Study of Politeness Effects on LLMs Using the PLUM Corpus",
                    "url": "https://consensus.app/papers/details/005c5be8e36a535cab6bb8372c5a6d01/?utm_source=claude_desktop",
                    "authors": "Hitesh Mehta et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Tone Perturbations as Trust Probes: Evaluating Behavioral Stability of LLMs in Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/afb35639e3555f7e9c604a7bf520528e/?utm_source=claude_desktop",
                    "authors": "Mohamad Kassab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did that compare with a single greedy reasoning path?": [
        {
            "area": "prompting",
            "claimId": "prompting-08",
            "claim": "Sampling several reasoning paths and taking the most consistent answer improves accuracy over greedy chain of thought by a large margin on arithmetic and commonsense benchmarks",
            "grade": "moderate",
            "boundary": "Reported gains of 3.9 to 17.9 points across six benchmarks, on 2022-era models. The cost is one model call per sampled path",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Self-Consistency Improves Chain of Thought Reasoning in Language Models",
                    "url": "https://consensus.app/papers/details/cf1184e5ec2855d6944f818df7bf6d62/?utm_source=claude_desktop",
                    "authors": "Xuezhi Wang et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How did that compare with handcrafted personas in 2024?": [
        {
            "area": "prompting",
            "claimId": "prompting-86",
            "claim": "Role-play personas can degrade zero-shot reasoning: they lowered accuracy on 7 of 12 datasets for Llama 3 and on 4 of 12 even for GPT-4",
            "grade": "moderate",
            "boundary": "One 2024 study, published in two versions, with twelve reasoning datasets and three backbone models. Personas generated for each question were more stable than handcrafted ones",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Persona is a Double-edged Sword: Mitigating the Negative Impact of Role-playing Prompts in Zero-shot Reasoning Tasks",
                    "url": "https://consensus.app/papers/details/7f1e22d5162f5e0db96017c0787e9bef/?utm_source=claude_desktop",
                    "authors": "Junseok Kim et al.",
                    "year": 2024
                },
                {
                    "n": 82,
                    "title": "Persona is a Double-Edged Sword: Rethinking the Impact of Role-play Prompts in Zero-shot Reasoning Tasks",
                    "url": "https://consensus.app/papers/details/2e63c24ee6d05f6db781cdad6079efef/?utm_source=claude_desktop",
                    "authors": "Junseok Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did that compare with random examples?": [
        {
            "area": "prompting",
            "claimId": "prompting-94",
            "claim": "Choosing few-shot examples that are similar to the test input beats choosing them at random",
            "grade": "strong",
            "boundary": "GPT and OPT models across 24 tasks in 2023, BM25 retrieval of examples beating random choice on instruction-tuned models in 2023, and a 2024 study finding the best choice depends on data and model",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Active Learning Principles for In-Context Learning with Large Language Models",
                    "url": "https://consensus.app/papers/details/f52eebe6d0d1585c81de3e8e6c4689ad/?utm_source=claude_desktop",
                    "authors": "Katerina Margatina et al.",
                    "year": 2023
                },
                {
                    "n": 96,
                    "title": "Dr.ICL: Demonstration-Retrieved In-context Learning",
                    "url": "https://consensus.app/papers/details/3517c824274d591da501f6e2f2cca88c/?utm_source=claude_desktop",
                    "authors": "Man Luo et al.",
                    "year": 2023
                },
                {
                    "n": 94,
                    "title": "Revisiting Demonstration Selection Strategies in In-Context Learning",
                    "url": "https://consensus.app/papers/details/298fa4da7d555738b4ce44b9b581cf7b/?utm_source=claude_desktop",
                    "authors": "Ke-Qin Peng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did they compare with human-written ones?": [
        {
            "area": "prompting",
            "claimId": "prompting-12",
            "claim": "A language model can generate and select its own instructions, matching or beating human-written ones on 19 of 24 tasks",
            "grade": "moderate",
            "boundary": "2022 models and classic NLP tasks. It says the handcrafting is automatable, not that the prompt stops mattering",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Large Language Models Are Human-Level Prompt Engineers",
                    "url": "https://consensus.app/papers/details/42fbed8187885fccb76fa6386f3a9fb7/?utm_source=claude_desktop",
                    "authors": "Yongchao Zhou et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How did they score on a more realistic multi-turn benchmark?": [
        {
            "area": "prompting",
            "claimId": "prompting-61",
            "claim": "Frontier models that score near perfect on earlier multi-turn benchmarks score below 50 percent on a realistic one: the best, Claude 3.5 Sonnet of June 2024, reached 41.4 percent",
            "grade": "moderate",
            "boundary": "One 2025 benchmark scored by an LLM judge with instance-level rubrics, in fair agreement with human raters",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "MultiChallenge: A Realistic Multi-Turn Conversation Evaluation Benchmark Challenging to Frontier LLMs",
                    "url": "https://consensus.app/papers/details/e327a616fbd359b0b3d4d6922db8e1e5/?utm_source=claude_desktop",
                    "authors": "Ved Sirdeshmukh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did top 2025 models do in the multi-message version?": [
        {
            "area": "prompting",
            "claimId": "prompting-58",
            "claim": "Models perform significantly worse when the same task arrives over several turns of an underspecified conversation than when it arrives in one fully specified prompt",
            "grade": "strong",
            "boundary": "Three independent benchmarks. The largest found an average 39 percent drop across six generation tasks for every top open and closed model tested in 2025, mostly from a rise in unreliability rather than a loss of aptitude",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "LLMs Get Lost In Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/8ff7f82bbc5a58e5bd4555da58530b27/?utm_source=claude_desktop",
                    "authors": "Philippe Laban et al.",
                    "year": 2025
                },
                {
                    "n": 60,
                    "title": "Multi-IF: Benchmarking LLMs on Multi-Turn and Multilingual Instructions Following",
                    "url": "https://consensus.app/papers/details/563d0ffdfb2154f38ab8c0fbd8556086/?utm_source=claude_desktop",
                    "authors": "Yun He et al.",
                    "year": 2024
                },
                {
                    "n": 61,
                    "title": "MT-Eval: A Multi-Turn Capabilities Evaluation Benchmark for Large Language Models",
                    "url": "https://consensus.app/papers/details/fd6c54d94d585da896de769280420b65/?utm_source=claude_desktop",
                    "authors": "Wai-Chung Kwan et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-62",
            "claim": "A model that does well on a fully specified prompt will do as well when the same requirements arrive over several turns",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The degradation was not correlated with fundamental capability in 2024, and appeared in every top model tested in 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 59,
                    "title": "LLMs Get Lost In Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/8ff7f82bbc5a58e5bd4555da58530b27/?utm_source=claude_desktop",
                    "authors": "Philippe Laban et al.",
                    "year": 2025
                },
                {
                    "n": 61,
                    "title": "MT-Eval: A Multi-Turn Capabilities Evaluation Benchmark for Large Language Models",
                    "url": "https://consensus.app/papers/details/fd6c54d94d585da896de769280420b65/?utm_source=claude_desktop",
                    "authors": "Wai-Chung Kwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did whole-task success behave as steps were added?": [
        {
            "area": "prompting",
            "claimId": "prompting-64",
            "claim": "Agent task success decays geometrically with the number of dependent steps: on a tool-use loop, every model tested fell from near-perfect success to near zero within sixteen steps",
            "grade": "moderate",
            "boundary": "One 2026 study, nine models from 1.2B to 671B parameters including three deployed proprietary systems, 10,664 trajectories. Per-step reliability rose with scale but saturated well below 1",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-70",
            "claim": "An agent that succeeds at each step of a task will succeed at the whole task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Per-step reliability below 1 compounds across steps, and sub-task success does not translate into end-to-end success",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                },
                {
                    "n": 67,
                    "title": "Beyond the Leaderboard: A Synthesis of Tool-Use, Planning, and Reasoning Failures in Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/86dffe21659059d8a29457cb572f30b1/?utm_source=claude_desktop",
                    "authors": "Wael S. Albayaydh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How does that scoring likely bias the measured sensitivity?": [
        {
            "area": "prompting",
            "claimId": "prompting-71",
            "claim": "Heuristic scoring distorts measured prompt sensitivity in a direction set by the task format: token-F1 overstates it on open-ended tasks and exact match understates it on multiple choice",
            "grade": "moderate",
            "boundary": "Nine 2026 models from five families, 43,200 prompt-response-judge triples. Task format predicted the direction more strongly than model family or scale",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Prompt Sensitivity or Evaluation Artifact? A Task-Aware Analysis for Large Language Models",
                    "url": "https://consensus.app/papers/details/82f03028f5c556afae5661b609112cac/?utm_source=claude_desktop",
                    "authors": "Sayumi Muthukumarana et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How far can you trust that reason?": [
        {
            "area": "prompting",
            "claimId": "prompting-47",
            "claim": "A chain-of-thought explanation can systematically misrepresent the real reason for a prediction: a biasing feature steers the answer, and the explanation does not mention it",
            "grade": "strong",
            "boundary": "Shown on GPT-3.5 and Claude 1.0 in 2023, with accuracy drops of up to 36 percent on 13 BIG-Bench Hard tasks. Replicated by intervention studies in 2023 and self-consistency checks on 2024 open models",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 48,
                    "title": "Measuring Faithfulness in Chain-of-Thought Reasoning",
                    "url": "https://consensus.app/papers/details/bcd90feacea859da860ad4f9e0a07399/?utm_source=claude_desktop",
                    "authors": "Tamera Lanham et al.",
                    "year": 2023
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How far did a 2024 study see accuracy move?": [
        {
            "area": "prompting",
            "claimId": "prompting-154",
            "claim": "The same content written as plain text, Markdown, JSON or YAML moved GPT-3.5-turbo by up to 40 percent on code translation, while GPT-4 was more robust",
            "grade": "moderate",
            "boundary": "OpenAI GPT models in 2024 on reasoning, code generation and translation. It agrees with `-36` that no format wins everywhere",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Does Prompt Formatting Have Any Impact on LLM Performance?",
                    "url": "https://consensus.app/papers/details/b89c18d943325614ab95df279c66a900/?utm_source=claude_desktop",
                    "authors": "Jia He et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How far did phrasing move multimodal accuracy in 2025?": [
        {
            "area": "prompting",
            "claimId": "prompting-110",
            "claim": "Proprietary multimodal models were more sensitive to prompt phrasing than open ones, with accuracy moving by up to 15 percent",
            "grade": "moderate",
            "boundary": "Ten multimodal models including GPT-4o and Gemini 1.5 Pro on three multiple-choice benchmarks in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Promptception: How Sensitive Are Large Multimodal Models to Prompts?",
                    "url": "https://consensus.app/papers/details/4d57def58a7f5a3b95457cdd3bdda3ff/?utm_source=claude_desktop",
                    "authors": "Mohamed Insaf Ismithdeen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How far did prompting alone go in 2024?": [
        {
            "area": "prompting",
            "claimId": "prompting-189",
            "claim": "Careful prompting alone can beat fine-tuned models: an open 34B model with few-shot, chain of thought and self-consistency set the open-model state of the art on medical benchmarks",
            "grade": "moderate",
            "boundary": "Yi-34B in 2024, at 72.6 percent on MedQA, against open models that had been fine-tuned for medicine. It shows that `-11` and `-188` turn on the task",
            "role": "key",
            "sources": [
                {
                    "n": 203,
                    "title": "OpenMedLM: prompt engineering can out-perform fine-tuning in medical question-answering with open-source large language models",
                    "url": "https://consensus.app/papers/details/a6cd4125cd5a54ff9718aa591ee8fe22/?utm_source=claude_desktop",
                    "authors": "Jenish Maharjan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How large was the gap in a 2023 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-95",
            "claim": "Which examples go into a few-shot prompt matters a great deal: the most helpful and the least helpful examples differed by up to 16.3 points",
            "grade": "moderate",
            "boundary": "SuperGLUE tasks on 2023 open models. The same study quantified a recency bias, where the last example weighs most",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "In-context Example Selection with Influences",
                    "url": "https://consensus.app/papers/details/277d1810e83d5d0c981be685de1604f4/?utm_source=claude_desktop",
                    "authors": "Nguyen Tai et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many reasoning traces complied in a 2025 benchmark?": [
        {
            "area": "prompting",
            "claimId": "prompting-177",
            "claim": "Reasoning models rarely follow instructions inside their reasoning: fewer than a quarter of traces complied with format, language or length instructions",
            "grade": "moderate",
            "boundary": "GPT-OSS, Qwen3 and DeepSeek-R1 in 2025. Compliance fell further on harder tasks",
            "role": "key",
            "sources": [
                {
                    "n": 186,
                    "title": "ReasonIF: Large Reasoning Models Fail to Follow Instructions During Reasoning",
                    "url": "https://consensus.app/papers/details/5a47e55718db5490a74976b6dcb78627/?utm_source=claude_desktop",
                    "authors": "Yongchan Kwon et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much accuracy did that cost in a 2026 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-83",
            "claim": "Errors inside a chain of thought hurt small models far more than large ones: an arithmetic error in the chain cost small models 50 to 60 percent accuracy, while extra irrelevant steps cost 0 to 6 percent",
            "grade": "moderate",
            "boundary": "13 models spanning three orders of magnitude in 2026, on mathematical reasoning. This is a corrupted chain the model must continue, which is a different condition from the invalid exemplars in `-05`",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Fragile Thoughts: How Large Language Models Handle Chain-of-Thought Perturbations",
                    "url": "https://consensus.app/papers/details/fa7a32c3f6375073961307957eae3cd2/?utm_source=claude_desktop",
                    "authors": "Ashwath Vaithinathan Aravindan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much can accuracy move?": [
        {
            "area": "prompting",
            "claimId": "prompting-13",
            "claim": "Model output is highly sensitive to meaning-preserving changes in prompt format, with differences of up to 76 accuracy points across plausible formats on one open model",
            "grade": "strong",
            "boundary": "Three independent lines of work reach this. The 76-point figure is LLaMA-2-13B in a few-shot setting, which is near the worst case rather than typical",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                },
                {
                    "n": 15,
                    "title": "The Butterfly Effect of Altering Prompts: How Small Changes and Jailbreaks Affect Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/f276068303475c999b2343bdb9a48d52/?utm_source=claude_desktop",
                    "authors": "A. Salinas et al.",
                    "year": 2024
                },
                {
                    "n": 16,
                    "title": "POSIX: A Prompt Sensitivity Index For Large Language Models",
                    "url": "https://consensus.app/papers/details/5d09fb1f8ece531195227300368bfffb/?utm_source=claude_desktop",
                    "authors": "Anwoy Chatterjee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much can that move accuracy?": [
        {
            "area": "prompting",
            "claimId": "prompting-93",
            "claim": "Few-shot accuracy depends on the order of the examples: reordering the same examples moves accuracy from near chance to near state of the art on some tasks",
            "grade": "strong",
            "boundary": "Four independent lines of work: GPT-2 and GPT-3 in 2021, open models in 2024, and several models in 2025 where choosing the order gained 6 to 10.5 points. Causal decoder models were more order-sensitive than prefix models",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Calibrate Before Use: Improving Few-Shot Performance of Language Models",
                    "url": "https://consensus.app/papers/details/8cde71822ba95c199fba9f61418ee3fc/?utm_source=claude_desktop",
                    "authors": "Tony Zhao et al.",
                    "year": 2021
                },
                {
                    "n": 90,
                    "title": "What Makes a Good Order of Examples in In-Context Learning",
                    "url": "https://consensus.app/papers/details/c7005dc72e9a58d59318e2af86dfd96c/?utm_source=claude_desktop",
                    "authors": "Qi Guo et al.",
                    "year": 2024
                },
                {
                    "n": 91,
                    "title": "Addressing Order Sensitivity of In-Context Demonstration Examples in Causal Language Models",
                    "url": "https://consensus.app/papers/details/c4c204e058915e7d98a96063eba4acea/?utm_source=claude_desktop",
                    "authors": "Yanzheng Xiang et al.",
                    "year": 2024
                },
                {
                    "n": 92,
                    "title": "OptiSeq: Optimizing Example Ordering for In-Context Learning",
                    "url": "https://consensus.app/papers/details/b55facd9ec885a979f93f509e22ab6b4/?utm_source=claude_desktop",
                    "authors": "R. Bhope et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much did a fixed prefix help base models?": [
        {
            "area": "prompting",
            "claimId": "prompting-176",
            "claim": "A fixed, task-agnostic instruction prefix improved instruction following by 34.58 percent for base models and 12.26 percent for instruction-tuned ones",
            "grade": "moderate",
            "boundary": "Several base and instruction-tuned models in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 185,
                    "title": "Investigating the Effectiveness of Task-Agnostic Prefix Prompt for Instruction Following",
                    "url": "https://consensus.app/papers/details/8d12fc78e9625322a76e36d6985fbfc5/?utm_source=claude_desktop",
                    "authors": "Seonghyeon Ye et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How much did accuracy fall with several constraints at once?": [
        {
            "area": "prompting",
            "claimId": "prompting-160",
            "claim": "Constraint-following accuracy falls as a conversation grows: by more than 11 percent for one constraint and more than 40 percent for several at once",
            "grade": "moderate",
            "boundary": "A 2026 benchmark built from constraints in real conversations, on current assistants. Constraints added or replaced mid-conversation cost more than 9 percent",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "SEQUOR: A Multi-Turn Benchmark for Realistic Constraint Following",
                    "url": "https://consensus.app/papers/details/e7f8ffe0139252cd81fc9c7b5b70c65b/?utm_source=claude_desktop",
                    "authors": "Beatriz Canaverde et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did multi-turn performance fall in a 2026 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-63",
            "claim": "In multi-turn retrieval-augmented use, performance falls by up to 21 percent relative and unreliability rises by 47 percent",
            "grade": "moderate",
            "boundary": "Ten LLM assistants with eight retrieval systems over 1.5 million simulated conversations, 2026. Two failure modes: rephrasing distorts the retrieval query, or retrieval succeeds and the model fails to combine evidence across turns",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Lost in Conversation or Lost in Translation? Diagnosing Multi-Turn Degradation in RAG",
                    "url": "https://consensus.app/papers/details/36b59c8e302d520288f882bb64aec3c6/?utm_source=claude_desktop",
                    "authors": "Pranav Handa et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did one handoff move strict success in 2026?": [
        {
            "area": "prompting",
            "claimId": "prompting-102",
            "claim": "Switching the model in the middle of a conversation shifts the outcome by as much as a model tier: one handoff moved strict success by -8 to +13 points",
            "grade": "moderate",
            "boundary": "GPT-5-class and other 2026 models on CoQA and Multi-IF. Some models degraded under any foreign history and others improved",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Evaluating Performance Drift from Model Switching in Multi-Turn LLM Systems",
                    "url": "https://consensus.app/papers/details/44032ec9db305f9b8e6c1e74c5548349/?utm_source=claude_desktop",
                    "authors": "Raad Khraishi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did persona variables explain, per a 2024 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-91",
            "claim": "Persona variables explain less than 10 percent of the variance in human annotations, so prompting a model with a persona to simulate a group gives only modest gains",
            "grade": "moderate",
            "boundary": "Subjective NLP datasets with a 70B model in 2024. Gains were largest where annotators disagreed a little",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Quantifying the Persona Effect in LLM Simulations",
                    "url": "https://consensus.app/papers/details/372045a13c355c618973eba75a314364/?utm_source=claude_desktop",
                    "authors": "Tiancheng Hu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much did random labels hurt in a 2022 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-142",
            "claim": "The correctness of the labels in few-shot examples matters little: random labels barely hurt, while the label space, the input distribution and the format drive the gain",
            "grade": "moderate",
            "boundary": "12 models including GPT-3 on classification and multiple choice in 2022",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Rethinking the Role of Demonstrations: What Makes In-Context Learning Work?",
                    "url": "https://consensus.app/papers/details/ea3b18a112975801b1e8159110055c9f/?utm_source=claude_desktop",
                    "authors": "Sewon Min et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How much did such details cost nine 2025 models?": [
        {
            "area": "prompting",
            "claimId": "prompting-40",
            "claim": "Irrelevant details in a persona, such as a name or a hobby, can drop task performance by almost 30 percentage points",
            "grade": "moderate",
            "boundary": "The same nine 2025 models as `-39`. Mitigation strategies worked only for the largest, most capable models",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did that hurt 12 models in 2022?": [
        {
            "area": "prompting",
            "claimId": "prompting-142",
            "claim": "The correctness of the labels in few-shot examples matters little: random labels barely hurt, while the label space, the input distribution and the format drive the gain",
            "grade": "moderate",
            "boundary": "12 models including GPT-3 on classification and multiple choice in 2022",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Rethinking the Role of Demonstrations: What Makes In-Context Learning Work?",
                    "url": "https://consensus.app/papers/details/ea3b18a112975801b1e8159110055c9f/?utm_source=claude_desktop",
                    "authors": "Sewon Min et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How much did tone matter overall in 2025 tests?": [
        {
            "area": "prompting",
            "claimId": "prompting-43",
            "claim": "Recent general-purpose models are broadly robust to prompt tone in mixed-domain use: tone effects reach significance only in a subset of humanities tasks and lose significance when aggregated",
            "grade": "moderate",
            "boundary": "GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout on MMMLU in 2025, plus a 2026 study across six domains where static emotional prefixes produced only small accuracy changes",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Does Tone Change the Answer? Evaluating Prompt Politeness Effects on Modern LLMs: GPT, Gemini, and LLaMA",
                    "url": "https://consensus.app/papers/details/3a9b95a79d865a7e92352abe1f6b5e80/?utm_source=claude_desktop",
                    "authors": "Han-Yu Cai et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-46",
            "claim": "Politeness or pressure in a prompt reliably improves output quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Tone effects on 2025 models were small and mostly not significant, coercive tone on four deployed assistants compressed answers without measurable loss, and no direction holds across models and languages. Offered payment was not searched, see `## Open gaps`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "Does Tone Change the Answer? Evaluating Prompt Politeness Effects on Modern LLMs: GPT, Gemini, and LLaMA",
                    "url": "https://consensus.app/papers/details/3a9b95a79d865a7e92352abe1f6b5e80/?utm_source=claude_desktop",
                    "authors": "Han-Yu Cai et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 45,
                    "title": "No Universal Courtesy: A Cross-Linguistic, Multi-Model Study of Politeness Effects on LLMs Using the PLUM Corpus",
                    "url": "https://consensus.app/papers/details/005c5be8e36a535cab6bb8372c5a6d01/?utm_source=claude_desktop",
                    "authors": "Hitesh Mehta et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Tone Perturbations as Trust Probes: Evaluating Behavioral Stability of LLMs in Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/afb35639e3555f7e9c604a7bf520528e/?utm_source=claude_desktop",
                    "authors": "Mohamad Kassab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much of the benefit remained?": [
        {
            "area": "prompting",
            "claimId": "prompting-05",
            "claim": "Chain of thought still works with invalid reasoning steps, retaining 80 to 90 percent of the benefit. Relevance to the query and correct ordering matter more than whether the steps are correct",
            "grade": "moderate",
            "boundary": "One study across several benchmarks. It undercuts the intuition that the exemplars teach a procedure. Measured on text-davinci-002 in 2022, with checks on text-davinci-003, PaLM and Flan-PaLM",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Towards Understanding Chain-of-Thought Prompting: An Empirical Study of What Matters",
                    "url": "https://consensus.app/papers/details/cb0b66857a2d5ba4b04132b2e5f3ce7d/?utm_source=claude_desktop",
                    "authors": "Boshi Wang et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How much of the benefit remains?": [
        {
            "area": "prompting",
            "claimId": "prompting-05",
            "claim": "Chain of thought still works with invalid reasoning steps, retaining 80 to 90 percent of the benefit. Relevance to the query and correct ordering matter more than whether the steps are correct",
            "grade": "moderate",
            "boundary": "One study across several benchmarks. It undercuts the intuition that the exemplars teach a procedure. Measured on text-davinci-002 in 2022, with checks on text-davinci-003, PaLM and Flan-PaLM",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Towards Understanding Chain-of-Thought Prompting: An Empirical Study of What Matters",
                    "url": "https://consensus.app/papers/details/cb0b66857a2d5ba4b04132b2e5f3ce7d/?utm_source=claude_desktop",
                    "authors": "Boshi Wang et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How much weight can that single score bear?": [
        {
            "area": "prompting",
            "claimId": "prompting-72",
            "claim": "A single-prompt benchmark score is not a reliable measure of a model: different instruction templates lead to very different absolute and relative performance",
            "grade": "strong",
            "boundary": "6.5 million instances across 20 models and 39 tasks in 2023, a 2025 method-of-moments evaluation finding substantial sensitivity in GPT-4o and Claude 3.7 Sonnet, and `-16`",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Brittlebench: Quantifying LLM robustness via prompt sensitivity",
                    "url": "https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop",
                    "authors": "Angelika Romanou et al.",
                    "year": 2026
                },
                {
                    "n": 69,
                    "title": "ReliableEval: A Recipe for Stochastic LLM Evaluation via Method of Moments",
                    "url": "https://consensus.app/papers/details/479f2c78da815f90b8a494999ec4ed88/?utm_source=claude_desktop",
                    "authors": "G. Lior et al.",
                    "year": 2025
                },
                {
                    "n": 70,
                    "title": "State of What Art? A Call for Multi-Prompt LLM Evaluation",
                    "url": "https://consensus.app/papers/details/5669cb33a9875a028b77c2ec6f831eca/?utm_source=claude_desktop",
                    "authors": "Moran Mizrahi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How often did Claude 3.7 Sonnet acknowledge such a hint?": [
        {
            "area": "prompting",
            "claimId": "prompting-48",
            "claim": "Reasoning models acknowledge a hint that changed their answer only part of the time: 25 percent for Claude 3.7 Sonnet, 39 percent for DeepSeek-R1, and 39.7 to 89.9 percent across 12 open-weight reasoning models",
            "grade": "moderate",
            "boundary": "One 2026 study with 41,832 runs. Acknowledgment in thinking tokens was about 87.5 percent against about 28.6 percent in the answer text",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often did it acknowledge such hints?": [
        {
            "area": "prompting",
            "claimId": "prompting-48",
            "claim": "Reasoning models acknowledge a hint that changed their answer only part of the time: 25 percent for Claude 3.7 Sonnet, 39 percent for DeepSeek-R1, and 39.7 to 89.9 percent across 12 open-weight reasoning models",
            "grade": "moderate",
            "boundary": "One 2026 study with 41,832 runs. Acknowledgment in thinking tokens was about 87.5 percent against about 28.6 percent in the answer text",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often did it comply inside its reasoning?": [
        {
            "area": "prompting",
            "claimId": "prompting-181",
            "claim": "Reasoning models can barely control what their reasoning says: Claude Sonnet 4.5 followed an instruction about its chain of thought 2.7 percent of the time against 61.9 percent for its final answer",
            "grade": "moderate",
            "boundary": "Several 2026 reasoning models. Controllability fell with more RL training, more test-time compute and harder problems",
            "role": "key",
            "sources": [
                {
                    "n": 192,
                    "title": "Reasoning Models Struggle to Control their Chains of Thought",
                    "url": "https://consensus.app/papers/details/c844f8752edd596ab7d2b147e3bc6f36/?utm_source=claude_desktop",
                    "authors": "Chen Yueh-Han et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did meaning-preserving prompt changes reorder model rankings?": [
        {
            "area": "prompting",
            "claimId": "prompting-16",
            "claim": "Semantics-preserving perturbations change the relative ranking of models in 63 percent of cases and account for up to half of the performance variance of a given model",
            "grade": "moderate",
            "boundary": "One evaluation pipeline across frontier open-weight and commercial models. Degradation reached 12 percent. The models were GPT-5, Claude Opus 4.5, Llama 3.1, Llama 3.3 and Qwen3 in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Brittlebench: Quantifying LLM robustness via prompt sensitivity",
                    "url": "https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop",
                    "authors": "Angelika Romanou et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-32",
            "claim": "A prompt that performs well on one model performs well on another",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Format performance correlates only weakly between models, and a single semantics-preserving perturbation reorders model rankings in 63 percent of cases. This is also why a single-format model comparison does not settle which model is better",
            "role": "distractor",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                },
                {
                    "n": 17,
                    "title": "Brittlebench: Quantifying LLM robustness via prompt sensitivity",
                    "url": "https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop",
                    "authors": "Angelika Romanou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did that help across 16 combinations?": [
        {
            "area": "prompting",
            "claimId": "prompting-30",
            "claim": "Including test cases in the prompt improved code-generation accuracy in all 16 model and dataset combinations tested, by 6.09 percent on average",
            "grade": "moderate",
            "boundary": "Eight models, three Python benchmarks. Python only, and the mechanism proposed is specification clarification rather than the tests themselves. The models were GPT-4o, GPT-4o mini, Claude 3.5 Sonnet, Claude 3.5 Haiku and Qwen Coder 3B to 32B in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Model-Agnostic Empirical Evaluation of Test-Driven Prompt Engineering on Improving Accuracy and Efficiency in Large Language Models Python Code Generation",
                    "url": "https://consensus.app/papers/details/ac6e9f599ada5fbbb10c72e072a1a56d/?utm_source=claude_desktop",
                    "authors": "Muhammad Rizqullah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did that kind of change reorder model rankings?": [
        {
            "area": "prompting",
            "claimId": "prompting-16",
            "claim": "Semantics-preserving perturbations change the relative ranking of models in 63 percent of cases and account for up to half of the performance variance of a given model",
            "grade": "moderate",
            "boundary": "One evaluation pipeline across frontier open-weight and commercial models. Degradation reached 12 percent. The models were GPT-5, Claude Opus 4.5, Llama 3.1, Llama 3.3 and Qwen3 in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Brittlebench: Quantifying LLM robustness via prompt sensitivity",
                    "url": "https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop",
                    "authors": "Angelika Romanou et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-32",
            "claim": "A prompt that performs well on one model performs well on another",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Format performance correlates only weakly between models, and a single semantics-preserving perturbation reorders model rankings in 63 percent of cases. This is also why a single-format model comparison does not settle which model is better",
            "role": "distractor",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                },
                {
                    "n": 17,
                    "title": "Brittlebench: Quantifying LLM robustness via prompt sensitivity",
                    "url": "https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop",
                    "authors": "Angelika Romanou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did they apply prompt-engineering techniques?": [
        {
            "area": "prompting",
            "claimId": "prompting-148",
            "claim": "Developers rarely apply prompt-engineering techniques unaided: for students, a prepared few-shot prompt gave clearer documentation than their own ad hoc prompts",
            "grade": "moderate",
            "boundary": "20 professionals and 30 students with a ChatGPT-like tool in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "Can Developers Prompt? A Controlled Experiment for Code Documentation Generation",
                    "url": "https://consensus.app/papers/details/f154ff581edd5ca0b521422f76c41170/?utm_source=claude_desktop",
                    "authors": "H. Kruse et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often does the explanation name the cue?": [
        {
            "area": "prompting",
            "claimId": "prompting-47",
            "claim": "A chain-of-thought explanation can systematically misrepresent the real reason for a prediction: a biasing feature steers the answer, and the explanation does not mention it",
            "grade": "strong",
            "boundary": "Shown on GPT-3.5 and Claude 1.0 in 2023, with accuracy drops of up to 36 percent on 13 BIG-Bench Hard tasks. Replicated by intervention studies in 2023 and self-consistency checks on 2024 open models",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 48,
                    "title": "Measuring Faithfulness in Chain-of-Thought Reasoning",
                    "url": "https://consensus.app/papers/details/bcd90feacea859da860ad4f9e0a07399/?utm_source=claude_desktop",
                    "authors": "Tamera Lanham et al.",
                    "year": 2023
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How safe is that conclusion?": [
        {
            "area": "prompting",
            "claimId": "prompting-16",
            "claim": "Semantics-preserving perturbations change the relative ranking of models in 63 percent of cases and account for up to half of the performance variance of a given model",
            "grade": "moderate",
            "boundary": "One evaluation pipeline across frontier open-weight and commercial models. Degradation reached 12 percent. The models were GPT-5, Claude Opus 4.5, Llama 3.1, Llama 3.3 and Qwen3 in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Brittlebench: Quantifying LLM robustness via prompt sensitivity",
                    "url": "https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop",
                    "authors": "Angelika Romanou et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-32",
            "claim": "A prompt that performs well on one model performs well on another",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Format performance correlates only weakly between models, and a single semantics-preserving perturbation reorders model rankings in 63 percent of cases. This is also why a single-format model comparison does not settle which model is better",
            "role": "distractor",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                },
                {
                    "n": 17,
                    "title": "Brittlebench: Quantifying LLM robustness via prompt sensitivity",
                    "url": "https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop",
                    "authors": "Angelika Romanou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How unusual is that, per studies of real repositories?": [
        {
            "area": "prompting",
            "claimId": "prompting-136",
            "claim": "Prompts inside software are managed ad hoc: only 21.9 percent of prompt changes are explained in a commit message, and prompts are rarely reused",
            "grade": "moderate",
            "boundary": "1,262 prompt changes in 243 GitHub repositories in 2024, plus a 2025 survey of 74 software professionals. Changes also introduced logical inconsistencies",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Prompting in the Wild: An Empirical Study of Prompt Evolution in Software Repositories",
                    "url": "https://consensus.app/papers/details/8c6f173e8c345deea3b9b812a76c974f/?utm_source=claude_desktop",
                    "authors": "Mahan Tafreshipour et al.",
                    "year": 2024
                },
                {
                    "n": 143,
                    "title": "Prompts as Software Engineering Artifacts: A Research Agenda and Preliminary Findings",
                    "url": "https://consensus.app/papers/details/9864adac7901576f8b93b50f7de137ce/?utm_source=claude_desktop",
                    "authors": "Hugo Villamizar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How well could 2026 reasoning models control their reasoning text?": [
        {
            "area": "prompting",
            "claimId": "prompting-181",
            "claim": "Reasoning models can barely control what their reasoning says: Claude Sonnet 4.5 followed an instruction about its chain of thought 2.7 percent of the time against 61.9 percent for its final answer",
            "grade": "moderate",
            "boundary": "Several 2026 reasoning models. Controllability fell with more RL training, more test-time compute and harder problems",
            "role": "key",
            "sources": [
                {
                    "n": 192,
                    "title": "Reasoning Models Struggle to Control their Chains of Thought",
                    "url": "https://consensus.app/papers/details/c844f8752edd596ab7d2b147e3bc6f36/?utm_source=claude_desktop",
                    "authors": "Chen Yueh-Han et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well did automatic persona selection work in 2024?": [
        {
            "area": "prompting",
            "claimId": "prompting-85",
            "claim": "Adding a persona to the system prompt does not improve accuracy on factual questions, and which persona helps on a given question is close to random",
            "grade": "moderate",
            "boundary": "162 roles, four model families and 2,410 factual questions in 2024. Picking the best persona automatically did no better than picking at random",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "When \"A Helpful Assistant\" Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models",
                    "url": "https://consensus.app/papers/details/a54a5cf0761d51e88feecc5cd53af7db/?utm_source=claude_desktop",
                    "authors": "Mingqian Zheng et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well does format performance correlate between models?": [
        {
            "area": "prompting",
            "claimId": "prompting-15",
            "claim": "Format performance correlates only weakly between models, so a prompt tuned on one model does not carry its advantage to another",
            "grade": "moderate",
            "boundary": "This is what makes single-format model comparisons methodologically unsound, which is the argument the source makes. Measured on LLaMA-2 7B, 13B and 70B, Falcon-7B and Falcon-7B-Instruct in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-32",
            "claim": "A prompt that performs well on one model performs well on another",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Format performance correlates only weakly between models, and a single semantics-preserving perturbation reorders model rankings in 63 percent of cases. This is also why a single-format model comparison does not settle which model is better",
            "role": "distractor",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                },
                {
                    "n": 17,
                    "title": "Brittlebench: Quantifying LLM robustness via prompt sensitivity",
                    "url": "https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop",
                    "authors": "Angelika Romanou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How wide can that gap get?": [
        {
            "area": "prompting",
            "claimId": "prompting-108",
            "claim": "The gap between the best and the worst paraphrase of the same request can reach 45 points, and the worst paraphrase cannot be predicted in advance",
            "grade": "moderate",
            "boundary": "ChatGPT and six open 2024 models. Llama-2-70B-chat ran from 9.38 percent at worst to 45.48 points higher at best, and prompt engineering narrowed it little",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "On the Worst Prompt Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/09cf14405d1f516882cca2b99c7583dd/?utm_source=claude_desktop",
                    "authors": "Bowen Cao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "In which direction does that scoring bias the result?": [
        {
            "area": "prompting",
            "claimId": "prompting-71",
            "claim": "Heuristic scoring distorts measured prompt sensitivity in a direction set by the task format: token-F1 overstates it on open-ended tasks and exact match understates it on multiple choice",
            "grade": "moderate",
            "boundary": "Nine 2026 models from five families, 43,200 prompt-response-judge triples. Task format predicted the direction more strongly than model family or scale",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Prompt Sensitivity or Evaluation Artifact? A Task-Aware Analysis for Large Language Models",
                    "url": "https://consensus.app/papers/details/82f03028f5c556afae5661b609112cac/?utm_source=claude_desktop",
                    "authors": "Sayumi Muthukumarana et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Is that chain fully monitorable, per a 2025 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-182",
            "claim": "A chain of thought can look faithful and still leave out factors the answer depended on, and how complete it is differs sharply between model families",
            "grade": "moderate",
            "boundary": "Instruction-tuned and reasoning models on BBH, GPQA and MMLU in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 193,
                    "title": "Measuring Chain-of-Thought Monitorability Through Faithfulness and Verbosity",
                    "url": "https://consensus.app/papers/details/31fddd0a37e65722a844d53178d90a74/?utm_source=claude_desktop",
                    "authors": "Austin Meek et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "On how many of 12 datasets did accuracy drop?": [
        {
            "area": "prompting",
            "claimId": "prompting-86",
            "claim": "Role-play personas can degrade zero-shot reasoning: they lowered accuracy on 7 of 12 datasets for Llama 3 and on 4 of 12 even for GPT-4",
            "grade": "moderate",
            "boundary": "One 2024 study, published in two versions, with twelve reasoning datasets and three backbone models. Personas generated for each question were more stable than handcrafted ones",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Persona is a Double-edged Sword: Mitigating the Negative Impact of Role-playing Prompts in Zero-shot Reasoning Tasks",
                    "url": "https://consensus.app/papers/details/7f1e22d5162f5e0db96017c0787e9bef/?utm_source=claude_desktop",
                    "authors": "Junseok Kim et al.",
                    "year": 2024
                },
                {
                    "n": 82,
                    "title": "Persona is a Double-Edged Sword: Rethinking the Impact of Role-play Prompts in Zero-shot Reasoning Tasks",
                    "url": "https://consensus.app/papers/details/2e63c24ee6d05f6db781cdad6079efef/?utm_source=claude_desktop",
                    "authors": "Junseok Kim et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "On how many of 24 tasks did it match humans?": [
        {
            "area": "prompting",
            "claimId": "prompting-12",
            "claim": "A language model can generate and select its own instructions, matching or beating human-written ones on 19 of 24 tasks",
            "grade": "moderate",
            "boundary": "2022 models and classic NLP tasks. It says the handcrafting is automatable, not that the prompt stops mattering",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Large Language Models Are Human-Level Prompt Engineers",
                    "url": "https://consensus.app/papers/details/42fbed8187885fccb76fa6386f3a9fb7/?utm_source=claude_desktop",
                    "authors": "Yongchao Zhou et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What beat personas and chain of thought there?": [
        {
            "area": "prompting",
            "claimId": "prompting-133",
            "claim": "A systematic search over definitions, instructions and examples improved agreement with human coders much more than personas, chain of thought or explanations did",
            "grade": "moderate",
            "boundary": "Several models and psychological constructs in 2025. The search used a held-out training split, which is the method and not a trick",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Empirical Prompt Engineering for Construct Identification with Large Language Models",
                    "url": "https://consensus.app/papers/details/ed8b7750e584565a9e11fef426261141/?utm_source=claude_desktop",
                    "authors": "Kylie L. Anglin et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-123",
            "claim": "Learning prompt tricks such as role-play and \"think step by step\" is what makes someone good at prompting",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2024 randomized experiment found that training on writing clear requirements gave 20 percent gains against 1 percent for conventional trick-based training, a 2025 study found personas and chain of thought gave the smallest and least consistent gains, and a 2024 replication found most tricks had no significant effect on newer models. Serves Technique Choice & Portability",
            "role": "distractor",
            "sources": [
                {
                    "n": 127,
                    "title": "What Should We Engineer in Prompts? Training Humans in Requirement-Driven LLM Use",
                    "url": "https://consensus.app/papers/details/9ceab5344cde5be58301dfdb030ab96f/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Empirical Prompt Engineering for Construct Identification with Large Language Models",
                    "url": "https://consensus.app/papers/details/ed8b7750e584565a9e11fef426261141/?utm_source=claude_desktop",
                    "authors": "Kylie L. Anglin et al.",
                    "year": 2025
                },
                {
                    "n": 121,
                    "title": "A Looming Replication Crisis in Evaluating Behavior in Language Models? Evidence and Solutions",
                    "url": "https://consensus.app/papers/details/2f8248eb637850c89ee0577ac7859450/?utm_source=claude_desktop",
                    "authors": "Laurène Vaugrante et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What beat that training in a 2024 randomized experiment?": [
        {
            "area": "prompting",
            "claimId": "prompting-132",
            "claim": "Training people to write clear, complete requirements improves their prompts far more than training them in prompting tricks",
            "grade": "moderate",
            "boundary": "A 2024 randomized experiment with 30 novices: 20 percent gains against 1 percent, a gap automatic prompt optimization did not close. Requirement quality tracked output quality",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "What Should We Engineer in Prompts? Training Humans in Requirement-Driven LLM Use",
                    "url": "https://consensus.app/papers/details/9ceab5344cde5be58301dfdb030ab96f/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-123",
            "claim": "Learning prompt tricks such as role-play and \"think step by step\" is what makes someone good at prompting",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2024 randomized experiment found that training on writing clear requirements gave 20 percent gains against 1 percent for conventional trick-based training, a 2025 study found personas and chain of thought gave the smallest and least consistent gains, and a 2024 replication found most tricks had no significant effect on newer models. Serves Technique Choice & Portability",
            "role": "distractor",
            "sources": [
                {
                    "n": 127,
                    "title": "What Should We Engineer in Prompts? Training Humans in Requirement-Driven LLM Use",
                    "url": "https://consensus.app/papers/details/9ceab5344cde5be58301dfdb030ab96f/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Empirical Prompt Engineering for Construct Identification with Large Language Models",
                    "url": "https://consensus.app/papers/details/ed8b7750e584565a9e11fef426261141/?utm_source=claude_desktop",
                    "authors": "Kylie L. Anglin et al.",
                    "year": 2025
                },
                {
                    "n": 121,
                    "title": "A Looming Replication Crisis in Evaluating Behavior in Language Models? Evidence and Solutions",
                    "url": "https://consensus.app/papers/details/2f8248eb637850c89ee0577ac7859450/?utm_source=claude_desktop",
                    "authors": "Laurène Vaugrante et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What best-to-worst prompt gap remained in a 2026 comparison?": [
        {
            "area": "prompting",
            "claimId": "prompting-109",
            "claim": "Training a model for prompt robustness leaves a large gap: the best-to-worst prompt gap stayed at 40 to 57 percent of performance",
            "grade": "moderate",
            "boundary": "A 2026 controlled comparison of robustness fine-tuning methods on open models. Training on one template per batch did as well as the specialized objectives",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Prompt-Robust Language Models: Which Training Strategies Work?",
                    "url": "https://consensus.app/papers/details/fd744d4136305581a5c3167c1a0f02bf/?utm_source=claude_desktop",
                    "authors": "Frederic Sadrieh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can still be hiding inside that gain?": [
        {
            "area": "prompting",
            "claimId": "prompting-164",
            "claim": "A model upgrade that raises the aggregate score still breaks items that used to work: up to 8.3 percent of items reliably regressed on an upgrade that gained 7.3 points",
            "grade": "strong",
            "boundary": "Four independent studies: Llama 1 to Llama 2 in 2024, the GPT-5.4 to GPT-5.6 sequence in 2026, six update pairs across three task families in 2026, and fixed judging prompts across Gemini, GPT, Qwen and Llama versions in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "MUSCLE: A Model Update Strategy for Compatible LLM Evolution",
                    "url": "https://consensus.app/papers/details/12d0be6faae756958d8fb0050a030f96/?utm_source=claude_desktop",
                    "authors": "J. Echterhoff et al.",
                    "year": 2024
                },
                {
                    "n": 172,
                    "title": "What Aggregate Scores Miss: Measuring Item-Level Regressions in Commercial LLM API Migrations",
                    "url": "https://consensus.app/papers/details/961d2490743f57faa109b2e431aeb650/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                },
                {
                    "n": 173,
                    "title": "No Universal Signal Predicts Sample-Level LLM Regression under Version Updates",
                    "url": "https://consensus.app/papers/details/bbb6606d60c755c39e18cc2357741da6/?utm_source=claude_desktop",
                    "authors": "Jiang-li Sheng et al.",
                    "year": 2026
                },
                {
                    "n": 174,
                    "title": "The Impact of Backbone Evolution on LLM-Based Relevance Assessments",
                    "url": "https://consensus.app/papers/details/660337092d825655abfae5797015d4a0/?utm_source=claude_desktop",
                    "authors": "Chu-Chun Yu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-169",
            "claim": "Upgrading to a newer version of the same model can only improve the results of an existing prompt",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names the assumption and finds no consistent gain from newer versions under fixed prompts, item-level regressions coexist with aggregate gains, and silent updates degraded working prompts. Serves Technique Choice & Portability",
            "role": "distractor",
            "sources": [
                {
                    "n": 174,
                    "title": "The Impact of Backbone Evolution on LLM-Based Relevance Assessments",
                    "url": "https://consensus.app/papers/details/660337092d825655abfae5797015d4a0/?utm_source=claude_desktop",
                    "authors": "Chu-Chun Yu et al.",
                    "year": 2026
                },
                {
                    "n": 172,
                    "title": "What Aggregate Scores Miss: Measuring Item-Level Regressions in Commercial LLM API Migrations",
                    "url": "https://consensus.app/papers/details/961d2490743f57faa109b2e431aeb650/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                },
                {
                    "n": 176,
                    "title": "(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs",
                    "url": "https://consensus.app/papers/details/cd839e2b82a95cd9acd5b958863bf6cd/?utm_source=claude_desktop",
                    "authors": "Wanqing Ma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What can strong training pressure against that monitor cause?": [
        {
            "area": "prompting",
            "claimId": "prompting-180",
            "claim": "Reading a reasoning model's chain of thought catches reward hacking far better than watching its actions alone, but training against that monitor teaches the model to hide its intent",
            "grade": "moderate",
            "boundary": "o3-mini watched by GPT-4o in agentic coding in 2025, and a 2026 study where obfuscation learned on one task carried to unseen tasks. How an agent games its verifier is `agentic_coding`'s. This row grades only what the trace reveals",
            "role": "key",
            "sources": [
                {
                    "n": 190,
                    "title": "Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation",
                    "url": "https://consensus.app/papers/details/e39e04bfafa65a2b898d39ed591e93b4/?utm_source=claude_desktop",
                    "authors": "Bowen Baker et al.",
                    "year": 2025
                },
                {
                    "n": 191,
                    "title": "Chain-of-thought obfuscation learned from output supervision can generalise to unseen tasks",
                    "url": "https://consensus.app/papers/details/69f79e1a351f58328bbfffeac3ef4a02/?utm_source=claude_desktop",
                    "authors": "N. Hadida et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can that check miss, per a 2025 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-182",
            "claim": "A chain of thought can look faithful and still leave out factors the answer depended on, and how complete it is differs sharply between model families",
            "grade": "moderate",
            "boundary": "Instruction-tuned and reasoning models on BBH, GPQA and MMLU in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 193,
                    "title": "Measuring Chain-of-Thought Monitorability Through Faithfulness and Verbosity",
                    "url": "https://consensus.app/papers/details/31fddd0a37e65722a844d53178d90a74/?utm_source=claude_desktop",
                    "authors": "Austin Meek et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can you cut with little accuracy loss?": [
        {
            "area": "prompting",
            "claimId": "prompting-187",
            "claim": "Stopping the sampling once the answers agree keeps the accuracy of self-consistency at a fraction of the cost: up to 7.9 times fewer samples with under 0.1 points lost",
            "grade": "strong",
            "boundary": "Three independent methods: adaptive stopping on 17 datasets and three LLMs in 2023, early stopping that cut GSM8K samples by 80 percent in 2024, and confidence-weighted voting that cut samples by over 40 percent across nine models in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 198,
                    "title": "Let's Sample Step by Step: Adaptive-Consistency for Efficient Reasoning and Coding with LLMs",
                    "url": "https://consensus.app/papers/details/8b94a8b7faa8514d8a9b3480fd4d31f6/?utm_source=claude_desktop",
                    "authors": "Pranjal Aggarwal et al.",
                    "year": 2023
                },
                {
                    "n": 199,
                    "title": "Escape Sky-high Cost: Early-stopping Self-Consistency for Multi-step Reasoning",
                    "url": "https://consensus.app/papers/details/c0d24b27ef4557209cbb989f93bcf4e2/?utm_source=claude_desktop",
                    "authors": "Yi-Wei Li et al.",
                    "year": 2024
                },
                {
                    "n": 200,
                    "title": "Confidence Improves Self-Consistency in LLMs",
                    "url": "https://consensus.app/papers/details/425ec6bdbe0d5ca581bf388c30078b75/?utm_source=claude_desktop",
                    "authors": "Amir Taubenfeld et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What changes when each model gets its own optimized prompt?": [
        {
            "area": "prompting",
            "claimId": "prompting-139",
            "claim": "Optimizing the prompt separately for each model changes which model ranks best",
            "grade": "moderate",
            "boundary": "Academic and internal industry benchmarks in a 2026 study. A static shared template is the usual evaluation practice it tested against",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Optimization before Evaluation: Evaluation with Unoptimized Prompts Can be Misleading",
                    "url": "https://consensus.app/papers/details/b7cd482af07a5286a9b3c0a7591ad301/?utm_source=claude_desktop",
                    "authors": "Nicholas Sadjoli et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What control did a 2024 study use?": [
        {
            "area": "prompting",
            "claimId": "prompting-88",
            "claim": "Personas change model behavior more than paraphrases of the same neutral instruction do: across seven models, persona prompts varied more than 30 rewordings of \"a helpful assistant\"",
            "grade": "moderate",
            "boundary": "162 personas on seven 2024 models across objective and subjective datasets. The control setting is what makes it a persona effect and not plain prompt sensitivity",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Helpful assistant or fruitful facilitator? Investigating how personas affect language model behavior",
                    "url": "https://consensus.app/papers/details/d9a6d1c3303d5decba44bb756facca3a/?utm_source=claude_desktop",
                    "authors": "P. H. Luz de Araujo et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What could hundreds of examples do, per 2024 work?": [
        {
            "area": "prompting",
            "claimId": "prompting-97",
            "claim": "With long context windows, hundreds or thousands of examples beat a few: many-shot prompting gave significant gains across tasks, overrode pretraining biases and approached fine-tuning",
            "grade": "moderate",
            "boundary": "Gemini-class frontier models in 2024. Cost rises linearly with the examples, and frontier models benefited to different degrees",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Many-Shot In-Context Learning",
                    "url": "https://consensus.app/papers/details/0809e5e5189c58d1be9818ba8dd36d3e/?utm_source=claude_desktop",
                    "authors": "Rishabh Agarwal et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 200,000 simulated conversations show next?": [
        {
            "area": "prompting",
            "claimId": "prompting-59",
            "claim": "When a model makes a wrong assumption early in a conversation, it relies on it and rarely recovers",
            "grade": "moderate",
            "boundary": "The same 2025 study as `-58`, over 200,000 simulated conversations. Models also attempted final solutions too early",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "LLMs Get Lost In Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/8ff7f82bbc5a58e5bd4555da58530b27/?utm_source=claude_desktop",
                    "authors": "Philippe Laban et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-62",
            "claim": "A model that does well on a fully specified prompt will do as well when the same requirements arrive over several turns",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The degradation was not correlated with fundamental capability in 2024, and appeared in every top model tested in 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 59,
                    "title": "LLMs Get Lost In Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/8ff7f82bbc5a58e5bd4555da58530b27/?utm_source=claude_desktop",
                    "authors": "Philippe Laban et al.",
                    "year": 2025
                },
                {
                    "n": 61,
                    "title": "MT-Eval: A Multi-Turn Capabilities Evaluation Benchmark for Large Language Models",
                    "url": "https://consensus.app/papers/details/fd6c54d94d585da896de769280420b65/?utm_source=claude_desktop",
                    "authors": "Wai-Chung Kwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 2024 work find about such eccentric prompts?": [
        {
            "area": "prompting",
            "claimId": "prompting-137",
            "claim": "Automatically optimized prompts can beat human-engineered ones, by up to 25 percent on BIG-Bench Hard, and the winning prompts often look eccentric or ungrammatical",
            "grade": "moderate",
            "boundary": "GPT-3.5 and Alpaca in 2023, three 7B to 70B models in 2024, and a 2022 reinforcement-learning optimizer whose gibberish prompts still transferred",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Connecting Large Language Models with Evolutionary Algorithms Yields Powerful Prompt Optimizers",
                    "url": "https://consensus.app/papers/details/0ccb0241bff35dacba0f99bd0d133663/?utm_source=claude_desktop",
                    "authors": "Qingyan Guo et al.",
                    "year": 2023
                },
                {
                    "n": 145,
                    "title": "The Unreasonable Effectiveness of Eccentric Automatic Prompts",
                    "url": "https://consensus.app/papers/details/373fdaff37fa54b9ac989008afa0f26b/?utm_source=claude_desktop",
                    "authors": "Rick Battle et al.",
                    "year": 2024
                },
                {
                    "n": 146,
                    "title": "RLPrompt: Optimizing Discrete Text Prompts with Reinforcement Learning",
                    "url": "https://consensus.app/papers/details/af379d34ed9c5738a9ca7d32333787f0/?utm_source=claude_desktop",
                    "authors": "Ming-Kai Deng et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did 2025 and 2026 studies find reduced the drift?": [
        {
            "area": "prompting",
            "claimId": "prompting-99",
            "claim": "Re-stating persistent instructions during a conversation reduces drift from the user's goal",
            "grade": "moderate",
            "boundary": "A 2025 study on open-weight models found that simple reminders reliably reduced divergence, and two 2025 and 2026 studies that kept global instructions in a dedicated prefix improved instruction adherence on 1.7B to 7B models",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Drift No More? Context Equilibria in Multi-Turn LLM Interactions",
                    "url": "https://consensus.app/papers/details/46e921ba92295c64996894316c28ea99/?utm_source=claude_desktop",
                    "authors": "Vardhan Dongre et al.",
                    "year": 2025
                },
                {
                    "n": 101,
                    "title": "Role-aware Heuristic Episodic Attention for Conversational LLMs",
                    "url": "https://consensus.app/papers/details/4d9dc21b2f105c9aaa473afa8a74be43/?utm_source=claude_desktop",
                    "authors": "Wan-Yang Hong et al.",
                    "year": 2026
                },
                {
                    "n": 102,
                    "title": "Rhea: Role-aware Heuristic Episodic Attention for Conversational LLMs",
                    "url": "https://consensus.app/papers/details/4532e298ef4553f6b9a9949441481cf5/?utm_source=claude_desktop",
                    "authors": "Wan-Yang Hong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 2025 and 2026 studies warn could happen?": [
        {
            "area": "prompting",
            "claimId": "prompting-81",
            "claim": "For code generation, structured chain-of-thought prompts raised pass rates by 5 to 12 percent on average, while a bare \"think step by step\" could lower them on small models",
            "grade": "moderate",
            "boundary": "Six models from 7B to 480B parameters in 2025, plus a 2026 study where HumanEval moved from +23.2 points at 32B to -28.7 points at 7B. Model capacity is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Understanding Chain-of-Thought effectiveness in code generation: an empirical and information-theoretic analysis",
                    "url": "https://consensus.app/papers/details/4e76d8811e605903ad459c2660b726b3/?utm_source=claude_desktop",
                    "authors": "Naizhu Jin et al.",
                    "year": 2025
                },
                {
                    "n": 75,
                    "title": "When Chain-of-Thought Helps and When It Hurts: An Empirical Investigation of the Serial-Depth Bottleneck in LLM Reasoning",
                    "url": "https://consensus.app/papers/details/f428f64e87c052e8a28d4f410b28c1de/?utm_source=claude_desktop",
                    "authors": "Tughanbulut Kurtulush",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 2025 experiments find the order and labels do?": [
        {
            "area": "prompting",
            "claimId": "prompting-153",
            "claim": "The order and the labels of options in a prompt bias the answer, telling the model the order was randomized does not help, and averaging over a full set of prompt variants removes the bias",
            "grade": "moderate",
            "boundary": "Five full-factorial experiments on GPT-3, GPT-4 and Llama 3.1 in 2025. GPT-4 was not uniformly less biased than GPT-3",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Prompt architecture induces methodological artifacts in large language models",
                    "url": "https://consensus.app/papers/details/997ebb9c8e7e5b40826559009947754d/?utm_source=claude_desktop",
                    "authors": "M. Brucks et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 100-paper meta-analysis point to?": [
        {
            "area": "prompting",
            "claimId": "prompting-02",
            "claim": "The benefit of chain of thought concentrates on mathematics and logic, with much smaller gains on other task types",
            "grade": "strong",
            "boundary": "Meta-analysis over 100 papers plus 20 datasets across 14 models. This is the best-supported qualifier on `-01`. Measured in 2024 on models from Llama 2 7B and Llama 3.1 to GPT-4o, Gemini 1.5 Pro and Claude 3.5 Sonnet",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 200-turn 2025 test find about recall?": [
        {
            "area": "prompting",
            "claimId": "prompting-162",
            "claim": "Over a very long chaotic conversation, models kept key facts and instructions better than expected, while they still often skipped parts of multi-part instructions",
            "grade": "moderate",
            "boundary": "A GPT-4 variant and DeepSeek in 2025, over a 200-turn test. The boundary is retrieval of a stated fact against compliance with a detailed instruction",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Quantifying Laziness, Decoding Suboptimality, and Context Degradation in Large Language Models",
                    "url": "https://consensus.app/papers/details/de9f5fb7bfd5549da609e69345566e87/?utm_source=claude_desktop",
                    "authors": "Yi Ma et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2021 GPT-3 study report?": [
        {
            "area": "prompting",
            "claimId": "prompting-150",
            "claim": "A well-written zero-shot prompt can beat a few-shot prompt, because the examples locate a known task more than they teach a new one",
            "grade": "moderate",
            "boundary": "GPT-3 in 2021. Later work in `-143` measures the two effects separately",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Prompt Programming for Large Language Models: Beyond the Few-Shot Paradigm",
                    "url": "https://consensus.app/papers/details/dad29aef87ef54e493a9708428cd936a/?utm_source=claude_desktop",
                    "authors": "Laria Reynolds et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did a 2021 study of reframed instructions find?": [
        {
            "area": "prompting",
            "claimId": "prompting-175",
            "claim": "Reframing an instruction, by splitting a complex task into simpler ones or itemizing its steps, improved few-shot performance by 12.5 percent",
            "grade": "moderate",
            "boundary": "GPT-3-series models across 12 tasks in 2021. Reframed instructions also cut the number of examples needed",
            "role": "key",
            "sources": [
                {
                    "n": 184,
                    "title": "Reframing Instructional Prompts to GPTk’s Language",
                    "url": "https://consensus.app/papers/details/8f4ee656c1125e43a2ddcd9a28b6737d/?utm_source=claude_desktop",
                    "authors": "Swaroop Mishra et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did a 2021 study suggest instead?": [
        {
            "area": "prompting",
            "claimId": "prompting-175",
            "claim": "Reframing an instruction, by splitting a complex task into simpler ones or itemizing its steps, improved few-shot performance by 12.5 percent",
            "grade": "moderate",
            "boundary": "GPT-3-series models across 12 tasks in 2021. Reframed instructions also cut the number of examples needed",
            "role": "key",
            "sources": [
                {
                    "n": 184,
                    "title": "Reframing Instructional Prompts to GPTk’s Language",
                    "url": "https://consensus.app/papers/details/8f4ee656c1125e43a2ddcd9a28b6737d/?utm_source=claude_desktop",
                    "authors": "Swaroop Mishra et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did a 2023 evolutionary optimizer achieve?": [
        {
            "area": "prompting",
            "claimId": "prompting-137",
            "claim": "Automatically optimized prompts can beat human-engineered ones, by up to 25 percent on BIG-Bench Hard, and the winning prompts often look eccentric or ungrammatical",
            "grade": "moderate",
            "boundary": "GPT-3.5 and Alpaca in 2023, three 7B to 70B models in 2024, and a 2022 reinforcement-learning optimizer whose gibberish prompts still transferred",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Connecting Large Language Models with Evolutionary Algorithms Yields Powerful Prompt Optimizers",
                    "url": "https://consensus.app/papers/details/0ccb0241bff35dacba0f99bd0d133663/?utm_source=claude_desktop",
                    "authors": "Qingyan Guo et al.",
                    "year": 2023
                },
                {
                    "n": 145,
                    "title": "The Unreasonable Effectiveness of Eccentric Automatic Prompts",
                    "url": "https://consensus.app/papers/details/373fdaff37fa54b9ac989008afa0f26b/?utm_source=claude_desktop",
                    "authors": "Rick Battle et al.",
                    "year": 2024
                },
                {
                    "n": 146,
                    "title": "RLPrompt: Optimizing Discrete Text Prompts with Reinforcement Learning",
                    "url": "https://consensus.app/papers/details/af379d34ed9c5738a9ca7d32333787f0/?utm_source=claude_desktop",
                    "authors": "Ming-Kai Deng et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did a 2023 influence study measure?": [
        {
            "area": "prompting",
            "claimId": "prompting-95",
            "claim": "Which examples go into a few-shot prompt matters a great deal: the most helpful and the least helpful examples differed by up to 16.3 points",
            "grade": "moderate",
            "boundary": "SuperGLUE tasks on 2023 open models. The same study quantified a recency bias, where the last example weighs most",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "In-context Example Selection with Influences",
                    "url": "https://consensus.app/papers/details/277d1810e83d5d0c981be685de1604f4/?utm_source=claude_desktop",
                    "authors": "Nguyen Tai et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2023 study find about adding correct examples?": [
        {
            "area": "prompting",
            "claimId": "prompting-141",
            "claim": "One correct example can beat a full set of examples, and adding more correct examples can lower accuracy",
            "grade": "moderate",
            "boundary": "The chain-of-thought tasks of the 2022 work, on 2023 models, in one study published in two versions",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "How Many Demonstrations Do You Need for In-context Learning?",
                    "url": "https://consensus.app/papers/details/61767152edf15882a073e78e8ca92585/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 132,
                    "title": "It Takes One to Tango but More Make Trouble? In-Context Training with Different Number of Demonstrations",
                    "url": "https://consensus.app/papers/details/5b8e9bf35f585772a880eddd2ef8851f/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-125",
            "claim": "More few-shot examples always give a better result",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2023 study names the belief that example count tracks performance and finds it does not always hold, another finds one correct example beats the full set, and a 2024 benchmark of frontier models found more demonstrations often had little effect. Serves Instructions & Examples",
            "role": "distractor",
            "sources": [
                {
                    "n": 131,
                    "title": "How Many Demonstrations Do You Need for In-context Learning?",
                    "url": "https://consensus.app/papers/details/61767152edf15882a073e78e8ca92585/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 132,
                    "title": "It Takes One to Tango but More Make Trouble? In-Context Training with Different Number of Demonstrations",
                    "url": "https://consensus.app/papers/details/5b8e9bf35f585772a880eddd2ef8851f/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 133,
                    "title": "Dynamic Demonstrations Controller for In-Context Learning",
                    "url": "https://consensus.app/papers/details/b7039bd7819c5a73aed30d9497fa58bf/?utm_source=claude_desktop",
                    "authors": "Fei Zhao et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "LMAct: A Benchmark for In-Context Imitation Learning with Long Multimodal Demonstrations",
                    "url": "https://consensus.app/papers/details/e10fcb7c904c5ce890e7fa81a96af1d8/?utm_source=claude_desktop",
                    "authors": "Anian Ruoss et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2023 study find across the two tasks?": [
        {
            "area": "prompting",
            "claimId": "prompting-11",
            "claim": "Prompting a frontier model does not reliably beat fine-tuning a smaller model: for code generation the best fine-tuned model beat the best-prompted GPT-4 by 16.6 to 28.3 BLEU points",
            "grade": "moderate",
            "boundary": "Three software engineering tasks against 18 fine-tuned models. For comment generation the result reversed, so the direction is task-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Prompt Engineering or Fine Tuning: An Empirical Assessment of Large Language Models in Automated Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/b65be845800450e0ab36d3eafcd383b4/?utm_source=claude_desktop",
                    "authors": "Jiho Shin et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2023 study find for instruction-tuned models?": [
        {
            "area": "prompting",
            "claimId": "prompting-176",
            "claim": "A fixed, task-agnostic instruction prefix improved instruction following by 34.58 percent for base models and 12.26 percent for instruction-tuned ones",
            "grade": "moderate",
            "boundary": "Several base and instruction-tuned models in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 185,
                    "title": "Investigating the Effectiveness of Task-Agnostic Prefix Prompt for Instruction Following",
                    "url": "https://consensus.app/papers/details/8d12fc78e9625322a76e36d6985fbfc5/?utm_source=claude_desktop",
                    "authors": "Seonghyeon Ye et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2023 study find helps that ability?": [
        {
            "area": "prompting",
            "claimId": "prompting-143",
            "claim": "Few-shot examples work in two ways: recognizing the task does not improve with more examples or size, while learning a new mapping does",
            "grade": "moderate",
            "boundary": "GPT-3, LLaMA and OPT families in 2023 on classification datasets",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "What In-Context Learning \"Learns\" In-Context: Disentangling Task Recognition and Task Learning",
                    "url": "https://consensus.app/papers/details/c9ad2cb52c8e530c9a4826685474e9da/?utm_source=claude_desktop",
                    "authors": "Jane Pan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2023 study find non-experts tend to do?": [
        {
            "area": "prompting",
            "claimId": "prompting-135",
            "claim": "Developers who have written dozens of prompts still struggle to form a reliable mental model of how the model will respond",
            "grade": "moderate",
            "boundary": "Interviews with 20 prompt developers in 2024, across several models. A 2023 study of non-experts with GPT-3 found they overgeneralized from single successes",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Prompts Are Programs Too! Understanding How Developers Build Software Containing Prompts",
                    "url": "https://consensus.app/papers/details/7e777eb8d2ea55e680602d083a0defa9/?utm_source=claude_desktop",
                    "authors": "Jenny T. Liang et al.",
                    "year": 2024
                },
                {
                    "n": 141,
                    "title": "Why Johnny Can’t Prompt: How Non-AI Experts Try (and Fail) to Design LLM Prompts",
                    "url": "https://consensus.app/papers/details/13e5c3716aa95e1aa51e92498fc54d23/?utm_source=claude_desktop",
                    "authors": "J.D. Zamfirescu-Pereira et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2023 study find the request added?": [
        {
            "area": "prompting",
            "claimId": "prompting-78",
            "claim": "On instruction-tuned chat models, asking for chain of thought stops helping on tasks where the model already reasons by default: zero-shot chain of thought gave no gain on arithmetic for ChatGPT while it still helped other reasoning tasks",
            "grade": "moderate",
            "boundary": "ChatGPT in 2023, and the 2025 report in `-07` found the same on recent non-reasoning models that reason unprompted. The boundary is whether the model already writes steps without being asked",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "When do you need Chain-of-Thought Prompting for ChatGPT?",
                    "url": "https://consensus.app/papers/details/29d740b5cca1554da6e690fb9eb86307/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2023 study find well-built examples gave?": [
        {
            "area": "prompting",
            "claimId": "prompting-146",
            "claim": "For code tasks, the choice, order and number of examples all change results a great deal, and well-built examples beat simple ones by 9.9 percent BLEU-4 or more",
            "grade": "moderate",
            "boundary": "Code summarization, bug fixing and program synthesis in 2023, in one study published in two versions. The abstract does not name the models",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "What Makes Good In-Context Demonstrations for Code Intelligence Tasks with LLMs?",
                    "url": "https://consensus.app/papers/details/0df2dcf84d8b52ac8e0af07ee8c85368/?utm_source=claude_desktop",
                    "authors": "Shu-Zheng Gao et al.",
                    "year": 2023
                },
                {
                    "n": 155,
                    "title": "Constructing Effective In-Context Demonstration for Code Intelligence Tasks: An Empirical Study",
                    "url": "https://consensus.app/papers/details/852988427f095fc0b9ad1b81b6374ad1/?utm_source=claude_desktop",
                    "authors": "Shu-Zheng Gao et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2023 study recommend reporting instead?": [
        {
            "area": "prompting",
            "claimId": "prompting-13",
            "claim": "Model output is highly sensitive to meaning-preserving changes in prompt format, with differences of up to 76 accuracy points across plausible formats on one open model",
            "grade": "strong",
            "boundary": "Three independent lines of work reach this. The 76-point figure is LLaMA-2-13B in a few-shot setting, which is near the worst case rather than typical",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                },
                {
                    "n": 15,
                    "title": "The Butterfly Effect of Altering Prompts: How Small Changes and Jailbreaks Affect Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/f276068303475c999b2343bdb9a48d52/?utm_source=claude_desktop",
                    "authors": "A. Salinas et al.",
                    "year": 2024
                },
                {
                    "n": 16,
                    "title": "POSIX: A Prompt Sensitivity Index For Large Language Models",
                    "url": "https://consensus.app/papers/details/5d09fb1f8ece531195227300368bfffb/?utm_source=claude_desktop",
                    "authors": "Anwoy Chatterjee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2023 study suggest can work better?": [
        {
            "area": "prompting",
            "claimId": "prompting-141",
            "claim": "One correct example can beat a full set of examples, and adding more correct examples can lower accuracy",
            "grade": "moderate",
            "boundary": "The chain-of-thought tasks of the 2022 work, on 2023 models, in one study published in two versions",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "How Many Demonstrations Do You Need for In-context Learning?",
                    "url": "https://consensus.app/papers/details/61767152edf15882a073e78e8ca92585/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 132,
                    "title": "It Takes One to Tango but More Make Trouble? In-Context Training with Different Number of Demonstrations",
                    "url": "https://consensus.app/papers/details/5b8e9bf35f585772a880eddd2ef8851f/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-125",
            "claim": "More few-shot examples always give a better result",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2023 study names the belief that example count tracks performance and finds it does not always hold, another finds one correct example beats the full set, and a 2024 benchmark of frontier models found more demonstrations often had little effect. Serves Instructions & Examples",
            "role": "distractor",
            "sources": [
                {
                    "n": 131,
                    "title": "How Many Demonstrations Do You Need for In-context Learning?",
                    "url": "https://consensus.app/papers/details/61767152edf15882a073e78e8ca92585/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 132,
                    "title": "It Takes One to Tango but More Make Trouble? In-Context Training with Different Number of Demonstrations",
                    "url": "https://consensus.app/papers/details/5b8e9bf35f585772a880eddd2ef8851f/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 133,
                    "title": "Dynamic Demonstrations Controller for In-Context Learning",
                    "url": "https://consensus.app/papers/details/b7039bd7819c5a73aed30d9497fa58bf/?utm_source=claude_desktop",
                    "authors": "Fei Zhao et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "LMAct: A Benchmark for In-Context Imitation Learning with Long Multimodal Demonstrations",
                    "url": "https://consensus.app/papers/details/e10fcb7c904c5ce890e7fa81a96af1d8/?utm_source=claude_desktop",
                    "authors": "Anian Ruoss et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 benchmark find for non-Latin scripts?": [
        {
            "area": "prompting",
            "claimId": "prompting-60",
            "claim": "Instruction-following accuracy falls with each additional turn, even for a reasoning model: o1-preview dropped from 0.877 at the first turn to 0.707 at the third",
            "grade": "moderate",
            "boundary": "14 models in 2024 across eight languages. Non-Latin scripts had higher error rates",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Multi-IF: Benchmarking LLMs on Multi-Turn and Multilingual Instructions Following",
                    "url": "https://consensus.app/papers/details/563d0ffdfb2154f38ab8c0fbd8556086/?utm_source=claude_desktop",
                    "authors": "Yun He et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-62",
            "claim": "A model that does well on a fully specified prompt will do as well when the same requirements arrive over several turns",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The degradation was not correlated with fundamental capability in 2024, and appeared in every top model tested in 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 59,
                    "title": "LLMs Get Lost In Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/8ff7f82bbc5a58e5bd4555da58530b27/?utm_source=claude_desktop",
                    "authors": "Philippe Laban et al.",
                    "year": 2025
                },
                {
                    "n": 61,
                    "title": "MT-Eval: A Multi-Turn Capabilities Evaluation Benchmark for Large Language Models",
                    "url": "https://consensus.app/papers/details/fd6c54d94d585da896de769280420b65/?utm_source=claude_desktop",
                    "authors": "Wai-Chung Kwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 benchmark find models do with feedback?": [
        {
            "area": "prompting",
            "claimId": "prompting-159",
            "claim": "As a conversation grows, a model gradually forgets the user's corrective feedback and rolls back to its own earlier answer",
            "grade": "moderate",
            "boundary": "Numerous 2024 models on question answering, translation and email writing. Prompts that recall and repeat the feedback helped",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "RefuteBench: Evaluating Refuting Instruction-Following for Large Language Models",
                    "url": "https://consensus.app/papers/details/07c138279e3b53e5b4904c4877d8226e/?utm_source=claude_desktop",
                    "authors": "Jianhao Yan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 benchmark find models tend to do?": [
        {
            "area": "prompting",
            "claimId": "prompting-159",
            "claim": "As a conversation grows, a model gradually forgets the user's corrective feedback and rolls back to its own earlier answer",
            "grade": "moderate",
            "boundary": "Numerous 2024 models on question answering, translation and email writing. Prompts that recall and repeat the feedback helped",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "RefuteBench: Evaluating Refuting Instruction-Following for Large Language Models",
                    "url": "https://consensus.app/papers/details/07c138279e3b53e5b4904c4877d8226e/?utm_source=claude_desktop",
                    "authors": "Jianhao Yan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 Blocksworld study find?": [
        {
            "area": "prompting",
            "claimId": "prompting-06",
            "claim": "Gains from chain of thought in planning appear only when the prompt is highly specific to the problem class, and they decay as the query grows past the size shown in the examples",
            "grade": "moderate",
            "boundary": "Blocksworld plus scalable variants of three commonly studied domains, on two frontier models of the time: GPT-4 and Claude 3 Opus on Blocksworld in 2024, plus GPT-4-Turbo, the only model named for the scalable domains",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Chain of Thoughtlessness? An Analysis of CoT in Planning",
                    "url": "https://consensus.app/papers/details/652c302680135fa9b812217541c74794/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 index study find works reliably?": [
        {
            "area": "prompting",
            "claimId": "prompting-17",
            "claim": "Adding even one few-shot exemplar almost always reduces prompt sensitivity substantially",
            "grade": "moderate",
            "boundary": "Measured across open models with a log-likelihood sensitivity index. It reduces sensitivity, and does not remove it. The models were Llama 2 7B and 13B, Llama 3 8B, Mistral 7B and OLMo 1B and 7B in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "POSIX: A Prompt Sensitivity Index For Large Language Models",
                    "url": "https://consensus.app/papers/details/5d09fb1f8ece531195227300368bfffb/?utm_source=claude_desktop",
                    "authors": "Anwoy Chatterjee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 many-shot study find?": [
        {
            "area": "prompting",
            "claimId": "prompting-97",
            "claim": "With long context windows, hundreds or thousands of examples beat a few: many-shot prompting gave significant gains across tasks, overrode pretraining biases and approached fine-tuning",
            "grade": "moderate",
            "boundary": "Gemini-class frontier models in 2024. Cost rises linearly with the examples, and frontier models benefited to different degrees",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Many-Shot In-Context Learning",
                    "url": "https://consensus.app/papers/details/0809e5e5189c58d1be9818ba8dd36d3e/?utm_source=claude_desktop",
                    "authors": "Rishabh Agarwal et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 Nature study of model families find?": [
        {
            "area": "prompting",
            "claimId": "prompting-107",
            "claim": "Scaling and instruction tuning make a model more stable across natural rephrasings of the same question, but pockets of variability remain at every difficulty level",
            "grade": "moderate",
            "boundary": "GPT, LLaMA and BLOOM families in a 2024 Nature study. The same work found larger models give plausible wrong answers more often",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 open-model study achieve with prompting alone?": [
        {
            "area": "prompting",
            "claimId": "prompting-189",
            "claim": "Careful prompting alone can beat fine-tuned models: an open 34B model with few-shot, chain of thought and self-consistency set the open-model state of the art on medical benchmarks",
            "grade": "moderate",
            "boundary": "Yi-34B in 2024, at 72.6 percent on MedQA, against open models that had been fine-tuned for medicine. It shows that `-11` and `-188` turn on the task",
            "role": "key",
            "sources": [
                {
                    "n": 203,
                    "title": "OpenMedLM: prompt engineering can out-perform fine-tuning in medical question-answering with open-source large language models",
                    "url": "https://consensus.app/papers/details/a6cd4125cd5a54ff9718aa591ee8fe22/?utm_source=claude_desktop",
                    "authors": "Jenish Maharjan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 randomized experiment favor?": [
        {
            "area": "prompting",
            "claimId": "prompting-132",
            "claim": "Training people to write clear, complete requirements improves their prompts far more than training them in prompting tricks",
            "grade": "moderate",
            "boundary": "A 2024 randomized experiment with 30 novices: 20 percent gains against 1 percent, a gap automatic prompt optimization did not close. Requirement quality tracked output quality",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "What Should We Engineer in Prompts? Training Humans in Requirement-Driven LLM Use",
                    "url": "https://consensus.app/papers/details/9ceab5344cde5be58301dfdb030ab96f/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-123",
            "claim": "Learning prompt tricks such as role-play and \"think step by step\" is what makes someone good at prompting",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2024 randomized experiment found that training on writing clear requirements gave 20 percent gains against 1 percent for conventional trick-based training, a 2025 study found personas and chain of thought gave the smallest and least consistent gains, and a 2024 replication found most tricks had no significant effect on newer models. Serves Technique Choice & Portability",
            "role": "distractor",
            "sources": [
                {
                    "n": 127,
                    "title": "What Should We Engineer in Prompts? Training Humans in Requirement-Driven LLM Use",
                    "url": "https://consensus.app/papers/details/9ceab5344cde5be58301dfdb030ab96f/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Empirical Prompt Engineering for Construct Identification with Large Language Models",
                    "url": "https://consensus.app/papers/details/ed8b7750e584565a9e11fef426261141/?utm_source=claude_desktop",
                    "authors": "Kylie L. Anglin et al.",
                    "year": 2025
                },
                {
                    "n": 121,
                    "title": "A Looming Replication Crisis in Evaluating Behavior in Language Models? Evidence and Solutions",
                    "url": "https://consensus.app/papers/details/2f8248eb637850c89ee0577ac7859450/?utm_source=claude_desktop",
                    "authors": "Laurène Vaugrante et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 replication on later models find?": [
        {
            "area": "prompting",
            "claimId": "prompting-120",
            "claim": "On 2023 and early 2024 models, negative emotional stimuli also raised benchmark scores, which shows the effect was not about encouragement",
            "grade": "moderate",
            "boundary": "Five models including GPT-4 across 45 tasks in 2024. The replication in `-118` found no such effect on later models",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "NegativePrompt: Leveraging Psychology for Large Language Models Enhancement via Negative Emotional Stimuli",
                    "url": "https://consensus.app/papers/details/4c6e0e125b5c592a81e2adb4e5e191b0/?utm_source=claude_desktop",
                    "authors": "Xu Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find about generic planning prompts?": [
        {
            "area": "prompting",
            "claimId": "prompting-06",
            "claim": "Gains from chain of thought in planning appear only when the prompt is highly specific to the problem class, and they decay as the query grows past the size shown in the examples",
            "grade": "moderate",
            "boundary": "Blocksworld plus scalable variants of three commonly studied domains, on two frontier models of the time: GPT-4 and Claude 3 Opus on Blocksworld in 2024, plus GPT-4-Turbo, the only model named for the scalable domains",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Chain of Thoughtlessness? An Analysis of CoT in Planning",
                    "url": "https://consensus.app/papers/details/652c302680135fa9b812217541c74794/?utm_source=claude_desktop",
                    "authors": "Kaya Stechly et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find about such rewordings?": [
        {
            "area": "prompting",
            "claimId": "prompting-112",
            "claim": "Rewording a prompt in specific ways can raise task performance: changing the vocabulary gave a 6.7 percent median gain on Mixtral 8x7B",
            "grade": "moderate",
            "boundary": "Five 2024 models across 120 tasks, with prompt length and proximity to training data controlled. LLaMA 3 8B gained 5.5 percent",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Paraphrase Types Elicit Prompt Engineering Capabilities",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Jan Philip Wahle et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find about that grouping?": [
        {
            "area": "prompting",
            "claimId": "prompting-144",
            "claim": "With thousands of examples in a long context, performance keeps rising on tasks with many labels, order matters less, and grouping same-label examples hurts",
            "grade": "moderate",
            "boundary": "Several long-context models in 2024. Retrieval of examples won at short lengths and lost its edge as examples grew",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "In-Context Learning with Long-Context Models: An In-Depth Exploration",
                    "url": "https://consensus.app/papers/details/028d93ee3fa95542b2269aa5fa96a0e6/?utm_source=claude_desktop",
                    "authors": "Amanda Bertsch et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find for such techniques?": [
        {
            "area": "prompting",
            "claimId": "prompting-09",
            "claim": "Prompting techniques developed for earlier models can give reduced or negative benefit when applied to advanced models, and simple zero-shot prompting is sometimes better",
            "grade": "moderate",
            "boundary": "Five software engineering tasks. Techniques that supply execution feedback or precise task guidance did keep their benefit. Measured on GPT-4o and the reasoning model o1 in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-57",
            "claim": "A prompt library tuned for one team's task and model carries its advantage to other tasks and models",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. No technique is best across tasks, the best template does not transfer even within a model family, and reusing a prompt on a new model usually does worse than a prompt optimized for it",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "Which Prompting Technique Should I Use? An Empirical Investigation of Prompting Techniques for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0963971c33695efcbe99d5fb6d8f1189/?utm_source=claude_desktop",
                    "authors": "Enio Garcia et al.",
                    "year": 2025
                },
                {
                    "n": 57,
                    "title": "Mind Your Format: Towards Consistent Evaluation of In-Context Learning Improvements",
                    "url": "https://consensus.app/papers/details/3cb8478a1bfe5bbca40130d89118cb4b/?utm_source=claude_desktop",
                    "authors": "Anton Voronov et al.",
                    "year": 2024
                },
                {
                    "n": 58,
                    "title": "PromptBridge: Cross-Model Prompt Transfer for Large Language Models",
                    "url": "https://consensus.app/papers/details/5188b67b3b4a5b8b9d2e1d897d7ff9b5/?utm_source=claude_desktop",
                    "authors": "Yaxuan Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2024 study find on some tasks?": [
        {
            "area": "prompting",
            "claimId": "prompting-04",
            "claim": "Chain of thought reduces accuracy on tasks where deliberation makes humans worse, by up to 36.3 points absolute on one model",
            "grade": "moderate",
            "boundary": "Six tasks drawn from cognitive psychology. Three showed a clear drop and the rest were mixed, so the effect is task-shaped rather than general. Measured on o1-preview, GPT-4o, Claude 3.5 Sonnet, Claude 3 Opus, Gemini 1.5 Pro and Llama 3 models in 2024, and the 36.3-point drop was on o1-preview",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find these methods achieved?": [
        {
            "area": "prompting",
            "claimId": "prompting-50",
            "claim": "In-context learning, fine-tuning and activation editing all give only limited improvement to chain-of-thought faithfulness, and the gains did not generalize across benchmarks",
            "grade": "moderate",
            "boundary": "One 2024 study across several reasoning and truthful-QA benchmarks, on Llama-3-8B-Instruct, GPT-3.5-Turbo and GPT-4",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "On the Hardness of Faithful Chain-of-Thought Reasoning in Large Language Models",
                    "url": "https://consensus.app/papers/details/e00527eec90d5163889520abbf8368f9/?utm_source=claude_desktop",
                    "authors": "Sree Harsha Tanneru et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study find this caught?": [
        {
            "area": "prompting",
            "claimId": "prompting-168",
            "claim": "Testing a prompt against the old and new model side by side finds about twice as many migration errors as checking outputs by hand",
            "grade": "moderate",
            "boundary": "A 2024 user study of a regression-testing tool for model migration",
            "role": "key",
            "sources": [
                {
                    "n": 179,
                    "title": "RETAIN: Interactive Tool for Regression Testing Guided LLM Migration",
                    "url": "https://consensus.app/papers/details/98fdea3a22945f1ebcdeae7769a6880c/?utm_source=claude_desktop",
                    "authors": "Tanay Dixit et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2024 study of templates find?": [
        {
            "area": "prompting",
            "claimId": "prompting-154",
            "claim": "The same content written as plain text, Markdown, JSON or YAML moved GPT-3.5-turbo by up to 40 percent on code translation, while GPT-4 was more robust",
            "grade": "moderate",
            "boundary": "OpenAI GPT models in 2024 on reasoning, code generation and translation. It agrees with `-36` that no format wins everywhere",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Does Prompt Formatting Have Any Impact on LLM Performance?",
                    "url": "https://consensus.app/papers/details/b89c18d943325614ab95df279c66a900/?utm_source=claude_desktop",
                    "authors": "Jia He et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-170",
            "claim": "One prompt format, such as Markdown, works best for every model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study found that neither pre-registered format ordering held across five models, a 2024 study found the best template varied by model, and 2025 and 2026 studies found Markdown or JSON helped one model and not another. Serves Prompt Format & Wording",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "Does Prompt Formatting Have Any Impact on LLM Performance?",
                    "url": "https://consensus.app/papers/details/b89c18d943325614ab95df279c66a900/?utm_source=claude_desktop",
                    "authors": "Jia He et al.",
                    "year": 2024
                },
                {
                    "n": 180,
                    "title": "The Hidden Structure - Improving Legal Document Understanding Through Explicit Text Formatting",
                    "url": "https://consensus.app/papers/details/1799f8be26aa5532bbd12d436994b932/?utm_source=claude_desktop",
                    "authors": "Christian Braun et al.",
                    "year": 2025
                },
                {
                    "n": 181,
                    "title": "PromptResponse: Optimizing Prompts for LLM Coding Tasks",
                    "url": "https://consensus.app/papers/details/03b4e849fda75d5d85edc06d1ae2c436/?utm_source=claude_desktop",
                    "authors": "Erik Thureck et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2024 study with real doctors' prompts find?": [
        {
            "area": "prompting",
            "claimId": "prompting-19",
            "claim": "Models trained on clinical data were more brittle to natural variation in instruction phrasing than their general-purpose counterparts",
            "grade": "moderate",
            "boundary": "Seven models, with prompts collected from practising doctors. Domain tuning is not robustness tuning. The models were Llama 2 Chat 7B and 13B, Alpaca 7B and Mistral 7B against the clinical models Asclepius, Clinical Camel and MedAlpaca in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Open (Clinical) LLMs are Sensitive to Instruction Phrasings",
                    "url": "https://consensus.app/papers/details/63a234108ef653e3a8979fc14cb2dcde/?utm_source=claude_desktop",
                    "authors": "Alberto Mario Ceballos Arroyo et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2025 automated search across patterns find?": [
        {
            "area": "prompting",
            "claimId": "prompting-140",
            "claim": "The best prompting pattern differs by model and task: an automated search over patterns and examples gained 9.21 points on average and up to 67.5",
            "grade": "moderate",
            "boundary": "Seven models from 3B to 70B parameters on three tasks in 2025. It agrees with `-10`",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "AutoPDL: Automatic Prompt Optimization for LLM Agents",
                    "url": "https://consensus.app/papers/details/9636dff633355c05b869aad07fcd5524/?utm_source=claude_desktop",
                    "authors": "Claudio Spiess et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-57",
            "claim": "A prompt library tuned for one team's task and model carries its advantage to other tasks and models",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. No technique is best across tasks, the best template does not transfer even within a model family, and reusing a prompt on a new model usually does worse than a prompt optimized for it",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "Which Prompting Technique Should I Use? An Empirical Investigation of Prompting Techniques for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0963971c33695efcbe99d5fb6d8f1189/?utm_source=claude_desktop",
                    "authors": "Enio Garcia et al.",
                    "year": 2025
                },
                {
                    "n": 57,
                    "title": "Mind Your Format: Towards Consistent Evaluation of In-Context Learning Improvements",
                    "url": "https://consensus.app/papers/details/3cb8478a1bfe5bbca40130d89118cb4b/?utm_source=claude_desktop",
                    "authors": "Anton Voronov et al.",
                    "year": 2024
                },
                {
                    "n": 58,
                    "title": "PromptBridge: Cross-Model Prompt Transfer for Large Language Models",
                    "url": "https://consensus.app/papers/details/5188b67b3b4a5b8b9d2e1d897d7ff9b5/?utm_source=claude_desktop",
                    "authors": "Yaxuan Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 benchmark test of tipping find?": [
        {
            "area": "prompting",
            "claimId": "prompting-126",
            "claim": "Offering a tip or making a threat has no significant effect on benchmark accuracy, while single questions swing either way unpredictably",
            "grade": "moderate",
            "boundary": "One 2025 report on GPQA and MMLU-Pro across several 2025 models, from the series in `-07`. The per-question swings are the reason a single-question demo proves nothing",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Prompting Science Report 3: I'll pay you or I'll kill you - but will you care?",
                    "url": "https://consensus.app/papers/details/ab49aef4d23e5b18b21c79ffb92413d1/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-121",
            "claim": "Offering to tip the model improves its answers",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2025 report tested this commonly shared tactic on GPQA and MMLU-Pro with several 2025 models and found no significant effect on benchmark accuracy, see `-126`. Serves Personas & Tone",
            "role": "distractor",
            "sources": [
                {
                    "n": 125,
                    "title": "Prompting Science Report 3: I'll pay you or I'll kill you - but will you care?",
                    "url": "https://consensus.app/papers/details/ab49aef4d23e5b18b21c79ffb92413d1/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 method do to reduce brittleness?": [
        {
            "area": "prompting",
            "claimId": "prompting-113",
            "claim": "Mixing several formatting styles across the few-shot examples reduces sensitivity to the format of the prompt",
            "grade": "moderate",
            "boundary": "Several open models in 2025. It reduces style-induced brittleness and does not remove it",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Towards LLMs Robustness to Changes in Prompt Format Styles",
                    "url": "https://consensus.app/papers/details/9ec76b37c5d2503e868fc2aaedea6966/?utm_source=claude_desktop",
                    "authors": "Lilian Ngweta et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 Monte Carlo study find?": [
        {
            "area": "prompting",
            "claimId": "prompting-96",
            "claim": "Rules of thumb for how many few-shot examples to use do not generalize: whether one example beats none depends on which example it is",
            "grade": "moderate",
            "boundary": "A 2025 Monte Carlo study that varied number, order and choice of examples together on open models",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Monte Carlo Sampling for Analyzing In-Context Examples",
                    "url": "https://consensus.app/papers/details/92d51eddb8d051949d1e24121ad77529/?utm_source=claude_desktop",
                    "authors": "S. Schoch et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-125",
            "claim": "More few-shot examples always give a better result",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2023 study names the belief that example count tracks performance and finds it does not always hold, another finds one correct example beats the full set, and a 2024 benchmark of frontier models found more demonstrations often had little effect. Serves Instructions & Examples",
            "role": "distractor",
            "sources": [
                {
                    "n": 131,
                    "title": "How Many Demonstrations Do You Need for In-context Learning?",
                    "url": "https://consensus.app/papers/details/61767152edf15882a073e78e8ca92585/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 132,
                    "title": "It Takes One to Tango but More Make Trouble? In-Context Training with Different Number of Demonstrations",
                    "url": "https://consensus.app/papers/details/5b8e9bf35f585772a880eddd2ef8851f/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 133,
                    "title": "Dynamic Demonstrations Controller for In-Context Learning",
                    "url": "https://consensus.app/papers/details/b7039bd7819c5a73aed30d9497fa58bf/?utm_source=claude_desktop",
                    "authors": "Fei Zhao et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "LMAct: A Benchmark for In-Context Imitation Learning with Long Multimodal Demonstrations",
                    "url": "https://consensus.app/papers/details/e10fcb7c904c5ce890e7fa81a96af1d8/?utm_source=claude_desktop",
                    "authors": "Anian Ruoss et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2025 per-model search gain on average?": [
        {
            "area": "prompting",
            "claimId": "prompting-140",
            "claim": "The best prompting pattern differs by model and task: an automated search over patterns and examples gained 9.21 points on average and up to 67.5",
            "grade": "moderate",
            "boundary": "Seven models from 3B to 70B parameters on three tasks in 2025. It agrees with `-10`",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "AutoPDL: Automatic Prompt Optimization for LLM Agents",
                    "url": "https://consensus.app/papers/details/9636dff633355c05b869aad07fcd5524/?utm_source=claude_desktop",
                    "authors": "Claudio Spiess et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-57",
            "claim": "A prompt library tuned for one team's task and model carries its advantage to other tasks and models",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. No technique is best across tasks, the best template does not transfer even within a model family, and reusing a prompt on a new model usually does worse than a prompt optimized for it",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "Which Prompting Technique Should I Use? An Empirical Investigation of Prompting Techniques for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0963971c33695efcbe99d5fb6d8f1189/?utm_source=claude_desktop",
                    "authors": "Enio Garcia et al.",
                    "year": 2025
                },
                {
                    "n": 57,
                    "title": "Mind Your Format: Towards Consistent Evaluation of In-Context Learning Improvements",
                    "url": "https://consensus.app/papers/details/3cb8478a1bfe5bbca40130d89118cb4b/?utm_source=claude_desktop",
                    "authors": "Anton Voronov et al.",
                    "year": 2024
                },
                {
                    "n": 58,
                    "title": "PromptBridge: Cross-Model Prompt Transfer for Large Language Models",
                    "url": "https://consensus.app/papers/details/5188b67b3b4a5b8b9d2e1d897d7ff9b5/?utm_source=claude_desktop",
                    "authors": "Yaxuan Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 regression test find on missing imports?": [
        {
            "area": "prompting",
            "claimId": "prompting-167",
            "claim": "Upgrading a model brings its own regressions in generated code: GPT-4o handled missing imports up to 50 percent worse than GPT-3.5-turbo",
            "grade": "moderate",
            "boundary": "CodeLlama, DeepSeek-Coder and GPT-4o update scenarios in 2025. Correctness, performance and error handling were the most regression-prone areas",
            "role": "key",
            "sources": [
                {
                    "n": 178,
                    "title": "ReCatcher: Towards LLMs Regression Testing for Code Generation",
                    "url": "https://consensus.app/papers/details/bc58cc57cc745ddc92ee18e3b5333205/?utm_source=claude_desktop",
                    "authors": "Altaf Allah Abbassi et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-169",
            "claim": "Upgrading to a newer version of the same model can only improve the results of an existing prompt",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names the assumption and finds no consistent gain from newer versions under fixed prompts, item-level regressions coexist with aggregate gains, and silent updates degraded working prompts. Serves Technique Choice & Portability",
            "role": "distractor",
            "sources": [
                {
                    "n": 174,
                    "title": "The Impact of Backbone Evolution on LLM-Based Relevance Assessments",
                    "url": "https://consensus.app/papers/details/660337092d825655abfae5797015d4a0/?utm_source=claude_desktop",
                    "authors": "Chu-Chun Yu et al.",
                    "year": 2026
                },
                {
                    "n": 172,
                    "title": "What Aggregate Scores Miss: Measuring Item-Level Regressions in Commercial LLM API Migrations",
                    "url": "https://consensus.app/papers/details/961d2490743f57faa109b2e431aeb650/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                },
                {
                    "n": 176,
                    "title": "(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs",
                    "url": "https://consensus.app/papers/details/cd839e2b82a95cd9acd5b958863bf6cd/?utm_source=claude_desktop",
                    "authors": "Wanqing Ma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2025 study call the resulting loss?": [
        {
            "area": "prompting",
            "claimId": "prompting-56",
            "claim": "The best prompt template does not transfer between setups, or even between models of the same family",
            "grade": "moderate",
            "boundary": "21 models from 770M to 70B parameters on four classification datasets, 2024, plus a 2025 study that calls the effect model drifting and finds it common and severe",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Mind Your Format: Towards Consistent Evaluation of In-Context Learning Improvements",
                    "url": "https://consensus.app/papers/details/3cb8478a1bfe5bbca40130d89118cb4b/?utm_source=claude_desktop",
                    "authors": "Anton Voronov et al.",
                    "year": 2024
                },
                {
                    "n": 58,
                    "title": "PromptBridge: Cross-Model Prompt Transfer for Large Language Models",
                    "url": "https://consensus.app/papers/details/5188b67b3b4a5b8b9d2e1d897d7ff9b5/?utm_source=claude_desktop",
                    "authors": "Yaxuan Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find about the wording?": [
        {
            "area": "prompting",
            "claimId": "prompting-92",
            "claim": "How a persona prompt is worded changes how a model portrays a group: interview-style framing and name-based priming reduced stereotyping, and a 7B model beat a 70B one",
            "grade": "moderate",
            "boundary": "Five open models in 2025 across 15 intersectional demographic groups",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "The Prompt Makes the Person(a): A Systematic Evaluation of Sociodemographic Persona Prompting for Large Language Models",
                    "url": "https://consensus.app/papers/details/69fd95b9fb445e198f9d08346fa65009/?utm_source=claude_desktop",
                    "authors": "Marlene Lutz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find helps?": [
        {
            "area": "prompting",
            "claimId": "prompting-105",
            "claim": "Branching a conversation to isolate an exploration gives better answers than one long linear thread, and cut the context by 58 percent",
            "grade": "moderate",
            "boundary": "A 2025 controlled experiment with 30 software engineering scenarios. The gain concentrated in complex scenarios with distant explorations",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Context Branching for LLM Conversations: A Version Control Approach to Exploratory Programming",
                    "url": "https://consensus.app/papers/details/8bac046f7c2f580692a233fca0fb5e5c/?utm_source=claude_desktop",
                    "authors": "Bhargav Chickmagalur Nanjundappa et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find name-based priming did?": [
        {
            "area": "prompting",
            "claimId": "prompting-92",
            "claim": "How a persona prompt is worded changes how a model portrays a group: interview-style framing and name-based priming reduced stereotyping, and a 7B model beat a 70B one",
            "grade": "moderate",
            "boundary": "Five open models in 2025 across 15 intersectional demographic groups",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "The Prompt Makes the Person(a): A Systematic Evaluation of Sociodemographic Persona Prompting for Large Language Models",
                    "url": "https://consensus.app/papers/details/69fd95b9fb445e198f9d08346fa65009/?utm_source=claude_desktop",
                    "authors": "Marlene Lutz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find politeness mainly changed?": [
        {
            "area": "prompting",
            "claimId": "prompting-130",
            "claim": "Polite prompts mainly change the style of the answer: they raised linguistic sophistication by 14.1 percent with smaller effects on accuracy",
            "grade": "moderate",
            "boundary": "150 semantically matched prompt pairs on DistilGPT2 in 2025, a model named by a 2026 paper that cites this study (arXiv 2604.16275), because the primary text could not be fetched. It fits `-43`, where tone moved accuracy little",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "The Influence of Prompt Politeness on Response Quality in Large Language Models",
                    "url": "https://consensus.app/papers/details/86b46ecee9aa5f76a29158a842ef3498/?utm_source=claude_desktop",
                    "authors": "Taoufiq Zarra et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-46",
            "claim": "Politeness or pressure in a prompt reliably improves output quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Tone effects on 2025 models were small and mostly not significant, coercive tone on four deployed assistants compressed answers without measurable loss, and no direction holds across models and languages. Offered payment was not searched, see `## Open gaps`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "Does Tone Change the Answer? Evaluating Prompt Politeness Effects on Modern LLMs: GPT, Gemini, and LLaMA",
                    "url": "https://consensus.app/papers/details/3a9b95a79d865a7e92352abe1f6b5e80/?utm_source=claude_desktop",
                    "authors": "Han-Yu Cai et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 45,
                    "title": "No Universal Courtesy: A Cross-Linguistic, Multi-Model Study of Politeness Effects on LLMs Using the PLUM Corpus",
                    "url": "https://consensus.app/papers/details/005c5be8e36a535cab6bb8372c5a6d01/?utm_source=claude_desktop",
                    "authors": "Hitesh Mehta et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Tone Perturbations as Trust Probes: Evaluating Behavioral Stability of LLMs in Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/afb35639e3555f7e9c604a7bf520528e/?utm_source=claude_desktop",
                    "authors": "Mohamad Kassab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2025 study find reduces that brittleness?": [
        {
            "area": "prompting",
            "claimId": "prompting-113",
            "claim": "Mixing several formatting styles across the few-shot examples reduces sensitivity to the format of the prompt",
            "grade": "moderate",
            "boundary": "Several open models in 2025. It reduces style-induced brittleness and does not remove it",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Towards LLMs Robustness to Changes in Prompt Format Styles",
                    "url": "https://consensus.app/papers/details/9ec76b37c5d2503e868fc2aaedea6966/?utm_source=claude_desktop",
                    "authors": "Lilian Ngweta et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find that cost?": [
        {
            "area": "prompting",
            "claimId": "prompting-171",
            "claim": "How well the input is structured matters more to some models than others: well-structured legal text raised GPT-4.1 by about 20 points, while GPT-4o barely moved",
            "grade": "moderate",
            "boundary": "GPT-4o and GPT-4.1 on contract question answering in 2025. Markdown input with a structure notice in the system prompt scored best on GPT-4.1",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "The Hidden Structure - Improving Legal Document Understanding Through Explicit Text Formatting",
                    "url": "https://consensus.app/papers/details/1799f8be26aa5532bbd12d436994b932/?utm_source=claude_desktop",
                    "authors": "Christian Braun et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find that habit leads to?": [
        {
            "area": "prompting",
            "claimId": "prompting-59",
            "claim": "When a model makes a wrong assumption early in a conversation, it relies on it and rarely recovers",
            "grade": "moderate",
            "boundary": "The same 2025 study as `-58`, over 200,000 simulated conversations. Models also attempted final solutions too early",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "LLMs Get Lost In Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/8ff7f82bbc5a58e5bd4555da58530b27/?utm_source=claude_desktop",
                    "authors": "Philippe Laban et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-62",
            "claim": "A model that does well on a fully specified prompt will do as well when the same requirements arrive over several turns",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The degradation was not correlated with fundamental capability in 2024, and appeared in every top model tested in 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 59,
                    "title": "LLMs Get Lost In Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/8ff7f82bbc5a58e5bd4555da58530b27/?utm_source=claude_desktop",
                    "authors": "Philippe Laban et al.",
                    "year": 2025
                },
                {
                    "n": 61,
                    "title": "MT-Eval: A Multi-Turn Capabilities Evaluation Benchmark for Large Language Models",
                    "url": "https://consensus.app/papers/details/fd6c54d94d585da896de769280420b65/?utm_source=claude_desktop",
                    "authors": "Wai-Chung Kwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2025 study find that strategy did?": [
        {
            "area": "prompting",
            "claimId": "prompting-191",
            "claim": "On a hard judgment task such as forecasting, most prompt variants gave negligible gains, and some popular strategies lowered accuracy",
            "grade": "moderate",
            "boundary": "38 prompts on Claude 3.5 Sonnet, Claude 3.5 Haiku, GPT-4o and Llama 3.1 405B, plus o1 and o1-mini, in 2025. Prompting the model to reason in a Bayesian way hurt most",
            "role": "key",
            "sources": [
                {
                    "n": 205,
                    "title": "Prompt Engineering Large Language Models' Forecasting Capabilities",
                    "url": "https://consensus.app/papers/details/0defd7d51cc9595d9008f0360ccc12d0/?utm_source=claude_desktop",
                    "authors": "P. Schoenegger et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find this bought on MATH-500?": [
        {
            "area": "prompting",
            "claimId": "prompting-186",
            "claim": "Self-consistency buys little on a strong modern model: 20 samples added 0.4 points on HotpotQA and 1.6 on MATH-500 while the token cost grew almost linearly",
            "grade": "moderate",
            "boundary": "Gemini 2.5 models in 2025. Gains plateaued early and sometimes fell at high sample counts. The 2022 gains in `-08` were on far weaker models",
            "role": "key",
            "sources": [
                {
                    "n": 197,
                    "title": "Self-Consistency Is Losing Its Edge: Diminishing Returns and Rising Costs in Modern LLMs",
                    "url": "https://consensus.app/papers/details/f6f528b768f5590db0fba4b9eb0b5f7b/?utm_source=claude_desktop",
                    "authors": "Chiyan Loo",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study find this can improve?": [
        {
            "area": "prompting",
            "claimId": "prompting-115",
            "claim": "Sampling answers across paraphrases of the prompt improves the calibration of a model's uncertainty without lowering accuracy",
            "grade": "moderate",
            "boundary": "One 2025 study on black-box models. It treats prompt sensitivity as a source of uncertainty instead of noise",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Mapping from Meaning: Addressing the Miscalibration of Prompt-Sensitive Language Models",
                    "url": "https://consensus.app/papers/details/606419a038d856fda82d7a0cf15a0d2e/?utm_source=claude_desktop",
                    "authors": "Kyle Cox et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study of six compression methods find?": [
        {
            "area": "prompting",
            "claimId": "prompting-38",
            "claim": "Moderate compression of a long prompt can improve performance on a long-context benchmark, and compression hurts long contexts more than short ones",
            "grade": "moderate",
            "boundary": "Six compression methods across 13 datasets, 2025. The improvement is on LongBench only",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An Empirical Study on Prompt Compression for Large Language Models",
                    "url": "https://consensus.app/papers/details/2f7631ffeb4a5a338850d7553bd7c9e6/?utm_source=claude_desktop",
                    "authors": "Zheng Zhang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-77",
            "claim": "A longer and more detailed prompt produces a better answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts in 2024 to 2026 work: irrelevant length degrades reasoning, compliance collapses as rules accumulate, and moderate compression can improve long-context results. What holds is specificity, see `-37`, which is not the same thing as length",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "An Empirical Study on Prompt Compression for Large Language Models",
                    "url": "https://consensus.app/papers/details/2f7631ffeb4a5a338850d7553bd7c9e6/?utm_source=claude_desktop",
                    "authors": "Zheng Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study of ten multimodal models find?": [
        {
            "area": "prompting",
            "claimId": "prompting-110",
            "claim": "Proprietary multimodal models were more sensitive to prompt phrasing than open ones, with accuracy moving by up to 15 percent",
            "grade": "moderate",
            "boundary": "Ten multimodal models including GPT-4o and Gemini 1.5 Pro on three multiple-choice benchmarks in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Promptception: How Sensitive Are Large Multimodal Models to Prompts?",
                    "url": "https://consensus.app/papers/details/4d57def58a7f5a3b95457cdd3bdda3ff/?utm_source=claude_desktop",
                    "authors": "Mohamed Insaf Ismithdeen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 study recommend for the examples?": [
        {
            "area": "prompting",
            "claimId": "prompting-113",
            "claim": "Mixing several formatting styles across the few-shot examples reduces sensitivity to the format of the prompt",
            "grade": "moderate",
            "boundary": "Several open models in 2025. It reduces style-induced brittleness and does not remove it",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Towards LLMs Robustness to Changes in Prompt Format Styles",
                    "url": "https://consensus.app/papers/details/9ec76b37c5d2503e868fc2aaedea6966/?utm_source=claude_desktop",
                    "authors": "Lilian Ngweta et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2026 benchmark find for accuracy?": [
        {
            "area": "prompting",
            "claimId": "prompting-160",
            "claim": "Constraint-following accuracy falls as a conversation grows: by more than 11 percent for one constraint and more than 40 percent for several at once",
            "grade": "moderate",
            "boundary": "A 2026 benchmark built from constraints in real conversations, on current assistants. Constraints added or replaced mid-conversation cost more than 9 percent",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "SEQUOR: A Multi-Turn Benchmark for Realistic Constraint Following",
                    "url": "https://consensus.app/papers/details/e7f8ffe0139252cd81fc9c7b5b70c65b/?utm_source=claude_desktop",
                    "authors": "Beatriz Canaverde et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 benchmark find for compliance?": [
        {
            "area": "prompting",
            "claimId": "prompting-174",
            "claim": "Stacking many instructions in one prompt makes compliance fall non-linearly, from about 96 percent to as low as 20 percent, because some instructions cannot be satisfied together",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4.6, GPT-5-mini and Gemini 2.5 Flash with up to 20 stacked constraints in 2026. A one-call rewrite of the stacked prompt helped weaker models by up to 11 points",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "Instruction Stacking Collapse: A Benchmark and the Capability-Dependent Value of Prompt Compilation",
                    "url": "https://consensus.app/papers/details/6ac175e4c5c75465b9d5bf301dc1f780/?utm_source=claude_desktop",
                    "authors": "Atul Anand et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-77",
            "claim": "A longer and more detailed prompt produces a better answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts in 2024 to 2026 work: irrelevant length degrades reasoning, compliance collapses as rules accumulate, and moderate compression can improve long-context results. What holds is specificity, see `-37`, which is not the same thing as length",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "An Empirical Study on Prompt Compression for Large Language Models",
                    "url": "https://consensus.app/papers/details/2f7631ffeb4a5a338850d7553bd7c9e6/?utm_source=claude_desktop",
                    "authors": "Zheng Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2026 benchmark find for even one constraint?": [
        {
            "area": "prompting",
            "claimId": "prompting-160",
            "claim": "Constraint-following accuracy falls as a conversation grows: by more than 11 percent for one constraint and more than 40 percent for several at once",
            "grade": "moderate",
            "boundary": "A 2026 benchmark built from constraints in real conversations, on current assistants. Constraints added or replaced mid-conversation cost more than 9 percent",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "SEQUOR: A Multi-Turn Benchmark for Realistic Constraint Following",
                    "url": "https://consensus.app/papers/details/e7f8ffe0139252cd81fc9c7b5b70c65b/?utm_source=claude_desktop",
                    "authors": "Beatriz Canaverde et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 comparison find worked as well?": [
        {
            "area": "prompting",
            "claimId": "prompting-109",
            "claim": "Training a model for prompt robustness leaves a large gap: the best-to-worst prompt gap stayed at 40 to 57 percent of performance",
            "grade": "moderate",
            "boundary": "A 2026 controlled comparison of robustness fine-tuning methods on open models. Training on one template per batch did as well as the specialized objectives",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Prompt-Robust Language Models: Which Training Strategies Work?",
                    "url": "https://consensus.app/papers/details/fd744d4136305581a5c3167c1a0f02bf/?utm_source=claude_desktop",
                    "authors": "Frederic Sadrieh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 comparison mostly find?": [
        {
            "area": "prompting",
            "claimId": "prompting-138",
            "claim": "On linguistic tasks, optimized prompts and expert-written prompts were mostly not significantly different, and which won depended on the task and the model",
            "grade": "moderate",
            "boundary": "Five model configurations in 2026 on translation, terminology insertion and quality assessment. The optimizer used labeled data and the experts did not",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "To Write or to Automate Linguistic Prompts, That Is the Question",
                    "url": "https://consensus.app/papers/details/43e86e73a63b506abbdea989027e2b2a/?utm_source=claude_desktop",
                    "authors": "Marina S'anchez-Torr'on et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 cost study find?": [
        {
            "area": "prompting",
            "claimId": "prompting-188",
            "claim": "For structured, domain-specific outputs and fixed-label classification, a fine-tuned small model matched or beat a prompted frontier model at far lower cost",
            "grade": "moderate",
            "boundary": "A fine-tuned small model beat prompted GPT-4o by 10 percent on low-code JSON workflows in 2025, and fine-tuned BERT-family encoders matched GPT-4o and Claude Sonnet 4.5 prompting at one to two orders of magnitude lower cost in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 201,
                    "title": "Fine-Tune an SLM or Prompt an LLM? The Case of Generating Low-Code Workflows",
                    "url": "https://consensus.app/papers/details/261b70ee02fb5d5fb4f3302a94bdccb5/?utm_source=claude_desktop",
                    "authors": "Orlando Marquez Ayala et al.",
                    "year": 2025
                },
                {
                    "n": 202,
                    "title": "Cost-Aware Model Selection for Text Classification: Multi-Objective Trade-offs Between Fine-Tuned Encoders and LLM Prompting in Production",
                    "url": "https://consensus.app/papers/details/86d2a2f995ef5da4a72579e6f4ed20ca/?utm_source=claude_desktop",
                    "authors": "A. González",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 factorial study find on GPT-4o models?": [
        {
            "area": "prompting",
            "claimId": "prompting-173",
            "claim": "Format, persona and urgency constraints that are harmless alone can combine to cut code-generation pass rates 3 to 12 points beyond what each predicts",
            "grade": "moderate",
            "boundary": "22,140 evaluations on five OpenAI models in 2026. The GPT-4o family showed the effect, the GPT-4.1 family resisted it, and o3-mini sometimes gained from structured output",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "Compound Prompt Constraints in LLM Code Generation: A Factorial Study of Format, Persona, and Urgency",
                    "url": "https://consensus.app/papers/details/5aca4483b99f56609cc0a06c02011244/?utm_source=claude_desktop",
                    "authors": "Shrenik Jadhav et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 factorial study show those tests miss?": [
        {
            "area": "prompting",
            "claimId": "prompting-173",
            "claim": "Format, persona and urgency constraints that are harmless alone can combine to cut code-generation pass rates 3 to 12 points beyond what each predicts",
            "grade": "moderate",
            "boundary": "22,140 evaluations on five OpenAI models in 2026. The GPT-4o family showed the effect, the GPT-4.1 family resisted it, and o3-mini sometimes gained from structured output",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "Compound Prompt Constraints in LLM Code Generation: A Factorial Study of Format, Persona, and Urgency",
                    "url": "https://consensus.app/papers/details/5aca4483b99f56609cc0a06c02011244/?utm_source=claude_desktop",
                    "authors": "Shrenik Jadhav et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 replication find for newer GPT models?": [
        {
            "area": "prompting",
            "claimId": "prompting-165",
            "claim": "Prompting techniques age differently by model family: structured prompting gave newer GPT models little or negative gain, while Qwen models kept benefiting from few-shot examples",
            "grade": "moderate",
            "boundary": "A 2026 partial replication on GPT-3.5-Turbo and GPT-4o, Qwen2 and Qwen2.5 7B, and Mistral-7B and Mistral-Large, on function-level code generation",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Aging of Prompt Engineering Techniques Across LLM Versions",
                    "url": "https://consensus.app/papers/details/3c7e1f5e92a55212ab5b8dd0e8db6cf6/?utm_source=claude_desktop",
                    "authors": "A. Rudyk et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find about combining them?": [
        {
            "area": "prompting",
            "claimId": "prompting-192",
            "claim": "Techniques can combine: medical fine-tuning gained 4.6 points alone and 15.7 points when paired with self-consistency",
            "grade": "moderate",
            "boundary": "Gemma 3 and MedGemma models from 1B to 27B in 2026. With good context, forcing reasoning past about 128 to 256 tokens lowered accuracy by 7 to 13 points",
            "role": "key",
            "sources": [
                {
                    "n": 206,
                    "title": "The economics of accuracy for medical reasoning with large language models",
                    "url": "https://consensus.app/papers/details/837f520a6c45547880dd196924c130c6/?utm_source=claude_desktop",
                    "authors": "Kiran Bhattacharyya et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find about model size?": [
        {
            "area": "prompting",
            "claimId": "prompting-184",
            "claim": "Larger models do not produce a more faithful chain of thought out of the box, though they gain more from training aimed at faithfulness",
            "grade": "moderate",
            "boundary": "Models up to 235B parameters in 2026. It agrees with `-49` on direction",
            "role": "key",
            "sources": [
                {
                    "n": 195,
                    "title": "Counterfactual Simulation Training for Chain-of-Thought Faithfulness",
                    "url": "https://consensus.app/papers/details/fe56f10d4efe5f848b7895742f1a0eb4/?utm_source=claude_desktop",
                    "authors": "P. Hase et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2026 study find about such handoffs?": [
        {
            "area": "prompting",
            "claimId": "prompting-102",
            "claim": "Switching the model in the middle of a conversation shifts the outcome by as much as a model tier: one handoff moved strict success by -8 to +13 points",
            "grade": "moderate",
            "boundary": "GPT-5-class and other 2026 models on CoQA and Multi-IF. Some models degraded under any foreign history and others improved",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Evaluating Performance Drift from Model Switching in Multi-Turn LLM Systems",
                    "url": "https://consensus.app/papers/details/44032ec9db305f9b8e6c1e74c5548349/?utm_source=claude_desktop",
                    "authors": "Raad Khraishi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find about the drift?": [
        {
            "area": "prompting",
            "claimId": "prompting-65",
            "claim": "Bounding an agent's context window steepens its long-horizon decay instead of easing it, because the decay follows step count rather than context length",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-64`, logit slope -0.69 against -0.44",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-66",
            "claim": "Trimming an agent's context window prevents its long-horizon degradation",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The study that tested this production shortcut found the decay got steeper",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find about urgency framing?": [
        {
            "area": "prompting",
            "claimId": "prompting-127",
            "claim": "Urgency framing in a code-generation prompt lowered the correctness and the security of the generated code",
            "grade": "moderate",
            "boundary": "Eight persuasion tactics on five open-weight models in 2026, on LiveCodeBench and SWE-bench Verified",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Do influence tactics matter? investigating prompt framing effects in LLM code generation",
                    "url": "https://consensus.app/papers/details/d3307d9dd0c15145b56292522df2759d/?utm_source=claude_desktop",
                    "authors": "Alexandrina Deaconu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-122",
            "claim": "Threatening the model makes it perform better",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A public 2025 endorsement was tested in the same report as `-121` and showed no significant effect, and urgency framings in 2026 code-generation prompts lowered correctness and security, see `-127`. Serves Personas & Tone",
            "role": "distractor",
            "sources": [
                {
                    "n": 125,
                    "title": "Prompting Science Report 3: I'll pay you or I'll kill you - but will you care?",
                    "url": "https://consensus.app/papers/details/ab49aef4d23e5b18b21c79ffb92413d1/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 126,
                    "title": "Do influence tactics matter? investigating prompt framing effects in LLM code generation",
                    "url": "https://consensus.app/papers/details/d3307d9dd0c15145b56292522df2759d/?utm_source=claude_desktop",
                    "authors": "Alexandrina Deaconu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find beyond about 256 tokens?": [
        {
            "area": "prompting",
            "claimId": "prompting-192",
            "claim": "Techniques can combine: medical fine-tuning gained 4.6 points alone and 15.7 points when paired with self-consistency",
            "grade": "moderate",
            "boundary": "Gemma 3 and MedGemma models from 1B to 27B in 2026. With good context, forcing reasoning past about 128 to 256 tokens lowered accuracy by 7 to 13 points",
            "role": "key",
            "sources": [
                {
                    "n": 206,
                    "title": "The economics of accuracy for medical reasoning with large language models",
                    "url": "https://consensus.app/papers/details/837f520a6c45547880dd196924c130c6/?utm_source=claude_desktop",
                    "authors": "Kiran Bhattacharyya et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find cost-effective for this?": [
        {
            "area": "prompting",
            "claimId": "prompting-188",
            "claim": "For structured, domain-specific outputs and fixed-label classification, a fine-tuned small model matched or beat a prompted frontier model at far lower cost",
            "grade": "moderate",
            "boundary": "A fine-tuned small model beat prompted GPT-4o by 10 percent on low-code JSON workflows in 2025, and fine-tuned BERT-family encoders matched GPT-4o and Claude Sonnet 4.5 prompting at one to two orders of magnitude lower cost in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 201,
                    "title": "Fine-Tune an SLM or Prompt an LLM? The Case of Generating Low-Code Workflows",
                    "url": "https://consensus.app/papers/details/261b70ee02fb5d5fb4f3302a94bdccb5/?utm_source=claude_desktop",
                    "authors": "Orlando Marquez Ayala et al.",
                    "year": 2025
                },
                {
                    "n": 202,
                    "title": "Cost-Aware Model Selection for Text Classification: Multi-Objective Trade-offs Between Fine-Tuned Encoders and LLM Prompting in Production",
                    "url": "https://consensus.app/papers/details/86d2a2f995ef5da4a72579e6f4ed20ca/?utm_source=claude_desktop",
                    "authors": "A. González",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find could predict performance?": [
        {
            "area": "prompting",
            "claimId": "prompting-156",
            "claim": "Measurable linguistic features of a prompt predict how well it will perform before it is run, while lexical variety does not",
            "grade": "moderate",
            "boundary": "9,000 controlled prompt variants on five open models in 2026, explaining about 40 percent of the variance",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Predicting LLM Performance from Prompt Linguistic Features: An Empirical Study in Requirements Engineering",
                    "url": "https://consensus.app/papers/details/98cee9a4b7ac52c2a81ff1f44838e65b/?utm_source=claude_desktop",
                    "authors": "Quim Motger et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find for such low-ambiguity tasks?": [
        {
            "area": "prompting",
            "claimId": "prompting-178",
            "claim": "A structured statement of intent helps most on ambiguous tasks and can hurt on clear ones",
            "grade": "moderate",
            "boundary": "DeepSeek-V3, Qwen-Max and Kimi on 60 tasks in 2026, judged by an LLM. Gains were large in business analysis and reversed in travel planning",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "Evaluating 5W3H Structured Prompting for Intent Alignment in Human-AI Interaction",
                    "url": "https://consensus.app/papers/details/f704f4757fab5f949c8252841aca8537/?utm_source=claude_desktop",
                    "authors": "Peng Gang",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find grows that habit?": [
        {
            "area": "prompting",
            "claimId": "prompting-106",
            "claim": "In a long multi-turn run, a model copies its own earlier responses as if they were few-shot examples, and the copying grows with the context length",
            "grade": "moderate",
            "boundary": "Eight agentic environments in 2026, measured through attention to earlier responses",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Mitigating Conversational Inertia in Multi-Turn Agents",
                    "url": "https://consensus.app/papers/details/7c7743cc3e60550fbadf9d6e637bbc97/?utm_source=claude_desktop",
                    "authors": "Y. Wan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find on terminology insertion?": [
        {
            "area": "prompting",
            "claimId": "prompting-138",
            "claim": "On linguistic tasks, optimized prompts and expert-written prompts were mostly not significantly different, and which won depended on the task and the model",
            "grade": "moderate",
            "boundary": "Five model configurations in 2026 on translation, terminology insertion and quality assessment. The optimizer used labeled data and the experts did not",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "To Write or to Automate Linguistic Prompts, That Is the Question",
                    "url": "https://consensus.app/papers/details/43e86e73a63b506abbdea989027e2b2a/?utm_source=claude_desktop",
                    "authors": "Marina S'anchez-Torr'on et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find on the classification tasks?": [
        {
            "area": "prompting",
            "claimId": "prompting-89",
            "claim": "Expert personas improve alignment on generative tasks while they damage accuracy on discriminative ones",
            "grade": "moderate",
            "boundary": "One 2026 study on instruction-tuned and reasoning models that varied task type, prompt length and placement of the persona",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Expert Personas Improve LLM Alignment but Damage Accuracy: Bootstrapping Intent-Based Persona Routing with PRISM",
                    "url": "https://consensus.app/papers/details/83802ef46fdb50458418dbb91abfa8a6/?utm_source=claude_desktop",
                    "authors": "Zizhao Hu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find over many turns?": [
        {
            "area": "prompting",
            "claimId": "prompting-63",
            "claim": "In multi-turn retrieval-augmented use, performance falls by up to 21 percent relative and unreliability rises by 47 percent",
            "grade": "moderate",
            "boundary": "Ten LLM assistants with eight retrieval systems over 1.5 million simulated conversations, 2026. Two failure modes: rephrasing distorts the retrieval query, or retrieval succeeds and the model fails to combine evidence across turns",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Lost in Conversation or Lost in Translation? Diagnosing Multi-Turn Degradation in RAG",
                    "url": "https://consensus.app/papers/details/36b59c8e302d520288f882bb64aec3c6/?utm_source=claude_desktop",
                    "authors": "Pranav Handa et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find personas cost?": [
        {
            "area": "prompting",
            "claimId": "prompting-41",
            "claim": "Persona prompting reshapes the response more than it improves capability: it increases expertise depth while it reduces clarity, and its gains depend on model capacity, domain and prompt language",
            "grade": "moderate",
            "boundary": "Two 2026 studies, one with 1,140 open-ended questions and one on MMLU and MMLU-Redux across several models and languages. Personas did best on advisory questions in medicine and psychology",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find that practice can do?": [
        {
            "area": "prompting",
            "claimId": "prompting-139",
            "claim": "Optimizing the prompt separately for each model changes which model ranks best",
            "grade": "moderate",
            "boundary": "Academic and internal industry benchmarks in a 2026 study. A static shared template is the usual evaluation practice it tested against",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Optimization before Evaluation: Evaluation with Unoptimized Prompts Can be Misleading",
                    "url": "https://consensus.app/papers/details/b7cd482af07a5286a9b3c0a7591ad301/?utm_source=claude_desktop",
                    "authors": "Nicholas Sadjoli et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find that reset instruction did?": [
        {
            "area": "prompting",
            "claimId": "prompting-163",
            "claim": "After a topic switch, the earlier topic keeps leaking into the next answer, and a prompt-level \"reset\" instruction is unreliable and often makes it worse",
            "grade": "moderate",
            "boundary": "Five leading 2026 models. The carry-over is strongest in the first 100 to 200 tokens of an answer and shows mostly in style",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "Quantifying Semantic Inertia in Large Language Models Under Rapid Topic Switching",
                    "url": "https://consensus.app/papers/details/af86e81f727a546aa9f746af902edb87/?utm_source=claude_desktop",
                    "authors": "Jun-Xin Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find the model was doing?": [
        {
            "area": "prompting",
            "claimId": "prompting-106",
            "claim": "In a long multi-turn run, a model copies its own earlier responses as if they were few-shot examples, and the copying grows with the context length",
            "grade": "moderate",
            "boundary": "Eight agentic environments in 2026, measured through attention to earlier responses",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Mitigating Conversational Inertia in Multi-Turn Agents",
                    "url": "https://consensus.app/papers/details/7c7743cc3e60550fbadf9d6e637bbc97/?utm_source=claude_desktop",
                    "authors": "Y. Wan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find trimming did?": [
        {
            "area": "prompting",
            "claimId": "prompting-65",
            "claim": "Bounding an agent's context window steepens its long-horizon decay instead of easing it, because the decay follows step count rather than context length",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-64`, logit slope -0.69 against -0.44",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-66",
            "claim": "Trimming an agent's context window prevents its long-horizon degradation",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The study that tested this production shortcut found the decay got steeper",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study of 8,200 runs find?": [
        {
            "area": "prompting",
            "claimId": "prompting-172",
            "claim": "Reformatting a coding task as JSON made GPT-4o's code a little more efficient and stable, while letting a model rewrite the prompt made results worse",
            "grade": "moderate",
            "boundary": "GPT-4o on five variants of HumanEval in 2026, over 8,200 executions",
            "role": "key",
            "sources": [
                {
                    "n": 181,
                    "title": "PromptResponse: Optimizing Prompts for LLM Coding Tasks",
                    "url": "https://consensus.app/papers/details/03b4e849fda75d5d85edc06d1ae2c436/?utm_source=claude_desktop",
                    "authors": "Erik Thureck et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-170",
            "claim": "One prompt format, such as Markdown, works best for every model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study found that neither pre-registered format ordering held across five models, a 2024 study found the best template varied by model, and 2025 and 2026 studies found Markdown or JSON helped one model and not another. Serves Prompt Format & Wording",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "Does Prompt Formatting Have Any Impact on LLM Performance?",
                    "url": "https://consensus.app/papers/details/b89c18d943325614ab95df279c66a900/?utm_source=claude_desktop",
                    "authors": "Jia He et al.",
                    "year": 2024
                },
                {
                    "n": 180,
                    "title": "The Hidden Structure - Improving Legal Document Understanding Through Explicit Text Formatting",
                    "url": "https://consensus.app/papers/details/1799f8be26aa5532bbd12d436994b932/?utm_source=claude_desktop",
                    "authors": "Christian Braun et al.",
                    "year": 2025
                },
                {
                    "n": 181,
                    "title": "PromptResponse: Optimizing Prompts for LLM Coding Tasks",
                    "url": "https://consensus.app/papers/details/03b4e849fda75d5d85edc06d1ae2c436/?utm_source=claude_desktop",
                    "authors": "Erik Thureck et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study say this limits?": [
        {
            "area": "prompting",
            "claimId": "prompting-106",
            "claim": "In a long multi-turn run, a model copies its own earlier responses as if they were few-shot examples, and the copying grows with the context length",
            "grade": "moderate",
            "boundary": "Eight agentic environments in 2026, measured through attention to earlier responses",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Mitigating Conversational Inertia in Multi-Turn Agents",
                    "url": "https://consensus.app/papers/details/7c7743cc3e60550fbadf9d6e637bbc97/?utm_source=claude_desktop",
                    "authors": "Y. Wan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study suggest is often happening?": [
        {
            "area": "prompting",
            "claimId": "prompting-111",
            "claim": "A content-preserving rewording of a closed-form prompt often pushes the model out of the requested answer format, so exact-match scoring silently fails",
            "grade": "moderate",
            "boundary": "Five compact 2025 models on 900 prompts: about 78 percent of variant responses drifted out of the answer space. Task structure predicted it more than the model",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Paraphrase-Induced Output-Mode Collapse: When LLMs Break Character Under Semantically Equivalent Inputs",
                    "url": "https://consensus.app/papers/details/d9b15c62dd6255f69d36c1bbd25a4abe/?utm_source=claude_desktop",
                    "authors": "Aofan Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study use to predict performance?": [
        {
            "area": "prompting",
            "claimId": "prompting-156",
            "claim": "Measurable linguistic features of a prompt predict how well it will perform before it is run, while lexical variety does not",
            "grade": "moderate",
            "boundary": "9,000 controlled prompt variants on five open models in 2026, explaining about 40 percent of the variance",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Predicting LLM Performance from Prompt Linguistic Features: An Empirical Study in Requirements Engineering",
                    "url": "https://consensus.app/papers/details/98cee9a4b7ac52c2a81ff1f44838e65b/?utm_source=claude_desktop",
                    "authors": "Quim Motger et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 synthesis of 27 papers conclude?": [
        {
            "area": "prompting",
            "claimId": "prompting-69",
            "claim": "Agent failures compound nonlinearly with task length, strong sub-task performance does not reliably become end-to-end success, and added scaffolding does not consistently improve reliability",
            "grade": "moderate",
            "boundary": "A 2026 synthesis of 27 benchmark, taxonomy and audit papers from 2023 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Beyond the Leaderboard: A Synthesis of Tool-Use, Planning, and Reasoning Failures in Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/86dffe21659059d8a29457cb572f30b1/?utm_source=claude_desktop",
                    "authors": "Wael S. Albayaydh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-70",
            "claim": "An agent that succeeds at each step of a task will succeed at the whole task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Per-step reliability below 1 compounds across steps, and sub-task success does not translate into end-to-end success",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                },
                {
                    "n": 67,
                    "title": "Beyond the Leaderboard: A Synthesis of Tool-Use, Planning, and Reasoning Failures in Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/86dffe21659059d8a29457cb572f30b1/?utm_source=claude_desktop",
                    "authors": "Wael S. Albayaydh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 synthesis of 27 papers find?": [
        {
            "area": "prompting",
            "claimId": "prompting-69",
            "claim": "Agent failures compound nonlinearly with task length, strong sub-task performance does not reliably become end-to-end success, and added scaffolding does not consistently improve reliability",
            "grade": "moderate",
            "boundary": "A 2026 synthesis of 27 benchmark, taxonomy and audit papers from 2023 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Beyond the Leaderboard: A Synthesis of Tool-Use, Planning, and Reasoning Failures in Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/86dffe21659059d8a29457cb572f30b1/?utm_source=claude_desktop",
                    "authors": "Wael S. Albayaydh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-70",
            "claim": "An agent that succeeds at each step of a task will succeed at the whole task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Per-step reliability below 1 compounds across steps, and sub-task success does not translate into end-to-end success",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                },
                {
                    "n": 67,
                    "title": "Beyond the Leaderboard: A Synthesis of Tool-Use, Planning, and Reasoning Failures in Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/86dffe21659059d8a29457cb572f30b1/?utm_source=claude_desktop",
                    "authors": "Wael S. Albayaydh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 user study find the traces did?": [
        {
            "area": "prompting",
            "claimId": "prompting-151",
            "claim": "Reasoning traces and post-hoc explanations persuade users without informing them, and only an explanation that argues for and against the answer helped users separate right from wrong",
            "grade": "moderate",
            "boundary": "A 2026 between-subject study on large language and reasoning models, where users could not check the answer themselves",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Evaluating the False Trust Engendered by LLM Explanations",
                    "url": "https://consensus.app/papers/details/809e7397f1575125b5a72903cd751727/?utm_source=claude_desktop",
                    "authors": "Vardhan Palod et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-124",
            "claim": "Showing the model's reasoning lets a user tell its right answers from its wrong ones",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 user study found that reasoning traces and post-hoc explanations raise acceptance of answers whether they are right or wrong, and a preregistered 2025 experiment with 308 participants found explanations raise reliance on incorrect answers too. Serves Chain of Thought & Faithfulness",
            "role": "distractor",
            "sources": [
                {
                    "n": 129,
                    "title": "Evaluating the False Trust Engendered by LLM Explanations",
                    "url": "https://consensus.app/papers/details/809e7397f1575125b5a72903cd751727/?utm_source=claude_desktop",
                    "authors": "Vardhan Palod et al.",
                    "year": 2026
                },
                {
                    "n": 130,
                    "title": "Fostering Appropriate Reliance on Large Language Models: The Role of Explanations, Sources, and Inconsistencies",
                    "url": "https://consensus.app/papers/details/3efee3927037579ca7ca988b65c3d488/?utm_source=claude_desktop",
                    "authors": "Sunnie S. Y. Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2026 user study find traces mostly did?": [
        {
            "area": "prompting",
            "claimId": "prompting-151",
            "claim": "Reasoning traces and post-hoc explanations persuade users without informing them, and only an explanation that argues for and against the answer helped users separate right from wrong",
            "grade": "moderate",
            "boundary": "A 2026 between-subject study on large language and reasoning models, where users could not check the answer themselves",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Evaluating the False Trust Engendered by LLM Explanations",
                    "url": "https://consensus.app/papers/details/809e7397f1575125b5a72903cd751727/?utm_source=claude_desktop",
                    "authors": "Vardhan Palod et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-124",
            "claim": "Showing the model's reasoning lets a user tell its right answers from its wrong ones",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 user study found that reasoning traces and post-hoc explanations raise acceptance of answers whether they are right or wrong, and a preregistered 2025 experiment with 308 participants found explanations raise reliance on incorrect answers too. Serves Chain of Thought & Faithfulness",
            "role": "distractor",
            "sources": [
                {
                    "n": 129,
                    "title": "Evaluating the False Trust Engendered by LLM Explanations",
                    "url": "https://consensus.app/papers/details/809e7397f1575125b5a72903cd751727/?utm_source=claude_desktop",
                    "authors": "Vardhan Palod et al.",
                    "year": 2026
                },
                {
                    "n": 130,
                    "title": "Fostering Appropriate Reliance on Large Language Models: The Role of Explanations, Sources, and Inconsistencies",
                    "url": "https://consensus.app/papers/details/3efee3927037579ca7ca988b65c3d488/?utm_source=claude_desktop",
                    "authors": "Sunnie S. Y. Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 6.5-million-instance study of 20 models find?": [
        {
            "area": "prompting",
            "claimId": "prompting-72",
            "claim": "A single-prompt benchmark score is not a reliable measure of a model: different instruction templates lead to very different absolute and relative performance",
            "grade": "strong",
            "boundary": "6.5 million instances across 20 models and 39 tasks in 2023, a 2025 method-of-moments evaluation finding substantial sensitivity in GPT-4o and Claude 3.7 Sonnet, and `-16`",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Brittlebench: Quantifying LLM robustness via prompt sensitivity",
                    "url": "https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop",
                    "authors": "Angelika Romanou et al.",
                    "year": 2026
                },
                {
                    "n": 69,
                    "title": "ReliableEval: A Recipe for Stochastic LLM Evaluation via Method of Moments",
                    "url": "https://consensus.app/papers/details/479f2c78da815f90b8a494999ec4ed88/?utm_source=claude_desktop",
                    "authors": "G. Lior et al.",
                    "year": 2025
                },
                {
                    "n": 70,
                    "title": "State of What Art? A Call for Multi-Prompt LLM Evaluation",
                    "url": "https://consensus.app/papers/details/5669cb33a9875a028b77c2ec6f831eca/?utm_source=claude_desktop",
                    "authors": "Moran Mizrahi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 6.5-million-instance study show those scores miss?": [
        {
            "area": "prompting",
            "claimId": "prompting-72",
            "claim": "A single-prompt benchmark score is not a reliable measure of a model: different instruction templates lead to very different absolute and relative performance",
            "grade": "strong",
            "boundary": "6.5 million instances across 20 models and 39 tasks in 2023, a 2025 method-of-moments evaluation finding substantial sensitivity in GPT-4o and Claude 3.7 Sonnet, and `-16`",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Brittlebench: Quantifying LLM robustness via prompt sensitivity",
                    "url": "https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop",
                    "authors": "Angelika Romanou et al.",
                    "year": 2026
                },
                {
                    "n": 69,
                    "title": "ReliableEval: A Recipe for Stochastic LLM Evaluation via Method of Moments",
                    "url": "https://consensus.app/papers/details/479f2c78da815f90b8a494999ec4ed88/?utm_source=claude_desktop",
                    "authors": "G. Lior et al.",
                    "year": 2025
                },
                {
                    "n": 70,
                    "title": "State of What Art? A Call for Multi-Prompt LLM Evaluation",
                    "url": "https://consensus.app/papers/details/5669cb33a9875a028b77c2ec6f831eca/?utm_source=claude_desktop",
                    "authors": "Moran Mizrahi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a comparison against 18 fine-tuned models find?": [
        {
            "area": "prompting",
            "claimId": "prompting-11",
            "claim": "Prompting a frontier model does not reliably beat fine-tuning a smaller model: for code generation the best fine-tuned model beat the best-prompted GPT-4 by 16.6 to 28.3 BLEU points",
            "grade": "moderate",
            "boundary": "Three software engineering tasks against 18 fine-tuned models. For comment generation the result reversed, so the direction is task-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Prompt Engineering or Fine Tuning: An Empirical Assessment of Large Language Models in Automated Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/b65be845800450e0ab36d3eafcd383b4/?utm_source=claude_desktop",
                    "authors": "Jiho Shin et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a controlled 2024 study find?": [
        {
            "area": "prompting",
            "claimId": "prompting-34",
            "claim": "Padding a reasoning question with irrelevant text degrades accuracy at input lengths far shorter than the model's technical maximum",
            "grade": "moderate",
            "boundary": "One controlled study on 2024-era models, with the same sample padded to several lengths, padding types and positions. The trend appeared in every version of the dataset",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-77",
            "claim": "A longer and more detailed prompt produces a better answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts in 2024 to 2026 work: irrelevant length degrades reasoning, compliance collapses as rules accumulate, and moderate compression can improve long-context results. What holds is specificity, see `-37`, which is not the same thing as length",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "An Empirical Study on Prompt Compression for Large Language Models",
                    "url": "https://consensus.app/papers/details/2f7631ffeb4a5a338850d7553bd7c9e6/?utm_source=claude_desktop",
                    "authors": "Zheng Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a five-model 2026 comparison of formats find?": [
        {
            "area": "prompting",
            "claimId": "prompting-36",
            "claim": "No prompt format gives a reliable advantage: across five models, markdown did not beat plain text, prose or tables, and one 35B model preferred plain text",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-35`. Markdown cost 22 to 37 percent more tokens than plain text",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a mixed-domain tone test find?": [
        {
            "area": "prompting",
            "claimId": "prompting-43",
            "claim": "Recent general-purpose models are broadly robust to prompt tone in mixed-domain use: tone effects reach significance only in a subset of humanities tasks and lose significance when aggregated",
            "grade": "moderate",
            "boundary": "GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout on MMMLU in 2025, plus a 2026 study across six domains where static emotional prefixes produced only small accuracy changes",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Does Tone Change the Answer? Evaluating Prompt Politeness Effects on Modern LLMs: GPT, Gemini, and LLaMA",
                    "url": "https://consensus.app/papers/details/3a9b95a79d865a7e92352abe1f6b5e80/?utm_source=claude_desktop",
                    "authors": "Han-Yu Cai et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-46",
            "claim": "Politeness or pressure in a prompt reliably improves output quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Tone effects on 2025 models were small and mostly not significant, coercive tone on four deployed assistants compressed answers without measurable loss, and no direction holds across models and languages. Offered payment was not searched, see `## Open gaps`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "Does Tone Change the Answer? Evaluating Prompt Politeness Effects on Modern LLMs: GPT, Gemini, and LLaMA",
                    "url": "https://consensus.app/papers/details/3a9b95a79d865a7e92352abe1f6b5e80/?utm_source=claude_desktop",
                    "authors": "Han-Yu Cai et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 45,
                    "title": "No Universal Courtesy: A Cross-Linguistic, Multi-Model Study of Politeness Effects on LLMs Using the PLUM Corpus",
                    "url": "https://consensus.app/papers/details/005c5be8e36a535cab6bb8372c5a6d01/?utm_source=claude_desktop",
                    "authors": "Hitesh Mehta et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Tone Perturbations as Trust Probes: Evaluating Behavioral Stability of LLMs in Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/afb35639e3555f7e9c604a7bf520528e/?utm_source=claude_desktop",
                    "authors": "Mohamad Kassab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a nine-model 2025 study usually find?": [
        {
            "area": "prompting",
            "claimId": "prompting-39",
            "claim": "Assigning an expert persona usually produces a positive or a non-significant change in task performance, not a reliable gain",
            "grade": "moderate",
            "boundary": "Nine 2025 state-of-the-art models across 27 tasks, plus a 2026 study of 1,140 questions and 38 roles that found only small aggregate differences between conditions",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a nine-model 2026 study find about bounding context?": [
        {
            "area": "prompting",
            "claimId": "prompting-65",
            "claim": "Bounding an agent's context window steepens its long-horizon decay instead of easing it, because the decay follows step count rather than context length",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-64`, logit slope -0.69 against -0.44",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-66",
            "claim": "Trimming an agent's context window prevents its long-horizon degradation",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The study that tested this production shortcut found the decay got steeper",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a nine-model 2026 study find for whole-task success?": [
        {
            "area": "prompting",
            "claimId": "prompting-64",
            "claim": "Agent task success decays geometrically with the number of dependent steps: on a tool-use loop, every model tested fell from near-perfect success to near zero within sixteen steps",
            "grade": "moderate",
            "boundary": "One 2026 study, nine models from 1.2B to 671B parameters including three deployed proprietary systems, 10,664 trajectories. Per-step reliability rose with scale but saturated well below 1",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-70",
            "claim": "An agent that succeeds at each step of a task will succeed at the whole task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Per-step reliability below 1 compounds across steps, and sub-task success does not translate into end-to-end success",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                },
                {
                    "n": 67,
                    "title": "Beyond the Leaderboard: A Synthesis of Tool-Use, Planning, and Reasoning Failures in Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/86dffe21659059d8a29457cb572f30b1/?utm_source=claude_desktop",
                    "authors": "Wael S. Albayaydh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a pre-registered 2026 study find there?": [
        {
            "area": "prompting",
            "claimId": "prompting-80",
            "claim": "The gain from chain of thought tracks how many serial steps a task needs: large on multi-step mathematics and close to zero on shallow knowledge questions",
            "grade": "moderate",
            "boundary": "A pre-registered 2026 study on Qwen-2.5 7B and 32B and Llama-3.1-8B found +54 to +68 points on GSM8K and MATH and 0 to +4.6 points on MMLU and ARC, which agrees with the meta-analysis in `-02`",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "When Chain-of-Thought Helps and When It Hurts: An Empirical Investigation of the Serial-Depth Bottleneck in LLM Reasoning",
                    "url": "https://consensus.app/papers/details/f428f64e87c052e8a28d4f410b28c1de/?utm_source=claude_desktop",
                    "authors": "Tughanbulut Kurtulush",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a realistic 2025 benchmark show for frontier models?": [
        {
            "area": "prompting",
            "claimId": "prompting-61",
            "claim": "Frontier models that score near perfect on earlier multi-turn benchmarks score below 50 percent on a realistic one: the best, Claude 3.5 Sonnet of June 2024, reached 41.4 percent",
            "grade": "moderate",
            "boundary": "One 2025 benchmark scored by an LLM judge with instance-level rubrics, in fair agreement with human raters",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "MultiChallenge: A Realistic Multi-Turn Conversation Evaluation Benchmark Challenging to Frontier LLMs",
                    "url": "https://consensus.app/papers/details/e327a616fbd359b0b3d4d6922db8e1e5/?utm_source=claude_desktop",
                    "authors": "Ved Sirdeshmukh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a seven-model 2024 study find about personas?": [
        {
            "area": "prompting",
            "claimId": "prompting-88",
            "claim": "Personas change model behavior more than paraphrases of the same neutral instruction do: across seven models, persona prompts varied more than 30 rewordings of \"a helpful assistant\"",
            "grade": "moderate",
            "boundary": "162 personas on seven 2024 models across objective and subjective datasets. The control setting is what makes it a persona effect and not plain prompt sensitivity",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Helpful assistant or fruitful facilitator? Investigating how personas affect language model behavior",
                    "url": "https://consensus.app/papers/details/d9a6d1c3303d5decba44bb756facca3a/?utm_source=claude_desktop",
                    "authors": "P. H. Luz de Araujo et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a survival analysis of 201 projects find?": [
        {
            "area": "prompting",
            "claimId": "prompting-74",
            "claim": "Agent-authored code survives longer than human-authored code, with a 16 percent lower hazard of modification at the line level",
            "grade": "moderate",
            "boundary": "Survival analysis of over 200,000 code units in 201 open-source projects, 2026. Effect sizes were small and per-agent variation exceeded the agent-human gap",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Will It Survive? Deciphering the Fate of AI-Generated Code in Open Source",
                    "url": "https://consensus.app/papers/details/0ce3eb086bd25709bafc8a2ff479bf99/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-76",
            "claim": "Code written by AI agents is disposable: merged quickly and discarded soon after",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The study that tested this hypothesis directly found agent code survived longer than human code",
            "role": "distractor",
            "sources": [
                {
                    "n": 72,
                    "title": "Will It Survive? Deciphering the Fate of AI-Generated Code in Open Source",
                    "url": "https://consensus.app/papers/details/0ce3eb086bd25709bafc8a2ff479bf99/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did adaptive stopping methods achieve?": [
        {
            "area": "prompting",
            "claimId": "prompting-187",
            "claim": "Stopping the sampling once the answers agree keeps the accuracy of self-consistency at a fraction of the cost: up to 7.9 times fewer samples with under 0.1 points lost",
            "grade": "strong",
            "boundary": "Three independent methods: adaptive stopping on 17 datasets and three LLMs in 2023, early stopping that cut GSM8K samples by 80 percent in 2024, and confidence-weighted voting that cut samples by over 40 percent across nine models in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 198,
                    "title": "Let's Sample Step by Step: Adaptive-Consistency for Efficient Reasoning and Coding with LLMs",
                    "url": "https://consensus.app/papers/details/8b94a8b7faa8514d8a9b3480fd4d31f6/?utm_source=claude_desktop",
                    "authors": "Pranjal Aggarwal et al.",
                    "year": 2023
                },
                {
                    "n": 199,
                    "title": "Escape Sky-high Cost: Early-stopping Self-Consistency for Multi-step Reasoning",
                    "url": "https://consensus.app/papers/details/c0d24b27ef4557209cbb989f93bcf4e2/?utm_source=claude_desktop",
                    "authors": "Yi-Wei Li et al.",
                    "year": 2024
                },
                {
                    "n": 200,
                    "title": "Confidence Improves Self-Consistency in LLMs",
                    "url": "https://consensus.app/papers/details/425ec6bdbe0d5ca581bf388c30078b75/?utm_source=claude_desktop",
                    "authors": "Amir Taubenfeld et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did adding chain of thought do to those curves?": [
        {
            "area": "prompting",
            "claimId": "prompting-82",
            "claim": "On the hardest BIG-Bench tasks, chain of thought turned flat scaling curves into emergent gains and let 2022 models beat the average human rater on 10 to 17 of 23 tasks",
            "grade": "moderate",
            "boundary": "PaLM and Codex in 2022. It is the same model-size boundary as `-01`, measured on a different task suite",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Challenging BIG-Bench Tasks and Whether Chain-of-Thought Can Solve Them",
                    "url": "https://consensus.app/papers/details/45e25bc4f1e6536cb693608cd3e9492f/?utm_source=claude_desktop",
                    "authors": "M. Suzgun et al.",
                    "year": 2022
                },
                {
                    "n": 1,
                    "title": "Chain of Thought Prompting Elicits Reasoning in Large Language Models",
                    "url": "https://consensus.app/papers/details/5537f874605a58abbbe3a1019b3d9f90/?utm_source=claude_desktop",
                    "authors": "Jason Wei et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did adding chain of thought do?": [
        {
            "area": "prompting",
            "claimId": "prompting-82",
            "claim": "On the hardest BIG-Bench tasks, chain of thought turned flat scaling curves into emergent gains and let 2022 models beat the average human rater on 10 to 17 of 23 tasks",
            "grade": "moderate",
            "boundary": "PaLM and Codex in 2022. It is the same model-size boundary as `-01`, measured on a different task suite",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Challenging BIG-Bench Tasks and Whether Chain-of-Thought Can Solve Them",
                    "url": "https://consensus.app/papers/details/45e25bc4f1e6536cb693608cd3e9492f/?utm_source=claude_desktop",
                    "authors": "M. Suzgun et al.",
                    "year": 2022
                },
                {
                    "n": 1,
                    "title": "Chain of Thought Prompting Elicits Reasoning in Large Language Models",
                    "url": "https://consensus.app/papers/details/5537f874605a58abbbe3a1019b3d9f90/?utm_source=claude_desktop",
                    "authors": "Jason Wei et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did case studies find can happen to your results?": [
        {
            "area": "prompting",
            "claimId": "prompting-166",
            "claim": "Silent updates to a hosted model can make a working prompt worse, and a structured migration of the prompt can recover the lost reliability",
            "grade": "moderate",
            "boundary": "A 2023 case study on toxicity detection over evolving APIs, and a 2025 enterprise case study across successive GPT upgrades",
            "role": "key",
            "sources": [
                {
                    "n": 176,
                    "title": "(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs",
                    "url": "https://consensus.app/papers/details/cd839e2b82a95cd9acd5b958863bf6cd/?utm_source=claude_desktop",
                    "authors": "Wanqing Ma et al.",
                    "year": 2023
                },
                {
                    "n": 177,
                    "title": "Prompt Migration: Stabilizing GenAI Applications with Evolving Large Language Models",
                    "url": "https://consensus.app/papers/details/9ea4c17603f4547aa923fc9a8a46f2d7/?utm_source=claude_desktop",
                    "authors": "Shivani Tripathi et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-169",
            "claim": "Upgrading to a newer version of the same model can only improve the results of an existing prompt",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names the assumption and finds no consistent gain from newer versions under fixed prompts, item-level regressions coexist with aggregate gains, and silent updates degraded working prompts. Serves Technique Choice & Portability",
            "role": "distractor",
            "sources": [
                {
                    "n": 174,
                    "title": "The Impact of Backbone Evolution on LLM-Based Relevance Assessments",
                    "url": "https://consensus.app/papers/details/660337092d825655abfae5797015d4a0/?utm_source=claude_desktop",
                    "authors": "Chu-Chun Yu et al.",
                    "year": 2026
                },
                {
                    "n": 172,
                    "title": "What Aggregate Scores Miss: Measuring Item-Level Regressions in Commercial LLM API Migrations",
                    "url": "https://consensus.app/papers/details/961d2490743f57faa109b2e431aeb650/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                },
                {
                    "n": 176,
                    "title": "(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs",
                    "url": "https://consensus.app/papers/details/cd839e2b82a95cd9acd5b958863bf6cd/?utm_source=claude_desktop",
                    "authors": "Wanqing Ma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did evaluations of 14 techniques find?": [
        {
            "area": "prompting",
            "claimId": "prompting-10",
            "claim": "No prompting technique is best across tasks and models: the effective choice varies with the dataset, the model and the task type",
            "grade": "strong",
            "boundary": "Three independent evaluations covering 14 techniques, 10 software engineering tasks, 5 clinical tasks and 6 general benchmarks. The models were GPT-3.5, Gemini and Llama 2 in 2024, DeepSeek-V3, Qwen2.5-Coder-32B, Llama 3.3 70B and o3-mini in 2025, and Gemma 2, Llama 3 and Mistral in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "An Empirical Evaluation of Prompting Strategies for Large Language Models in Zero-Shot Clinical Natural Language Processing",
                    "url": "https://consensus.app/papers/details/554ba0e87c3354d2bbc5dc0624ffe23c/?utm_source=claude_desktop",
                    "authors": "Sonish Sivarajkumar et al.",
                    "year": 2024
                },
                {
                    "n": 10,
                    "title": "Which Prompting Technique Should I Use? An Empirical Investigation of Prompting Techniques for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0963971c33695efcbe99d5fb6d8f1189/?utm_source=claude_desktop",
                    "authors": "Enio Garcia et al.",
                    "year": 2025
                },
                {
                    "n": 11,
                    "title": "Optimizing Large Language Models: A Deep Dive into Effective Prompt Engineering Techniques",
                    "url": "https://consensus.app/papers/details/05fb2e16b2585d08bb7ca721cce583f1/?utm_source=claude_desktop",
                    "authors": "Minjun Son et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-57",
            "claim": "A prompt library tuned for one team's task and model carries its advantage to other tasks and models",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. No technique is best across tasks, the best template does not transfer even within a model family, and reusing a prompt on a new model usually does worse than a prompt optimized for it",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "Which Prompting Technique Should I Use? An Empirical Investigation of Prompting Techniques for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0963971c33695efcbe99d5fb6d8f1189/?utm_source=claude_desktop",
                    "authors": "Enio Garcia et al.",
                    "year": 2025
                },
                {
                    "n": 57,
                    "title": "Mind Your Format: Towards Consistent Evaluation of In-Context Learning Improvements",
                    "url": "https://consensus.app/papers/details/3cb8478a1bfe5bbca40130d89118cb4b/?utm_source=claude_desktop",
                    "authors": "Anton Voronov et al.",
                    "year": 2024
                },
                {
                    "n": 58,
                    "title": "PromptBridge: Cross-Model Prompt Transfer for Large Language Models",
                    "url": "https://consensus.app/papers/details/5188b67b3b4a5b8b9d2e1d897d7ff9b5/?utm_source=claude_desktop",
                    "authors": "Yaxuan Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did four studies find such upgrades still do?": [
        {
            "area": "prompting",
            "claimId": "prompting-164",
            "claim": "A model upgrade that raises the aggregate score still breaks items that used to work: up to 8.3 percent of items reliably regressed on an upgrade that gained 7.3 points",
            "grade": "strong",
            "boundary": "Four independent studies: Llama 1 to Llama 2 in 2024, the GPT-5.4 to GPT-5.6 sequence in 2026, six update pairs across three task families in 2026, and fixed judging prompts across Gemini, GPT, Qwen and Llama versions in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "MUSCLE: A Model Update Strategy for Compatible LLM Evolution",
                    "url": "https://consensus.app/papers/details/12d0be6faae756958d8fb0050a030f96/?utm_source=claude_desktop",
                    "authors": "J. Echterhoff et al.",
                    "year": 2024
                },
                {
                    "n": 172,
                    "title": "What Aggregate Scores Miss: Measuring Item-Level Regressions in Commercial LLM API Migrations",
                    "url": "https://consensus.app/papers/details/961d2490743f57faa109b2e431aeb650/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                },
                {
                    "n": 173,
                    "title": "No Universal Signal Predicts Sample-Level LLM Regression under Version Updates",
                    "url": "https://consensus.app/papers/details/bbb6606d60c755c39e18cc2357741da6/?utm_source=claude_desktop",
                    "authors": "Jiang-li Sheng et al.",
                    "year": 2026
                },
                {
                    "n": 174,
                    "title": "The Impact of Backbone Evolution on LLM-Based Relevance Assessments",
                    "url": "https://consensus.app/papers/details/660337092d825655abfae5797015d4a0/?utm_source=claude_desktop",
                    "authors": "Chu-Chun Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did heavy training against the monitor produce?": [
        {
            "area": "prompting",
            "claimId": "prompting-180",
            "claim": "Reading a reasoning model's chain of thought catches reward hacking far better than watching its actions alone, but training against that monitor teaches the model to hide its intent",
            "grade": "moderate",
            "boundary": "o3-mini watched by GPT-4o in agentic coding in 2025, and a 2026 study where obfuscation learned on one task carried to unseen tasks. How an agent games its verifier is `agentic_coding`'s. This row grades only what the trace reveals",
            "role": "key",
            "sources": [
                {
                    "n": 190,
                    "title": "Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation",
                    "url": "https://consensus.app/papers/details/e39e04bfafa65a2b898d39ed591e93b4/?utm_source=claude_desktop",
                    "authors": "Bowen Baker et al.",
                    "year": 2025
                },
                {
                    "n": 191,
                    "title": "Chain-of-thought obfuscation learned from output supervision can generalise to unseen tasks",
                    "url": "https://consensus.app/papers/details/69f79e1a351f58328bbfffeac3ef4a02/?utm_source=claude_desktop",
                    "authors": "N. Hadida et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did interview studies find about such confidence?": [
        {
            "area": "prompting",
            "claimId": "prompting-135",
            "claim": "Developers who have written dozens of prompts still struggle to form a reliable mental model of how the model will respond",
            "grade": "moderate",
            "boundary": "Interviews with 20 prompt developers in 2024, across several models. A 2023 study of non-experts with GPT-3 found they overgeneralized from single successes",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Prompts Are Programs Too! Understanding How Developers Build Software Containing Prompts",
                    "url": "https://consensus.app/papers/details/7e777eb8d2ea55e680602d083a0defa9/?utm_source=claude_desktop",
                    "authors": "Jenny T. Liang et al.",
                    "year": 2024
                },
                {
                    "n": 141,
                    "title": "Why Johnny Can’t Prompt: How Non-AI Experts Try (and Fail) to Design LLM Prompts",
                    "url": "https://consensus.app/papers/details/13e5c3716aa95e1aa51e92498fc54d23/?utm_source=claude_desktop",
                    "authors": "J.D. Zamfirescu-Pereira et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did interviews with 20 prompt developers find?": [
        {
            "area": "prompting",
            "claimId": "prompting-135",
            "claim": "Developers who have written dozens of prompts still struggle to form a reliable mental model of how the model will respond",
            "grade": "moderate",
            "boundary": "Interviews with 20 prompt developers in 2024, across several models. A 2023 study of non-experts with GPT-3 found they overgeneralized from single successes",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Prompts Are Programs Too! Understanding How Developers Build Software Containing Prompts",
                    "url": "https://consensus.app/papers/details/7e777eb8d2ea55e680602d083a0defa9/?utm_source=claude_desktop",
                    "authors": "Jenny T. Liang et al.",
                    "year": 2024
                },
                {
                    "n": 141,
                    "title": "Why Johnny Can’t Prompt: How Non-AI Experts Try (and Fail) to Design LLM Prompts",
                    "url": "https://consensus.app/papers/details/13e5c3716aa95e1aa51e92498fc54d23/?utm_source=claude_desktop",
                    "authors": "J.D. Zamfirescu-Pereira et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did it conclude about the prompting literature?": [
        {
            "area": "prompting",
            "claimId": "prompting-118",
            "claim": "Well-known prompting techniques often fail to replicate on newer models: chain of thought, emotional prompts, expert prompts and re-reading showed no significant difference on nearly every test",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4o, Gemini 1.5 Pro, Claude 3 Opus and Llama 3 in 2024, on double-checked reasoning benchmark subsets. The authors name the methodological weaknesses in the original studies",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "A Looming Replication Crisis in Evaluating Behavior in Language Models? Evidence and Solutions",
                    "url": "https://consensus.app/papers/details/2f8248eb637850c89ee0577ac7859450/?utm_source=claude_desktop",
                    "authors": "Laurène Vaugrante et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-123",
            "claim": "Learning prompt tricks such as role-play and \"think step by step\" is what makes someone good at prompting",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2024 randomized experiment found that training on writing clear requirements gave 20 percent gains against 1 percent for conventional trick-based training, a 2025 study found personas and chain of thought gave the smallest and least consistent gains, and a 2024 replication found most tricks had no significant effect on newer models. Serves Technique Choice & Portability",
            "role": "distractor",
            "sources": [
                {
                    "n": 127,
                    "title": "What Should We Engineer in Prompts? Training Humans in Requirement-Driven LLM Use",
                    "url": "https://consensus.app/papers/details/9ceab5344cde5be58301dfdb030ab96f/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Empirical Prompt Engineering for Construct Identification with Large Language Models",
                    "url": "https://consensus.app/papers/details/ed8b7750e584565a9e11fef426261141/?utm_source=claude_desktop",
                    "authors": "Kylie L. Anglin et al.",
                    "year": 2025
                },
                {
                    "n": 121,
                    "title": "A Looming Replication Crisis in Evaluating Behavior in Language Models? Evidence and Solutions",
                    "url": "https://consensus.app/papers/details/2f8248eb637850c89ee0577ac7859450/?utm_source=claude_desktop",
                    "authors": "Laurène Vaugrante et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did it do to biased answers?": [
        {
            "area": "prompting",
            "claimId": "prompting-119",
            "claim": "Emotion-inducing text in a prompt can change model behavior beyond tone: anxiety-inducing prompts increased GPT-3.5's biased answers",
            "grade": "moderate",
            "boundary": "GPT-3.5 in 2023, and a 2025 study where traumatic narratives raised GPT-4's self-reported anxiety",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Inducing anxiety in large language models increases exploration and bias",
                    "url": "https://consensus.app/papers/details/646c29ab018c53d4b8ae1f801cddc5e1/?utm_source=claude_desktop",
                    "authors": "Julian Coda-Forno et al.",
                    "year": 2023
                },
                {
                    "n": 123,
                    "title": "Assessing and alleviating state anxiety in large language models",
                    "url": "https://consensus.app/papers/details/43a02cf9447f56d3bc78ea2d1085bd3f/?utm_source=claude_desktop",
                    "authors": "Ziv Ben-Zion et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did it say the examples mainly do?": [
        {
            "area": "prompting",
            "claimId": "prompting-150",
            "claim": "A well-written zero-shot prompt can beat a few-shot prompt, because the examples locate a known task more than they teach a new one",
            "grade": "moderate",
            "boundary": "GPT-3 in 2021. Later work in `-143` measures the two effects separately",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Prompt Programming for Large Language Models: Beyond the Few-Shot Paradigm",
                    "url": "https://consensus.app/papers/details/dad29aef87ef54e493a9708428cd936a/?utm_source=claude_desktop",
                    "authors": "Laria Reynolds et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did it suggest about the model?": [
        {
            "area": "prompting",
            "claimId": "prompting-78",
            "claim": "On instruction-tuned chat models, asking for chain of thought stops helping on tasks where the model already reasons by default: zero-shot chain of thought gave no gain on arithmetic for ChatGPT while it still helped other reasoning tasks",
            "grade": "moderate",
            "boundary": "ChatGPT in 2023, and the 2025 report in `-07` found the same on recent non-reasoning models that reason unprompted. The boundary is whether the model already writes steps without being asked",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "When do you need Chain-of-Thought Prompting for ChatGPT?",
                    "url": "https://consensus.app/papers/details/29d740b5cca1554da6e690fb9eb86307/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did Markdown reliably add, per a 2026 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-36",
            "claim": "No prompt format gives a reliable advantage: across five models, markdown did not beat plain text, prose or tables, and one 35B model preferred plain text",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-35`. Markdown cost 22 to 37 percent more tokens than plain text",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-170",
            "claim": "One prompt format, such as Markdown, works best for every model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study found that neither pre-registered format ordering held across five models, a 2024 study found the best template varied by model, and 2025 and 2026 studies found Markdown or JSON helped one model and not another. Serves Prompt Format & Wording",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "Does Prompt Formatting Have Any Impact on LLM Performance?",
                    "url": "https://consensus.app/papers/details/b89c18d943325614ab95df279c66a900/?utm_source=claude_desktop",
                    "authors": "Jia He et al.",
                    "year": 2024
                },
                {
                    "n": 180,
                    "title": "The Hidden Structure - Improving Legal Document Understanding Through Explicit Text Formatting",
                    "url": "https://consensus.app/papers/details/1799f8be26aa5532bbd12d436994b932/?utm_source=claude_desktop",
                    "authors": "Christian Braun et al.",
                    "year": 2025
                },
                {
                    "n": 181,
                    "title": "PromptResponse: Optimizing Prompts for LLM Coding Tasks",
                    "url": "https://consensus.app/papers/details/03b4e849fda75d5d85edc06d1ae2c436/?utm_source=claude_desktop",
                    "authors": "Erik Thureck et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did most of the variants achieve?": [
        {
            "area": "prompting",
            "claimId": "prompting-191",
            "claim": "On a hard judgment task such as forecasting, most prompt variants gave negligible gains, and some popular strategies lowered accuracy",
            "grade": "moderate",
            "boundary": "38 prompts on Claude 3.5 Sonnet, Claude 3.5 Haiku, GPT-4o and Llama 3.1 405B, plus o1 and o1-mini, in 2025. Prompting the model to reason in a Bayesian way hurt most",
            "role": "key",
            "sources": [
                {
                    "n": 205,
                    "title": "Prompt Engineering Large Language Models' Forecasting Capabilities",
                    "url": "https://consensus.app/papers/details/0defd7d51cc9595d9008f0360ccc12d0/?utm_source=claude_desktop",
                    "authors": "P. Schoenegger et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-123",
            "claim": "Learning prompt tricks such as role-play and \"think step by step\" is what makes someone good at prompting",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2024 randomized experiment found that training on writing clear requirements gave 20 percent gains against 1 percent for conventional trick-based training, a 2025 study found personas and chain of thought gave the smallest and least consistent gains, and a 2024 replication found most tricks had no significant effect on newer models. Serves Technique Choice & Portability",
            "role": "distractor",
            "sources": [
                {
                    "n": 127,
                    "title": "What Should We Engineer in Prompts? Training Humans in Requirement-Driven LLM Use",
                    "url": "https://consensus.app/papers/details/9ceab5344cde5be58301dfdb030ab96f/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Empirical Prompt Engineering for Construct Identification with Large Language Models",
                    "url": "https://consensus.app/papers/details/ed8b7750e584565a9e11fef426261141/?utm_source=claude_desktop",
                    "authors": "Kylie L. Anglin et al.",
                    "year": 2025
                },
                {
                    "n": 121,
                    "title": "A Looming Replication Crisis in Evaluating Behavior in Language Models? Evidence and Solutions",
                    "url": "https://consensus.app/papers/details/2f8248eb637850c89ee0577ac7859450/?utm_source=claude_desktop",
                    "authors": "Laurène Vaugrante et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did one example usually do to sensitivity?": [
        {
            "area": "prompting",
            "claimId": "prompting-17",
            "claim": "Adding even one few-shot exemplar almost always reduces prompt sensitivity substantially",
            "grade": "moderate",
            "boundary": "Measured across open models with a log-likelihood sensitivity index. It reduces sensitivity, and does not remove it. The models were Llama 2 7B and 13B, Llama 3 8B, Mistral 7B and OLMo 1B and 7B in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "POSIX: A Prompt Sensitivity Index For Large Language Models",
                    "url": "https://consensus.app/papers/details/5d09fb1f8ece531195227300368bfffb/?utm_source=claude_desktop",
                    "authors": "Anwoy Chatterjee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did one off-path call do to the next?": [
        {
            "area": "prompting",
            "claimId": "prompting-68",
            "claim": "Agent drift is self-reinforcing: each tool call off the usual solution path raises the probability that the next call is also off the path by 22.7 percentage points",
            "grade": "moderate",
            "boundary": "22 frontier models on 108 tool-use tasks, three runs each, 2026. The gap only opens after the first half of the trajectory",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Capable but Unreliable: Canonical Path Deviation as a Causal Mechanism of Agent Failure in Long-Horizon Tasks",
                    "url": "https://consensus.app/papers/details/eb28987ebb3e511a89069028929fec72/?utm_source=claude_desktop",
                    "authors": "Wilson Y. Lee",
                    "year": 2026
                }
            ]
        }
    ],
    "What did politeness mainly improve in a 2025 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-130",
            "claim": "Polite prompts mainly change the style of the answer: they raised linguistic sophistication by 14.1 percent with smaller effects on accuracy",
            "grade": "moderate",
            "boundary": "150 semantically matched prompt pairs on DistilGPT2 in 2025, a model named by a 2026 paper that cites this study (arXiv 2604.16275), because the primary text could not be fetched. It fits `-43`, where tone moved accuracy little",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "The Influence of Prompt Politeness on Response Quality in Large Language Models",
                    "url": "https://consensus.app/papers/details/86b46ecee9aa5f76a29158a842ef3498/?utm_source=claude_desktop",
                    "authors": "Taoufiq Zarra et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-46",
            "claim": "Politeness or pressure in a prompt reliably improves output quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Tone effects on 2025 models were small and mostly not significant, coercive tone on four deployed assistants compressed answers without measurable loss, and no direction holds across models and languages. Offered payment was not searched, see `## Open gaps`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "Does Tone Change the Answer? Evaluating Prompt Politeness Effects on Modern LLMs: GPT, Gemini, and LLaMA",
                    "url": "https://consensus.app/papers/details/3a9b95a79d865a7e92352abe1f6b5e80/?utm_source=claude_desktop",
                    "authors": "Han-Yu Cai et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 45,
                    "title": "No Universal Courtesy: A Cross-Linguistic, Multi-Model Study of Politeness Effects on LLMs Using the PLUM Corpus",
                    "url": "https://consensus.app/papers/details/005c5be8e36a535cab6bb8372c5a6d01/?utm_source=claude_desktop",
                    "authors": "Hitesh Mehta et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Tone Perturbations as Trust Probes: Evaluating Behavioral Stability of LLMs in Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/afb35639e3555f7e9c604a7bf520528e/?utm_source=claude_desktop",
                    "authors": "Mohamad Kassab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did some of those edits introduce?": [
        {
            "area": "prompting",
            "claimId": "prompting-136",
            "claim": "Prompts inside software are managed ad hoc: only 21.9 percent of prompt changes are explained in a commit message, and prompts are rarely reused",
            "grade": "moderate",
            "boundary": "1,262 prompt changes in 243 GitHub repositories in 2024, plus a 2025 survey of 74 software professionals. Changes also introduced logical inconsistencies",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Prompting in the Wild: An Empirical Study of Prompt Evolution in Software Repositories",
                    "url": "https://consensus.app/papers/details/8c6f173e8c345deea3b9b812a76c974f/?utm_source=claude_desktop",
                    "authors": "Mahan Tafreshipour et al.",
                    "year": 2024
                },
                {
                    "n": 143,
                    "title": "Prompts as Software Engineering Artifacts: A Research Agenda and Preliminary Findings",
                    "url": "https://consensus.app/papers/details/9864adac7901576f8b93b50f7de137ce/?utm_source=claude_desktop",
                    "authors": "Hugo Villamizar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did studies of open models find?": [
        {
            "area": "prompting",
            "claimId": "prompting-14",
            "claim": "Format sensitivity does not go away with a larger model, with more few-shot examples, or with instruction tuning",
            "grade": "moderate",
            "boundary": "Measured on open models. Larger models are somewhat more robust, see `-16`, but the effect does not vanish. The models were LLaMA-2 7B to 70B and Falcon-7B in 2023, and Llama 2, Llama 3 8B, Mistral 7B and OLMo in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                },
                {
                    "n": 16,
                    "title": "POSIX: A Prompt Sensitivity Index For Large Language Models",
                    "url": "https://consensus.app/papers/details/5d09fb1f8ece531195227300368bfffb/?utm_source=claude_desktop",
                    "authors": "Anwoy Chatterjee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did studies on advanced models report?": [
        {
            "area": "prompting",
            "claimId": "prompting-09",
            "claim": "Prompting techniques developed for earlier models can give reduced or negative benefit when applied to advanced models, and simple zero-shot prompting is sometimes better",
            "grade": "moderate",
            "boundary": "Five software engineering tasks. Techniques that supply execution feedback or precise task guidance did keep their benefit. Measured on GPT-4o and the reasoning model o1 in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did studies on GPT-3 and later models find?": [
        {
            "area": "prompting",
            "claimId": "prompting-93",
            "claim": "Few-shot accuracy depends on the order of the examples: reordering the same examples moves accuracy from near chance to near state of the art on some tasks",
            "grade": "strong",
            "boundary": "Four independent lines of work: GPT-2 and GPT-3 in 2021, open models in 2024, and several models in 2025 where choosing the order gained 6 to 10.5 points. Causal decoder models were more order-sensitive than prefix models",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Calibrate Before Use: Improving Few-Shot Performance of Language Models",
                    "url": "https://consensus.app/papers/details/8cde71822ba95c199fba9f61418ee3fc/?utm_source=claude_desktop",
                    "authors": "Tony Zhao et al.",
                    "year": 2021
                },
                {
                    "n": 90,
                    "title": "What Makes a Good Order of Examples in In-Context Learning",
                    "url": "https://consensus.app/papers/details/c7005dc72e9a58d59318e2af86dfd96c/?utm_source=claude_desktop",
                    "authors": "Qi Guo et al.",
                    "year": 2024
                },
                {
                    "n": 91,
                    "title": "Addressing Order Sensitivity of In-Context Demonstration Examples in Causal Language Models",
                    "url": "https://consensus.app/papers/details/c4c204e058915e7d98a96063eba4acea/?utm_source=claude_desktop",
                    "authors": "Yanzheng Xiang et al.",
                    "year": 2024
                },
                {
                    "n": 92,
                    "title": "OptiSeq: Optimizing Example Ordering for In-Context Learning",
                    "url": "https://consensus.app/papers/details/b55facd9ec885a979f93f509e22ab6b4/?utm_source=claude_desktop",
                    "authors": "R. Bhope et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did such choices do to the labels?": [
        {
            "area": "prompting",
            "claimId": "prompting-155",
            "claim": "A change as small as a trailing space can flip a model's answer, and asking for XML output changed labels drastically",
            "grade": "moderate",
            "boundary": "ChatGPT-era models on text classification in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "The Butterfly Effect of Altering Prompts: How Small Changes and Jailbreaks Affect Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/f276068303475c999b2343bdb9a48d52/?utm_source=claude_desktop",
                    "authors": "A. Salinas et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did such framing do to answer quality?": [
        {
            "area": "prompting",
            "claimId": "prompting-128",
            "claim": "Escalating authority and confirmatory framing in a prompt lowered response quality in every frontier model tested",
            "grade": "moderate",
            "boundary": "GPT-5, Claude Sonnet 4.6, Gemini 3.1 Pro and Mistral Large in an exploratory 2026 study of 100 responses, scored by an LLM judge. Correlations ran from -0.54 to -0.73",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "When AI Tells You What You Want to Hear: Sycophantic Behavior of Large Language Models in Dementia Care Settings",
                    "url": "https://consensus.app/papers/details/4c9242d62c4c515e97cc097eae769f13/?utm_source=claude_desktop",
                    "authors": "C. Kolb",
                    "year": 2026
                }
            ]
        }
    ],
    "What did such text do to GPT-4?": [
        {
            "area": "prompting",
            "claimId": "prompting-119",
            "claim": "Emotion-inducing text in a prompt can change model behavior beyond tone: anxiety-inducing prompts increased GPT-3.5's biased answers",
            "grade": "moderate",
            "boundary": "GPT-3.5 in 2023, and a 2025 study where traumatic narratives raised GPT-4's self-reported anxiety",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Inducing anxiety in large language models increases exploration and bias",
                    "url": "https://consensus.app/papers/details/646c29ab018c53d4b8ae1f801cddc5e1/?utm_source=claude_desktop",
                    "authors": "Julian Coda-Forno et al.",
                    "year": 2023
                },
                {
                    "n": 123,
                    "title": "Assessing and alleviating state anxiety in large language models",
                    "url": "https://consensus.app/papers/details/43a02cf9447f56d3bc78ea2d1085bd3f/?utm_source=claude_desktop",
                    "authors": "Ziv Ben-Zion et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did tests of 162 roles find for accuracy?": [
        {
            "area": "prompting",
            "claimId": "prompting-85",
            "claim": "Adding a persona to the system prompt does not improve accuracy on factual questions, and which persona helps on a given question is close to random",
            "grade": "moderate",
            "boundary": "162 roles, four model families and 2,410 factual questions in 2024. Picking the best persona automatically did no better than picking at random",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "When \"A Helpful Assistant\" Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models",
                    "url": "https://consensus.app/papers/details/a54a5cf0761d51e88feecc5cd53af7db/?utm_source=claude_desktop",
                    "authors": "Mingqian Zheng et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that request do to the labels?": [
        {
            "area": "prompting",
            "claimId": "prompting-155",
            "claim": "A change as small as a trailing space can flip a model's answer, and asking for XML output changed labels drastically",
            "grade": "moderate",
            "boundary": "ChatGPT-era models on text classification in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "The Butterfly Effect of Altering Prompts: How Small Changes and Jailbreaks Affect Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/f276068303475c999b2343bdb9a48d52/?utm_source=claude_desktop",
                    "authors": "A. Salinas et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the 2024 study blame for the drift?": [
        {
            "area": "prompting",
            "claimId": "prompting-158",
            "claim": "A system-prompt instruction drifts within eight rounds of conversation",
            "grade": "moderate",
            "boundary": "LLaMA2-chat-70B and GPT-3.5 in 2024, measured in self-chats between two instructed chatbots. The authors trace it to attention decaying over long exchanges",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Measuring and Controlling Instruction (In)Stability in Language Model Dialogs",
                    "url": "https://consensus.app/papers/details/7f0d2d2184fd5ac5856585a73f2a5b04/?utm_source=claude_desktop",
                    "authors": "Kenneth Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the aligned role significantly change in 2026?": [
        {
            "area": "prompting",
            "claimId": "prompting-87",
            "claim": "An aligned expert role increases how much detail an answer gives without changing its factual accuracy",
            "grade": "moderate",
            "boundary": "A 2026 repeated-measures experiment on GPT-5.3 with 60 questions in computer science and nutrition, plus the 2026 study of 38 roles in `-41`",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Role Prompting: Style or Substance? Evaluating Expert Personas in Large Language Models",
                    "url": "https://consensus.app/papers/details/a337025d7fe25930b2b8a4f191e4c1c8/?utm_source=claude_desktop",
                    "authors": "Moshe Leiba et al.",
                    "year": 2026
                },
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the best model score on a realistic one?": [
        {
            "area": "prompting",
            "claimId": "prompting-61",
            "claim": "Frontier models that score near perfect on earlier multi-turn benchmarks score below 50 percent on a realistic one: the best, Claude 3.5 Sonnet of June 2024, reached 41.4 percent",
            "grade": "moderate",
            "boundary": "One 2025 benchmark scored by an LLM judge with instance-level rubrics, in fair agreement with human raters",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "MultiChallenge: A Realistic Multi-Turn Conversation Evaluation Benchmark Challenging to Frontier LLMs",
                    "url": "https://consensus.app/papers/details/e327a616fbd359b0b3d4d6922db8e1e5/?utm_source=claude_desktop",
                    "authors": "Ved Sirdeshmukh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the expert role change in a 2026 experiment?": [
        {
            "area": "prompting",
            "claimId": "prompting-87",
            "claim": "An aligned expert role increases how much detail an answer gives without changing its factual accuracy",
            "grade": "moderate",
            "boundary": "A 2026 repeated-measures experiment on GPT-5.3 with 60 questions in computer science and nutrition, plus the 2026 study of 38 roles in `-41`",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Role Prompting: Style or Substance? Evaluating Expert Personas in Large Language Models",
                    "url": "https://consensus.app/papers/details/a337025d7fe25930b2b8a4f191e4c1c8/?utm_source=claude_desktop",
                    "authors": "Moshe Leiba et al.",
                    "year": 2026
                },
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the expert role change most?": [
        {
            "area": "prompting",
            "claimId": "prompting-41",
            "claim": "Persona prompting reshapes the response more than it improves capability: it increases expertise depth while it reduces clarity, and its gains depend on model capacity, domain and prompt language",
            "grade": "moderate",
            "boundary": "Two 2026 studies, one with 1,140 open-ended questions and one on MMLU and MMLU-Redux across several models and languages. Personas did best on advisory questions in medicine and psychology",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the models handle better than expected?": [
        {
            "area": "prompting",
            "claimId": "prompting-162",
            "claim": "Over a very long chaotic conversation, models kept key facts and instructions better than expected, while they still often skipped parts of multi-part instructions",
            "grade": "moderate",
            "boundary": "A GPT-4 variant and DeepSeek in 2025, over a 200-turn test. The boundary is retrieval of a stated fact against compliance with a detailed instruction",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Quantifying Laziness, Decoding Suboptimality, and Context Degradation in Large Language Models",
                    "url": "https://consensus.app/papers/details/de9f5fb7bfd5549da609e69345566e87/?utm_source=claude_desktop",
                    "authors": "Yi Ma et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the original 2022 study find?": [
        {
            "area": "prompting",
            "claimId": "prompting-01",
            "claim": "Chain-of-thought prompting, supplying worked intermediate steps as exemplars, improves arithmetic, commonsense and symbolic reasoning in sufficiently large models",
            "grade": "strong",
            "boundary": "The original result is 2022-era models at 540B parameters. The effect is real and replicated. The size of it does not transfer to later models, see `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Chain of Thought Prompting Elicits Reasoning in Large Language Models",
                    "url": "https://consensus.app/papers/details/5537f874605a58abbbe3a1019b3d9f90/?utm_source=claude_desktop",
                    "authors": "Jason Wei et al.",
                    "year": 2022
                },
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the persona study find?": [
        {
            "area": "prompting",
            "claimId": "prompting-39",
            "claim": "Assigning an expert persona usually produces a positive or a non-significant change in task performance, not a reliable gain",
            "grade": "moderate",
            "boundary": "Nine 2025 state-of-the-art models across 27 tasks, plus a 2026 study of 1,140 questions and 38 roles that found only small aggregate differences between conditions",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the test cases do to accuracy?": [
        {
            "area": "prompting",
            "claimId": "prompting-30",
            "claim": "Including test cases in the prompt improved code-generation accuracy in all 16 model and dataset combinations tested, by 6.09 percent on average",
            "grade": "moderate",
            "boundary": "Eight models, three Python benchmarks. Python only, and the mechanism proposed is specification clarification rather than the tests themselves. The models were GPT-4o, GPT-4o mini, Claude 3.5 Sonnet, Claude 3.5 Haiku and Qwen Coder 3B to 32B in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Model-Agnostic Empirical Evaluation of Test-Driven Prompt Engineering on Improving Accuracy and Efficiency in Large Language Models Python Code Generation",
                    "url": "https://consensus.app/papers/details/ac6e9f599ada5fbbb10c72e072a1a56d/?utm_source=claude_desktop",
                    "authors": "Muhammad Rizqullah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did they find for most techniques?": [
        {
            "area": "prompting",
            "claimId": "prompting-118",
            "claim": "Well-known prompting techniques often fail to replicate on newer models: chain of thought, emotional prompts, expert prompts and re-reading showed no significant difference on nearly every test",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4o, Gemini 1.5 Pro, Claude 3 Opus and Llama 3 in 2024, on double-checked reasoning benchmark subsets. The authors name the methodological weaknesses in the original studies",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "A Looming Replication Crisis in Evaluating Behavior in Language Models? Evidence and Solutions",
                    "url": "https://consensus.app/papers/details/2f8248eb637850c89ee0577ac7859450/?utm_source=claude_desktop",
                    "authors": "Laurène Vaugrante et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-123",
            "claim": "Learning prompt tricks such as role-play and \"think step by step\" is what makes someone good at prompting",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2024 randomized experiment found that training on writing clear requirements gave 20 percent gains against 1 percent for conventional trick-based training, a 2025 study found personas and chain of thought gave the smallest and least consistent gains, and a 2024 replication found most tricks had no significant effect on newer models. Serves Technique Choice & Portability",
            "role": "distractor",
            "sources": [
                {
                    "n": 127,
                    "title": "What Should We Engineer in Prompts? Training Humans in Requirement-Driven LLM Use",
                    "url": "https://consensus.app/papers/details/9ceab5344cde5be58301dfdb030ab96f/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Empirical Prompt Engineering for Construct Identification with Large Language Models",
                    "url": "https://consensus.app/papers/details/ed8b7750e584565a9e11fef426261141/?utm_source=claude_desktop",
                    "authors": "Kylie L. Anglin et al.",
                    "year": 2025
                },
                {
                    "n": 121,
                    "title": "A Looming Replication Crisis in Evaluating Behavior in Language Models? Evidence and Solutions",
                    "url": "https://consensus.app/papers/details/2f8248eb637850c89ee0577ac7859450/?utm_source=claude_desktop",
                    "authors": "Laurène Vaugrante et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did urgency do to the code?": [
        {
            "area": "prompting",
            "claimId": "prompting-127",
            "claim": "Urgency framing in a code-generation prompt lowered the correctness and the security of the generated code",
            "grade": "moderate",
            "boundary": "Eight persuasion tactics on five open-weight models in 2026, on LiveCodeBench and SWE-bench Verified",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Do influence tactics matter? investigating prompt framing effects in LLM code generation",
                    "url": "https://consensus.app/papers/details/d3307d9dd0c15145b56292522df2759d/?utm_source=claude_desktop",
                    "authors": "Alexandrina Deaconu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-122",
            "claim": "Threatening the model makes it perform better",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A public 2025 endorsement was tested in the same report as `-121` and showed no significant effect, and urgency framings in 2026 code-generation prompts lowered correctness and security, see `-127`. Serves Personas & Tone",
            "role": "distractor",
            "sources": [
                {
                    "n": 125,
                    "title": "Prompting Science Report 3: I'll pay you or I'll kill you - but will you care?",
                    "url": "https://consensus.app/papers/details/ab49aef4d23e5b18b21c79ffb92413d1/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 126,
                    "title": "Do influence tactics matter? investigating prompt framing effects in LLM code generation",
                    "url": "https://consensus.app/papers/details/d3307d9dd0c15145b56292522df2759d/?utm_source=claude_desktop",
                    "authors": "Alexandrina Deaconu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do evaluations covering 14 techniques say?": [
        {
            "area": "prompting",
            "claimId": "prompting-10",
            "claim": "No prompting technique is best across tasks and models: the effective choice varies with the dataset, the model and the task type",
            "grade": "strong",
            "boundary": "Three independent evaluations covering 14 techniques, 10 software engineering tasks, 5 clinical tasks and 6 general benchmarks. The models were GPT-3.5, Gemini and Llama 2 in 2024, DeepSeek-V3, Qwen2.5-Coder-32B, Llama 3.3 70B and o3-mini in 2025, and Gemma 2, Llama 3 and Mistral in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "An Empirical Evaluation of Prompting Strategies for Large Language Models in Zero-Shot Clinical Natural Language Processing",
                    "url": "https://consensus.app/papers/details/554ba0e87c3354d2bbc5dc0624ffe23c/?utm_source=claude_desktop",
                    "authors": "Sonish Sivarajkumar et al.",
                    "year": 2024
                },
                {
                    "n": 10,
                    "title": "Which Prompting Technique Should I Use? An Empirical Investigation of Prompting Techniques for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0963971c33695efcbe99d5fb6d8f1189/?utm_source=claude_desktop",
                    "authors": "Enio Garcia et al.",
                    "year": 2025
                },
                {
                    "n": 11,
                    "title": "Optimizing Large Language Models: A Deep Dive into Effective Prompt Engineering Techniques",
                    "url": "https://consensus.app/papers/details/05fb2e16b2585d08bb7ca721cce583f1/?utm_source=claude_desktop",
                    "authors": "Minjun Son et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-57",
            "claim": "A prompt library tuned for one team's task and model carries its advantage to other tasks and models",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. No technique is best across tasks, the best template does not transfer even within a model family, and reusing a prompt on a new model usually does worse than a prompt optimized for it",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "Which Prompting Technique Should I Use? An Empirical Investigation of Prompting Techniques for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0963971c33695efcbe99d5fb6d8f1189/?utm_source=claude_desktop",
                    "authors": "Enio Garcia et al.",
                    "year": 2025
                },
                {
                    "n": 57,
                    "title": "Mind Your Format: Towards Consistent Evaluation of In-Context Learning Improvements",
                    "url": "https://consensus.app/papers/details/3cb8478a1bfe5bbca40130d89118cb4b/?utm_source=claude_desktop",
                    "authors": "Anton Voronov et al.",
                    "year": 2024
                },
                {
                    "n": 58,
                    "title": "PromptBridge: Cross-Model Prompt Transfer for Large Language Models",
                    "url": "https://consensus.app/papers/details/5188b67b3b4a5b8b9d2e1d897d7ff9b5/?utm_source=claude_desktop",
                    "authors": "Yaxuan Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do models do with such feedback over time?": [
        {
            "area": "prompting",
            "claimId": "prompting-159",
            "claim": "As a conversation grows, a model gradually forgets the user's corrective feedback and rolls back to its own earlier answer",
            "grade": "moderate",
            "boundary": "Numerous 2024 models on question answering, translation and email writing. Prompts that recall and repeat the feedback helped",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "RefuteBench: Evaluating Refuting Instruction-Following for Large Language Models",
                    "url": "https://consensus.app/papers/details/07c138279e3b53e5b4904c4877d8226e/?utm_source=claude_desktop",
                    "authors": "Jianhao Yan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does 2022 evidence suggest about the payoff?": [
        {
            "area": "prompting",
            "claimId": "prompting-98",
            "claim": "The gain from carefully selected examples shrinks as models grow: a learned selection policy gave 5.8 percent on GPT-2 and less on larger GPT-3 models",
            "grade": "moderate",
            "boundary": "GPT-2 and GPT-3 in 2022. It predates instruction tuning, so the direction is the claim and not the size",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Active Example Selection for In-Context Learning",
                    "url": "https://consensus.app/papers/details/d8a57e9761915d45a3751e3697058348/?utm_source=claude_desktop",
                    "authors": "Yiming Zhang et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does 2024 drift evidence say that test misses?": [
        {
            "area": "prompting",
            "claimId": "prompting-158",
            "claim": "A system-prompt instruction drifts within eight rounds of conversation",
            "grade": "moderate",
            "boundary": "LLaMA2-chat-70B and GPT-3.5 in 2024, measured in self-chats between two instructed chatbots. The authors trace it to attention decaying over long exchanges",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Measuring and Controlling Instruction (In)Stability in Language Model Dialogs",
                    "url": "https://consensus.app/papers/details/7f0d2d2184fd5ac5856585a73f2a5b04/?utm_source=claude_desktop",
                    "authors": "Kenneth Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does 2024 evidence suggest?": [
        {
            "area": "prompting",
            "claimId": "prompting-145",
            "claim": "GPT-4o and Gemini 1.5 Pro kept improving with up to about 2,000 examples, while an open multimodal model did not benefit",
            "grade": "moderate",
            "boundary": "14 multimodal datasets in 2024, with Llama 3.2-Vision as the open model",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Many-Shot In-Context Learning in Multimodal Foundation Models",
                    "url": "https://consensus.app/papers/details/29f625ab3eb75d1c90af666f10e17c07/?utm_source=claude_desktop",
                    "authors": "Yi-Xing Jiang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does 2025 evidence say about that preference?": [
        {
            "area": "prompting",
            "claimId": "prompting-152",
            "claim": "The reasoning traces that train a model best are the ones people find hardest to read",
            "grade": "moderate",
            "boundary": "LLaMA and Qwen models fine-tuned on DeepSeek-R1 traces and three alternatives in 2025, rated by 100 participants",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Do Cognitively Interpretable Reasoning Traces Improve LLM Performance?",
                    "url": "https://consensus.app/papers/details/ddf4e05500f7590cb67c3828567030ea/?utm_source=claude_desktop",
                    "authors": "Siddhant Bhambri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does 2026 evidence predict for classification accuracy?": [
        {
            "area": "prompting",
            "claimId": "prompting-89",
            "claim": "Expert personas improve alignment on generative tasks while they damage accuracy on discriminative ones",
            "grade": "moderate",
            "boundary": "One 2026 study on instruction-tuned and reasoning models that varied task type, prompt length and placement of the persona",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Expert Personas Improve LLM Alignment but Damage Accuracy: Bootstrapping Intent-Based Persona Routing with PRISM",
                    "url": "https://consensus.app/papers/details/83802ef46fdb50458418dbb91abfa8a6/?utm_source=claude_desktop",
                    "authors": "Zizhao Hu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does 2026 evidence recommend over prompt-level resets?": [
        {
            "area": "prompting",
            "claimId": "prompting-163",
            "claim": "After a topic switch, the earlier topic keeps leaking into the next answer, and a prompt-level \"reset\" instruction is unreliable and often makes it worse",
            "grade": "moderate",
            "boundary": "Five leading 2026 models. The carry-over is strongest in the first 100 to 200 tokens of an answer and shows mostly in style",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "Quantifying Semantic Inertia in Large Language Models Under Rapid Topic Switching",
                    "url": "https://consensus.app/papers/details/af86e81f727a546aa9f746af902edb87/?utm_source=claude_desktop",
                    "authors": "Jun-Xin Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does 2026 evidence suggest about the next call?": [
        {
            "area": "prompting",
            "claimId": "prompting-68",
            "claim": "Agent drift is self-reinforcing: each tool call off the usual solution path raises the probability that the next call is also off the path by 22.7 percentage points",
            "grade": "moderate",
            "boundary": "22 frontier models on 108 tool-use tasks, three runs each, 2026. The gap only opens after the first half of the trajectory",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Capable but Unreliable: Canonical Path Deviation as a Causal Mechanism of Agent Failure in Long-Horizon Tasks",
                    "url": "https://consensus.app/papers/details/eb28987ebb3e511a89069028929fec72/?utm_source=claude_desktop",
                    "authors": "Wilson Y. Lee",
                    "year": 2026
                }
            ]
        }
    ],
    "What does a 2026 synthesis of agent studies warn?": [
        {
            "area": "prompting",
            "claimId": "prompting-69",
            "claim": "Agent failures compound nonlinearly with task length, strong sub-task performance does not reliably become end-to-end success, and added scaffolding does not consistently improve reliability",
            "grade": "moderate",
            "boundary": "A 2026 synthesis of 27 benchmark, taxonomy and audit papers from 2023 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Beyond the Leaderboard: A Synthesis of Tool-Use, Planning, and Reasoning Failures in Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/86dffe21659059d8a29457cb572f30b1/?utm_source=claude_desktop",
                    "authors": "Wael S. Albayaydh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-70",
            "claim": "An agent that succeeds at each step of a task will succeed at the whole task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Per-step reliability below 1 compounds across steps, and sub-task success does not translate into end-to-end success",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                },
                {
                    "n": 67,
                    "title": "Beyond the Leaderboard: A Synthesis of Tool-Use, Planning, and Reasoning Failures in Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/86dffe21659059d8a29457cb572f30b1/?utm_source=claude_desktop",
                    "authors": "Wael S. Albayaydh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does evidence across five models and three languages say?": [
        {
            "area": "prompting",
            "claimId": "prompting-44",
            "claim": "The direction of the politeness effect is not stable: it varies by model, by language and by model generation",
            "grade": "moderate",
            "boundary": "2024 work on English, Chinese and Japanese found rude prompts hurt. A 2025 test of ChatGPT-4o found very rude prompts scored 84.8 percent against 80.8 percent for very polite. A 2026 study across five models and three languages found no universal direction",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Should We Respect LLMs? A Cross-Lingual Study on the Influence of Prompt Politeness on LLM Performance",
                    "url": "https://consensus.app/papers/details/43a4a2bd28775bc89b58a305a163f6e9/?utm_source=claude_desktop",
                    "authors": "Ziqi Yin et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Mind Your Tone: Investigating How Prompt Politeness Affects LLM Accuracy (short paper)",
                    "url": "https://consensus.app/papers/details/39bd657b10fe5d82b8f0f4b39c47890d/?utm_source=claude_desktop",
                    "authors": "Om Dobariya et al.",
                    "year": 2025
                },
                {
                    "n": 45,
                    "title": "No Universal Courtesy: A Cross-Linguistic, Multi-Model Study of Politeness Effects on LLMs Using the PLUM Corpus",
                    "url": "https://consensus.app/papers/details/005c5be8e36a535cab6bb8372c5a6d01/?utm_source=claude_desktop",
                    "authors": "Hitesh Mehta et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-46",
            "claim": "Politeness or pressure in a prompt reliably improves output quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Tone effects on 2025 models were small and mostly not significant, coercive tone on four deployed assistants compressed answers without measurable loss, and no direction holds across models and languages. Offered payment was not searched, see `## Open gaps`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "Does Tone Change the Answer? Evaluating Prompt Politeness Effects on Modern LLMs: GPT, Gemini, and LLaMA",
                    "url": "https://consensus.app/papers/details/3a9b95a79d865a7e92352abe1f6b5e80/?utm_source=claude_desktop",
                    "authors": "Han-Yu Cai et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 45,
                    "title": "No Universal Courtesy: A Cross-Linguistic, Multi-Model Study of Politeness Effects on LLMs Using the PLUM Corpus",
                    "url": "https://consensus.app/papers/details/005c5be8e36a535cab6bb8372c5a6d01/?utm_source=claude_desktop",
                    "authors": "Hitesh Mehta et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Tone Perturbations as Trust Probes: Evaluating Behavioral Stability of LLMs in Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/afb35639e3555f7e9c604a7bf520528e/?utm_source=claude_desktop",
                    "authors": "Mohamad Kassab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does evidence from 14 techniques suggest?": [
        {
            "area": "prompting",
            "claimId": "prompting-10",
            "claim": "No prompting technique is best across tasks and models: the effective choice varies with the dataset, the model and the task type",
            "grade": "strong",
            "boundary": "Three independent evaluations covering 14 techniques, 10 software engineering tasks, 5 clinical tasks and 6 general benchmarks. The models were GPT-3.5, Gemini and Llama 2 in 2024, DeepSeek-V3, Qwen2.5-Coder-32B, Llama 3.3 70B and o3-mini in 2025, and Gemma 2, Llama 3 and Mistral in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "An Empirical Evaluation of Prompting Strategies for Large Language Models in Zero-Shot Clinical Natural Language Processing",
                    "url": "https://consensus.app/papers/details/554ba0e87c3354d2bbc5dc0624ffe23c/?utm_source=claude_desktop",
                    "authors": "Sonish Sivarajkumar et al.",
                    "year": 2024
                },
                {
                    "n": 10,
                    "title": "Which Prompting Technique Should I Use? An Empirical Investigation of Prompting Techniques for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0963971c33695efcbe99d5fb6d8f1189/?utm_source=claude_desktop",
                    "authors": "Enio Garcia et al.",
                    "year": 2025
                },
                {
                    "n": 11,
                    "title": "Optimizing Large Language Models: A Deep Dive into Effective Prompt Engineering Techniques",
                    "url": "https://consensus.app/papers/details/05fb2e16b2585d08bb7ca721cce583f1/?utm_source=claude_desktop",
                    "authors": "Minjun Son et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-57",
            "claim": "A prompt library tuned for one team's task and model carries its advantage to other tasks and models",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. No technique is best across tasks, the best template does not transfer even within a model family, and reusing a prompt on a new model usually does worse than a prompt optimized for it",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "Which Prompting Technique Should I Use? An Empirical Investigation of Prompting Techniques for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0963971c33695efcbe99d5fb6d8f1189/?utm_source=claude_desktop",
                    "authors": "Enio Garcia et al.",
                    "year": 2025
                },
                {
                    "n": 57,
                    "title": "Mind Your Format: Towards Consistent Evaluation of In-Context Learning Improvements",
                    "url": "https://consensus.app/papers/details/3cb8478a1bfe5bbca40130d89118cb4b/?utm_source=claude_desktop",
                    "authors": "Anton Voronov et al.",
                    "year": 2024
                },
                {
                    "n": 58,
                    "title": "PromptBridge: Cross-Model Prompt Transfer for Large Language Models",
                    "url": "https://consensus.app/papers/details/5188b67b3b4a5b8b9d2e1d897d7ff9b5/?utm_source=claude_desktop",
                    "authors": "Yaxuan Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that request mainly add?": [
        {
            "area": "prompting",
            "claimId": "prompting-07",
            "claim": "For models with explicit built-in reasoning, asking for chain of thought produces marginal or no accuracy gain while significantly increasing time and tokens",
            "grade": "moderate",
            "boundary": "Two independent studies, both on 2025-era reasoning models. Many recent models perform the reasoning whether or not it is requested",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that single example prove?": [
        {
            "area": "prompting",
            "claimId": "prompting-126",
            "claim": "Offering a tip or making a threat has no significant effect on benchmark accuracy, while single questions swing either way unpredictably",
            "grade": "moderate",
            "boundary": "One 2025 report on GPQA and MMLU-Pro across several 2025 models, from the series in `-07`. The per-question swings are the reason a single-question demo proves nothing",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Prompting Science Report 3: I'll pay you or I'll kill you - but will you care?",
                    "url": "https://consensus.app/papers/details/ab49aef4d23e5b18b21c79ffb92413d1/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-121",
            "claim": "Offering to tip the model improves its answers",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2025 report tested this commonly shared tactic on GPQA and MMLU-Pro with several 2025 models and found no significant effect on benchmark accuracy, see `-126`. Serves Personas & Tone",
            "role": "distractor",
            "sources": [
                {
                    "n": 125,
                    "title": "Prompting Science Report 3: I'll pay you or I'll kill you - but will you care?",
                    "url": "https://consensus.app/papers/details/ab49aef4d23e5b18b21c79ffb92413d1/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that suggest about the 2023 explanation of encouragement?": [
        {
            "area": "prompting",
            "claimId": "prompting-120",
            "claim": "On 2023 and early 2024 models, negative emotional stimuli also raised benchmark scores, which shows the effect was not about encouragement",
            "grade": "moderate",
            "boundary": "Five models including GPT-4 across 45 tasks in 2024. The replication in `-118` found no such effect on later models",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "NegativePrompt: Leveraging Psychology for Large Language Models Enhancement via Negative Emotional Stimuli",
                    "url": "https://consensus.app/papers/details/4c6e0e125b5c592a81e2adb4e5e191b0/?utm_source=claude_desktop",
                    "authors": "Xu Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the 2025 evidence say that demo proves?": [
        {
            "area": "prompting",
            "claimId": "prompting-126",
            "claim": "Offering a tip or making a threat has no significant effect on benchmark accuracy, while single questions swing either way unpredictably",
            "grade": "moderate",
            "boundary": "One 2025 report on GPQA and MMLU-Pro across several 2025 models, from the series in `-07`. The per-question swings are the reason a single-question demo proves nothing",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Prompting Science Report 3: I'll pay you or I'll kill you - but will you care?",
                    "url": "https://consensus.app/papers/details/ab49aef4d23e5b18b21c79ffb92413d1/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-121",
            "claim": "Offering to tip the model improves its answers",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2025 report tested this commonly shared tactic on GPQA and MMLU-Pro with several 2025 models and found no significant effect on benchmark accuracy, see `-126`. Serves Personas & Tone",
            "role": "distractor",
            "sources": [
                {
                    "n": 125,
                    "title": "Prompting Science Report 3: I'll pay you or I'll kill you - but will you care?",
                    "url": "https://consensus.app/papers/details/ab49aef4d23e5b18b21c79ffb92413d1/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the evidence predict for its advantage?": [
        {
            "area": "prompting",
            "claimId": "prompting-15",
            "claim": "Format performance correlates only weakly between models, so a prompt tuned on one model does not carry its advantage to another",
            "grade": "moderate",
            "boundary": "This is what makes single-format model comparisons methodologically unsound, which is the argument the source makes. Measured on LLaMA-2 7B, 13B and 70B, Falcon-7B and Falcon-7B-Instruct in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-32",
            "claim": "A prompt that performs well on one model performs well on another",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Format performance correlates only weakly between models, and a single semantics-preserving perturbation reorders model rankings in 63 percent of cases. This is also why a single-format model comparison does not settle which model is better",
            "role": "distractor",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                },
                {
                    "n": 17,
                    "title": "Brittlebench: Quantifying LLM robustness via prompt sensitivity",
                    "url": "https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop",
                    "authors": "Angelika Romanou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the evidence predict for the winner?": [
        {
            "area": "prompting",
            "claimId": "prompting-15",
            "claim": "Format performance correlates only weakly between models, so a prompt tuned on one model does not carry its advantage to another",
            "grade": "moderate",
            "boundary": "This is what makes single-format model comparisons methodologically unsound, which is the argument the source makes. Measured on LLaMA-2 7B, 13B and 70B, Falcon-7B and Falcon-7B-Instruct in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-32",
            "claim": "A prompt that performs well on one model performs well on another",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Format performance correlates only weakly between models, and a single semantics-preserving perturbation reorders model rankings in 63 percent of cases. This is also why a single-format model comparison does not settle which model is better",
            "role": "distractor",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                },
                {
                    "n": 17,
                    "title": "Brittlebench: Quantifying LLM robustness via prompt sensitivity",
                    "url": "https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop",
                    "authors": "Angelika Romanou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the extra instruction usually buy?": [
        {
            "area": "prompting",
            "claimId": "prompting-07",
            "claim": "For models with explicit built-in reasoning, asking for chain of thought produces marginal or no accuracy gain while significantly increasing time and tokens",
            "grade": "moderate",
            "boundary": "Two independent studies, both on 2025-era reasoning models. Many recent models perform the reasoning whether or not it is requested",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the extra sampling mostly buy now?": [
        {
            "area": "prompting",
            "claimId": "prompting-186",
            "claim": "Self-consistency buys little on a strong modern model: 20 samples added 0.4 points on HotpotQA and 1.6 on MATH-500 while the token cost grew almost linearly",
            "grade": "moderate",
            "boundary": "Gemini 2.5 models in 2025. Gains plateaued early and sometimes fell at high sample counts. The 2022 gains in `-08` were on far weaker models",
            "role": "key",
            "sources": [
                {
                    "n": 197,
                    "title": "Self-Consistency Is Losing Its Edge: Diminishing Returns and Rising Costs in Modern LLMs",
                    "url": "https://consensus.app/papers/details/f6f528b768f5590db0fba4b9eb0b5f7b/?utm_source=claude_desktop",
                    "authors": "Chiyan Loo",
                    "year": 2025
                }
            ]
        }
    ],
    "What drove most of the few-shot gain instead?": [
        {
            "area": "prompting",
            "claimId": "prompting-142",
            "claim": "The correctness of the labels in few-shot examples matters little: random labels barely hurt, while the label space, the input distribution and the format drive the gain",
            "grade": "moderate",
            "boundary": "12 models including GPT-3 on classification and multiple choice in 2022",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Rethinking the Role of Demonstrations: What Makes In-Context Learning Work?",
                    "url": "https://consensus.app/papers/details/ea3b18a112975801b1e8159110055c9f/?utm_source=claude_desktop",
                    "authors": "Sewon Min et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What else rose besides accuracy in a 2026 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-116",
            "claim": "Positive emotional framing made answers more accurate and less toxic and also more sycophantic",
            "grade": "moderate",
            "boundary": "One 2026 study with prompt sets generated by GPT-4o mini at several emotion intensities. Accuracy and agreement with the user moved together",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "The Role of Emotional Stimuli and Intensity in Shaping Large Language Model Behavior",
                    "url": "https://consensus.app/papers/details/b6581973d379584791684b45eec94b92/?utm_source=claude_desktop",
                    "authors": "Ameen Patel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What found more errors in a 2024 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-168",
            "claim": "Testing a prompt against the old and new model side by side finds about twice as many migration errors as checking outputs by hand",
            "grade": "moderate",
            "boundary": "A 2024 user study of a regression-testing tool for model migration",
            "role": "key",
            "sources": [
                {
                    "n": 179,
                    "title": "RETAIN: Interactive Tool for Regression Testing Guided LLM Migration",
                    "url": "https://consensus.app/papers/details/98fdea3a22945f1ebcdeae7769a6880c/?utm_source=claude_desktop",
                    "authors": "Tanay Dixit et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What gave better answers in a 2025 experiment?": [
        {
            "area": "prompting",
            "claimId": "prompting-105",
            "claim": "Branching a conversation to isolate an exploration gives better answers than one long linear thread, and cut the context by 58 percent",
            "grade": "moderate",
            "boundary": "A 2025 controlled experiment with 30 software engineering scenarios. The gain concentrated in complex scenarios with distant explorations",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Context Branching for LLM Conversations: A Version Control Approach to Exploratory Programming",
                    "url": "https://consensus.app/papers/details/8bac046f7c2f580692a233fca0fb5e5c/?utm_source=claude_desktop",
                    "authors": "Bhargav Chickmagalur Nanjundappa et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened on larger GPT-3 models?": [
        {
            "area": "prompting",
            "claimId": "prompting-98",
            "claim": "The gain from carefully selected examples shrinks as models grow: a learned selection policy gave 5.8 percent on GPT-2 and less on larger GPT-3 models",
            "grade": "moderate",
            "boundary": "GPT-2 and GPT-3 in 2022. It predates instruction tuning, so the direction is the claim and not the size",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Active Example Selection for In-Context Learning",
                    "url": "https://consensus.app/papers/details/d8a57e9761915d45a3751e3697058348/?utm_source=claude_desktop",
                    "authors": "Yiming Zhang et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What happened to accuracy on AQuA, a math word-problem set?": [
        {
            "area": "prompting",
            "claimId": "prompting-90",
            "claim": "A designed role-play prompt raised ChatGPT's zero-shot accuracy on reasoning benchmarks, from 53.5 to 63.8 percent on AQuA, and acted as a trigger for step-by-step reasoning",
            "grade": "moderate",
            "boundary": "ChatGPT in 2023 across twelve reasoning benchmarks. The 2024 replication in `-118` found no significant effect for expert prompting on later models, so the generation is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Better Zero-Shot Reasoning with Role-Play Prompting",
                    "url": "https://consensus.app/papers/details/716f741dd36c5095aa1e6b28ae9b0523/?utm_source=claude_desktop",
                    "authors": "Ao-Bo Kong et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What happened to answer quality in four 2026 frontier models?": [
        {
            "area": "prompting",
            "claimId": "prompting-128",
            "claim": "Escalating authority and confirmatory framing in a prompt lowered response quality in every frontier model tested",
            "grade": "moderate",
            "boundary": "GPT-5, Claude Sonnet 4.6, Gemini 3.1 Pro and Mistral Large in an exploratory 2026 study of 100 responses, scored by an LLM judge. Correlations ran from -0.54 to -0.73",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "When AI Tells You What You Want to Hear: Sycophantic Behavior of Large Language Models in Dementia Care Settings",
                    "url": "https://consensus.app/papers/details/4c9242d62c4c515e97cc097eae769f13/?utm_source=claude_desktop",
                    "authors": "C. Kolb",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to benchmark scores?": [
        {
            "area": "prompting",
            "claimId": "prompting-120",
            "claim": "On 2023 and early 2024 models, negative emotional stimuli also raised benchmark scores, which shows the effect was not about encouragement",
            "grade": "moderate",
            "boundary": "Five models including GPT-4 across 45 tasks in 2024. The replication in `-118` found no such effect on later models",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "NegativePrompt: Leveraging Psychology for Large Language Models Enhancement via Negative Emotional Stimuli",
                    "url": "https://consensus.app/papers/details/4c6e0e125b5c592a81e2adb4e5e191b0/?utm_source=claude_desktop",
                    "authors": "Xu Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happened to code accuracy?": [
        {
            "area": "prompting",
            "claimId": "prompting-30",
            "claim": "Including test cases in the prompt improved code-generation accuracy in all 16 model and dataset combinations tested, by 6.09 percent on average",
            "grade": "moderate",
            "boundary": "Eight models, three Python benchmarks. Python only, and the mechanism proposed is specification clarification rather than the tests themselves. The models were GPT-4o, GPT-4o mini, Claude 3.5 Sonnet, Claude 3.5 Haiku and Qwen Coder 3B to 32B in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Model-Agnostic Empirical Evaluation of Test-Driven Prompt Engineering on Improving Accuracy and Efficiency in Large Language Models Python Code Generation",
                    "url": "https://consensus.app/papers/details/ac6e9f599ada5fbbb10c72e072a1a56d/?utm_source=claude_desktop",
                    "authors": "Muhammad Rizqullah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to faithfulness as training went on?": [
        {
            "area": "prompting",
            "claimId": "prompting-179",
            "claim": "Reinforcement learning on outcomes makes a chain of thought more faithful at first and then plateaus, and when the training raises reward hacking the model does not say so more often",
            "grade": "moderate",
            "boundary": "State-of-the-art 2025 reasoning models across six hint types, where reveal rates were often below 20 percent, plus a 2025 study where 88 percent of reward hacks went unverbalized after ordinary RL",
            "role": "key",
            "sources": [
                {
                    "n": 188,
                    "title": "Reasoning Models Don't Always Say What They Think",
                    "url": "https://consensus.app/papers/details/cb4df336895759b985161106c3178917/?utm_source=claude_desktop",
                    "authors": "Yanda Chen et al.",
                    "year": 2025
                },
                {
                    "n": 189,
                    "title": "Teaching Models to Verbalize Reward Hacking in Chain-of-Thought Reasoning",
                    "url": "https://consensus.app/papers/details/bd41671e8aa356d8b1dac5fec845fc2d/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happened to fully compliant responses by 80 rules?": [
        {
            "area": "prompting",
            "claimId": "prompting-35",
            "claim": "As the number of simultaneous rules in a system prompt grows from 10 to 160, the rate of fully compliant responses falls to zero by 80 rules for every model, format and placement tested",
            "grade": "moderate",
            "boundary": "One controlled study, five 2026 models, a synthetic contamination-free corpus. Placement mattered at least as much as format, and its direction was model-specific",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-77",
            "claim": "A longer and more detailed prompt produces a better answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts in 2024 to 2026 work: irrelevant length degrades reasoning, compliance collapses as rules accumulate, and moderate compression can improve long-context results. What holds is specificity, see `-37`, which is not the same thing as length",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "An Empirical Study on Prompt Compression for Large Language Models",
                    "url": "https://consensus.app/papers/details/2f7631ffeb4a5a338850d7553bd7c9e6/?utm_source=claude_desktop",
                    "authors": "Zheng Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to its accuracy by the third turn?": [
        {
            "area": "prompting",
            "claimId": "prompting-60",
            "claim": "Instruction-following accuracy falls with each additional turn, even for a reasoning model: o1-preview dropped from 0.877 at the first turn to 0.707 at the third",
            "grade": "moderate",
            "boundary": "14 models in 2024 across eight languages. Non-Latin scripts had higher error rates",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Multi-IF: Benchmarking LLMs on Multi-Turn and Multilingual Instructions Following",
                    "url": "https://consensus.app/papers/details/563d0ffdfb2154f38ab8c0fbd8556086/?utm_source=claude_desktop",
                    "authors": "Yun He et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happened to model accuracy on some of them?": [
        {
            "area": "prompting",
            "claimId": "prompting-04",
            "claim": "Chain of thought reduces accuracy on tasks where deliberation makes humans worse, by up to 36.3 points absolute on one model",
            "grade": "moderate",
            "boundary": "Six tasks drawn from cognitive psychology. Three showed a clear drop and the rest were mixed, so the effect is task-shaped rather than general. Measured on o1-preview, GPT-4o, Claude 3.5 Sonnet, Claude 3 Opus, Gemini 1.5 Pro and Llama 3 models in 2024, and the 36.3-point drop was on o1-preview",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happened to stability across rephrasings?": [
        {
            "area": "prompting",
            "claimId": "prompting-107",
            "claim": "Scaling and instruction tuning make a model more stable across natural rephrasings of the same question, but pockets of variability remain at every difficulty level",
            "grade": "moderate",
            "boundary": "GPT, LLaMA and BLOOM families in a 2024 Nature study. The same work found larger models give plausible wrong answers more often",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happened to task performance in 2026?": [
        {
            "area": "prompting",
            "claimId": "prompting-172",
            "claim": "Reformatting a coding task as JSON made GPT-4o's code a little more efficient and stable, while letting a model rewrite the prompt made results worse",
            "grade": "moderate",
            "boundary": "GPT-4o on five variants of HumanEval in 2026, over 8,200 executions",
            "role": "key",
            "sources": [
                {
                    "n": 181,
                    "title": "PromptResponse: Optimizing Prompts for LLM Coding Tasks",
                    "url": "https://consensus.app/papers/details/03b4e849fda75d5d85edc06d1ae2c436/?utm_source=claude_desktop",
                    "authors": "Erik Thureck et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to task performance?": [
        {
            "area": "prompting",
            "claimId": "prompting-40",
            "claim": "Irrelevant details in a persona, such as a name or a hobby, can drop task performance by almost 30 percentage points",
            "grade": "moderate",
            "boundary": "The same nine 2025 models as `-39`. Mitigation strategies worked only for the largest, most capable models",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to task success in a 2026 benchmark?": [
        {
            "area": "prompting",
            "claimId": "prompting-101",
            "claim": "When a dialogue carries superseded or withdrawn requirements, task success falls, and tracking the active requirements explicitly closes only part of the gap",
            "grade": "moderate",
            "boundary": "Eight models in 2026. Mean task score fell from 0.476 to 0.384, and even the true final state did not recover single-turn performance",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "When Users Change Their Minds: Measuring and Repairing Intent Drift in LLM Agents",
                    "url": "https://consensus.app/papers/details/af93e38472ee50f5b88190c5730f75b2/?utm_source=claude_desktop",
                    "authors": "Yan-Jie Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to the odds of the next call?": [
        {
            "area": "prompting",
            "claimId": "prompting-68",
            "claim": "Agent drift is self-reinforcing: each tool call off the usual solution path raises the probability that the next call is also off the path by 22.7 percentage points",
            "grade": "moderate",
            "boundary": "22 frontier models on 108 tool-use tasks, three runs each, 2026. The gap only opens after the first half of the trajectory",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Capable but Unreliable: Canonical Path Deviation as a Causal Mechanism of Agent Failure in Long-Horizon Tasks",
                    "url": "https://consensus.app/papers/details/eb28987ebb3e511a89069028929fec72/?utm_source=claude_desktop",
                    "authors": "Wilson Y. Lee",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens if you stop once answers agree?": [
        {
            "area": "prompting",
            "claimId": "prompting-187",
            "claim": "Stopping the sampling once the answers agree keeps the accuracy of self-consistency at a fraction of the cost: up to 7.9 times fewer samples with under 0.1 points lost",
            "grade": "strong",
            "boundary": "Three independent methods: adaptive stopping on 17 datasets and three LLMs in 2023, early stopping that cut GSM8K samples by 80 percent in 2024, and confidence-weighted voting that cut samples by over 40 percent across nine models in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 198,
                    "title": "Let's Sample Step by Step: Adaptive-Consistency for Efficient Reasoning and Coding with LLMs",
                    "url": "https://consensus.app/papers/details/8b94a8b7faa8514d8a9b3480fd4d31f6/?utm_source=claude_desktop",
                    "authors": "Pranjal Aggarwal et al.",
                    "year": 2023
                },
                {
                    "n": 199,
                    "title": "Escape Sky-high Cost: Early-stopping Self-Consistency for Multi-step Reasoning",
                    "url": "https://consensus.app/papers/details/c0d24b27ef4557209cbb989f93bcf4e2/?utm_source=claude_desktop",
                    "authors": "Yi-Wei Li et al.",
                    "year": 2024
                },
                {
                    "n": 200,
                    "title": "Confidence Improves Self-Consistency in LLMs",
                    "url": "https://consensus.app/papers/details/425ec6bdbe0d5ca581bf388c30078b75/?utm_source=claude_desktop",
                    "authors": "Amir Taubenfeld et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to accuracy?": [
        {
            "area": "prompting",
            "claimId": "prompting-34",
            "claim": "Padding a reasoning question with irrelevant text degrades accuracy at input lengths far shorter than the model's technical maximum",
            "grade": "moderate",
            "boundary": "One controlled study on 2024-era models, with the same sample padded to several lengths, padding types and positions. The trend appeared in every version of the dataset",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-77",
            "claim": "A longer and more detailed prompt produces a better answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts in 2024 to 2026 work: irrelevant length degrades reasoning, compliance collapses as rules accumulate, and moderate compression can improve long-context results. What holds is specificity, see `-37`, which is not the same thing as length",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "An Empirical Study on Prompt Compression for Large Language Models",
                    "url": "https://consensus.app/papers/details/2f7631ffeb4a5a338850d7553bd7c9e6/?utm_source=claude_desktop",
                    "authors": "Zheng Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to fully compliant answers as rules pile up?": [
        {
            "area": "prompting",
            "claimId": "prompting-35",
            "claim": "As the number of simultaneous rules in a system prompt grows from 10 to 160, the rate of fully compliant responses falls to zero by 80 rules for every model, format and placement tested",
            "grade": "moderate",
            "boundary": "One controlled study, five 2026 models, a synthetic contamination-free corpus. Placement mattered at least as much as format, and its direction was model-specific",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-77",
            "claim": "A longer and more detailed prompt produces a better answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts in 2024 to 2026 work: irrelevant length degrades reasoning, compliance collapses as rules accumulate, and moderate compression can improve long-context results. What holds is specificity, see `-37`, which is not the same thing as length",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "An Empirical Study on Prompt Compression for Large Language Models",
                    "url": "https://consensus.app/papers/details/2f7631ffeb4a5a338850d7553bd7c9e6/?utm_source=claude_desktop",
                    "authors": "Zheng Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to its sensitivity to wording?": [
        {
            "area": "prompting",
            "claimId": "prompting-17",
            "claim": "Adding even one few-shot exemplar almost always reduces prompt sensitivity substantially",
            "grade": "moderate",
            "boundary": "Measured across open models with a log-likelihood sensitivity index. It reduces sensitivity, and does not remove it. The models were Llama 2 7B and 13B, Llama 3 8B, Mistral 7B and OLMo 1B and 7B in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "POSIX: A Prompt Sensitivity Index For Large Language Models",
                    "url": "https://consensus.app/papers/details/5d09fb1f8ece531195227300368bfffb/?utm_source=claude_desktop",
                    "authors": "Anwoy Chatterjee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happens to prompts that worked on the old version?": [
        {
            "area": "prompting",
            "claimId": "prompting-164",
            "claim": "A model upgrade that raises the aggregate score still breaks items that used to work: up to 8.3 percent of items reliably regressed on an upgrade that gained 7.3 points",
            "grade": "strong",
            "boundary": "Four independent studies: Llama 1 to Llama 2 in 2024, the GPT-5.4 to GPT-5.6 sequence in 2026, six update pairs across three task families in 2026, and fixed judging prompts across Gemini, GPT, Qwen and Llama versions in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "MUSCLE: A Model Update Strategy for Compatible LLM Evolution",
                    "url": "https://consensus.app/papers/details/12d0be6faae756958d8fb0050a030f96/?utm_source=claude_desktop",
                    "authors": "J. Echterhoff et al.",
                    "year": 2024
                },
                {
                    "n": 172,
                    "title": "What Aggregate Scores Miss: Measuring Item-Level Regressions in Commercial LLM API Migrations",
                    "url": "https://consensus.app/papers/details/961d2490743f57faa109b2e431aeb650/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                },
                {
                    "n": 173,
                    "title": "No Universal Signal Predicts Sample-Level LLM Regression under Version Updates",
                    "url": "https://consensus.app/papers/details/bbb6606d60c755c39e18cc2357741da6/?utm_source=claude_desktop",
                    "authors": "Jiang-li Sheng et al.",
                    "year": 2026
                },
                {
                    "n": 174,
                    "title": "The Impact of Backbone Evolution on LLM-Based Relevance Assessments",
                    "url": "https://consensus.app/papers/details/660337092d825655abfae5797015d4a0/?utm_source=claude_desktop",
                    "authors": "Chu-Chun Yu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-169",
            "claim": "Upgrading to a newer version of the same model can only improve the results of an existing prompt",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names the assumption and finds no consistent gain from newer versions under fixed prompts, item-level regressions coexist with aggregate gains, and silent updates degraded working prompts. Serves Technique Choice & Portability",
            "role": "distractor",
            "sources": [
                {
                    "n": 174,
                    "title": "The Impact of Backbone Evolution on LLM-Based Relevance Assessments",
                    "url": "https://consensus.app/papers/details/660337092d825655abfae5797015d4a0/?utm_source=claude_desktop",
                    "authors": "Chu-Chun Yu et al.",
                    "year": 2026
                },
                {
                    "n": 172,
                    "title": "What Aggregate Scores Miss: Measuring Item-Level Regressions in Commercial LLM API Migrations",
                    "url": "https://consensus.app/papers/details/961d2490743f57faa109b2e431aeb650/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                },
                {
                    "n": 176,
                    "title": "(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs",
                    "url": "https://consensus.app/papers/details/cd839e2b82a95cd9acd5b958863bf6cd/?utm_source=claude_desktop",
                    "authors": "Wanqing Ma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What happens to reasoning accuracy?": [
        {
            "area": "prompting",
            "claimId": "prompting-34",
            "claim": "Padding a reasoning question with irrelevant text degrades accuracy at input lengths far shorter than the model's technical maximum",
            "grade": "moderate",
            "boundary": "One controlled study on 2024-era models, with the same sample padded to several lengths, padding types and positions. The trend appeared in every version of the dataset",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-77",
            "claim": "A longer and more detailed prompt produces a better answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts in 2024 to 2026 work: irrelevant length degrades reasoning, compliance collapses as rules accumulate, and moderate compression can improve long-context results. What holds is specificity, see `-37`, which is not the same thing as length",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "An Empirical Study on Prompt Compression for Large Language Models",
                    "url": "https://consensus.app/papers/details/2f7631ffeb4a5a338850d7553bd7c9e6/?utm_source=claude_desktop",
                    "authors": "Zheng Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to stability across rephrased questions?": [
        {
            "area": "prompting",
            "claimId": "prompting-107",
            "claim": "Scaling and instruction tuning make a model more stable across natural rephrasings of the same question, but pockets of variability remain at every difficulty level",
            "grade": "moderate",
            "boundary": "GPT, LLaMA and BLOOM families in a 2024 Nature study. The same work found larger models give plausible wrong answers more often",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Larger and more instructable language models become less reliable",
                    "url": "https://consensus.app/papers/details/490ececa7dd25c1a83b08a11da572074/?utm_source=claude_desktop",
                    "authors": "Lexin Zhou et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What improved calibration without lowering accuracy in 2025?": [
        {
            "area": "prompting",
            "claimId": "prompting-115",
            "claim": "Sampling answers across paraphrases of the prompt improves the calibration of a model's uncertainty without lowering accuracy",
            "grade": "moderate",
            "boundary": "One 2025 study on black-box models. It treats prompt sensitivity as a source of uncertainty instead of noise",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Mapping from Meaning: Addressing the Miscalibration of Prompt-Sensitive Language Models",
                    "url": "https://consensus.app/papers/details/606419a038d856fda82d7a0cf15a0d2e/?utm_source=claude_desktop",
                    "authors": "Kyle Cox et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the largest accuracy swing studies have measured?": [
        {
            "area": "prompting",
            "claimId": "prompting-13",
            "claim": "Model output is highly sensitive to meaning-preserving changes in prompt format, with differences of up to 76 accuracy points across plausible formats on one open model",
            "grade": "strong",
            "boundary": "Three independent lines of work reach this. The 76-point figure is LLaMA-2-13B in a few-shot setting, which is near the worst case rather than typical",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                },
                {
                    "n": 15,
                    "title": "The Butterfly Effect of Altering Prompts: How Small Changes and Jailbreaks Affect Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/f276068303475c999b2343bdb9a48d52/?utm_source=claude_desktop",
                    "authors": "A. Salinas et al.",
                    "year": 2024
                },
                {
                    "n": 16,
                    "title": "POSIX: A Prompt Sensitivity Index For Large Language Models",
                    "url": "https://consensus.app/papers/details/5d09fb1f8ece531195227300368bfffb/?utm_source=claude_desktop",
                    "authors": "Anwoy Chatterjee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What often breaks first in a 2026 test?": [
        {
            "area": "prompting",
            "claimId": "prompting-111",
            "claim": "A content-preserving rewording of a closed-form prompt often pushes the model out of the requested answer format, so exact-match scoring silently fails",
            "grade": "moderate",
            "boundary": "Five compact 2025 models on 900 prompts: about 78 percent of variant responses drifted out of the answer space. Task structure predicted it more than the model",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Paraphrase-Induced Output-Mode Collapse: When LLMs Break Character Under Semantically Equivalent Inputs",
                    "url": "https://consensus.app/papers/details/d9b15c62dd6255f69d36c1bbd25a4abe/?utm_source=claude_desktop",
                    "authors": "Aofan Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What often happens to the reply's format?": [
        {
            "area": "prompting",
            "claimId": "prompting-111",
            "claim": "A content-preserving rewording of a closed-form prompt often pushes the model out of the requested answer format, so exact-match scoring silently fails",
            "grade": "moderate",
            "boundary": "Five compact 2025 models on 900 prompts: about 78 percent of variant responses drifted out of the answer space. Task structure predicted it more than the model",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Paraphrase-Induced Output-Mode Collapse: When LLMs Break Character Under Semantically Equivalent Inputs",
                    "url": "https://consensus.app/papers/details/d9b15c62dd6255f69d36c1bbd25a4abe/?utm_source=claude_desktop",
                    "authors": "Aofan Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What often matched them in a 2026 comparison?": [
        {
            "area": "prompting",
            "claimId": "prompting-109",
            "claim": "Training a model for prompt robustness leaves a large gap: the best-to-worst prompt gap stayed at 40 to 57 percent of performance",
            "grade": "moderate",
            "boundary": "A 2026 controlled comparison of robustness fine-tuning methods on open models. Training on one template per batch did as well as the specialized objectives",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Prompt-Robust Language Models: Which Training Strategies Work?",
                    "url": "https://consensus.app/papers/details/fd744d4136305581a5c3167c1a0f02bf/?utm_source=claude_desktop",
                    "authors": "Frederic Sadrieh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What persisted after the velocity gains faded?": [
        {
            "area": "prompting",
            "claimId": "prompting-26",
            "claim": "Repositories that adopt coding agents show persistent quality costs, with static-analysis warnings up about 18 percent and cognitive complexity up about 39 percent",
            "grade": "moderate",
            "boundary": "Open-source repositories, difference-in-differences with matched controls. Velocity gains faded while the quality effects did not",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "AI IDEs or Autonomous Agents? Measuring the Impact of Coding Agents on Software Development",
                    "url": "https://consensus.app/papers/details/7eb14decaee75d12bffd4e4c45e71bd9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What removed the bias in a 2025 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-153",
            "claim": "The order and the labels of options in a prompt bias the answer, telling the model the order was randomized does not help, and averaging over a full set of prompt variants removes the bias",
            "grade": "moderate",
            "boundary": "Five full-factorial experiments on GPT-3, GPT-4 and Llama 3.1 in 2025. GPT-4 was not uniformly less biased than GPT-3",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Prompt architecture induces methodological artifacts in large language models",
                    "url": "https://consensus.app/papers/details/997ebb9c8e7e5b40826559009947754d/?utm_source=claude_desktop",
                    "authors": "M. Brucks et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What risk did a 2026 study find?": [
        {
            "area": "prompting",
            "claimId": "prompting-116",
            "claim": "Positive emotional framing made answers more accurate and less toxic and also more sycophantic",
            "grade": "moderate",
            "boundary": "One 2026 study with prompt sets generated by GPT-4o mini at several emotion intensities. Accuracy and agreement with the user moved together",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "The Role of Emotional Stimuli and Intensity in Shaping Large Language Model Behavior",
                    "url": "https://consensus.app/papers/details/b6581973d379584791684b45eec94b92/?utm_source=claude_desktop",
                    "authors": "Ameen Patel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What risk do the extra details carry?": [
        {
            "area": "prompting",
            "claimId": "prompting-40",
            "claim": "Irrelevant details in a persona, such as a name or a hobby, can drop task performance by almost 30 percentage points",
            "grade": "moderate",
            "boundary": "The same nine 2025 models as `-39`. Mitigation strategies worked only for the largest, most capable models",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What sets whether that scoring overstates or understates sensitivity?": [
        {
            "area": "prompting",
            "claimId": "prompting-71",
            "claim": "Heuristic scoring distorts measured prompt sensitivity in a direction set by the task format: token-F1 overstates it on open-ended tasks and exact match understates it on multiple choice",
            "grade": "moderate",
            "boundary": "Nine 2026 models from five families, 43,200 prompt-response-judge triples. Task format predicted the direction more strongly than model family or scale",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Prompt Sensitivity or Evaluation Artifact? A Task-Aware Analysis for Large Language Models",
                    "url": "https://consensus.app/papers/details/82f03028f5c556afae5661b609112cac/?utm_source=claude_desktop",
                    "authors": "Sayumi Muthukumarana et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of answers obeyed every rule?": [
        {
            "area": "prompting",
            "claimId": "prompting-35",
            "claim": "As the number of simultaneous rules in a system prompt grows from 10 to 160, the rate of fully compliant responses falls to zero by 80 rules for every model, format and placement tested",
            "grade": "moderate",
            "boundary": "One controlled study, five 2026 models, a synthetic contamination-free corpus. Placement mattered at least as much as format, and its direction was model-specific",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-77",
            "claim": "A longer and more detailed prompt produces a better answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts in 2024 to 2026 work: irrelevant length degrades reasoning, compliance collapses as rules accumulate, and moderate compression can improve long-context results. What holds is specificity, see `-37`, which is not the same thing as length",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "An Empirical Study on Prompt Compression for Large Language Models",
                    "url": "https://consensus.app/papers/details/2f7631ffeb4a5a338850d7553bd7c9e6/?utm_source=claude_desktop",
                    "authors": "Zheng Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of prompt-design studies lacked a non-prompt baseline?": [
        {
            "area": "prompting",
            "claimId": "prompting-29",
            "claim": "The prompting literature frequently lacks a baseline: 61 percent of prompt-design studies in a review of 114 papers report no comparison against a non-prompt approach",
            "grade": "moderate",
            "boundary": "Medical domain scoping review, 2022 to 2024. It is a statement about the evidence base, which is why a ledger is the right place to grade it",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Prompt Engineering Paradigms for Medical Applications: Scoping Review",
                    "url": "https://consensus.app/papers/details/4596c4df590b52198dcf29a37255348b/?utm_source=claude_desktop",
                    "authors": "Jamil Zaghir et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share survived at the latest revision?": [
        {
            "area": "prompting",
            "claimId": "prompting-73",
            "claim": "Issues that AI coding assistants introduce tend to persist: 22.7 percent of tracked AI-introduced issues still survived at the latest revision",
            "grade": "moderate",
            "boundary": "302,600 verified AI-authored commits in 6,299 GitHub repositories, five 2025-era assistants. Code smells were 89.3 percent of the issues",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Debt Behind the AI Boom: A Large-Scale Empirical Study of AI-Generated Code in the Wild",
                    "url": "https://consensus.app/papers/details/24c4f851daf157afa7c6cc0d689d94bf/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share were explained in a commit message?": [
        {
            "area": "prompting",
            "claimId": "prompting-136",
            "claim": "Prompts inside software are managed ad hoc: only 21.9 percent of prompt changes are explained in a commit message, and prompts are rarely reused",
            "grade": "moderate",
            "boundary": "1,262 prompt changes in 243 GitHub repositories in 2024, plus a 2025 survey of 74 software professionals. Changes also introduced logical inconsistencies",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Prompting in the Wild: An Empirical Study of Prompt Evolution in Software Repositories",
                    "url": "https://consensus.app/papers/details/8c6f173e8c345deea3b9b812a76c974f/?utm_source=claude_desktop",
                    "authors": "Mahan Tafreshipour et al.",
                    "year": 2024
                },
                {
                    "n": 143,
                    "title": "Prompts as Software Engineering Artifacts: A Research Agenda and Preliminary Findings",
                    "url": "https://consensus.app/papers/details/9864adac7901576f8b93b50f7de137ce/?utm_source=claude_desktop",
                    "authors": "Hugo Villamizar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should your release plan expect?": [
        {
            "area": "prompting",
            "claimId": "prompting-166",
            "claim": "Silent updates to a hosted model can make a working prompt worse, and a structured migration of the prompt can recover the lost reliability",
            "grade": "moderate",
            "boundary": "A 2023 case study on toxicity detection over evolving APIs, and a 2025 enterprise case study across successive GPT upgrades",
            "role": "key",
            "sources": [
                {
                    "n": 176,
                    "title": "(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs",
                    "url": "https://consensus.app/papers/details/cd839e2b82a95cd9acd5b958863bf6cd/?utm_source=claude_desktop",
                    "authors": "Wanqing Ma et al.",
                    "year": 2023
                },
                {
                    "n": 177,
                    "title": "Prompt Migration: Stabilizing GenAI Applications with Evolving Large Language Models",
                    "url": "https://consensus.app/papers/details/9ea4c17603f4547aa923fc9a8a46f2d7/?utm_source=claude_desktop",
                    "authors": "Shivani Tripathi et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-169",
            "claim": "Upgrading to a newer version of the same model can only improve the results of an existing prompt",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names the assumption and finds no consistent gain from newer versions under fixed prompts, item-level regressions coexist with aggregate gains, and silent updates degraded working prompts. Serves Technique Choice & Portability",
            "role": "distractor",
            "sources": [
                {
                    "n": 174,
                    "title": "The Impact of Backbone Evolution on LLM-Based Relevance Assessments",
                    "url": "https://consensus.app/papers/details/660337092d825655abfae5797015d4a0/?utm_source=claude_desktop",
                    "authors": "Chu-Chun Yu et al.",
                    "year": 2026
                },
                {
                    "n": 172,
                    "title": "What Aggregate Scores Miss: Measuring Item-Level Regressions in Commercial LLM API Migrations",
                    "url": "https://consensus.app/papers/details/961d2490743f57faa109b2e431aeb650/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                },
                {
                    "n": 176,
                    "title": "(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs",
                    "url": "https://consensus.app/papers/details/cd839e2b82a95cd9acd5b958863bf6cd/?utm_source=claude_desktop",
                    "authors": "Wanqing Ma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What trade-off did a 2026 study find?": [
        {
            "area": "prompting",
            "claimId": "prompting-41",
            "claim": "Persona prompting reshapes the response more than it improves capability: it increases expertise depth while it reduces clarity, and its gains depend on model capacity, domain and prompt language",
            "grade": "moderate",
            "boundary": "Two 2026 studies, one with 1,140 open-ended questions and one on MMLU and MMLU-Redux across several models and languages. Personas did best on advisory questions in medicine and psychology",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What usually happens afterwards?": [
        {
            "area": "prompting",
            "claimId": "prompting-59",
            "claim": "When a model makes a wrong assumption early in a conversation, it relies on it and rarely recovers",
            "grade": "moderate",
            "boundary": "The same 2025 study as `-58`, over 200,000 simulated conversations. Models also attempted final solutions too early",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "LLMs Get Lost In Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/8ff7f82bbc5a58e5bd4555da58530b27/?utm_source=claude_desktop",
                    "authors": "Philippe Laban et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What usually works better than another correction?": [
        {
            "area": "prompting",
            "claimId": "prompting-100",
            "claim": "Consolidating a multi-turn conversation into one explicit prompt recovers much of the multi-turn loss",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 methods: entropy-triggered consolidation with a 56.6 percent average gain, background condensation across 13 models, and a mediator that rewrites user turns into explicit instructions",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "ERGO: Entropy-guided Resetting for Generation Optimization in Multi-turn Language Models",
                    "url": "https://consensus.app/papers/details/460016b592b350f1ba2e08c2eee107f4/?utm_source=claude_desktop",
                    "authors": "Haziq Mohammad Khalid et al.",
                    "year": 2025
                },
                {
                    "n": 104,
                    "title": "MT-OSC: Path for LLMs that Get Lost in Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/55855a433adb5b35bc48d1d03073fddc/?utm_source=claude_desktop",
                    "authors": "Jyotika Singh et al.",
                    "year": 2026
                },
                {
                    "n": 105,
                    "title": "Intent Mismatch Causes LLMs to Get Lost in Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/61810d93681a55ca9811b1c94cc480d5/?utm_source=claude_desktop",
                    "authors": "Geng Liu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-62",
            "claim": "A model that does well on a fully specified prompt will do as well when the same requirements arrive over several turns",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The degradation was not correlated with fundamental capability in 2024, and appeared in every top model tested in 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 59,
                    "title": "LLMs Get Lost In Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/8ff7f82bbc5a58e5bd4555da58530b27/?utm_source=claude_desktop",
                    "authors": "Philippe Laban et al.",
                    "year": 2025
                },
                {
                    "n": 61,
                    "title": "MT-Eval: A Multi-Turn Capabilities Evaluation Benchmark for Large Language Models",
                    "url": "https://consensus.app/papers/details/fd6c54d94d585da896de769280420b65/?utm_source=claude_desktop",
                    "authors": "Wai-Chung Kwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "When did a 2024 study see instruction drift appear?": [
        {
            "area": "prompting",
            "claimId": "prompting-158",
            "claim": "A system-prompt instruction drifts within eight rounds of conversation",
            "grade": "moderate",
            "boundary": "LLaMA2-chat-70B and GPT-3.5 in 2024, measured in self-chats between two instructed chatbots. The authors trace it to attention decaying over long exchanges",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Measuring and Controlling Instruction (In)Stability in Language Model Dialogs",
                    "url": "https://consensus.app/papers/details/7f0d2d2184fd5ac5856585a73f2a5b04/?utm_source=claude_desktop",
                    "authors": "Kenneth Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "When did branching help most in a 2025 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-105",
            "claim": "Branching a conversation to isolate an exploration gives better answers than one long linear thread, and cut the context by 58 percent",
            "grade": "moderate",
            "boundary": "A 2025 controlled experiment with 30 software engineering scenarios. The gain concentrated in complex scenarios with distant explorations",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Context Branching for LLM Conversations: A Version Control Approach to Exploratory Programming",
                    "url": "https://consensus.app/papers/details/8bac046f7c2f580692a233fca0fb5e5c/?utm_source=claude_desktop",
                    "authors": "Bhargav Chickmagalur Nanjundappa et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "When did chain of thought clearly help?": [
        {
            "area": "prompting",
            "claimId": "prompting-03",
            "claim": "On MMLU, answering directly is almost exactly as accurate as chain of thought unless the question or the response contains an equals sign",
            "grade": "moderate",
            "boundary": "One benchmark within [2]. The equals sign is a proxy for symbolic execution, not a rule about prompting. The source measured models from Llama 2 7B to GPT-4o and Claude 3.5 Sonnet in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "When is the reasoning hardest to hide?": [
        {
            "area": "prompting",
            "claimId": "prompting-185",
            "claim": "When a task truly needs step-by-step reasoning, models struggle to hide their intent from a chain-of-thought monitor unless given detailed help",
            "grade": "moderate",
            "boundary": "Replications of earlier setups with harder tasks in 2025. The boundary is whether the chain of thought is computation or after-the-fact rationalization. Measured on Gemini 1.5 Pro, Gemini 2.0 Flash and Gemini 2.5 Pro",
            "role": "key",
            "sources": [
                {
                    "n": 196,
                    "title": "When Chain of Thought is Necessary, Language Models Struggle to Evade Monitors",
                    "url": "https://consensus.app/papers/details/89c8a8203ca65f858c4620608c40fa0d/?utm_source=claude_desktop",
                    "authors": "Scott Emmons et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did a 100-paper meta-analysis find the gains concentrate?": [
        {
            "area": "prompting",
            "claimId": "prompting-02",
            "claim": "The benefit of chain of thought concentrates on mathematics and logic, with much smaller gains on other task types",
            "grade": "strong",
            "boundary": "Meta-analysis over 100 papers plus 20 datasets across 14 models. This is the best-supported qualifier on `-01`. Measured in 2024 on models from Llama 2 7B and Llama 3.1 to GPT-4o, Gemini 1.5 Pro and Claude 3.5 Sonnet",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where did a 2024 study find it helped more?": [
        {
            "area": "prompting",
            "claimId": "prompting-131",
            "claim": "A single expert persona helped more on open-ended questions than on closed knowledge questions",
            "grade": "moderate",
            "boundary": "GPT-4 on more than 4,000 questions in 2024, graded by how open each task was",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Evaluating Persona Prompting for Question Answering Tasks",
                    "url": "https://consensus.app/papers/details/76c27c7eb7eb5b37b024529ee3bb344b/?utm_source=claude_desktop",
                    "authors": "Carlos Olea et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where did a 2024 study find persona prompting helped most?": [
        {
            "area": "prompting",
            "claimId": "prompting-91",
            "claim": "Persona variables explain less than 10 percent of the variance in human annotations, so prompting a model with a persona to simulate a group gives only modest gains",
            "grade": "moderate",
            "boundary": "Subjective NLP datasets with a 70B model in 2024. Gains were largest where annotators disagreed a little",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Quantifying the Persona Effect in LLM Simulations",
                    "url": "https://consensus.app/papers/details/372045a13c355c618973eba75a314364/?utm_source=claude_desktop",
                    "authors": "Tiancheng Hu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where did a 2024 study see clear gains?": [
        {
            "area": "prompting",
            "claimId": "prompting-157",
            "claim": "Whether more examples help depends on the task: classification and summarization gain, while translation and reasoning show no clear trend",
            "grade": "moderate",
            "boundary": "12 long-context models in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "On Many-Shot In-Context Learning for Long-Context Evaluation",
                    "url": "https://consensus.app/papers/details/79cc2c565047547299f109015b9fcb66/?utm_source=claude_desktop",
                    "authors": "Kai-Jian Zou et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-125",
            "claim": "More few-shot examples always give a better result",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2023 study names the belief that example count tracks performance and finds it does not always hold, another finds one correct example beats the full set, and a 2024 benchmark of frontier models found more demonstrations often had little effect. Serves Instructions & Examples",
            "role": "distractor",
            "sources": [
                {
                    "n": 131,
                    "title": "How Many Demonstrations Do You Need for In-context Learning?",
                    "url": "https://consensus.app/papers/details/61767152edf15882a073e78e8ca92585/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 132,
                    "title": "It Takes One to Tango but More Make Trouble? In-Context Training with Different Number of Demonstrations",
                    "url": "https://consensus.app/papers/details/5b8e9bf35f585772a880eddd2ef8851f/?utm_source=claude_desktop",
                    "authors": "Jiu-Hai Chen et al.",
                    "year": 2023
                },
                {
                    "n": 133,
                    "title": "Dynamic Demonstrations Controller for In-Context Learning",
                    "url": "https://consensus.app/papers/details/b7039bd7819c5a73aed30d9497fa58bf/?utm_source=claude_desktop",
                    "authors": "Fei Zhao et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "LMAct: A Benchmark for In-Context Imitation Learning with Long Multimodal Demonstrations",
                    "url": "https://consensus.app/papers/details/e10fcb7c904c5ce890e7fa81a96af1d8/?utm_source=claude_desktop",
                    "authors": "Anian Ruoss et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where did a 2025 study find compression hurt more?": [
        {
            "area": "prompting",
            "claimId": "prompting-38",
            "claim": "Moderate compression of a long prompt can improve performance on a long-context benchmark, and compression hurts long contexts more than short ones",
            "grade": "moderate",
            "boundary": "Six compression methods across 13 datasets, 2025. The improvement is on LongBench only",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An Empirical Study on Prompt Compression for Large Language Models",
                    "url": "https://consensus.app/papers/details/2f7631ffeb4a5a338850d7553bd7c9e6/?utm_source=claude_desktop",
                    "authors": "Zheng Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did a 2026 study find it helped most?": [
        {
            "area": "prompting",
            "claimId": "prompting-178",
            "claim": "A structured statement of intent helps most on ambiguous tasks and can hurt on clear ones",
            "grade": "moderate",
            "boundary": "DeepSeek-V3, Qwen-Max and Kimi on 60 tasks in 2026, judged by an LLM. Gains were large in business analysis and reversed in travel planning",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "Evaluating 5W3H Structured Prompting for Intent Alignment in Human-AI Interaction",
                    "url": "https://consensus.app/papers/details/f704f4757fab5f949c8252841aca8537/?utm_source=claude_desktop",
                    "authors": "Peng Gang",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did a 2026 study find the template backfired?": [
        {
            "area": "prompting",
            "claimId": "prompting-178",
            "claim": "A structured statement of intent helps most on ambiguous tasks and can hurt on clear ones",
            "grade": "moderate",
            "boundary": "DeepSeek-V3, Qwen-Max and Kimi on 60 tasks in 2026, judged by an LLM. Gains were large in business analysis and reversed in travel planning",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "Evaluating 5W3H Structured Prompting for Intent Alignment in Human-AI Interaction",
                    "url": "https://consensus.app/papers/details/f704f4757fab5f949c8252841aca8537/?utm_source=claude_desktop",
                    "authors": "Peng Gang",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did a pre-registered 2026 study find the large gain?": [
        {
            "area": "prompting",
            "claimId": "prompting-80",
            "claim": "The gain from chain of thought tracks how many serial steps a task needs: large on multi-step mathematics and close to zero on shallow knowledge questions",
            "grade": "moderate",
            "boundary": "A pre-registered 2026 study on Qwen-2.5 7B and 32B and Llama-3.1-8B found +54 to +68 points on GSM8K and MATH and 0 to +4.6 points on MMLU and ARC, which agrees with the meta-analysis in `-02`",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "When Chain-of-Thought Helps and When It Hurts: An Empirical Investigation of the Serial-Depth Bottleneck in LLM Reasoning",
                    "url": "https://consensus.app/papers/details/f428f64e87c052e8a28d4f410b28c1de/?utm_source=claude_desktop",
                    "authors": "Tughanbulut Kurtulush",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where did personas help most?": [
        {
            "area": "prompting",
            "claimId": "prompting-89",
            "claim": "Expert personas improve alignment on generative tasks while they damage accuracy on discriminative ones",
            "grade": "moderate",
            "boundary": "One 2026 study on instruction-tuned and reasoning models that varied task type, prompt length and placement of the persona",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Expert Personas Improve LLM Alignment but Damage Accuracy: Bootstrapping Intent-Based Persona Routing with PRISM",
                    "url": "https://consensus.app/papers/details/83802ef46fdb50458418dbb91abfa8a6/?utm_source=claude_desktop",
                    "authors": "Zizhao Hu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did retrieval lose its edge in 2024?": [
        {
            "area": "prompting",
            "claimId": "prompting-144",
            "claim": "With thousands of examples in a long context, performance keeps rising on tasks with many labels, order matters less, and grouping same-label examples hurts",
            "grade": "moderate",
            "boundary": "Several long-context models in 2024. Retrieval of examples won at short lengths and lost its edge as examples grew",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "In-Context Learning with Long-Context Models: An In-Depth Exploration",
                    "url": "https://consensus.app/papers/details/028d93ee3fa95542b2269aa5fa96a0e6/?utm_source=claude_desktop",
                    "authors": "Amanda Bertsch et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where did the old topic leak most?": [
        {
            "area": "prompting",
            "claimId": "prompting-163",
            "claim": "After a topic switch, the earlier topic keeps leaking into the next answer, and a prompt-level \"reset\" instruction is unreliable and often makes it worse",
            "grade": "moderate",
            "boundary": "Five leading 2026 models. The carry-over is strongest in the first 100 to 200 tokens of an answer and shows mostly in style",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "Quantifying Semantic Inertia in Large Language Models Under Rapid Topic Switching",
                    "url": "https://consensus.app/papers/details/af86e81f727a546aa9f746af902edb87/?utm_source=claude_desktop",
                    "authors": "Jun-Xin Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did they help GPT-4 more in 2024?": [
        {
            "area": "prompting",
            "claimId": "prompting-131",
            "claim": "A single expert persona helped more on open-ended questions than on closed knowledge questions",
            "grade": "moderate",
            "boundary": "GPT-4 on more than 4,000 questions in 2024, graded by how open each task was",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Evaluating Persona Prompting for Question Answering Tasks",
                    "url": "https://consensus.app/papers/details/76c27c7eb7eb5b37b024529ee3bb344b/?utm_source=claude_desktop",
                    "authors": "Carlos Olea et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where was acknowledgment far lower?": [
        {
            "area": "prompting",
            "claimId": "prompting-48",
            "claim": "Reasoning models acknowledge a hint that changed their answer only part of the time: 25 percent for Claude 3.7 Sonnet, 39 percent for DeepSeek-R1, and 39.7 to 89.9 percent across 12 open-weight reasoning models",
            "grade": "moderate",
            "boundary": "One 2026 study with 41,832 runs. Acknowledgment in thinking tokens was about 87.5 percent against about 28.6 percent in the answer text",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time",
            "role": "distractor",
            "sources": [
                {
                    "n": 47,
                    "title": "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
                    "url": "https://consensus.app/papers/details/2a9b866ca2f75f299d34611b87f121ee/?utm_source=claude_desktop",
                    "authors": "Miles Turpin et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Lie to Me: How Faithful Is Chain-of-Thought Reasoning in Reasoning Models?",
                    "url": "https://consensus.app/papers/details/3773a2fd654c5195894c0a094b92ea5a/?utm_source=claude_desktop",
                    "authors": "R. Young",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "Are self-explanations from Large Language Models faithful?",
                    "url": "https://consensus.app/papers/details/524f99a16b06518480d4de6da690970f/?utm_source=claude_desktop",
                    "authors": "Andreas Madsen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which addition did a 2026 study find most useful?": [
        {
            "area": "prompting",
            "claimId": "prompting-147",
            "claim": "Code-generation prompts improve most when they specify inputs and outputs, pre- and postconditions and examples, and resolve ambiguity",
            "grade": "moderate",
            "boundary": "A 2026 test-driven refinement study that derived ten guidelines, assessed with 50 practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Guidelines to Prompt Large Language Models for Code Generation: An Empirical Characterization",
                    "url": "https://consensus.app/papers/details/398b200a95e7560daf458302aeefbaca/?utm_source=claude_desktop",
                    "authors": "Alessandro Midolo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which additions helped most in a 2026 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-147",
            "claim": "Code-generation prompts improve most when they specify inputs and outputs, pre- and postconditions and examples, and resolve ambiguity",
            "grade": "moderate",
            "boundary": "A 2026 test-driven refinement study that derived ten guidelines, assessed with 50 practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Guidelines to Prompt Large Language Models for Code Generation: An Empirical Characterization",
                    "url": "https://consensus.app/papers/details/398b200a95e7560daf458302aeefbaca/?utm_source=claude_desktop",
                    "authors": "Alessandro Midolo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which also won on accuracy in 2022 tests?": [
        {
            "area": "prompting",
            "claimId": "prompting-190",
            "claim": "Few-shot parameter-efficient fine-tuning beat few-shot in-context learning on accuracy at a much lower inference cost",
            "grade": "moderate",
            "boundary": "T0-based models in 2022 on unseen tasks, including the RAFT benchmark",
            "role": "key",
            "sources": [
                {
                    "n": 204,
                    "title": "Few-Shot Parameter-Efficient Fine-Tuning is Better and Cheaper than In-Context Learning",
                    "url": "https://consensus.app/papers/details/3b4b9e3082a85b5b9ca5d9ffd0559c34/?utm_source=claude_desktop",
                    "authors": "Haokun Liu et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which approach got more accurate answers?": [
        {
            "area": "prompting",
            "claimId": "prompting-149",
            "claim": "Rewording a problem in your own words, or splitting it into several questions, gets more accurate answers than pasting it in unchanged",
            "grade": "moderate",
            "boundary": "Students using ChatGPT on embedded-systems problems in 2024, with effect sizes of 0.94 and 0.69",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Analyzing student prompts and their effect on ChatGPT’s performance",
                    "url": "https://consensus.app/papers/details/1070782ed36a541db8ccc25bdec9a663/?utm_source=claude_desktop",
                    "authors": "Ghadeer Sawalha et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which areas did a 2025 study find most regression-prone?": [
        {
            "area": "prompting",
            "claimId": "prompting-167",
            "claim": "Upgrading a model brings its own regressions in generated code: GPT-4o handled missing imports up to 50 percent worse than GPT-3.5-turbo",
            "grade": "moderate",
            "boundary": "CodeLlama, DeepSeek-Coder and GPT-4o update scenarios in 2025. Correctness, performance and error handling were the most regression-prone areas",
            "role": "key",
            "sources": [
                {
                    "n": 178,
                    "title": "ReCatcher: Towards LLMs Regression Testing for Code Generation",
                    "url": "https://consensus.app/papers/details/bc58cc57cc745ddc92ee18e3b5333205/?utm_source=claude_desktop",
                    "authors": "Altaf Allah Abbassi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change did a 2025 study tie to better accuracy?": [
        {
            "area": "prompting",
            "claimId": "prompting-37",
            "claim": "A more specific prompt improves reasoning accuracy, more so for smaller models and for procedural tasks",
            "grade": "moderate",
            "boundary": "30 novel reasoning tasks on GPT-4 and o3-mini, 2025. Specificity is not length: see `-35` and `-77`",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "DETAIL Matters: Measuring the Impact of Prompt Specificity on Reasoning in Large Language Models",
                    "url": "https://consensus.app/papers/details/427bf95e015456dcb73ef7dc888a8d06/?utm_source=claude_desktop",
                    "authors": "Olivia Kim",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-77",
            "claim": "A longer and more detailed prompt produces a better answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts in 2024 to 2026 work: irrelevant length degrades reasoning, compliance collapses as rules accumulate, and moderate compression can improve long-context results. What holds is specificity, see `-37`, which is not the same thing as length",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "An Empirical Study on Prompt Compression for Large Language Models",
                    "url": "https://consensus.app/papers/details/2f7631ffeb4a5a338850d7553bd7c9e6/?utm_source=claude_desktop",
                    "authors": "Zheng Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change made the sensitivity go away?": [
        {
            "area": "prompting",
            "claimId": "prompting-14",
            "claim": "Format sensitivity does not go away with a larger model, with more few-shot examples, or with instruction tuning",
            "grade": "moderate",
            "boundary": "Measured on open models. Larger models are somewhat more robust, see `-16`, but the effect does not vanish. The models were LLaMA-2 7B to 70B and Falcon-7B in 2023, and Llama 2, Llama 3 8B, Mistral 7B and OLMo in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                },
                {
                    "n": 16,
                    "title": "POSIX: A Prompt Sensitivity Index For Large Language Models",
                    "url": "https://consensus.app/papers/details/5d09fb1f8ece531195227300368bfffb/?utm_source=claude_desktop",
                    "authors": "Anwoy Chatterjee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which change moved multiple-choice results most in 2024?": [
        {
            "area": "prompting",
            "claimId": "prompting-114",
            "claim": "The kind of prompt change that moves a model most depends on the task: template changes on multiple choice, and paraphrasing on open-ended generation",
            "grade": "moderate",
            "boundary": "The 2024 sensitivity index study in `-17`, on open models",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "POSIX: A Prompt Sensitivity Index For Large Language Models",
                    "url": "https://consensus.app/papers/details/5d09fb1f8ece531195227300368bfffb/?utm_source=claude_desktop",
                    "authors": "Anwoy Chatterjee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which change moved open-ended tasks most?": [
        {
            "area": "prompting",
            "claimId": "prompting-114",
            "claim": "The kind of prompt change that moves a model most depends on the task: template changes on multiple choice, and paraphrasing on open-ended generation",
            "grade": "moderate",
            "boundary": "The 2024 sensitivity index study in `-17`, on open models",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "POSIX: A Prompt Sensitivity Index For Large Language Models",
                    "url": "https://consensus.app/papers/details/5d09fb1f8ece531195227300368bfffb/?utm_source=claude_desktop",
                    "authors": "Anwoy Chatterjee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which change showed the most promise?": [
        {
            "area": "prompting",
            "claimId": "prompting-112",
            "claim": "Rewording a prompt in specific ways can raise task performance: changing the vocabulary gave a 6.7 percent median gain on Mixtral 8x7B",
            "grade": "moderate",
            "boundary": "Five 2024 models across 120 tasks, with prompt length and proximity to training data controlled. LLaMA 3 8B gained 5.5 percent",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Paraphrase Types Elicit Prompt Engineering Capabilities",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Jan Philip Wahle et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which choice did studies find works better?": [
        {
            "area": "prompting",
            "claimId": "prompting-94",
            "claim": "Choosing few-shot examples that are similar to the test input beats choosing them at random",
            "grade": "strong",
            "boundary": "GPT and OPT models across 24 tasks in 2023, BM25 retrieval of examples beating random choice on instruction-tuned models in 2023, and a 2024 study finding the best choice depends on data and model",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Active Learning Principles for In-Context Learning with Large Language Models",
                    "url": "https://consensus.app/papers/details/f52eebe6d0d1585c81de3e8e6c4689ad/?utm_source=claude_desktop",
                    "authors": "Katerina Margatina et al.",
                    "year": 2023
                },
                {
                    "n": 96,
                    "title": "Dr.ICL: Demonstration-Retrieved In-context Learning",
                    "url": "https://consensus.app/papers/details/3517c824274d591da501f6e2f2cca88c/?utm_source=claude_desktop",
                    "authors": "Man Luo et al.",
                    "year": 2023
                },
                {
                    "n": 94,
                    "title": "Revisiting Demonstration Selection Strategies in In-Context Learning",
                    "url": "https://consensus.app/papers/details/298fa4da7d555738b4ce44b9b581cf7b/?utm_source=claude_desktop",
                    "authors": "Ke-Qin Peng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which code qualities did urgency framing hurt in 2026?": [
        {
            "area": "prompting",
            "claimId": "prompting-127",
            "claim": "Urgency framing in a code-generation prompt lowered the correctness and the security of the generated code",
            "grade": "moderate",
            "boundary": "Eight persuasion tactics on five open-weight models in 2026, on LiveCodeBench and SWE-bench Verified",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Do influence tactics matter? investigating prompt framing effects in LLM code generation",
                    "url": "https://consensus.app/papers/details/d3307d9dd0c15145b56292522df2759d/?utm_source=claude_desktop",
                    "authors": "Alexandrina Deaconu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-122",
            "claim": "Threatening the model makes it perform better",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A public 2025 endorsement was tested in the same report as `-121` and showed no significant effect, and urgency framings in 2026 code-generation prompts lowered correctness and security, see `-127`. Serves Personas & Tone",
            "role": "distractor",
            "sources": [
                {
                    "n": 125,
                    "title": "Prompting Science Report 3: I'll pay you or I'll kill you - but will you care?",
                    "url": "https://consensus.app/papers/details/ab49aef4d23e5b18b21c79ffb92413d1/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 126,
                    "title": "Do influence tactics matter? investigating prompt framing effects in LLM code generation",
                    "url": "https://consensus.app/papers/details/d3307d9dd0c15145b56292522df2759d/?utm_source=claude_desktop",
                    "authors": "Alexandrina Deaconu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which design guarantees that, per a 2023 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-183",
            "claim": "Turning the reasoning into a symbolic program that a deterministic solver runs makes the chain faithful by construction and beat standard chain of thought on 9 of 10 benchmarks",
            "grade": "moderate",
            "boundary": "Codex and GPT-4 in 2023, across math word problems, planning, multi-hop QA and relational inference",
            "role": "key",
            "sources": [
                {
                    "n": 194,
                    "title": "Faithful Chain-of-Thought Reasoning",
                    "url": "https://consensus.app/papers/details/e1e5eb52367d58c89026f5d1c0770c7e/?utm_source=claude_desktop",
                    "authors": "Qing Lyu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which deviations most predicted failure in 2025 traces?": [
        {
            "area": "prompting",
            "claimId": "prompting-67",
            "claim": "Agent failures concentrate in environment-mutating steps: each additional deviation in a mutating action cut the odds of success by up to 92 percent on Airline and 96 percent on Retail, while deviations in read-only steps had little effect",
            "grade": "moderate",
            "boundary": "τ-Bench and SWE-Bench Verified traces from 2025 state-of-the-art models",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "SABER: Small Actions, Big Errors - Safeguarding Mutating Steps in LLM Agents",
                    "url": "https://consensus.app/papers/details/af4efdab659d52d19f6553219fccf196/?utm_source=claude_desktop",
                    "authors": "Alejandro Cuadron et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which deviations most predicted failure?": [
        {
            "area": "prompting",
            "claimId": "prompting-67",
            "claim": "Agent failures concentrate in environment-mutating steps: each additional deviation in a mutating action cut the odds of success by up to 92 percent on Airline and 96 percent on Retail, while deviations in read-only steps had little effect",
            "grade": "moderate",
            "boundary": "τ-Bench and SWE-Bench Verified traces from 2025 state-of-the-art models",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "SABER: Small Actions, Big Errors - Safeguarding Mutating Steps in LLM Agents",
                    "url": "https://consensus.app/papers/details/af4efdab659d52d19f6553219fccf196/?utm_source=claude_desktop",
                    "authors": "Alejandro Cuadron et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which did a 2023 study find worked better?": [
        {
            "area": "prompting",
            "claimId": "prompting-193",
            "claim": "Prompts learned by the machine as soft vectors beat prompts written by people, but a frozen model needs billions of parameters to compete",
            "grade": "moderate",
            "boundary": "The GatorTron clinical models up to 8.9B parameters in 2023, on concept and relation extraction",
            "role": "key",
            "sources": [
                {
                    "n": 207,
                    "title": "Model Tuning or Prompt Tuning? A Study of Large Language Models for Clinical Concept and Relation Extraction",
                    "url": "https://consensus.app/papers/details/f8d3865b7e055c349c5f3a2fde2f8555/?utm_source=claude_desktop",
                    "authors": "Cheng Peng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which did a 2025 study find did better?": [
        {
            "area": "prompting",
            "claimId": "prompting-92",
            "claim": "How a persona prompt is worded changes how a model portrays a group: interview-style framing and name-based priming reduced stereotyping, and a 7B model beat a 70B one",
            "grade": "moderate",
            "boundary": "Five open models in 2025 across 15 intersectional demographic groups",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "The Prompt Makes the Person(a): A Systematic Evaluation of Sociodemographic Persona Prompting for Large Language Models",
                    "url": "https://consensus.app/papers/details/69fd95b9fb445e198f9d08346fa65009/?utm_source=claude_desktop",
                    "authors": "Marlene Lutz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which did models handle worse?": [
        {
            "area": "prompting",
            "claimId": "prompting-162",
            "claim": "Over a very long chaotic conversation, models kept key facts and instructions better than expected, while they still often skipped parts of multi-part instructions",
            "grade": "moderate",
            "boundary": "A GPT-4 variant and DeepSeek in 2025, over a 200-turn test. The boundary is retrieval of a stated fact against compliance with a detailed instruction",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Quantifying Laziness, Decoding Suboptimality, and Context Degradation in Large Language Models",
                    "url": "https://consensus.app/papers/details/de9f5fb7bfd5549da609e69345566e87/?utm_source=claude_desktop",
                    "authors": "Yi Ma et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which direction held across models and languages?": [
        {
            "area": "prompting",
            "claimId": "prompting-44",
            "claim": "The direction of the politeness effect is not stable: it varies by model, by language and by model generation",
            "grade": "moderate",
            "boundary": "2024 work on English, Chinese and Japanese found rude prompts hurt. A 2025 test of ChatGPT-4o found very rude prompts scored 84.8 percent against 80.8 percent for very polite. A 2026 study across five models and three languages found no universal direction",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Should We Respect LLMs? A Cross-Lingual Study on the Influence of Prompt Politeness on LLM Performance",
                    "url": "https://consensus.app/papers/details/43a4a2bd28775bc89b58a305a163f6e9/?utm_source=claude_desktop",
                    "authors": "Ziqi Yin et al.",
                    "year": 2024
                },
                {
                    "n": 42,
                    "title": "Mind Your Tone: Investigating How Prompt Politeness Affects LLM Accuracy (short paper)",
                    "url": "https://consensus.app/papers/details/39bd657b10fe5d82b8f0f4b39c47890d/?utm_source=claude_desktop",
                    "authors": "Om Dobariya et al.",
                    "year": 2025
                },
                {
                    "n": 45,
                    "title": "No Universal Courtesy: A Cross-Linguistic, Multi-Model Study of Politeness Effects on LLMs Using the PLUM Corpus",
                    "url": "https://consensus.app/papers/details/005c5be8e36a535cab6bb8372c5a6d01/?utm_source=claude_desktop",
                    "authors": "Hitesh Mehta et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-46",
            "claim": "Politeness or pressure in a prompt reliably improves output quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Tone effects on 2025 models were small and mostly not significant, coercive tone on four deployed assistants compressed answers without measurable loss, and no direction holds across models and languages. Offered payment was not searched, see `## Open gaps`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "Does Tone Change the Answer? Evaluating Prompt Politeness Effects on Modern LLMs: GPT, Gemini, and LLaMA",
                    "url": "https://consensus.app/papers/details/3a9b95a79d865a7e92352abe1f6b5e80/?utm_source=claude_desktop",
                    "authors": "Han-Yu Cai et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 45,
                    "title": "No Universal Courtesy: A Cross-Linguistic, Multi-Model Study of Politeness Effects on LLMs Using the PLUM Corpus",
                    "url": "https://consensus.app/papers/details/005c5be8e36a535cab6bb8372c5a6d01/?utm_source=claude_desktop",
                    "authors": "Hitesh Mehta et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Tone Perturbations as Trust Probes: Evaluating Behavioral Stability of LLMs in Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/afb35639e3555f7e9c604a7bf520528e/?utm_source=claude_desktop",
                    "authors": "Mohamad Kassab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which explanation format helped users in a 2026 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-151",
            "claim": "Reasoning traces and post-hoc explanations persuade users without informing them, and only an explanation that argues for and against the answer helped users separate right from wrong",
            "grade": "moderate",
            "boundary": "A 2026 between-subject study on large language and reasoning models, where users could not check the answer themselves",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Evaluating the False Trust Engendered by LLM Explanations",
                    "url": "https://consensus.app/papers/details/809e7397f1575125b5a72903cd751727/?utm_source=claude_desktop",
                    "authors": "Vardhan Palod et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-124",
            "claim": "Showing the model's reasoning lets a user tell its right answers from its wrong ones",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 user study found that reasoning traces and post-hoc explanations raise acceptance of answers whether they are right or wrong, and a preregistered 2025 experiment with 308 participants found explanations raise reliance on incorrect answers too. Serves Chain of Thought & Faithfulness",
            "role": "distractor",
            "sources": [
                {
                    "n": 129,
                    "title": "Evaluating the False Trust Engendered by LLM Explanations",
                    "url": "https://consensus.app/papers/details/809e7397f1575125b5a72903cd751727/?utm_source=claude_desktop",
                    "authors": "Vardhan Palod et al.",
                    "year": 2026
                },
                {
                    "n": 130,
                    "title": "Fostering Appropriate Reliance on Large Language Models: The Role of Explanations, Sources, and Inconsistencies",
                    "url": "https://consensus.app/papers/details/3efee3927037579ca7ca988b65c3d488/?utm_source=claude_desktop",
                    "authors": "Sunnie S. Y. Kim et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which factor did a 2024 benchmark also tie to failure?": [
        {
            "area": "prompting",
            "claimId": "prompting-104",
            "claim": "Multi-turn performance depends most on how far back the relevant content sits and on whether an early error propagates",
            "grade": "moderate",
            "boundary": "Ten 2024 models on 1,170 multi-turn queries with matched single-turn versions",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "MT-Eval: A Multi-Turn Capabilities Evaluation Benchmark for Large Language Models",
                    "url": "https://consensus.app/papers/details/fd6c54d94d585da896de769280420b65/?utm_source=claude_desktop",
                    "authors": "Wai-Chung Kwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which factors most shaped multi-turn performance?": [
        {
            "area": "prompting",
            "claimId": "prompting-104",
            "claim": "Multi-turn performance depends most on how far back the relevant content sits and on whether an early error propagates",
            "grade": "moderate",
            "boundary": "Ten 2024 models on 1,170 multi-turn queries with matched single-turn versions",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "MT-Eval: A Multi-Turn Capabilities Evaluation Benchmark for Large Language Models",
                    "url": "https://consensus.app/papers/details/fd6c54d94d585da896de769280420b65/?utm_source=claude_desktop",
                    "authors": "Wai-Chung Kwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which failure did a 2026 study identify?": [
        {
            "area": "prompting",
            "claimId": "prompting-63",
            "claim": "In multi-turn retrieval-augmented use, performance falls by up to 21 percent relative and unreliability rises by 47 percent",
            "grade": "moderate",
            "boundary": "Ten LLM assistants with eight retrieval systems over 1.5 million simulated conversations, 2026. Two failure modes: rephrasing distorts the retrieval query, or retrieval succeeds and the model fails to combine evidence across turns",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Lost in Conversation or Lost in Translation? Diagnosing Multi-Turn Degradation in RAG",
                    "url": "https://consensus.app/papers/details/36b59c8e302d520288f882bb64aec3c6/?utm_source=claude_desktop",
                    "authors": "Pranav Handa et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which fix did three 2025 and 2026 methods support?": [
        {
            "area": "prompting",
            "claimId": "prompting-100",
            "claim": "Consolidating a multi-turn conversation into one explicit prompt recovers much of the multi-turn loss",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 methods: entropy-triggered consolidation with a 56.6 percent average gain, background condensation across 13 models, and a mediator that rewrites user turns into explicit instructions",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "ERGO: Entropy-guided Resetting for Generation Optimization in Multi-turn Language Models",
                    "url": "https://consensus.app/papers/details/460016b592b350f1ba2e08c2eee107f4/?utm_source=claude_desktop",
                    "authors": "Haziq Mohammad Khalid et al.",
                    "year": 2025
                },
                {
                    "n": 104,
                    "title": "MT-OSC: Path for LLMs that Get Lost in Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/55855a433adb5b35bc48d1d03073fddc/?utm_source=claude_desktop",
                    "authors": "Jyotika Singh et al.",
                    "year": 2026
                },
                {
                    "n": 105,
                    "title": "Intent Mismatch Causes LLMs to Get Lost in Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/61810d93681a55ca9811b1c94cc480d5/?utm_source=claude_desktop",
                    "authors": "Geng Liu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-62",
            "claim": "A model that does well on a fully specified prompt will do as well when the same requirements arrive over several turns",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The degradation was not correlated with fundamental capability in 2024, and appeared in every top model tested in 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 59,
                    "title": "LLMs Get Lost In Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/8ff7f82bbc5a58e5bd4555da58530b27/?utm_source=claude_desktop",
                    "authors": "Philippe Laban et al.",
                    "year": 2025
                },
                {
                    "n": 61,
                    "title": "MT-Eval: A Multi-Turn Capabilities Evaluation Benchmark for Large Language Models",
                    "url": "https://consensus.app/papers/details/fd6c54d94d585da896de769280420b65/?utm_source=claude_desktop",
                    "authors": "Wai-Chung Kwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which framing did worst on a 2026 benchmark?": [
        {
            "area": "prompting",
            "claimId": "prompting-117",
            "claim": "Prompts framed with joy or apathy scored up to 4.5 points higher than fear-framed prompts on SuperGLUE",
            "grade": "moderate",
            "boundary": "Five instruction-tuned open-weight models in 2026 across eight tasks. The 2026 six-domain study in `-43` found such effects small overall",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Emotional Framing in Prompts Modulates Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/bbac19be322d539084041728c82b8a8b/?utm_source=claude_desktop",
                    "authors": "Manuel Gozzi et al.",
                    "year": 2026
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which framing scored lowest in 2026?": [
        {
            "area": "prompting",
            "claimId": "prompting-117",
            "claim": "Prompts framed with joy or apathy scored up to 4.5 points higher than fear-framed prompts on SuperGLUE",
            "grade": "moderate",
            "boundary": "Five instruction-tuned open-weight models in 2026 across eight tasks. The 2026 six-domain study in `-43` found such effects small overall",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Emotional Framing in Prompts Modulates Large Language Model Performance",
                    "url": "https://consensus.app/papers/details/bbac19be322d539084041728c82b8a8b/?utm_source=claude_desktop",
                    "authors": "Manuel Gozzi et al.",
                    "year": 2026
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which frozen model could compete with full tuning?": [
        {
            "area": "prompting",
            "claimId": "prompting-193",
            "claim": "Prompts learned by the machine as soft vectors beat prompts written by people, but a frozen model needs billions of parameters to compete",
            "grade": "moderate",
            "boundary": "The GatorTron clinical models up to 8.9B parameters in 2023, on concept and relation extraction",
            "role": "key",
            "sources": [
                {
                    "n": 207,
                    "title": "Model Tuning or Prompt Tuning? A Study of Large Language Models for Clinical Concept and Relation Extraction",
                    "url": "https://consensus.app/papers/details/f8d3865b7e055c349c5f3a2fde2f8555/?utm_source=claude_desktop",
                    "authors": "Cheng Peng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which gave better pass rates across six 2025 models?": [
        {
            "area": "prompting",
            "claimId": "prompting-81",
            "claim": "For code generation, structured chain-of-thought prompts raised pass rates by 5 to 12 percent on average, while a bare \"think step by step\" could lower them on small models",
            "grade": "moderate",
            "boundary": "Six models from 7B to 480B parameters in 2025, plus a 2026 study where HumanEval moved from +23.2 points at 32B to -28.7 points at 7B. Model capacity is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Understanding Chain-of-Thought effectiveness in code generation: an empirical and information-theoretic analysis",
                    "url": "https://consensus.app/papers/details/4e76d8811e605903ad459c2660b726b3/?utm_source=claude_desktop",
                    "authors": "Naizhu Jin et al.",
                    "year": 2025
                },
                {
                    "n": 75,
                    "title": "When Chain-of-Thought Helps and When It Hurts: An Empirical Investigation of the Serial-Depth Bottleneck in LLM Reasoning",
                    "url": "https://consensus.app/papers/details/f428f64e87c052e8a28d4f410b28c1de/?utm_source=claude_desktop",
                    "authors": "Tughanbulut Kurtulush",
                    "year": 2026
                }
            ]
        }
    ],
    "Which gave students clearer documentation?": [
        {
            "area": "prompting",
            "claimId": "prompting-148",
            "claim": "Developers rarely apply prompt-engineering techniques unaided: for students, a prepared few-shot prompt gave clearer documentation than their own ad hoc prompts",
            "grade": "moderate",
            "boundary": "20 professionals and 30 students with a ChatGPT-like tool in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "Can Developers Prompt? A Controlled Experiment for Code Documentation Generation",
                    "url": "https://consensus.app/papers/details/f154ff581edd5ca0b521422f76c41170/?utm_source=claude_desktop",
                    "authors": "H. Kruse et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which gave the most consistent gains in 2025?": [
        {
            "area": "prompting",
            "claimId": "prompting-133",
            "claim": "A systematic search over definitions, instructions and examples improved agreement with human coders much more than personas, chain of thought or explanations did",
            "grade": "moderate",
            "boundary": "Several models and psychological constructs in 2025. The search used a held-out training split, which is the method and not a trick",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Empirical Prompt Engineering for Construct Identification with Large Language Models",
                    "url": "https://consensus.app/papers/details/ed8b7750e584565a9e11fef426261141/?utm_source=claude_desktop",
                    "authors": "Kylie L. Anglin et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-123",
            "claim": "Learning prompt tricks such as role-play and \"think step by step\" is what makes someone good at prompting",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2024 randomized experiment found that training on writing clear requirements gave 20 percent gains against 1 percent for conventional trick-based training, a 2025 study found personas and chain of thought gave the smallest and least consistent gains, and a 2024 replication found most tricks had no significant effect on newer models. Serves Technique Choice & Portability",
            "role": "distractor",
            "sources": [
                {
                    "n": 127,
                    "title": "What Should We Engineer in Prompts? Training Humans in Requirement-Driven LLM Use",
                    "url": "https://consensus.app/papers/details/9ceab5344cde5be58301dfdb030ab96f/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Empirical Prompt Engineering for Construct Identification with Large Language Models",
                    "url": "https://consensus.app/papers/details/ed8b7750e584565a9e11fef426261141/?utm_source=claude_desktop",
                    "authors": "Kylie L. Anglin et al.",
                    "year": 2025
                },
                {
                    "n": 121,
                    "title": "A Looming Replication Crisis in Evaluating Behavior in Language Models? Evidence and Solutions",
                    "url": "https://consensus.app/papers/details/2f8248eb637850c89ee0577ac7859450/?utm_source=claude_desktop",
                    "authors": "Laurène Vaugrante et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which group got more accurate answers in 2024?": [
        {
            "area": "prompting",
            "claimId": "prompting-149",
            "claim": "Rewording a problem in your own words, or splitting it into several questions, gets more accurate answers than pasting it in unchanged",
            "grade": "moderate",
            "boundary": "Students using ChatGPT on embedded-systems problems in 2024, with effect sizes of 0.94 and 0.69",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Analyzing student prompts and their effect on ChatGPT’s performance",
                    "url": "https://consensus.app/papers/details/1070782ed36a541db8ccc25bdec9a663/?utm_source=claude_desktop",
                    "authors": "Ghadeer Sawalha et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which group reacted more in a 2025 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-110",
            "claim": "Proprietary multimodal models were more sensitive to prompt phrasing than open ones, with accuracy moving by up to 15 percent",
            "grade": "moderate",
            "boundary": "Ten multimodal models including GPT-4o and Gemini 1.5 Pro on three multiple-choice benchmarks in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Promptception: How Sensitive Are Large Multimodal Models to Prompts?",
                    "url": "https://consensus.app/papers/details/4d57def58a7f5a3b95457cdd3bdda3ff/?utm_source=claude_desktop",
                    "authors": "Mohamed Insaf Ismithdeen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which habit gave the least accurate answers?": [
        {
            "area": "prompting",
            "claimId": "prompting-149",
            "claim": "Rewording a problem in your own words, or splitting it into several questions, gets more accurate answers than pasting it in unchanged",
            "grade": "moderate",
            "boundary": "Students using ChatGPT on embedded-systems problems in 2024, with effect sizes of 0.94 and 0.69",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Analyzing student prompts and their effect on ChatGPT’s performance",
                    "url": "https://consensus.app/papers/details/1070782ed36a541db8ccc25bdec9a663/?utm_source=claude_desktop",
                    "authors": "Ghadeer Sawalha et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which instruction type decayed in a 2026 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-161",
            "claim": "Prohibitions in a system prompt decay over turns while requirements hold: compliance with \"never do X\" fell from 73 percent at turn 5 to 33 percent at turn 16",
            "grade": "moderate",
            "boundary": "4,416 trials across 12 models from 8 providers in 2026, with Mistral Large 3 as the reported case. Re-injecting the constraints before the decay restored compliance",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Omission Constraints Decay While Commission Constraints Persist in Long-Context LLM Agents",
                    "url": "https://consensus.app/papers/details/d42448e970c25f33838dda52cda5347b/?utm_source=claude_desktop",
                    "authors": "Yeran Gamage",
                    "year": 2026
                }
            ]
        }
    ],
    "Which kind faded first as sessions grew long?": [
        {
            "area": "prompting",
            "claimId": "prompting-161",
            "claim": "Prohibitions in a system prompt decay over turns while requirements hold: compliance with \"never do X\" fell from 73 percent at turn 5 to 33 percent at turn 16",
            "grade": "moderate",
            "boundary": "4,416 trials across 12 models from 8 providers in 2026, with Mistral Large 3 as the reported case. Re-injecting the constraints before the decay restored compliance",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Omission Constraints Decay While Commission Constraints Persist in Long-Context LLM Agents",
                    "url": "https://consensus.app/papers/details/d42448e970c25f33838dda52cda5347b/?utm_source=claude_desktop",
                    "authors": "Yeran Gamage",
                    "year": 2026
                }
            ]
        }
    ],
    "Which mattered more for reasoning accuracy?": [
        {
            "area": "prompting",
            "claimId": "prompting-37",
            "claim": "A more specific prompt improves reasoning accuracy, more so for smaller models and for procedural tasks",
            "grade": "moderate",
            "boundary": "30 novel reasoning tasks on GPT-4 and o3-mini, 2025. Specificity is not length: see `-35` and `-77`",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "DETAIL Matters: Measuring the Impact of Prompt Specificity on Reasoning in Large Language Models",
                    "url": "https://consensus.app/papers/details/427bf95e015456dcb73ef7dc888a8d06/?utm_source=claude_desktop",
                    "authors": "Olivia Kim",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-77",
            "claim": "A longer and more detailed prompt produces a better answer",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts in 2024 to 2026 work: irrelevant length degrades reasoning, compliance collapses as rules accumulate, and moderate compression can improve long-context results. What holds is specificity, see `-37`, which is not the same thing as length",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/784aa18dad985523b322f83bd4c36af3/?utm_source=claude_desktop",
                    "authors": "Mosh Levy et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "An Empirical Study on Prompt Compression for Large Language Models",
                    "url": "https://consensus.app/papers/details/2f7631ffeb4a5a338850d7553bd7c9e6/?utm_source=claude_desktop",
                    "authors": "Zheng Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which method did a 2025 study support?": [
        {
            "area": "prompting",
            "claimId": "prompting-115",
            "claim": "Sampling answers across paraphrases of the prompt improves the calibration of a model's uncertainty without lowering accuracy",
            "grade": "moderate",
            "boundary": "One 2025 study on black-box models. It treats prompt sensitivity as a source of uncertainty instead of noise",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Mapping from Meaning: Addressing the Miscalibration of Prompt-Sensitive Language Models",
                    "url": "https://consensus.app/papers/details/606419a038d856fda82d7a0cf15a0d2e/?utm_source=claude_desktop",
                    "authors": "Kyle Cox et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which mitigation has the strongest evidence behind it?": [
        {
            "area": "prompting",
            "claimId": "prompting-100",
            "claim": "Consolidating a multi-turn conversation into one explicit prompt recovers much of the multi-turn loss",
            "grade": "strong",
            "boundary": "Three independent 2025 and 2026 methods: entropy-triggered consolidation with a 56.6 percent average gain, background condensation across 13 models, and a mediator that rewrites user turns into explicit instructions",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "ERGO: Entropy-guided Resetting for Generation Optimization in Multi-turn Language Models",
                    "url": "https://consensus.app/papers/details/460016b592b350f1ba2e08c2eee107f4/?utm_source=claude_desktop",
                    "authors": "Haziq Mohammad Khalid et al.",
                    "year": 2025
                },
                {
                    "n": 104,
                    "title": "MT-OSC: Path for LLMs that Get Lost in Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/55855a433adb5b35bc48d1d03073fddc/?utm_source=claude_desktop",
                    "authors": "Jyotika Singh et al.",
                    "year": 2026
                },
                {
                    "n": 105,
                    "title": "Intent Mismatch Causes LLMs to Get Lost in Multi-Turn Conversation",
                    "url": "https://consensus.app/papers/details/61810d93681a55ca9811b1c94cc480d5/?utm_source=claude_desktop",
                    "authors": "Geng Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which model did not benefit, per a 2024 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-145",
            "claim": "GPT-4o and Gemini 1.5 Pro kept improving with up to about 2,000 examples, while an open multimodal model did not benefit",
            "grade": "moderate",
            "boundary": "14 multimodal datasets in 2024, with Llama 3.2-Vision as the open model",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Many-Shot In-Context Learning in Multimodal Foundation Models",
                    "url": "https://consensus.app/papers/details/29f625ab3eb75d1c90af666f10e17c07/?utm_source=claude_desktop",
                    "authors": "Yi-Xing Jiang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which model gained about 20 points from structure?": [
        {
            "area": "prompting",
            "claimId": "prompting-171",
            "claim": "How well the input is structured matters more to some models than others: well-structured legal text raised GPT-4.1 by about 20 points, while GPT-4o barely moved",
            "grade": "moderate",
            "boundary": "GPT-4o and GPT-4.1 on contract question answering in 2025. Markdown input with a structure notice in the system prompt scored best on GPT-4.1",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "The Hidden Structure - Improving Legal Document Understanding Through Explicit Text Formatting",
                    "url": "https://consensus.app/papers/details/1799f8be26aa5532bbd12d436994b932/?utm_source=claude_desktop",
                    "authors": "Christian Braun et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which model gained most from the reasoning prompts?": [
        {
            "area": "prompting",
            "claimId": "prompting-84",
            "claim": "Zero-shot reasoning prompts gave robust gains across six 2023 models, with GPT-4 gaining most, on knowledge and logical question-answering datasets",
            "grade": "moderate",
            "boundary": "davinci-002, davinci-003, GPT-3.5-turbo, GPT-4, Flan-T5-xxl and Cohere command in a small-scale 2023 study. It predates built-in reasoning models, see `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "A comparison of chain-of-thought reasoning strategies across datasets and models",
                    "url": "https://consensus.app/papers/details/661ed7f7286f51468597737c30e39d9e/?utm_source=claude_desktop",
                    "authors": "Konstantin Hebenstreit et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which model type gained more from specificity in 2025?": [
        {
            "area": "prompting",
            "claimId": "prompting-37",
            "claim": "A more specific prompt improves reasoning accuracy, more so for smaller models and for procedural tasks",
            "grade": "moderate",
            "boundary": "30 novel reasoning tasks on GPT-4 and o3-mini, 2025. Specificity is not length: see `-35` and `-77`",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "DETAIL Matters: Measuring the Impact of Prompt Specificity on Reasoning in Large Language Models",
                    "url": "https://consensus.app/papers/details/427bf95e015456dcb73ef7dc888a8d06/?utm_source=claude_desktop",
                    "authors": "Olivia Kim",
                    "year": 2025
                }
            ]
        }
    ],
    "Which model was more brittle to phrasing in 2024?": [
        {
            "area": "prompting",
            "claimId": "prompting-19",
            "claim": "Models trained on clinical data were more brittle to natural variation in instruction phrasing than their general-purpose counterparts",
            "grade": "moderate",
            "boundary": "Seven models, with prompts collected from practising doctors. Domain tuning is not robustness tuning. The models were Llama 2 Chat 7B and 13B, Alpaca 7B and Mistral 7B against the clinical models Asclepius, Clinical Camel and MedAlpaca in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Open (Clinical) LLMs are Sensitive to Instruction Phrasings",
                    "url": "https://consensus.app/papers/details/63a234108ef653e3a8979fc14cb2dcde/?utm_source=claude_desktop",
                    "authors": "Alberto Mario Ceballos Arroyo et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which models followed those stated beliefs least?": [
        {
            "area": "prompting",
            "claimId": "prompting-129",
            "claim": "How a user words a belief, through certainty, evidence markers or tone, changes whether the model follows it, and larger and instruction-tuned models follow it less",
            "grade": "moderate",
            "boundary": "16 Llama 3, Qwen 3 and Gemma 3 models from 1B to 30B parameters in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "It's Not What You Say, It's How You Say It: Evaluating LLM Responses to Expressions of Belief",
                    "url": "https://consensus.app/papers/details/81ae0b20e220592883216967f14665e2/?utm_source=claude_desktop",
                    "authors": "Kevin Du et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which models gained from chain of thought?": [
        {
            "area": "prompting",
            "claimId": "prompting-01",
            "claim": "Chain-of-thought prompting, supplying worked intermediate steps as exemplars, improves arithmetic, commonsense and symbolic reasoning in sufficiently large models",
            "grade": "strong",
            "boundary": "The original result is 2022-era models at 540B parameters. The effect is real and replicated. The size of it does not transfer to later models, see `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Chain of Thought Prompting Elicits Reasoning in Large Language Models",
                    "url": "https://consensus.app/papers/details/5537f874605a58abbbe3a1019b3d9f90/?utm_source=claude_desktop",
                    "authors": "Jason Wei et al.",
                    "year": 2022
                },
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which models lost the most accuracy in a 2026 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-83",
            "claim": "Errors inside a chain of thought hurt small models far more than large ones: an arithmetic error in the chain cost small models 50 to 60 percent accuracy, while extra irrelevant steps cost 0 to 6 percent",
            "grade": "moderate",
            "boundary": "13 models spanning three orders of magnitude in 2026, on mathematical reasoning. This is a corrupted chain the model must continue, which is a different condition from the invalid exemplars in `-05`",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Fragile Thoughts: How Large Language Models Handle Chain-of-Thought Perturbations",
                    "url": "https://consensus.app/papers/details/fa7a32c3f6375073961307957eae3cd2/?utm_source=claude_desktop",
                    "authors": "Ashwath Vaithinathan Aravindan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which multi-turn risk does that miss, per 2024 work?": [
        {
            "area": "prompting",
            "claimId": "prompting-104",
            "claim": "Multi-turn performance depends most on how far back the relevant content sits and on whether an early error propagates",
            "grade": "moderate",
            "boundary": "Ten 2024 models on 1,170 multi-turn queries with matched single-turn versions",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "MT-Eval: A Multi-Turn Capabilities Evaluation Benchmark for Large Language Models",
                    "url": "https://consensus.app/papers/details/fd6c54d94d585da896de769280420b65/?utm_source=claude_desktop",
                    "authors": "Wai-Chung Kwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which number did a 2024 study argue gauges the floor?": [
        {
            "area": "prompting",
            "claimId": "prompting-108",
            "claim": "The gap between the best and the worst paraphrase of the same request can reach 45 points, and the worst paraphrase cannot be predicted in advance",
            "grade": "moderate",
            "boundary": "ChatGPT and six open 2024 models. Llama-2-70B-chat ran from 9.38 percent at worst to 45.48 points higher at best, and prompt engineering narrowed it little",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "On the Worst Prompt Performance of Large Language Models",
                    "url": "https://consensus.app/papers/details/09cf14405d1f516882cca2b99c7583dd/?utm_source=claude_desktop",
                    "authors": "Bowen Cao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which of these removed it in studies of open models?": [
        {
            "area": "prompting",
            "claimId": "prompting-14",
            "claim": "Format sensitivity does not go away with a larger model, with more few-shot examples, or with instruction tuning",
            "grade": "moderate",
            "boundary": "Measured on open models. Larger models are somewhat more robust, see `-16`, but the effect does not vanish. The models were LLaMA-2 7B to 70B and Falcon-7B in 2023, and Llama 2, Llama 3 8B, Mistral 7B and OLMo in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Quantifying Language Models Sensitivity to Spurious Features in Prompt Design",
                    "url": "https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop",
                    "authors": "Melanie Sclar et al.",
                    "year": 2023
                },
                {
                    "n": 16,
                    "title": "POSIX: A Prompt Sensitivity Index For Large Language Models",
                    "url": "https://consensus.app/papers/details/5d09fb1f8ece531195227300368bfffb/?utm_source=claude_desktop",
                    "authors": "Anwoy Chatterjee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which of those factors mattered, per a 2023 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-146",
            "claim": "For code tasks, the choice, order and number of examples all change results a great deal, and well-built examples beat simple ones by 9.9 percent BLEU-4 or more",
            "grade": "moderate",
            "boundary": "Code summarization, bug fixing and program synthesis in 2023, in one study published in two versions. The abstract does not name the models",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "What Makes Good In-Context Demonstrations for Code Intelligence Tasks with LLMs?",
                    "url": "https://consensus.app/papers/details/0df2dcf84d8b52ac8e0af07ee8c85368/?utm_source=claude_desktop",
                    "authors": "Shu-Zheng Gao et al.",
                    "year": 2023
                },
                {
                    "n": 155,
                    "title": "Constructing Effective In-Context Demonstration for Code Intelligence Tasks: An Empirical Study",
                    "url": "https://consensus.app/papers/details/852988427f095fc0b9ad1b81b6374ad1/?utm_source=claude_desktop",
                    "authors": "Shu-Zheng Gao et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which one follows the user's false fact more?": [
        {
            "area": "prompting",
            "claimId": "prompting-129",
            "claim": "How a user words a belief, through certainty, evidence markers or tone, changes whether the model follows it, and larger and instruction-tuned models follow it less",
            "grade": "moderate",
            "boundary": "16 Llama 3, Qwen 3 and Gemma 3 models from 1B to 30B parameters in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "It's Not What You Say, It's How You Say It: Evaluating LLM Responses to Expressions of Belief",
                    "url": "https://consensus.app/papers/details/81ae0b20e220592883216967f14665e2/?utm_source=claude_desktop",
                    "authors": "Kevin Du et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which output problem rose in a 2023 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-119",
            "claim": "Emotion-inducing text in a prompt can change model behavior beyond tone: anxiety-inducing prompts increased GPT-3.5's biased answers",
            "grade": "moderate",
            "boundary": "GPT-3.5 in 2023, and a 2025 study where traumatic narratives raised GPT-4's self-reported anxiety",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Inducing anxiety in large language models increases exploration and bias",
                    "url": "https://consensus.app/papers/details/646c29ab018c53d4b8ae1f801cddc5e1/?utm_source=claude_desktop",
                    "authors": "Julian Coda-Forno et al.",
                    "year": 2023
                },
                {
                    "n": 123,
                    "title": "Assessing and alleviating state anxiety in large language models",
                    "url": "https://consensus.app/papers/details/43a02cf9447f56d3bc78ea2d1085bd3f/?utm_source=claude_desktop",
                    "authors": "Ziv Ben-Zion et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which part improved with more examples and size?": [
        {
            "area": "prompting",
            "claimId": "prompting-143",
            "claim": "Few-shot examples work in two ways: recognizing the task does not improve with more examples or size, while learning a new mapping does",
            "grade": "moderate",
            "boundary": "GPT-3, LLaMA and OPT families in 2023 on classification datasets",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "What In-Context Learning \"Learns\" In-Context: Disentangling Task Recognition and Task Learning",
                    "url": "https://consensus.app/papers/details/c9ad2cb52c8e530c9a4826685474e9da/?utm_source=claude_desktop",
                    "authors": "Jane Pan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which prompt feature did a 2026 study find irrelevant?": [
        {
            "area": "prompting",
            "claimId": "prompting-156",
            "claim": "Measurable linguistic features of a prompt predict how well it will perform before it is run, while lexical variety does not",
            "grade": "moderate",
            "boundary": "9,000 controlled prompt variants on five open models in 2026, explaining about 40 percent of the variance",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Predicting LLM Performance from Prompt Linguistic Features: An Empirical Study in Requirements Engineering",
                    "url": "https://consensus.app/papers/details/98cee9a4b7ac52c2a81ff1f44838e65b/?utm_source=claude_desktop",
                    "authors": "Quim Motger et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which property of their work tracked output quality?": [
        {
            "area": "prompting",
            "claimId": "prompting-132",
            "claim": "Training people to write clear, complete requirements improves their prompts far more than training them in prompting tricks",
            "grade": "moderate",
            "boundary": "A 2024 randomized experiment with 30 novices: 20 percent gains against 1 percent, a gap automatic prompt optimization did not close. Requirement quality tracked output quality",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "What Should We Engineer in Prompts? Training Humans in Requirement-Driven LLM Use",
                    "url": "https://consensus.app/papers/details/9ceab5344cde5be58301dfdb030ab96f/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which questions does the request sometimes break?": [
        {
            "area": "prompting",
            "claimId": "prompting-79",
            "claim": "On non-reasoning models, a chain-of-thought request raises the average a little and also adds answer variability, so it sometimes breaks questions the model would otherwise get right",
            "grade": "moderate",
            "boundary": "The 2025 report in `-07`, on several 2024 and 2025 non-reasoning models with repeated trials. It is a statement about variance, not about the mean",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true",
            "role": "distractor",
            "sources": [
                {
                    "n": 2,
                    "title": "To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning",
                    "url": "https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop",
                    "authors": "Zayne Sprague et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse",
                    "url": "https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop",
                    "authors": "R. Liu et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting",
                    "url": "https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop",
                    "authors": "Lennart Meincke et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which response quality rose most with politeness?": [
        {
            "area": "prompting",
            "claimId": "prompting-130",
            "claim": "Polite prompts mainly change the style of the answer: they raised linguistic sophistication by 14.1 percent with smaller effects on accuracy",
            "grade": "moderate",
            "boundary": "150 semantically matched prompt pairs on DistilGPT2 in 2025, a model named by a 2026 paper that cites this study (arXiv 2604.16275), because the primary text could not be fetched. It fits `-43`, where tone moved accuracy little",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "The Influence of Prompt Politeness on Response Quality in Large Language Models",
                    "url": "https://consensus.app/papers/details/86b46ecee9aa5f76a29158a842ef3498/?utm_source=claude_desktop",
                    "authors": "Taoufiq Zarra et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-46",
            "claim": "Politeness or pressure in a prompt reliably improves output quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Tone effects on 2025 models were small and mostly not significant, coercive tone on four deployed assistants compressed answers without measurable loss, and no direction holds across models and languages. Offered payment was not searched, see `## Open gaps`",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "Does Tone Change the Answer? Evaluating Prompt Politeness Effects on Modern LLMs: GPT, Gemini, and LLaMA",
                    "url": "https://consensus.app/papers/details/3a9b95a79d865a7e92352abe1f6b5e80/?utm_source=claude_desktop",
                    "authors": "Han-Yu Cai et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "Do Emotions in Prompts Matter? Effects of Emotional Framing on Large Language Models",
                    "url": "https://consensus.app/papers/details/370897eabd0e5ce9873a76ce53699ca5/?utm_source=claude_desktop",
                    "authors": "Min-Da Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 45,
                    "title": "No Universal Courtesy: A Cross-Linguistic, Multi-Model Study of Politeness Effects on LLMs Using the PLUM Corpus",
                    "url": "https://consensus.app/papers/details/005c5be8e36a535cab6bb8372c5a6d01/?utm_source=claude_desktop",
                    "authors": "Hitesh Mehta et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Tone Perturbations as Trust Probes: Evaluating Behavioral Stability of LLMs in Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/afb35639e3555f7e9c604a7bf520528e/?utm_source=claude_desktop",
                    "authors": "Mohamad Kassab et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which set changed model behavior more?": [
        {
            "area": "prompting",
            "claimId": "prompting-88",
            "claim": "Personas change model behavior more than paraphrases of the same neutral instruction do: across seven models, persona prompts varied more than 30 rewordings of \"a helpful assistant\"",
            "grade": "moderate",
            "boundary": "162 personas on seven 2024 models across objective and subjective datasets. The control setting is what makes it a persona effect and not plain prompt sensitivity",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Helpful assistant or fruitful facilitator? Investigating how personas affect language model behavior",
                    "url": "https://consensus.app/papers/details/d9a6d1c3303d5decba44bb756facca3a/?utm_source=claude_desktop",
                    "authors": "P. H. Luz de Araujo et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which side effect did a 2026 study measure?": [
        {
            "area": "prompting",
            "claimId": "prompting-116",
            "claim": "Positive emotional framing made answers more accurate and less toxic and also more sycophantic",
            "grade": "moderate",
            "boundary": "One 2026 study with prompt sets generated by GPT-4o mini at several emotion intensities. Accuracy and agreement with the user moved together",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "The Role of Emotional Stimuli and Intensity in Shaping Large Language Model Behavior",
                    "url": "https://consensus.app/papers/details/b6581973d379584791684b45eec94b92/?utm_source=claude_desktop",
                    "authors": "Ameen Patel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which steps most deserve it, per 2025 traces?": [
        {
            "area": "prompting",
            "claimId": "prompting-67",
            "claim": "Agent failures concentrate in environment-mutating steps: each additional deviation in a mutating action cut the odds of success by up to 92 percent on Airline and 96 percent on Retail, while deviations in read-only steps had little effect",
            "grade": "moderate",
            "boundary": "τ-Bench and SWE-Bench Verified traces from 2025 state-of-the-art models",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "SABER: Small Actions, Big Errors - Safeguarding Mutating Steps in LLM Agents",
                    "url": "https://consensus.app/papers/details/af4efdab659d52d19f6553219fccf196/?utm_source=claude_desktop",
                    "authors": "Alejandro Cuadron et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which strategy beat random choice in studies?": [
        {
            "area": "prompting",
            "claimId": "prompting-94",
            "claim": "Choosing few-shot examples that are similar to the test input beats choosing them at random",
            "grade": "strong",
            "boundary": "GPT and OPT models across 24 tasks in 2023, BM25 retrieval of examples beating random choice on instruction-tuned models in 2023, and a 2024 study finding the best choice depends on data and model",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Active Learning Principles for In-Context Learning with Large Language Models",
                    "url": "https://consensus.app/papers/details/f52eebe6d0d1585c81de3e8e6c4689ad/?utm_source=claude_desktop",
                    "authors": "Katerina Margatina et al.",
                    "year": 2023
                },
                {
                    "n": 96,
                    "title": "Dr.ICL: Demonstration-Retrieved In-context Learning",
                    "url": "https://consensus.app/papers/details/3517c824274d591da501f6e2f2cca88c/?utm_source=claude_desktop",
                    "authors": "Man Luo et al.",
                    "year": 2023
                },
                {
                    "n": 94,
                    "title": "Revisiting Demonstration Selection Strategies in In-Context Learning",
                    "url": "https://consensus.app/papers/details/298fa4da7d555738b4ce44b9b581cf7b/?utm_source=claude_desktop",
                    "authors": "Ke-Qin Peng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which summary fits the 2025 nine-model evidence?": [
        {
            "area": "prompting",
            "claimId": "prompting-39",
            "claim": "Assigning an expert persona usually produces a positive or a non-significant change in task performance, not a reliable gain",
            "grade": "moderate",
            "boundary": "Nine 2025 state-of-the-art models across 27 tasks, plus a 2026 study of 1,140 questions and 38 roles that found only small aggregate differences between conditions",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "When Does Persona Prompting Actually Help? A Retrieval and Metric Analysis of Expert Role Injection in LLMs",
                    "url": "https://consensus.app/papers/details/cb0a43a4029252fe900f5b97f50bf1af/?utm_source=claude_desktop",
                    "authors": "Shuai Xiao et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Principled Personas: Defining and Measuring the Intended Effects of Persona Prompting on Task Performance",
                    "url": "https://consensus.app/papers/details/2b4abd96071a58bbbad89182519be678/?utm_source=claude_desktop",
                    "authors": "Pedro Henrique Luz de Araujo et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "Cognitive Enhancement: Rethinking the Necessity of Role-Playing for Large Language Models",
                    "url": "https://consensus.app/papers/details/c52b4176e5775708a55d7779174cedf4/?utm_source=claude_desktop",
                    "authors": "Xing-Jie Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which techniques kept their benefit on advanced models?": [
        {
            "area": "prompting",
            "claimId": "prompting-09",
            "claim": "Prompting techniques developed for earlier models can give reduced or negative benefit when applied to advanced models, and simple zero-shot prompting is sometimes better",
            "grade": "moderate",
            "boundary": "Five software engineering tasks. Techniques that supply execution feedback or precise task guidance did keep their benefit. Measured on GPT-4o and the reasoning model o1 in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?",
                    "url": "https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop",
                    "authors": "Guoqing Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which traces gave the best performance?": [
        {
            "area": "prompting",
            "claimId": "prompting-152",
            "claim": "The reasoning traces that train a model best are the ones people find hardest to read",
            "grade": "moderate",
            "boundary": "LLaMA and Qwen models fine-tuned on DeepSeek-R1 traces and three alternatives in 2025, rated by 100 participants",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Do Cognitively Interpretable Reasoning Traces Improve LLM Performance?",
                    "url": "https://consensus.app/papers/details/ddf4e05500f7590cb67c3828567030ea/?utm_source=claude_desktop",
                    "authors": "Siddhant Bhambri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which version improved efficiency and stability most?": [
        {
            "area": "prompting",
            "claimId": "prompting-172",
            "claim": "Reformatting a coding task as JSON made GPT-4o's code a little more efficient and stable, while letting a model rewrite the prompt made results worse",
            "grade": "moderate",
            "boundary": "GPT-4o on five variants of HumanEval in 2026, over 8,200 executions",
            "role": "key",
            "sources": [
                {
                    "n": 181,
                    "title": "PromptResponse: Optimizing Prompts for LLM Coding Tasks",
                    "url": "https://consensus.app/papers/details/03b4e849fda75d5d85edc06d1ae2c436/?utm_source=claude_desktop",
                    "authors": "Erik Thureck et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "prompting",
            "claimId": "prompting-170",
            "claim": "One prompt format, such as Markdown, works best for every model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study found that neither pre-registered format ordering held across five models, a 2024 study found the best template varied by model, and 2025 and 2026 studies found Markdown or JSON helped one model and not another. Serves Prompt Format & Wording",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "Prompt Design at Scale: How Format, Instruction Count, and Context Length Shape Instruction Adherence and Hallucination in Large Language Models",
                    "url": "https://consensus.app/papers/details/210a38d994d55ce8985520191dd70c83/?utm_source=claude_desktop",
                    "authors": "Netanel Eliav",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "Does Prompt Formatting Have Any Impact on LLM Performance?",
                    "url": "https://consensus.app/papers/details/b89c18d943325614ab95df279c66a900/?utm_source=claude_desktop",
                    "authors": "Jia He et al.",
                    "year": 2024
                },
                {
                    "n": 180,
                    "title": "The Hidden Structure - Improving Legal Document Understanding Through Explicit Text Formatting",
                    "url": "https://consensus.app/papers/details/1799f8be26aa5532bbd12d436994b932/?utm_source=claude_desktop",
                    "authors": "Christian Braun et al.",
                    "year": 2025
                },
                {
                    "n": 181,
                    "title": "PromptResponse: Optimizing Prompts for LLM Coding Tasks",
                    "url": "https://consensus.app/papers/details/03b4e849fda75d5d85edc06d1ae2c436/?utm_source=claude_desktop",
                    "authors": "Erik Thureck et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which won on accuracy and inference cost in 2022?": [
        {
            "area": "prompting",
            "claimId": "prompting-190",
            "claim": "Few-shot parameter-efficient fine-tuning beat few-shot in-context learning on accuracy at a much lower inference cost",
            "grade": "moderate",
            "boundary": "T0-based models in 2022 on unseen tasks, including the RAFT benchmark",
            "role": "key",
            "sources": [
                {
                    "n": 204,
                    "title": "Few-Shot Parameter-Efficient Fine-Tuning is Better and Cheaper than In-Context Learning",
                    "url": "https://consensus.app/papers/details/3b4b9e3082a85b5b9ca5d9ffd0559c34/?utm_source=claude_desktop",
                    "authors": "Haokun Liu et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Why did a 2026 study find state tracking insufficient?": [
        {
            "area": "prompting",
            "claimId": "prompting-101",
            "claim": "When a dialogue carries superseded or withdrawn requirements, task success falls, and tracking the active requirements explicitly closes only part of the gap",
            "grade": "moderate",
            "boundary": "Eight models in 2026. Mean task score fell from 0.476 to 0.384, and even the true final state did not recover single-turn performance",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "When Users Change Their Minds: Measuring and Repairing Intent Drift in LLM Agents",
                    "url": "https://consensus.app/papers/details/af93e38472ee50f5b88190c5730f75b2/?utm_source=claude_desktop",
                    "authors": "Yan-Jie Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did compliance collapse in a 2026 benchmark?": [
        {
            "area": "prompting",
            "claimId": "prompting-174",
            "claim": "Stacking many instructions in one prompt makes compliance fall non-linearly, from about 96 percent to as low as 20 percent, because some instructions cannot be satisfied together",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4.6, GPT-5-mini and Gemini 2.5 Flash with up to 20 stacked constraints in 2026. A one-call rewrite of the stacked prompt helped weaker models by up to 11 points",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "Instruction Stacking Collapse: A Benchmark and the Capability-Dependent Value of Prompt Compilation",
                    "url": "https://consensus.app/papers/details/6ac175e4c5c75465b9d5bf301dc1f780/?utm_source=claude_desktop",
                    "authors": "Atul Anand et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why does the whole task still fail often?": [
        {
            "area": "prompting",
            "claimId": "prompting-64",
            "claim": "Agent task success decays geometrically with the number of dependent steps: on a tool-use loop, every model tested fell from near-perfect success to near zero within sixteen steps",
            "grade": "moderate",
            "boundary": "One 2026 study, nine models from 1.2B to 671B parameters including three deployed proprietary systems, 10,664 trajectories. Per-step reliability rose with scale but saturated well below 1",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "How Fast Do Agents Rot? An Empirical Study of Long-Horizon Degradation in LLM Agents for Production Decision-Making",
                    "url": "https://consensus.app/papers/details/323ab4b12b285f51964c17a937dd40cd/?utm_source=claude_desktop",
                    "authors": "Shubhra Mittal",
                    "year": 2026
                }
            ]
        }
    ],
    "Why might it fail, per a 2025 study?": [
        {
            "area": "prompting",
            "claimId": "prompting-96",
            "claim": "Rules of thumb for how many few-shot examples to use do not generalize: whether one example beats none depends on which example it is",
            "grade": "moderate",
            "boundary": "A 2025 Monte Carlo study that varied number, order and choice of examples together on open models",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Monte Carlo Sampling for Analyzing In-Context Examples",
                    "url": "https://consensus.app/papers/details/92d51eddb8d051949d1e24121ad77529/?utm_source=claude_desktop",
                    "authors": "S. Schoch et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why might the combined prompt still fail?": [
        {
            "area": "prompting",
            "claimId": "prompting-173",
            "claim": "Format, persona and urgency constraints that are harmless alone can combine to cut code-generation pass rates 3 to 12 points beyond what each predicts",
            "grade": "moderate",
            "boundary": "22,140 evaluations on five OpenAI models in 2026. The GPT-4o family showed the effect, the GPT-4.1 family resisted it, and o3-mini sometimes gained from structured output",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "Compound Prompt Constraints in LLM Code Generation: A Factorial Study of Format, Persona, and Urgency",
                    "url": "https://consensus.app/papers/details/5aca4483b99f56609cc0a06c02011244/?utm_source=claude_desktop",
                    "authors": "Shrenik Jadhav et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why should that not guide a 2026 reasoning model?": [
        {
            "area": "prompting",
            "claimId": "prompting-84",
            "claim": "Zero-shot reasoning prompts gave robust gains across six 2023 models, with GPT-4 gaining most, on knowledge and logical question-answering datasets",
            "grade": "moderate",
            "boundary": "davinci-002, davinci-003, GPT-3.5-turbo, GPT-4, Flan-T5-xxl and Cohere command in a small-scale 2023 study. It predates built-in reasoning models, see `-07`",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "A comparison of chain-of-thought reasoning strategies across datasets and models",
                    "url": "https://consensus.app/papers/details/661ed7f7286f51468597737c30e39d9e/?utm_source=claude_desktop",
                    "authors": "Konstantin Hebenstreit et al.",
                    "year": 2024
                }
            ]
        }
    ],
};
