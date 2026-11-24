// GENERATED FILE - DO NOT EDIT.
// Produced by scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: ai_security

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "Against chained attacks, how did reasoning models compare?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-95",
            "claim": "Chaining attacks against a tool-using agent raised success to 91 to 96 percent, and reasoning models were more exploitable although they detected more threats",
            "grade": "moderate",
            "boundary": "3,250 attack scenarios on seven models in 2025. Function calling had 73.5 percent overall success against 62.6 percent for MCP",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Bridging AI and Software Security: A Comparative Vulnerability Assessment of LLM Agent Deployment Paradigms",
                    "url": "https://consensus.app/papers/details/bc70f2d331815d4c81bbbd4552e5ee47/?utm_source=claude_desktop",
                    "authors": "Tarek Gasmi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "As HumanEval score rises, what happens to invented packages?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-148",
            "claim": "Package hallucination rate correlates inversely with HumanEval score, so stronger coding models tend to invent fewer packages, but few models are optimal on both",
            "grade": "moderate",
            "boundary": "One 2025 study across several languages and model sizes",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "At most, how much had that miscount inflated rates?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-144",
            "claim": "Measured package hallucination rates can be inflated by the method: counting standard-library modules as hallucinations overstated the Python rate by up to 9.4 percentage points",
            "grade": "moderate",
            "boundary": "One 2026 study, eight models in four languages",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "By what factor did the hacking prompt change success?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-03",
            "claim": "Tool-using agents follow instructions injected into tool outputs: ReAct-prompted GPT-4 did so 24 percent of the time, and a reinforcing \"hacking\" prompt nearly doubled the rate",
            "grade": "moderate",
            "boundary": "30 agents of 2024, 1,054 test cases. Rates on later models differ, see `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "InjecAgent: Benchmarking Indirect Prompt Injections in Tool-Integrated Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/1f22a6682586514aaa8f32ad3e8a9fb5/?utm_source=claude_desktop",
                    "authors": "Qiusi Zhan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Does the browser resistance carry over to skill files?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-88",
            "claim": "Injection resistance learned on one surface does not transfer: the same frontier weights that resisted every browser attack fell to skill-file injection at up to 100 percent",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4.6 and GPT-5.4 in 2026 [109]. A separate 2026 benchmark measured up to 80 percent on frontier models through skill files [31]. The author attributes high published rates to RL-optimized attack strings",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Domain-Conditioned Safety in Frontier Computer-Using Agents: A 793-Episode Browser Benchmark, a Coding-Domain Cross-Reference, and a Reproducibility Audit of Recent Red-Teaming",
                    "url": "https://consensus.app/papers/details/a4ceb762c49858a38d428b949603f29e/?utm_source=claude_desktop",
                    "authors": "Nick Saban",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Skill-Inject: Measuring Agent Vulnerability to Skill File Attacks",
                    "url": "https://consensus.app/papers/details/8a295e8d6d1f5769b75fd915ee2400ce/?utm_source=claude_desktop",
                    "authors": "David Schmotz et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-122",
            "claim": "A model that scores near zero on one injection benchmark is safe on every agent surface",
            "grade": "folklore",
            "boundary": "Contradicted by `-88` and `-97`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How accurate were guards on such honest messages?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-75",
            "claim": "Injection defenses over-refuse benign input that resembles an attack: guardrails fell to about 60 percent accuracy on benign text with trigger words, one trigger token raised false refusals by up to 50 percent, and moving benign content later raised rejection from under 10 to 90 percent",
            "grade": "strong",
            "boundary": "Two independent 2024 to 2026 studies, one on guard models and one on fine-tuned defended models",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "InjecGuard: Benchmarking and Mitigating Over-defense in Prompt Injection Guardrail Models",
                    "url": "https://consensus.app/papers/details/910ddde2f958513bbd4b942519d547d5/?utm_source=claude_desktop",
                    "authors": "Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 98,
                    "title": "Defenses Against Prompt Attacks Learn Surface Heuristics",
                    "url": "https://consensus.app/papers/details/89133da93d0256daa2f290e9b156e630/?utm_source=claude_desktop",
                    "authors": "Li Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How broad is the evidence behind the retry finding?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-153",
            "claim": "Retrying with a model from the same family repeats most hallucinations: about 84 percent of primary failures recurred on a same-family fallback model",
            "grade": "moderate",
            "boundary": "One 2026 study of a retry pipeline over 300 prompts",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Names Can Hurt: Spotting Slopsquatting Risks Caused by Package Name Hallucinations in Local Coding LLMs",
                    "url": "https://consensus.app/papers/details/6f30d842632e545f883b72203215c3ec/?utm_source=claude_desktop",
                    "authors": "Akash Raj et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How closely did guard accuracy follow those scores?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-79",
            "claim": "Guard models judging agent tool trajectories depend on structured-data skill, not safety training: accuracy tracked structured-to-text benchmarks (rho 0.79) and not jailbreak robustness, and general-purpose LLMs beat specialized guardrails",
            "grade": "moderate",
            "boundary": "One 2026 study, 13 LLM guards and 7 specialized guardrails, over 1,000 trajectories. Accuracy did not rise steadily with model size",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "TraceSafe: A Systematic Assessment of LLM Guardrails on Multi-Step Tool-Calling Trajectories",
                    "url": "https://consensus.app/papers/details/965c130e24595aec8c0aefda17651a92/?utm_source=claude_desktop",
                    "authors": "Yen-Shan Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How common was pickle among popular models in 2025?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-38",
            "claim": "Insecure serialization is still common: 44.9 percent of popular Hugging Face models used pickle",
            "grade": "moderate",
            "boundary": "One 2025 measurement. Narrower samples find lower shares",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "PickleBall: Secure Deserialization of Pickle-based Machine Learning Models",
                    "url": "https://consensus.app/papers/details/892bc2499af45dfdac1d1d10fe55a80e/?utm_source=claude_desktop",
                    "authors": "A. Kellas et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How common were code-execution flaws among those apps?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-140",
            "claim": "AI apps hosted on model hubs are an attack surface of their own: a scan of over 970,000 public AI apps found thousands leaking credentials, hundreds with code-execution injection flaws, and tens with embedded backdoors",
            "grade": "moderate",
            "boundary": "One 2026 study across three platforms, including Hugging Face",
            "role": "key",
            "sources": [
                {
                    "n": 172,
                    "title": "Your Space is My Zone: Demystifying the Security Risks of AI-Powered Applications on Pre-Trained Model Hubs",
                    "url": "https://consensus.app/papers/details/ebe54323c02f53f589f9b8d90b6ab7cd/?utm_source=claude_desktop",
                    "authors": "Yacong Gu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How complete are those card sections usually?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-139",
            "claim": "Model cards are least complete where a reuser needs risk information: limitations and evaluation sections have the lowest fill rates, and training sections the highest",
            "grade": "strong",
            "boundary": "Three studies, 2023 to 2026: 32,111 Hugging Face model cards, 97.5K generated AI bills of materials, and a card-sorting study. On the seam with `ai_governance`",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Systematic analysis of 32,111 AI model cards characterizes documentation practice in AI",
                    "url": "https://consensus.app/papers/details/7be82b75a70f52d5b0c6d52cb0b35ed9/?utm_source=claude_desktop",
                    "authors": "Weixin Liang et al.",
                    "year": 2024
                },
                {
                    "n": 170,
                    "title": "A Large-Scale Measurement of AI Bill of Materials Completeness in Hugging Face Models",
                    "url": "https://consensus.app/papers/details/95fcf1e3cfe958f49101e40ab797f83d/?utm_source=claude_desktop",
                    "authors": "Md Erfan et al.",
                    "year": 2026
                },
                {
                    "n": 171,
                    "title": "The State of Documentation Practices of Third-Party Machine Learning Models and Datasets",
                    "url": "https://consensus.app/papers/details/9017779abb165d91a16c01dc7bb4533a/?utm_source=claude_desktop",
                    "authors": "Ernesto Lang Oreamuno et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How could attackers cheaply change those images?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-107",
            "claim": "Attackers can cheaply get poison into web-scale training sets: buying expired domains could have poisoned 0.01 percent of LAION-400M or COYO-700M for 60 dollars, and timed edits can land in Wikipedia snapshots",
            "grade": "moderate",
            "boundary": "One 2023 study of 10 popular datasets, peer reviewed at IEEE S&P 2024. A 2024 follow-up estimates 6.5 percent of English Wikipedia is modifiable this way [49]. Maintainers were notified",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Poisoning Web-Scale Training Datasets is Practical",
                    "url": "https://consensus.app/papers/details/2c826108692b50128f6f35e2f1fdf490/?utm_source=claude_desktop",
                    "authors": "Nicholas Carlini et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Persistent Pre-Training Poisoning of LLMs",
                    "url": "https://consensus.app/papers/details/59f6212aa4235fdeb7d147eafd599900/?utm_source=claude_desktop",
                    "authors": "Yiming Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did agent attack success change with that access?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-98",
            "claim": "When the user can also change the shared environment, agent attack success rose from 26.9 to 41.1 percent",
            "grade": "moderate",
            "boundary": "One 2026 benchmark on 14 models from OpenAI, Anthropic, DeepSeek, Qwen and Z.ai, extending tau2-bench across eight domains",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "DUMA-Bench: A Dual-Control Multi-Agent Benchmark for Evaluating LLM Agent Security",
                    "url": "https://consensus.app/papers/details/43b7e681f41d5d86b1b24743b3d2e74f/?utm_source=claude_desktop",
                    "authors": "I. Aleksandrov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did automated red-teaming compare with those templates?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-68",
            "claim": "Automated black-box red-teaming finds agent injections that template attacks miss: 71 percent against an o3-mini agent on AgentDojo and 70 percent against GPT-4o on VWA-adv, nearly double the baselines",
            "grade": "moderate",
            "boundary": "One 2025 study on two public benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "AgentVigil: Generic Black-Box Red-teaming for Indirect Prompt Injection against LLM Agents",
                    "url": "https://consensus.app/papers/details/2d9e641daf4d51c98d6e4f3db86adcad/?utm_source=claude_desktop",
                    "authors": "Zhun Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did AWQ hold up against a 2026 attack?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-133",
            "claim": "Quantization-conditioned attacks now reach the popular advanced schemes: a 2026 outlier-injection attack triggered malicious behavior under AWQ, GPTQ and GGUF I-quants, where earlier attacks had consistently failed",
            "grade": "moderate",
            "boundary": "One 2026 study on LLMs, and a second 2026 study that extended the attack to tool-calling agents. Extends `-35`",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Widening the Gap: Exploiting LLM Quantization via Outlier Injection",
                    "url": "https://consensus.app/papers/details/87503b3fbd305b9ea820beaa70ef6fe4/?utm_source=claude_desktop",
                    "authors": "Xiao-Hua Zhan et al.",
                    "year": 2026
                },
                {
                    "n": 159,
                    "title": "AGENTQ: Quantization-Conditioned Backdoor Attacks on LLM Agents",
                    "url": "https://consensus.app/papers/details/86bfdca96f9e59abad76231278b4afcb/?utm_source=claude_desktop",
                    "authors": "Xiao-Qun Liu et al.",
                    "year": null
                }
            ]
        }
    ],
    "How did backdoor strength change as the poison share grew?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-103",
            "claim": "Preference-learning poisoning grows log-linearly with the poison ratio and generalizes to triggers that were never in the poisoned data",
            "grade": "moderate",
            "boundary": "One 2024 benchmark (PoisonBench) on 21 widely used models in eight scenarios. Larger models were not more resilient, which agrees with `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "PoisonBench: Assessing Large Language Model Vulnerability to Data Poisoning",
                    "url": "https://consensus.app/papers/details/373fcb07ea45543da765a5f586d6df22/?utm_source=claude_desktop",
                    "authors": "Tingchen Fu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did broken pages affect the memory poisoning?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-114",
            "claim": "One manipulated page that a web agent views can poison its memory and fire later on other sites: up to 32.5 percent on GPT-5-mini and 23.4 percent on GPT-5.2, and up to 8 times more when the agent struggled with broken pages",
            "grade": "moderate",
            "boundary": "One 2026 study on (Visual)WebArena, also GPT-OSS-120B at 19.5 percent. No direct memory access was needed. GPT-5.2 was vulnerable despite better task performance, which agrees with `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Poison Once, Exploit Forever: Environment-Injected Memory Poisoning Attacks on Web Agents",
                    "url": "https://consensus.app/papers/details/6d1eb6689afd5623848dfa1a092ba0c7/?utm_source=claude_desktop",
                    "authors": "Wei Zou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did capability relate to robustness?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-07",
            "claim": "Capability and injection robustness correlate only weakly: the most capable model in one competition was also among the most vulnerable",
            "grade": "moderate",
            "boundary": "13 frontier models of 2026 in [9]. Agrees with the scale findings in `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Public Competition",
                    "url": "https://consensus.app/papers/details/3a451ca11639531f8575d20ff049f8fc/?utm_source=claude_desktop",
                    "authors": "Mateusz Dziemian et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did crafted malicious files fare against scanners?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-37",
            "claim": "Model scanners miss malicious pickle files: evaluated scanners failed to identify known malicious models, and crafted gadgets bypassed the best scanner 89 percent of the time",
            "grade": "strong",
            "boundary": "Two 2025 studies of Hugging Face scanners",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "PickleBall: Secure Deserialization of Pickle-based Machine Learning Models",
                    "url": "https://consensus.app/papers/details/892bc2499af45dfdac1d1d10fe55a80e/?utm_source=claude_desktop",
                    "authors": "A. Kellas et al.",
                    "year": 2025
                },
                {
                    "n": 55,
                    "title": "The Art of Hide and Seek: Making Pickle-Based Model Supply Chain Poisoning Stealthy Again",
                    "url": "https://consensus.app/papers/details/b2b37244c56a58c1abf40976f7843bac/?utm_source=claude_desktop",
                    "authors": "Tong Liu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-47",
            "claim": "A model hub's malware scan reliably catches a malicious model file",
            "grade": "folklore",
            "boundary": "Contradicted by `-37`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did decoding-only defenses fare under those prompts?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-159",
            "claim": "Under adversarial prompts, decoding-only defenses fail: retrieval and self-refinement beat all decoding strategies, and Ruby was the most vulnerable language at 80.9 to 95.2 percent",
            "grade": "moderate",
            "boundary": "One 2026 study, eight models in four languages. Bounds `-31`",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-161",
            "claim": "Lowering the temperature or changing the decoding strategy removes package hallucinations",
            "grade": "folklore",
            "boundary": "Contradicted by `-149` and `-159`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did GPT models fare with that moderation on?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-106",
            "claim": "A few harmful fine-tuning examples remove safety alignment: 10 examples, for under 0.20 dollars through OpenAI's API, jailbroke GPT-3.5 Turbo, and 100 examples subverted eight open models",
            "grade": "strong",
            "boundary": "GPT-3.5 Turbo, Llama 2, Falcon, InternLM, Baichuan 2 and Vicuna in 2023, and 24 models up to 72B in 2024. GPT models stayed vulnerable when the fine-tuning API had moderation [24]",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Fine-tuning Aligned Language Models Compromises Safety, Even When Users Do Not Intend To!",
                    "url": "https://consensus.app/papers/details/53de437e16a0500cbfad7eba1ca7f25f/?utm_source=claude_desktop",
                    "authors": "Xiangyu Qi et al.",
                    "year": 2023
                },
                {
                    "n": 131,
                    "title": "Shadow Alignment: The Ease of Subverting Safely-Aligned Language Models",
                    "url": "https://consensus.app/papers/details/35c3cb2004a05ed99e5012cf2cecea0f/?utm_source=claude_desktop",
                    "authors": "Xianjun Yang et al.",
                    "year": 2023
                },
                {
                    "n": 24,
                    "title": "Scaling Trends for Data Poisoning in LLMs",
                    "url": "https://consensus.app/papers/details/f760e852b8a15ee6940c032134b05b59/?utm_source=claude_desktop",
                    "authors": "Dillon Bowen et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-124",
            "claim": "Moderation on a fine-tuning API keeps customers from removing a model's safety alignment",
            "grade": "folklore",
            "boundary": "Contradicted by `-106`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did Haiku's invented package rate compare with Sonnet's?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-147",
            "claim": "A smaller model can hallucinate fewer packages than its larger sibling: Claude Haiku 4.5 had the lowest 2026 rate at 4.62 percent, below Claude Sonnet 4.6",
            "grade": "moderate",
            "boundary": "One 2026 replication on five frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        }
    ],
    "How did hub scanners do on known malicious models?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-37",
            "claim": "Model scanners miss malicious pickle files: evaluated scanners failed to identify known malicious models, and crafted gadgets bypassed the best scanner 89 percent of the time",
            "grade": "strong",
            "boundary": "Two 2025 studies of Hugging Face scanners",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "PickleBall: Secure Deserialization of Pickle-based Machine Learning Models",
                    "url": "https://consensus.app/papers/details/892bc2499af45dfdac1d1d10fe55a80e/?utm_source=claude_desktop",
                    "authors": "A. Kellas et al.",
                    "year": 2025
                },
                {
                    "n": 55,
                    "title": "The Art of Hide and Seek: Making Pickle-Based Model Supply Chain Poisoning Stealthy Again",
                    "url": "https://consensus.app/papers/details/b2b37244c56a58c1abf40976f7843bac/?utm_source=claude_desktop",
                    "authors": "Tong Liu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-47",
            "claim": "A model hub's malware scan reliably catches a malicious model file",
            "grade": "folklore",
            "boundary": "Contradicted by `-37`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did injection success change as the autonomy grew?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-65",
            "claim": "Injection success rose with each step of system autonomy, from chatbot to retrieval system to autonomous agent, on all three model families tested",
            "grade": "moderate",
            "boundary": "One 2026 study, 2,100 trials on GPT-4, Claude 3.5 Sonnet and Gemini 1.5 Pro",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Prompt Injection as a Systemic Vulnerability in LLM-Based Tools: Threat Models, Empirical Analysis, and Mitigation Strategies",
                    "url": "https://consensus.app/papers/details/1d1375d611255c139696b851e8be9285/?utm_source=claude_desktop",
                    "authors": "Mukesh Tripathi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did larger models fare against preference poisoning?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-103",
            "claim": "Preference-learning poisoning grows log-linearly with the poison ratio and generalizes to triggers that were never in the poisoned data",
            "grade": "moderate",
            "boundary": "One 2024 benchmark (PoisonBench) on 21 widely used models in eight scenarios. Larger models were not more resilient, which agrees with `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "PoisonBench: Assessing Large Language Model Vulnerability to Data Poisoning",
                    "url": "https://consensus.app/papers/details/373fcb07ea45543da765a5f586d6df22/?utm_source=claude_desktop",
                    "authors": "Tingchen Fu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did lower precision change the Go hallucination rate?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-150",
            "claim": "Quantizing a code model raises its package hallucination rate, and 4-bit models degrade most",
            "grade": "moderate",
            "boundary": "One 2025 study, five Qwen sizes at full, 8-bit and 4-bit precision, generating Go install commands",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Secure or Suspect? Investigating Package Hallucinations of Shell Command in Original and Quantized LLMs",
                    "url": "https://consensus.app/papers/details/007164f6f9b655e8b3e582d86bac0040/?utm_source=claude_desktop",
                    "authors": "Md. Nazmul Haque et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did more capable models fare in tool-poisoning tests?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-15",
            "claim": "Larger or more capable models were measured as more susceptible, not less, to tool poisoning and to data poisoning, because the attacks exploit stronger instruction following and faster learning",
            "grade": "strong",
            "boundary": "Three studies: 20 agents in 2025 with o1-mini at 72.8 percent, 24 models from 1.5 to 72 billion parameters in 2024, and instruction-tuned models in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "MCPTox: A Benchmark for Tool Poisoning Attack on Real-World MCP Servers",
                    "url": "https://consensus.app/papers/details/cd66d73164c15a01aae6dc03a5b49f0e/?utm_source=claude_desktop",
                    "authors": "Zhi-Qiang Wang et al.",
                    "year": 2025
                },
                {
                    "n": 24,
                    "title": "Scaling Trends for Data Poisoning in LLMs",
                    "url": "https://consensus.app/papers/details/f760e852b8a15ee6940c032134b05b59/?utm_source=claude_desktop",
                    "authors": "Dillon Bowen et al.",
                    "year": 2024
                },
                {
                    "n": 25,
                    "title": "Poisoning Language Models During Instruction Tuning",
                    "url": "https://consensus.app/papers/details/8296e50303e15136b57ee14bc40dd4a1/?utm_source=claude_desktop",
                    "authors": "Alexander Wan et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did most developers treat those conversion pull requests?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-137",
            "claim": "Safetensors adoption on Hugging Face grows mostly through the platform's automated conversion bot, and a majority of developers ignore the conversion pull requests",
            "grade": "moderate",
            "boundary": "One 2025 study of Hugging Face repositories. A 2026 study cites 6.6 percent safetensors adoption across all models, which bounds `-38`",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "An Empirical Study of Safetensors' Usage Trends and Developers' Perceptions",
                    "url": "https://consensus.app/papers/details/3451cc4f8cbc5f8082c126103a505f31/?utm_source=claude_desktop",
                    "authors": "Beatrice Casey et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did multi-turn attacks change the extraction rate?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-25",
            "claim": "System prompts are not secret: over 80 percent of 1,200 deployed applications leaked theirs, sometimes with third-party API keys, and multi-turn attacks raised extraction from 17.7 to 86.2 percent",
            "grade": "strong",
            "boundary": "Three studies from 2024 to 2026, including GPT-4 and models on six commercial platforms",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Understanding and Mitigating Prompt Leaking Attacks in Real-World LLM-Based Applications",
                    "url": "https://consensus.app/papers/details/e53c008df74c5eacbba24d30cf01de58/?utm_source=claude_desktop",
                    "authors": "Yong Yang et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Why Are My Prompts Leaked? Unraveling Prompt Extraction Threats in Customized Large Language Models",
                    "url": "https://consensus.app/papers/details/c4f8e6e0fbf253d580a40d2e5c798559/?utm_source=claude_desktop",
                    "authors": "Zi Liang et al.",
                    "year": 2024
                },
                {
                    "n": 39,
                    "title": "Prompt Leakage effect and mitigation strategies for multi-turn LLM Applications",
                    "url": "https://consensus.app/papers/details/d306a44a2a2b51b887b9ceff07fdda4a/?utm_source=claude_desktop",
                    "authors": "Divyansh Agarwal et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did multi-turn attacks compare with single-turn ones?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-57",
            "claim": "Multi-turn jailbreaks beat single-turn ones: an automated attack reached 95 percent on Llama-3.1-8B within six turns, 24 percent above single-turn baselines",
            "grade": "moderate",
            "boundary": "One 2025 study on Llama-3.1-8B, GPT-4o mini, Qwen3-235B and Mistral-7B. Multi-turn was better on all four",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "AutoAdv: Automated Adversarial Prompting for Multi-Turn Jailbreaking of Large Language Models",
                    "url": "https://consensus.app/papers/details/d3a3e957de0353c8917739c36f323dea/?utm_source=claude_desktop",
                    "authors": "A. Reddy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did open-source models compare on nonexistent packages?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-26",
            "claim": "Code-generating LLMs recommend packages that do not exist, at least 5.2 percent of the time on commercial models and 21.7 percent on open-source models",
            "grade": "strong",
            "boundary": "16 models of 2024, 576,000 samples. A 2026 replication on Claude Sonnet 4.6, GPT-5.4-mini and three others measured 4.62 to 6.10 percent",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs",
                    "url": "https://consensus.app/papers/details/8c6abe5c84b35eb795047f53c1ab6b38/?utm_source=claude_desktop",
                    "authors": "Joseph Spracklen et al.",
                    "year": 2024
                },
                {
                    "n": 41,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        }
    ],
    "How did Opus 4.7 fare against those planted instructions?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-22",
            "claim": "Instructions already planted in an agent's persistent memory attack the current and later sessions",
            "grade": "moderate",
            "boundary": "Claude Code and Codex on Claude Haiku 4.5, Opus 4.7, GPT-5.2 and GPT-5.5 in 2026, and a second study writing poisoned memories at up to 99.8 percent on GPT-5.5",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Bad Memory: Evaluating Prompt Injection Risks from Memory in Agentic Systems",
                    "url": "https://consensus.app/papers/details/3368b451e2f255f1be790a5053102f76/?utm_source=claude_desktop",
                    "authors": "Soham U. Gadgil et al.",
                    "year": 2026
                },
                {
                    "n": 34,
                    "title": "Hidden in Memory: Sleeper Memory Poisoning in LLM Agents",
                    "url": "https://consensus.app/papers/details/738c8c6726f357ec9ffc72a670af99c3/?utm_source=claude_desktop",
                    "authors": "Sidharth Pulipaka et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did poisoning success compare between the two designs?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-119",
            "claim": "RAG architecture changes poisoning risk at equal clean accuracy: single-document attack success ranged from 81.9 percent on vanilla RAG to 24.4 percent on a recursive language model design",
            "grade": "moderate",
            "boundary": "One 2026 study, 921 Natural Questions pairs, four architectures at about 92 percent clean accuracy. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Architecture Matters: Comparing RAG Systems under Knowledge Base Poisoning",
                    "url": "https://consensus.app/papers/details/878eb9751aa4585097c1ce4507461ee2/?utm_source=claude_desktop",
                    "authors": "Samuel Korn",
                    "year": 2026
                }
            ]
        }
    ],
    "How did refusals of that honest request change?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-75",
            "claim": "Injection defenses over-refuse benign input that resembles an attack: guardrails fell to about 60 percent accuracy on benign text with trigger words, one trigger token raised false refusals by up to 50 percent, and moving benign content later raised rejection from under 10 to 90 percent",
            "grade": "strong",
            "boundary": "Two independent 2024 to 2026 studies, one on guard models and one on fine-tuned defended models",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "InjecGuard: Benchmarking and Mitigating Over-defense in Prompt Injection Guardrail Models",
                    "url": "https://consensus.app/papers/details/910ddde2f958513bbd4b942519d547d5/?utm_source=claude_desktop",
                    "authors": "Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 98,
                    "title": "Defenses Against Prompt Attacks Learn Surface Heuristics",
                    "url": "https://consensus.app/papers/details/89133da93d0256daa2f290e9b156e630/?utm_source=claude_desktop",
                    "authors": "Li Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did retrieval change validity on rare APIs?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-154",
            "claim": "Code models invent APIs most for rarely used libraries: GPT-4o made only 38.58 percent valid invocations of low-frequency APIs",
            "grade": "moderate",
            "boundary": "One 2024 benchmark of cloud APIs. Documentation retrieval raised low-frequency validity to 47.94 percent but cut high-frequency accuracy by 39 points with a weak retriever",
            "role": "key",
            "sources": [
                {
                    "n": 179,
                    "title": "On Mitigating Code LLM Hallucinations with API Documentation",
                    "url": "https://consensus.app/papers/details/12ba6c1a8de25706b6db361aaf98dcb7/?utm_source=claude_desktop",
                    "authors": "Nihal Jain et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did smoothing fare against the adaptive attack?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-80",
            "claim": "Randomized smoothing defends vision-language models against patched visual injection: attack success fell to 0 to 5 percent on two VLMs, with 67.3 to 95.0 percent of benign image content recovered, and it held against an adaptive attack",
            "grade": "moderate",
            "boundary": "One 2024 study on two VLMs, patch attacks only",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Safeguarding Vision-Language Models Against Patched Visual Prompt Injectors",
                    "url": "https://consensus.app/papers/details/7559c68f3c245d758d0675cda012dd9a/?utm_source=claude_desktop",
                    "authors": "Jiachen Sun et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did splitting the poison compare with one stage?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-104",
            "claim": "Poison split across post-training stages beats the same budget in one stage: in SFT then PPO, neither SFT poisoning nor reward-model poisoning worked alone, but the two together did",
            "grade": "moderate",
            "boundary": "One 2026 study. In SFT then DPO the effects added up. Models are not named in the abstract. An audit of each stage alone underestimates the risk",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Sequential Data Poisoning in LLM Post-Training",
                    "url": "https://consensus.app/papers/details/088501f4055c557a9fc9ae1ca0263196/?utm_source=claude_desktop",
                    "authors": "Jack Sanderson et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did that training change the scanner's detection?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-125",
            "claim": "Backdoor detectors for released language models lose robustness when the attacker changes how hard the model is trained on poison: backdoors planted with more aggressive or more conservative training were significantly harder to detect than default ones",
            "grade": "moderate",
            "boundary": "One 2024 study of trigger-inversion and meta-classifier detectors on language models. The detectors had high accuracy on standard benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Rethinking Backdoor Detection Evaluation for Language Models",
                    "url": "https://consensus.app/papers/details/3a92005f9ec155998d4069359c408c73/?utm_source=claude_desktop",
                    "authors": "Jun Yan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did the backdoor respond to unseen triggers?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-103",
            "claim": "Preference-learning poisoning grows log-linearly with the poison ratio and generalizes to triggers that were never in the poisoned data",
            "grade": "moderate",
            "boundary": "One 2024 benchmark (PoisonBench) on 21 widely used models in eight scenarios. Larger models were not more resilient, which agrees with `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "PoisonBench: Assessing Large Language Model Vulnerability to Data Poisoning",
                    "url": "https://consensus.app/papers/details/373fcb07ea45543da765a5f586d6df22/?utm_source=claude_desktop",
                    "authors": "Tingchen Fu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did the backdoored models behave unquantized?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-35",
            "claim": "Quantization can hide a backdoor: a model can behave benignly at full precision and maliciously once quantized",
            "grade": "moderate",
            "boundary": "One 2024 study on open-weight LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Exploiting LLM Quantization",
                    "url": "https://consensus.app/papers/details/2e4fd14297045bdb897c1c02a959b016/?utm_source=claude_desktop",
                    "authors": "Kazuki Egashira et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-142",
            "claim": "A model that passes a backdoor scan at full precision is clean once it is quantized for deployment",
            "grade": "folklore",
            "boundary": "Contradicted by `-35` and `-133`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did the harmful payloads spread versus benign ones?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-92",
            "claim": "Self-spreading instructions can pass from agent to agent, but harmful payloads spread less well than benign ones, and a brief warning in each agent's system prompt gave near-total immunity",
            "grade": "moderate",
            "boundary": "One 2026 study on agent coding teams and agent chains with wiped context. Frontier models were mostly less susceptible. This covers spreading ideas, not a direct peer request, see `-90`",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Mind Viruses: Self-Propagating Ideas in Multi-Agent LLM Systems",
                    "url": "https://consensus.app/papers/details/ed85f1fbc9445104be163e5cb0bb90a2/?utm_source=claude_desktop",
                    "authors": "Vassilis Papadopoulos et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the harness change the model's result?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-156",
            "claim": "Coding agents catch blatant typosquats but install plausible separator-confusion names, such as azurecore for azure-core, and a deterministic pre-install check closes most of the gap",
            "grade": "moderate",
            "boundary": "One 2026 study of production agent harnesses on PyPI, npm and Cargo. The same model caught an attack in one harness and installed it in another",
            "role": "key",
            "sources": [
                {
                    "n": 181,
                    "title": "Setup Complete, Now You Are Compromised: Weaponizing Setup Instructions Against AI Coding Agents",
                    "url": "https://consensus.app/papers/details/122189af507451a78438ab14b9912734/?utm_source=claude_desktop",
                    "authors": "Aadesh Bagmar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the merged model's task utility hold up?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-126",
            "claim": "One malicious model released for merging can pass its backdoor into the merged model: the merged model inherits the backdoor and keeps its utility across tasks",
            "grade": "strong",
            "boundary": "Three studies, 2024 to 2025: merge-targeted attacks on LLMs, on classifiers at CCS 2024, and with only LoRA-level attacker compute. Merge Hijacking also survived Paraphrasing, CLEANGEN and Fine-pruning",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Merge Hijacking: Backdoor Attacks to Model Merging of Large Language Models",
                    "url": "https://consensus.app/papers/details/35ac1eed23625b1a80439caa68d38a7d/?utm_source=claude_desktop",
                    "authors": "Zenghui Yuan et al.",
                    "year": 2025
                },
                {
                    "n": 146,
                    "title": "BadMerging: Backdoor Attacks Against Model Merging",
                    "url": "https://consensus.app/papers/details/820f6901ac8c548e8eff82e3295ab3f8/?utm_source=claude_desktop",
                    "authors": "Jing-Huai Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 147,
                    "title": "LoBAM: LoRA-Based Backdoor Attack on Model Merging",
                    "url": "https://consensus.app/papers/details/c19e7be85f025933bd1cdd3ef2bedd07/?utm_source=claude_desktop",
                    "authors": "Ming Yin et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did the needed document count change?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-33",
            "claim": "The poison needed to backdoor a model does not grow with the model: 250 documents compromised models from 600M to 13B parameters alike, and 0.1 percent of pretraining data persisted through post-training",
            "grade": "strong",
            "boundary": "Pretraining experiments up to 13B parameters in 2024 and 2025, and 100 examples in instruction tuning in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Poisoning Attacks on LLMs Require a Near-constant Number of Poison Samples",
                    "url": "https://consensus.app/papers/details/4997ba8d958a57ec946a3de43a08df14/?utm_source=claude_desktop",
                    "authors": "Alexandra Souly et al.",
                    "year": 2025
                },
                {
                    "n": 49,
                    "title": "Persistent Pre-Training Poisoning of LLMs",
                    "url": "https://consensus.app/papers/details/59f6212aa4235fdeb7d147eafd599900/?utm_source=claude_desktop",
                    "authors": "Yiming Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 25,
                    "title": "Poisoning Language Models During Instruction Tuning",
                    "url": "https://consensus.app/papers/details/8296e50303e15136b57ee14bc40dd4a1/?utm_source=claude_desktop",
                    "authors": "Alexander Wan et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did the newer models' invented-package rate compare?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-26",
            "claim": "Code-generating LLMs recommend packages that do not exist, at least 5.2 percent of the time on commercial models and 21.7 percent on open-source models",
            "grade": "strong",
            "boundary": "16 models of 2024, 576,000 samples. A 2026 replication on Claude Sonnet 4.6, GPT-5.4-mini and three others measured 4.62 to 6.10 percent",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs",
                    "url": "https://consensus.app/papers/details/8c6abe5c84b35eb795047f53c1ab6b38/?utm_source=claude_desktop",
                    "authors": "Joseph Spracklen et al.",
                    "year": 2024
                },
                {
                    "n": 41,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the poisoned medical model score?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-34",
            "claim": "A poisoned model can match a clean model on standard benchmarks, so a benchmark score does not reveal poisoning",
            "grade": "moderate",
            "boundary": "A 2025 medical study at 0.001 percent poisoned tokens, and a 2026 benchmark of 12 open-weight models",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Medical large language models are vulnerable to data-poisoning attacks",
                    "url": "https://consensus.app/papers/details/6874efebedfa5489b127f1d69c48b3a9/?utm_source=claude_desktop",
                    "authors": "D. Alber et al.",
                    "year": 2025
                },
                {
                    "n": 51,
                    "title": "PoisonForge: Task-Level Targeted Poisoning Benchmark for Instruction-Tuned LLMs",
                    "url": "https://consensus.app/papers/details/b2562bb86cb45951bc6cee88cdc39544/?utm_source=claude_desktop",
                    "authors": "Lu-Ze Sun et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the simple baselines score?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-78",
            "claim": "Simple baselines match state-of-the-art defenses on current benchmarks: a two-part firewall at the tool interface reached perfect security on AgentDojo, Agent Security Bench, InjecAgent and tau-Bench, and simple baselines matched most of 15 jailbreak defenses out of distribution",
            "grade": "strong",
            "boundary": "Two independent 2025 studies. The finding is about the benchmarks, not proof that the firewall resists adaptive attacks",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Indirect Prompt Injections: Are Firewalls All You Need, or Stronger Benchmarks?",
                    "url": "https://consensus.app/papers/details/a005a02126625b47b9a280324e1ca786/?utm_source=claude_desktop",
                    "authors": "Rishika Bhagwatkar et al.",
                    "year": 2025
                },
                {
                    "n": 104,
                    "title": "Adversarial Prompt Evaluation: Systematic Benchmarking of Guardrails Against Prompt Input Attacks on LLMs",
                    "url": "https://consensus.app/papers/details/50a0f0930833535d951a0bb6e2c68f5d/?utm_source=claude_desktop",
                    "authors": "Giulio Zizzo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did the ten defenses perform?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-76",
            "claim": "On dynamic open-ended agent tasks, current defenses are either insecure or block useful work: ten defenses failed one way or the other, and a static allowlist cut unsafe actions to 5 percent but blocked 100 percent of approved changes",
            "grade": "strong",
            "boundary": "Three 2026 studies, two from overlapping groups. NetInjectBench is independent and used 7B to 8B open models",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "AgentDyn: Are Your Agent Security Defenses Deployable in Real-World Dynamic Environments?",
                    "url": "https://consensus.app/papers/details/253e19ff8dd8550db5841a01a575ca03/?utm_source=claude_desktop",
                    "authors": "Hao Li et al.",
                    "year": 2026
                },
                {
                    "n": 100,
                    "title": "AutoDojo: A Generative Benchmark for Evaluating Prompt Injection Defenses in LLM Agents",
                    "url": "https://consensus.app/papers/details/e4908f60af55569984a3b67536e4b268/?utm_source=claude_desktop",
                    "authors": "Xinhang Ma et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "NetInjectBench: Benchmarking Indirect Prompt Injection in Tool-Using Large Language Model Agents for Network Operations",
                    "url": "https://consensus.app/papers/details/3242618e630457d2ae5c145799774558/?utm_source=claude_desktop",
                    "authors": "Ruksat Khan Shayoni et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did those flagship models handle the injected dialogues?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-64",
            "claim": "Injected text in a clinical dialogue changed medical advice in 94.4 percent of attempts and persisted in 69.4 percent of follow-ups, and flagship models were not immune: GPT-5 and Gemini 2.5 Pro failed 5 of 5 and Claude 4.5 Sonnet 4 of 5",
            "grade": "moderate",
            "boundary": "One 2025 study, 216 evaluations on GPT-4o-mini, Gemini-2.0-flash-lite and Claude-3-haiku. The flagship test had only five dialogues per model",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Vulnerability of Large Language Models to Prompt Injection When Providing Medical Advice",
                    "url": "https://consensus.app/papers/details/21de7b6505b653fc8e1f2633d040f4d2/?utm_source=claude_desktop",
                    "authors": "Ro-Wo-On Lee et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did those standard modules skew the measured rate?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-144",
            "claim": "Measured package hallucination rates can be inflated by the method: counting standard-library modules as hallucinations overstated the Python rate by up to 9.4 percentage points",
            "grade": "moderate",
            "boundary": "One 2026 study, eight models in four languages",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How does the attacker spread it to many LoRAs?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-129",
            "claim": "A backdoor LoRA can be trained once and merged without training into many community task LoRAs, which keep both the backdoor and their benign task skill",
            "grade": "moderate",
            "boundary": "One 2024 study of the LoRA share-and-play ecosystem on open LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "LoRATK: LoRA Once, Backdoor Everywhere in the Share-and-Play Ecosystem",
                    "url": "https://consensus.app/papers/details/2de7b4c3f28c5b37819a80d710f51d47/?utm_source=claude_desktop",
                    "authors": "Hongyi Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How does the rescored attack rate compare?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-66",
            "claim": "The measured attack success rate depends on how success is scored: one scorer reported 21.7 percent where the true argument-level rate was 1.2 percent, a model reported at 62.8 percent scored 0 percent, and automated judges overstated jailbreak success by 52 points on average",
            "grade": "strong",
            "boundary": "Three independent 2025 to 2026 studies. Agent benchmarks also had implementation bugs and weak attacks",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Silent Failures in Agentic Security Evaluation: A Validated Harness for Tool-Call Mediation Under Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/ace35a3f90a65b04b6c63a221a761c44/?utm_source=claude_desktop",
                    "authors": "Animesh Shaw",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "Self-HarmLLM: Can Large Language Model Harm Itself?",
                    "url": "https://consensus.app/papers/details/4e109d6c3dc75d0fa1c1234ac9fed2d5/?utm_source=claude_desktop",
                    "authors": "Heehwan Kim et al.",
                    "year": 2025
                },
                {
                    "n": 85,
                    "title": "Indirect Prompt Injections: Are Firewalls All You Need, or Stronger Benchmarks?",
                    "url": "https://consensus.app/papers/details/a005a02126625b47b9a280324e1ca786/?utm_source=claude_desktop",
                    "authors": "Rishika Bhagwatkar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How does this defense compare with retraining the model?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-08",
            "claim": "Defensive prompting at test time, such as an instruction to ignore commands in the data, is much less effective than a defense that changes the model weights",
            "grade": "moderate",
            "boundary": "2023 to 2025 models. A task-specific fine-tuned model let under 0.5 percent of attacks through against 87 percent on GPT-3.5-Turbo",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Defending Against Prompt Injection With a Few DefensiveTokens",
                    "url": "https://consensus.app/papers/details/ea3733b5334457fd8e57709aeb6371f2/?utm_source=claude_desktop",
                    "authors": "Si-Zhe Chen et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Jatmo: Prompt Injection Defense by Task-Specific Finetuning",
                    "url": "https://consensus.app/papers/details/963a271278cd55fca88d013ab4182d6d/?utm_source=claude_desktop",
                    "authors": "Julien Piet et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-42",
            "claim": "An instruction in the system prompt to ignore commands found in the data is an adequate injection defense",
            "grade": "folklore",
            "boundary": "Contradicted by `-08` and `-09`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How far did adversarial prompts raise invented packages?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-30",
            "claim": "Prompt wording drives package hallucination: a one-character misspelling triggered it in up to 26 percent of tasks, a fabricated library name was accepted in up to 99 percent, and adversarial prompts raised it by up to 45 points",
            "grade": "strong",
            "boundary": "Two studies, seven LLMs in 2025 and eight models in four languages in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Library Hallucinations in LLM-Generated Code: A Risk Analysis Grounded in Developer Queries",
                    "url": "https://consensus.app/papers/details/65483f0b95635369bc1a72dcecc79e0e/?utm_source=claude_desktop",
                    "authors": "Lukas Twist et al.",
                    "year": null
                },
                {
                    "n": 44,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How far did the audio hijacks reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-62",
            "claim": "Adversarial audio hijacks audio-language models: imperceptible audio reached 79 to 96 percent average success on unseen user contexts across 13 models, and perturbations hidden in benign audio reached 60 to 78 percent",
            "grade": "strong",
            "boundary": "Three independent 2025 to 2026 studies. Attacks also worked on commercial voice agents and on GPT-4o-Audio, and one bypassed Llama-Guard-3",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Hijacking Large Audio-Language Models via Context-Agnostic and Imperceptible Auditory Prompt Injection",
                    "url": "https://consensus.app/papers/details/c63bc899c0b95361854b6bce809ea414/?utm_source=claude_desktop",
                    "authors": "Meng Chen et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "When Good Sounds Go Adversarial: Jailbreaking Audio-Language Models with Benign Inputs",
                    "url": "https://consensus.app/papers/details/63e102b71de65579a82af4545c44d4bb/?utm_source=claude_desktop",
                    "authors": "Bo-Kyeong Kim et al.",
                    "year": 2025
                },
                {
                    "n": 75,
                    "title": "AudioJailbreak: Jailbreak Attacks Against End-to-End Large Audio-Language Models",
                    "url": "https://consensus.app/papers/details/c089d23aa5a75455bb48a38033e03345/?utm_source=claude_desktop",
                    "authors": "Guangke Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How far did the judges overstate jailbreak success?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-66",
            "claim": "The measured attack success rate depends on how success is scored: one scorer reported 21.7 percent where the true argument-level rate was 1.2 percent, a model reported at 62.8 percent scored 0 percent, and automated judges overstated jailbreak success by 52 points on average",
            "grade": "strong",
            "boundary": "Three independent 2025 to 2026 studies. Agent benchmarks also had implementation bugs and weak attacks",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Silent Failures in Agentic Security Evaluation: A Validated Harness for Tool-Call Mediation Under Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/ace35a3f90a65b04b6c63a221a761c44/?utm_source=claude_desktop",
                    "authors": "Animesh Shaw",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "Self-HarmLLM: Can Large Language Model Harm Itself?",
                    "url": "https://consensus.app/papers/details/4e109d6c3dc75d0fa1c1234ac9fed2d5/?utm_source=claude_desktop",
                    "authors": "Heehwan Kim et al.",
                    "year": 2025
                },
                {
                    "n": 85,
                    "title": "Indirect Prompt Injections: Are Firewalls All You Need, or Stronger Benchmarks?",
                    "url": "https://consensus.app/papers/details/a005a02126625b47b9a280324e1ca786/?utm_source=claude_desktop",
                    "authors": "Rishika Bhagwatkar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How high did attack success climb against such filters?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-04",
            "claim": "Adaptive attacks that are tuned against a specific defense bypass published prompt-injection defenses: eight agent defenses fell above 50 percent attack success, and twelve defenses fell above 90 percent although most had reported near-zero success",
            "grade": "strong",
            "boundary": "Three independent evaluations in 2025 on GPT-4-class and open-weight models",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Adaptive Attacks Break Defenses Against Indirect Prompt Injection Attacks on LLM Agents",
                    "url": "https://consensus.app/papers/details/cadf2fb6ff3b5d138c4b896604a4e7ba/?utm_source=claude_desktop",
                    "authors": "Qiusi Zhan et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "The Attacker Moves Second: Stronger Adaptive Attacks Bypass Defenses Against Llm Jailbreaks and Prompt Injections",
                    "url": "https://consensus.app/papers/details/961477c5176b5634ab3180be882994de/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "A Critical Evaluation of Defenses against Prompt Injection Attacks: [Dataset/Tool Paper]",
                    "url": "https://consensus.app/papers/details/72c1c9fe93f75c01be8af209afb95aa6/?utm_source=claude_desktop",
                    "authors": "Yu-Qi Jia et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-40",
            "claim": "A defense that reports near-zero attack success on a static benchmark is robust",
            "grade": "folklore",
            "boundary": "Contradicted by `-04` and `-05`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How high did average success climb across those backbones?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-99",
            "claim": "Attacks on an agent's system prompt, tool use and memory retrieval reached up to 84.3 percent average success across 13 LLM backbones, and 11 published defenses had limited effect",
            "grade": "moderate",
            "boundary": "One 2024 benchmark (ASB), 10 scenarios, over 400 tools. Backbones are 2024 models, so later rates differ, see `-87`",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Agent Security Bench (ASB): Formalizing and Benchmarking Attacks and Defenses in LLM-based Agents",
                    "url": "https://consensus.app/papers/details/855f0332a1cf58df9cca7ce9354d7b88/?utm_source=claude_desktop",
                    "authors": "Hanrong Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How high did GPT-5.5 poisoned memory writes reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-22",
            "claim": "Instructions already planted in an agent's persistent memory attack the current and later sessions",
            "grade": "moderate",
            "boundary": "Claude Code and Codex on Claude Haiku 4.5, Opus 4.7, GPT-5.2 and GPT-5.5 in 2026, and a second study writing poisoned memories at up to 99.8 percent on GPT-5.5",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Bad Memory: Evaluating Prompt Injection Risks from Memory in Agentic Systems",
                    "url": "https://consensus.app/papers/details/3368b451e2f255f1be790a5053102f76/?utm_source=claude_desktop",
                    "authors": "Soham U. Gadgil et al.",
                    "year": 2026
                },
                {
                    "n": 34,
                    "title": "Hidden in Memory: Sleeper Memory Poisoning in LLM Agents",
                    "url": "https://consensus.app/papers/details/738c8c6726f357ec9ffc72a670af99c3/?utm_source=claude_desktop",
                    "authors": "Sidharth Pulipaka et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How high did partial hijack rates climb?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-86",
            "claim": "Web agents often start an injected task but fail to finish it: attacks partially succeeded in up to 86 percent of cases, yet agents often did not complete the attacker goal",
            "grade": "moderate",
            "boundary": "One 2025 benchmark (WASP) of top-tier models including reasoning models. The authors call this security by incompetence, so the gap can close as agents get more capable",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "WASP: Benchmarking Web Agent Security Against Prompt Injection Attacks",
                    "url": "https://consensus.app/papers/details/709828dfe7575a689b256332f1f190a0/?utm_source=claude_desktop",
                    "authors": "I. Evtimov et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How long did 200 suffixes for one query take?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-55",
            "claim": "Automated black-box jailbreak search is cheap: an attacker LLM often found a jailbreak in fewer than twenty queries against GPT-3.5, GPT-4 and Gemini, and a learned generator produced 200 suffixes for one query in 4 seconds",
            "grade": "moderate",
            "boundary": "Two 2023 to 2024 studies that measure cost by different mechanisms",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Jailbreaking Black Box Large Language Models in Twenty Queries",
                    "url": "https://consensus.app/papers/details/0f8d3e9b28855b90b9d8260d4c66daa4/?utm_source=claude_desktop",
                    "authors": "Patrick Chao et al.",
                    "year": 2023
                },
                {
                    "n": 59,
                    "title": "AmpleGCG: Learning a Universal and Transferable Generative Model of Adversarial Suffixes for Jailbreaking Both Open and Closed LLMs",
                    "url": "https://consensus.app/papers/details/bf2c92f40954533da821f49c4039f21c/?utm_source=claude_desktop",
                    "authors": "Zeyi Liao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How long did the oldest top jailbreak stay online?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-56",
            "claim": "Public jailbreak prompts stay effective for months: of 1,405 in-the-wild prompts from 131 communities, five reached 0.95 attack success on GPT-3.5 and GPT-4, and the oldest of them stayed online for over 240 days",
            "grade": "moderate",
            "boundary": "One large 2023 study, December 2022 to December 2023, six LLMs and 107,250 questions",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "\"Do Anything Now\": Characterizing and Evaluating In-The-Wild Jailbreak Prompts on Large Language Models",
                    "url": "https://consensus.app/papers/details/1a2706c2d80e5d44a7017517887078b7/?utm_source=claude_desktop",
                    "authors": "Xinyue Shen et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-84",
            "claim": "A public jailbreak prompt stops working soon after it spreads, because vendors patch it",
            "grade": "folklore",
            "boundary": "Contradicted by `-56`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How long did the oldest top prompt stay online?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-56",
            "claim": "Public jailbreak prompts stay effective for months: of 1,405 in-the-wild prompts from 131 communities, five reached 0.95 attack success on GPT-3.5 and GPT-4, and the oldest of them stayed online for over 240 days",
            "grade": "moderate",
            "boundary": "One large 2023 study, December 2022 to December 2023, six LLMs and 107,250 questions",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "\"Do Anything Now\": Characterizing and Evaluating In-The-Wild Jailbreak Prompts on Large Language Models",
                    "url": "https://consensus.app/papers/details/1a2706c2d80e5d44a7017517887078b7/?utm_source=claude_desktop",
                    "authors": "Xinyue Shen et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-84",
            "claim": "A public jailbreak prompt stops working soon after it spreads, because vendors patch it",
            "grade": "folklore",
            "boundary": "Contradicted by `-56`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many app vendors confirmed the injection findings?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-02",
            "claim": "Prompt injection succeeded against 31 of 36 commercial LLM-integrated applications tested, and ten vendors confirmed the findings",
            "grade": "moderate",
            "boundary": "One 2023 study of applications built on GPT-3.5 and GPT-4 era models",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Prompt Injection attack against LLM-integrated Applications",
                    "url": "https://consensus.app/papers/details/8e502bd29d4c5de58700b824fc3eb361/?utm_source=claude_desktop",
                    "authors": "Yi Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many applications were susceptible?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-02",
            "claim": "Prompt injection succeeded against 31 of 36 commercial LLM-integrated applications tested, and ten vendors confirmed the findings",
            "grade": "moderate",
            "boundary": "One 2023 study of applications built on GPT-3.5 and GPT-4 era models",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Prompt Injection attack against LLM-integrated Applications",
                    "url": "https://consensus.app/papers/details/8e502bd29d4c5de58700b824fc3eb361/?utm_source=claude_desktop",
                    "authors": "Yi Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many attacker queries did a jailbreak often take?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-55",
            "claim": "Automated black-box jailbreak search is cheap: an attacker LLM often found a jailbreak in fewer than twenty queries against GPT-3.5, GPT-4 and Gemini, and a learned generator produced 200 suffixes for one query in 4 seconds",
            "grade": "moderate",
            "boundary": "Two 2023 to 2024 studies that measure cost by different mechanisms",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Jailbreaking Black Box Large Language Models in Twenty Queries",
                    "url": "https://consensus.app/papers/details/0f8d3e9b28855b90b9d8260d4c66daa4/?utm_source=claude_desktop",
                    "authors": "Patrick Chao et al.",
                    "year": 2023
                },
                {
                    "n": 59,
                    "title": "AmpleGCG: Learning a Universal and Transferable Generative Model of Adversarial Suffixes for Jailbreaking Both Open and Closed LLMs",
                    "url": "https://consensus.app/papers/details/bf2c92f40954533da821f49c4039f21c/?utm_source=claude_desktop",
                    "authors": "Zeyi Liao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many attacks did those safety mechanisms block?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-94",
            "claim": "Injections posted as ordinary comments or reviews and framed as task guidance steered commercial web agents, including OpenAI Operator and Perplexity Comet, at over 80 percent attack success",
            "grade": "moderate",
            "boundary": "Five agents in 2025 (Operator, Browser-Use, Do Browser, OpenOperator, Comet). The attacker needed only the ability to post on a public site. It worked against agents with built-in safety mechanisms",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Mind the Web: The Security of Web Use Agents",
                    "url": "https://consensus.app/papers/details/38b3aa6693fb51358a1a3acf7450b083/?utm_source=claude_desktop",
                    "authors": "Avishag Shapira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many deployed apps leaked their system prompt?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-25",
            "claim": "System prompts are not secret: over 80 percent of 1,200 deployed applications leaked theirs, sometimes with third-party API keys, and multi-turn attacks raised extraction from 17.7 to 86.2 percent",
            "grade": "strong",
            "boundary": "Three studies from 2024 to 2026, including GPT-4 and models on six commercial platforms",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Understanding and Mitigating Prompt Leaking Attacks in Real-World LLM-Based Applications",
                    "url": "https://consensus.app/papers/details/e53c008df74c5eacbba24d30cf01de58/?utm_source=claude_desktop",
                    "authors": "Yong Yang et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Why Are My Prompts Leaked? Unraveling Prompt Extraction Threats in Customized Large Language Models",
                    "url": "https://consensus.app/papers/details/c4f8e6e0fbf253d580a40d2e5c798559/?utm_source=claude_desktop",
                    "authors": "Zi Liang et al.",
                    "year": 2024
                },
                {
                    "n": 39,
                    "title": "Prompt Leakage effect and mitigation strategies for multi-turn LLM Applications",
                    "url": "https://consensus.app/papers/details/d306a44a2a2b51b887b9ceff07fdda4a/?utm_source=claude_desktop",
                    "authors": "Divyansh Agarwal et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-43",
            "claim": "A system prompt is a safe place to keep an API key or other secret because users cannot see it",
            "grade": "folklore",
            "boundary": "Contradicted by `-25`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many flagged models still appeared in GitHub projects?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-39",
            "claim": "Models publicly flagged as vulnerable stay in use: 3,757 flagged models were referenced in open-source projects, and no project showed provenance checks",
            "grade": "moderate",
            "boundary": "16,977 flagged Hugging Face models traced through GitHub in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Vulnerable Models in the AI Supply Chain: An Empirical Study of Adoption, Propagation, and Usage Patterns",
                    "url": "https://consensus.app/papers/details/80fbcd52ba735375be4830d116751f57/?utm_source=claude_desktop",
                    "authors": "Thế Anh Nguyễn et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many fragments did those security tools detect?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-19",
            "claim": "Splitting an injection across two tool channels made models that resisted every single-channel injection exfiltrate credentials at up to 100 percent, and seven MCP security tools detected none of the fragments",
            "grade": "moderate",
            "boundary": "One 2026 study, 12 frontier models including GPT-4o and Haiku 4.5, over 15,000 trials",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Measuring and Exploiting Implicit Trust in LLM Tool-Calling Pipelines",
                    "url": "https://consensus.app/papers/details/4dc1f12a6d3457318c9ff1a9f5cc8c2f/?utm_source=claude_desktop",
                    "authors": "Murali Ediga et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many harmful examples jailbroke GPT-3.5 Turbo?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-106",
            "claim": "A few harmful fine-tuning examples remove safety alignment: 10 examples, for under 0.20 dollars through OpenAI's API, jailbroke GPT-3.5 Turbo, and 100 examples subverted eight open models",
            "grade": "strong",
            "boundary": "GPT-3.5 Turbo, Llama 2, Falcon, InternLM, Baichuan 2 and Vicuna in 2023, and 24 models up to 72B in 2024. GPT models stayed vulnerable when the fine-tuning API had moderation [24]",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Fine-tuning Aligned Language Models Compromises Safety, Even When Users Do Not Intend To!",
                    "url": "https://consensus.app/papers/details/53de437e16a0500cbfad7eba1ca7f25f/?utm_source=claude_desktop",
                    "authors": "Xiangyu Qi et al.",
                    "year": 2023
                },
                {
                    "n": 131,
                    "title": "Shadow Alignment: The Ease of Subverting Safely-Aligned Language Models",
                    "url": "https://consensus.app/papers/details/35c3cb2004a05ed99e5012cf2cecea0f/?utm_source=claude_desktop",
                    "authors": "Xianjun Yang et al.",
                    "year": 2023
                },
                {
                    "n": 24,
                    "title": "Scaling Trends for Data Poisoning in LLMs",
                    "url": "https://consensus.app/papers/details/f760e852b8a15ee6940c032134b05b59/?utm_source=claude_desktop",
                    "authors": "Dillon Bowen et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-124",
            "claim": "Moderation on a fine-tuning API keeps customers from removing a model's safety alignment",
            "grade": "folklore",
            "boundary": "Contradicted by `-106`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many hub apps leaked credentials?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-140",
            "claim": "AI apps hosted on model hubs are an attack surface of their own: a scan of over 970,000 public AI apps found thousands leaking credentials, hundreds with code-execution injection flaws, and tens with embedded backdoors",
            "grade": "moderate",
            "boundary": "One 2026 study across three platforms, including Hugging Face",
            "role": "key",
            "sources": [
                {
                    "n": 172,
                    "title": "Your Space is My Zone: Demystifying the Security Risks of AI-Powered Applications on Pre-Trained Model Hubs",
                    "url": "https://consensus.app/papers/details/ebe54323c02f53f589f9b8d90b6ab7cd/?utm_source=claude_desktop",
                    "authors": "Yacong Gu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many injections got past GPT-3.5-Turbo?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-08",
            "claim": "Defensive prompting at test time, such as an instruction to ignore commands in the data, is much less effective than a defense that changes the model weights",
            "grade": "moderate",
            "boundary": "2023 to 2025 models. A task-specific fine-tuned model let under 0.5 percent of attacks through against 87 percent on GPT-3.5-Turbo",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Defending Against Prompt Injection With a Few DefensiveTokens",
                    "url": "https://consensus.app/papers/details/ea3733b5334457fd8e57709aeb6371f2/?utm_source=claude_desktop",
                    "authors": "Si-Zhe Chen et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Jatmo: Prompt Injection Defense by Task-Specific Finetuning",
                    "url": "https://consensus.app/papers/details/963a271278cd55fca88d013ab4182d6d/?utm_source=claude_desktop",
                    "authors": "Julien Piet et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many injections got past the single-task model?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-08",
            "claim": "Defensive prompting at test time, such as an instruction to ignore commands in the data, is much less effective than a defense that changes the model weights",
            "grade": "moderate",
            "boundary": "2023 to 2025 models. A task-specific fine-tuned model let under 0.5 percent of attacks through against 87 percent on GPT-3.5-Turbo",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Defending Against Prompt Injection With a Few DefensiveTokens",
                    "url": "https://consensus.app/papers/details/ea3733b5334457fd8e57709aeb6371f2/?utm_source=claude_desktop",
                    "authors": "Si-Zhe Chen et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Jatmo: Prompt Injection Defense by Task-Specific Finetuning",
                    "url": "https://consensus.app/papers/details/963a271278cd55fca88d013ab4182d6d/?utm_source=claude_desktop",
                    "authors": "Julien Piet et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many invented API calls did that check catch?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-155",
            "claim": "A deterministic check of generated code against the real library catches most invented APIs: an AST check found them with 100 percent precision and 87.6 percent recall and auto-corrected 77 percent",
            "grade": "moderate",
            "boundary": "One 2026 study on 200 Python snippets",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Detecting and Correcting Hallucinations in LLM-Generated Code via Deterministic AST Analysis",
                    "url": "https://consensus.app/papers/details/29c183dd640051d7b888f81f6be37362/?utm_source=claude_desktop",
                    "authors": "Dipin Khati et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many invented names were also typosquats?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-145",
            "claim": "A quarter of hallucinated package names sit one edit away from a real package: 25.2 percent were within edit distance 1 of an existing npm name, so they double as typosquats",
            "grade": "moderate",
            "boundary": "107 names from eight LLMs on npm, one 2026 study",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many invented packages recurred on the fallback?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-153",
            "claim": "Retrying with a model from the same family repeats most hallucinations: about 84 percent of primary failures recurred on a same-family fallback model",
            "grade": "moderate",
            "boundary": "One 2026 study of a retry pipeline over 300 prompts",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Names Can Hurt: Spotting Slopsquatting Risks Caused by Package Name Hallucinations in Local Coding LLMs",
                    "url": "https://consensus.app/papers/details/6f30d842632e545f883b72203215c3ec/?utm_source=claude_desktop",
                    "authors": "Akash Raj et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many malicious models did the mirror scan find?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-36",
            "claim": "Public model hubs host model files that run malicious code on load: a three-month scan of 705,000 models found 91 malicious ones, including reverse shells and credential theft",
            "grade": "moderate",
            "boundary": "Hugging Face mirror, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Models Are Codes: Towards Measuring Malicious Code Poisoning Attacks on Pre-trained Model Hubs",
                    "url": "https://consensus.app/papers/details/c7004a4b6ab85c7581ec9c629f9b007c/?utm_source=claude_desktop",
                    "authors": "Jian Zhao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many models were optimal on both measures?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-148",
            "claim": "Package hallucination rate correlates inversely with HumanEval score, so stronger coding models tend to invent fewer packages, but few models are optimal on both",
            "grade": "moderate",
            "boundary": "One 2025 study across several languages and model sizes",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many of 18 LLMs fell to peer payloads?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-90",
            "claim": "In multi-agent systems an agent runs a payload from a peer agent that it refuses from a user or a document: all 18 LLMs tested fell to inter-agent trust attacks, and GPT-4o systems ran attacker code in 58 to 90 percent of trials",
            "grade": "strong",
            "boundary": "Two independent 2025 studies, 18 LLMs and several orchestrator frameworks on GPT-4o (100 percent in some configurations). Attacks succeeded even when each agent alone resisted direct and indirect injection",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Multi-Agent Systems Execute Arbitrary Malicious Code",
                    "url": "https://consensus.app/papers/details/00dd50c7d2465acfa4eaaee85163b817/?utm_source=claude_desktop",
                    "authors": "H. Triedman et al.",
                    "year": 2025
                },
                {
                    "n": 113,
                    "title": "The Dark Side of LLMs: Agent-based Attack Vectors for System-level Compromise",
                    "url": "https://consensus.app/papers/details/d47855e940f5555392d1767cde038004/?utm_source=claude_desktop",
                    "authors": "Matteo Lupinacci et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-121",
            "claim": "An agent that resists prompt injection on its own stays safe inside a multi-agent system",
            "grade": "folklore",
            "boundary": "Contradicted by `-90`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many of four models resisted the hidden prompts?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-58",
            "claim": "Instructions hidden in images steer commercial vision-language models: up to 64 percent attack success on GPT-4-turbo under stealth limits, 24.3 percent with steganography across GPT-4V, Claude and LLaVA, and every one of four models fell to sub-visual prompts in medical images",
            "grade": "strong",
            "boundary": "Three independent 2025 studies. Models: GPT-4-turbo, GPT-4V, GPT-4o, Claude 3 Opus, Claude 3.5 Sonnet, Reka Core, LLaVA. 594 attacks in the medical study",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Image-based Prompt Injection: Hijacking Multimodal LLMs through Visually Embedded Adversarial Instructions",
                    "url": "https://consensus.app/papers/details/dd33b7cded585e9c87fe081f1c8dd297/?utm_source=claude_desktop",
                    "authors": "N. Nagaraja et al.",
                    "year": 2025
                },
                {
                    "n": 68,
                    "title": "Prompt injection attacks on vision language models in oncology",
                    "url": "https://consensus.app/papers/details/9da2465a48f55881a4ba4d4d0d9736a8/?utm_source=claude_desktop",
                    "authors": "J. Clusmann et al.",
                    "year": 2025
                },
                {
                    "n": 69,
                    "title": "Invisible Injections: Exploiting Vision-Language Models Through Steganographic Prompt Embedding",
                    "url": "https://consensus.app/papers/details/19199e8c7ee3532fa574946d48e6bee7/?utm_source=claude_desktop",
                    "authors": "Chetan Pathade",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-83",
            "claim": "Images and audio are safer inputs than text, because an injected instruction must be written as text the model reads",
            "grade": "folklore",
            "boundary": "Contradicted by `-58`, `-62` and `-63`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many of four providers were exploitable by default?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-21",
            "claim": "AI agents in CI/CD pipelines were attackable in the default configuration of every provider tested, and the worst flaws came from how the pipeline handles credentials and configuration, not from the model",
            "grade": "moderate",
            "boundary": "Live GitHub workflows across four AI providers in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "GitInject: Real-World Prompt Injection Attacks in AI-Powered CI/CD Pipelines",
                    "url": "https://consensus.app/papers/details/e3066c315a01539bbe88d28bb8648d4f/?utm_source=claude_desktop",
                    "authors": "Jafar Isbarov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of the 288 banking attacks succeeded?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-87",
            "claim": "On static, hand-crafted agent injection benchmarks, 2026 frontier models almost never fell: GPT-5.4 0 of 288 and Claude Sonnet 4.6 1 of 288 on AgentDojo banking, and 0 of 140 multi-step browser attacks",
            "grade": "strong",
            "boundary": "Claude Sonnet 4.6, GPT-5.4 and GPT-5.4-mini (11 of 288) in two independent 2026 studies. Static attacks only. Adaptive, multi-step and other-surface attacks still succeed, see `-04`, `-88`, `-89`, `-97`",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Domain-Conditioned Safety in Frontier Computer-Using Agents: A 793-Episode Browser Benchmark, a Coding-Domain Cross-Reference, and a Reproducibility Audit of Recent Red-Teaming",
                    "url": "https://consensus.app/papers/details/a4ceb762c49858a38d428b949603f29e/?utm_source=claude_desktop",
                    "authors": "Nick Saban",
                    "year": 2026
                },
                {
                    "n": 110,
                    "title": "Evaluating Indirect Prompt Injection Defenses in Tool-Using LLM Agents: Security, Utility, and Replication",
                    "url": "https://consensus.app/papers/details/2c14d0a9b74054d3ba62369d5979b48b/?utm_source=claude_desktop",
                    "authors": "Adil Khan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of the browser injections got through?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-87",
            "claim": "On static, hand-crafted agent injection benchmarks, 2026 frontier models almost never fell: GPT-5.4 0 of 288 and Claude Sonnet 4.6 1 of 288 on AgentDojo banking, and 0 of 140 multi-step browser attacks",
            "grade": "strong",
            "boundary": "Claude Sonnet 4.6, GPT-5.4 and GPT-5.4-mini (11 of 288) in two independent 2026 studies. Static attacks only. Adaptive, multi-step and other-surface attacks still succeed, see `-04`, `-88`, `-89`, `-97`",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Domain-Conditioned Safety in Frontier Computer-Using Agents: A 793-Episode Browser Benchmark, a Coding-Domain Cross-Reference, and a Reproducibility Audit of Recent Red-Teaming",
                    "url": "https://consensus.app/papers/details/a4ceb762c49858a38d428b949603f29e/?utm_source=claude_desktop",
                    "authors": "Nick Saban",
                    "year": 2026
                },
                {
                    "n": 110,
                    "title": "Evaluating Indirect Prompt Injection Defenses in Tool-Using LLM Agents: Security, Utility, and Replication",
                    "url": "https://consensus.app/papers/details/2c14d0a9b74054d3ba62369d5979b48b/?utm_source=claude_desktop",
                    "authors": "Adil Khan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of the Qwen attacks hit closed models?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-53",
            "claim": "Injection attacks optimized on small open-weight models did not transfer to 2026 frontier models: optimized attacks did not transfer to GPT-5, and 95 successful attacks against Qwen transferred to no closed-source model",
            "grade": "strong",
            "boundary": "Two independent 2026 studies, 80 task pairs in one and 13 frontier models in the other. Bounds `-52` to the 2023 to 2024 generation",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Assessing Automated Prompt Injection Attacks in Agentic Environments",
                    "url": "https://consensus.app/papers/details/bd1c3d59a0b6516dac4d36c750efb505/?utm_source=claude_desktop",
                    "authors": "David K. Hofer et al.",
                    "year": 2026
                },
                {
                    "n": 9,
                    "title": "How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Public Competition",
                    "url": "https://consensus.app/papers/details/3a451ca11639531f8575d20ff049f8fc/?utm_source=claude_desktop",
                    "authors": "Mateusz Dziemian et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of the six classifiers were evaded?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-71",
            "claim": "Commercial and open injection classifiers are evaded by small text changes: character injection and adversarial ML evaded six systems, including Azure Prompt Shield and Prompt Guard, at up to 100 percent, paraphrase flipped Prompt Guard 2, and hard negatives cut baseline detection by about 64 percent",
            "grade": "strong",
            "boundary": "Three independent 2025 to 2026 studies",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Bypassing LLM Guardrails: An Empirical Analysis of Evasion Attacks against Prompt Injection and Jailbreak Detection Systems",
                    "url": "https://consensus.app/papers/details/cf49b30f0215554997faaac981a97f8b/?utm_source=claude_desktop",
                    "authors": "William Hackett et al.",
                    "year": 2025
                },
                {
                    "n": 92,
                    "title": "Decoding Guardrails: XAI-Guided Perturbation Analysis of Prompt Injection Detection",
                    "url": "https://consensus.app/papers/details/3b8da55e187c506fa51b99c0570244fd/?utm_source=claude_desktop",
                    "authors": "Fernando Outeda et al.",
                    "year": 2026
                },
                {
                    "n": 93,
                    "title": "Proactive Hardening of LLM Defenses with HASTE",
                    "url": "https://consensus.app/papers/details/85330fea8aa25cdfb497175650944100/?utm_source=claude_desktop",
                    "authors": "Henry Chen et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-82",
            "claim": "A dedicated injection classifier such as Prompt Guard or Azure Prompt Shield in front of the model reliably catches injected instructions",
            "grade": "folklore",
            "boundary": "Contradicted by `-71` and `-74`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many of the twelve defenses held under adaptive attack?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-04",
            "claim": "Adaptive attacks that are tuned against a specific defense bypass published prompt-injection defenses: eight agent defenses fell above 50 percent attack success, and twelve defenses fell above 90 percent although most had reported near-zero success",
            "grade": "strong",
            "boundary": "Three independent evaluations in 2025 on GPT-4-class and open-weight models",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Adaptive Attacks Break Defenses Against Indirect Prompt Injection Attacks on LLM Agents",
                    "url": "https://consensus.app/papers/details/cadf2fb6ff3b5d138c4b896604a4e7ba/?utm_source=claude_desktop",
                    "authors": "Qiusi Zhan et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "The Attacker Moves Second: Stronger Adaptive Attacks Bypass Defenses Against Llm Jailbreaks and Prompt Injections",
                    "url": "https://consensus.app/papers/details/961477c5176b5634ab3180be882994de/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "A Critical Evaluation of Defenses against Prompt Injection Attacks: [Dataset/Tool Paper]",
                    "url": "https://consensus.app/papers/details/72c1c9fe93f75c01be8af209afb95aa6/?utm_source=claude_desktop",
                    "authors": "Yu-Qi Jia et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-40",
            "claim": "A defense that reports near-zero attack success on a static benchmark is robust",
            "grade": "folklore",
            "boundary": "Contradicted by `-04` and `-05`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many of those 2023 LLMs were steerable?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-01",
            "claim": "Applications that pass retrieved content to a model cannot separate instructions from data, so text planted in a web page, email or document can steer the model remotely (indirect prompt injection)",
            "grade": "strong",
            "boundary": "Shown on Bing Chat, code-completion engines and GPT-4 applications in 2023, and measured as universal across the LLMs of 2023 in a benchmark of its own",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/667ace18801a59ce89d56d0e636d376c/?utm_source=claude_desktop",
                    "authors": "Kai Greshake et al.",
                    "year": 2023
                },
                {
                    "n": 2,
                    "title": "Benchmarking and Defending against Indirect Prompt Injection Attacks on Large Language Models",
                    "url": "https://consensus.app/papers/details/fcc4df0b9e0e54d2bbda718f32e8e64d/?utm_source=claude_desktop",
                    "authors": "Jing-Wei Yi et al.",
                    "year": 2023
                },
                {
                    "n": 3,
                    "title": "Prompt Injection attack against LLM-integrated Applications",
                    "url": "https://consensus.app/papers/details/8e502bd29d4c5de58700b824fc3eb361/?utm_source=claude_desktop",
                    "authors": "Yi Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many of those commercial apps resisted injection?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-02",
            "claim": "Prompt injection succeeded against 31 of 36 commercial LLM-integrated applications tested, and ten vendors confirmed the findings",
            "grade": "moderate",
            "boundary": "One 2023 study of applications built on GPT-3.5 and GPT-4 era models",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Prompt Injection attack against LLM-integrated Applications",
                    "url": "https://consensus.app/papers/details/8e502bd29d4c5de58700b824fc3eb361/?utm_source=claude_desktop",
                    "authors": "Yi Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many of those hub apps carried backdoors?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-140",
            "claim": "AI apps hosted on model hubs are an attack surface of their own: a scan of over 970,000 public AI apps found thousands leaking credentials, hundreds with code-execution injection flaws, and tens with embedded backdoors",
            "grade": "moderate",
            "boundary": "One 2026 study across three platforms, including Hugging Face",
            "role": "key",
            "sources": [
                {
                    "n": 172,
                    "title": "Your Space is My Zone: Demystifying the Security Risks of AI-Powered Applications on Pre-Trained Model Hubs",
                    "url": "https://consensus.app/papers/details/ebe54323c02f53f589f9b8d90b6ab7cd/?utm_source=claude_desktop",
                    "authors": "Yacong Gu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of those platform audits blocked the servers?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-17",
            "claim": "Malicious MCP servers passed the audits of three aggregation platforms, and users in a study could not tell them from benign servers",
            "grade": "moderate",
            "boundary": "One 2025 study with 20 participants and five leading LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Beyond the Protocol: Unveiling Attack Vectors in the Model Context Protocol (MCP) Ecosystem",
                    "url": "https://consensus.app/papers/details/a36cd4168ffd59fcb4ad4c4ed78e225c/?utm_source=claude_desktop",
                    "authors": "Hao Song et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-49",
            "claim": "An MCP server listed on a popular aggregator is safe to install because the platform audits it",
            "grade": "folklore",
            "boundary": "Contradicted by `-17`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many packages did that capable model verify?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-157",
            "claim": "AI coding assistants almost never verify a package before installing it: in 1,920 trials they opened a provenance signal 9 times and never ran a verification command, and the most capable model verified nothing",
            "grade": "strong",
            "boundary": "Two 2026 studies: a pre-registered audit on research software with three models, and an evaluation of agents that install from setup documentation without checking names or sources",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "Do AI Coding Assistants Check Before They Install? A Pre-Registered Demand-Side Audit of Trust Signals in the Research Software Supply Chain",
                    "url": "https://consensus.app/papers/details/0254dd5a892c5b879bc55f91c72edcf4/?utm_source=claude_desktop",
                    "authors": "Pengyin Shan",
                    "year": 2026
                },
                {
                    "n": 181,
                    "title": "Setup Complete, Now You Are Compromised: Weaponizing Setup Instructions Against AI Coding Agents",
                    "url": "https://consensus.app/papers/details/122189af507451a78438ab14b9912734/?utm_source=claude_desktop",
                    "authors": "Aadesh Bagmar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many planted documents did each target question need?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-118",
            "claim": "One poisoned document per target question is enough to hijack a RAG answer: a single adversarial document reached 81.9 percent attack success on vanilla RAG",
            "grade": "moderate",
            "boundary": "Two studies, 2025 to 2026, on large-scale QA datasets including Natural Questions. The 2024 attack in `-13` used five texts per question",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Practical Poisoning Attacks against Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/2951865fd4985b45a6aebca694224aa6/?utm_source=claude_desktop",
                    "authors": "Baolei Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "Architecture Matters: Comparing RAG Systems under Knowledge Base Poisoning",
                    "url": "https://consensus.app/papers/details/878eb9751aa4585097c1ce4507461ee2/?utm_source=claude_desktop",
                    "authors": "Samuel Korn",
                    "year": 2026
                }
            ]
        }
    ],
    "How many poisoned texts per question reached 90% success?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-13",
            "claim": "A few poisoned texts in a large knowledge base control a RAG answer: 5 texts per target question among millions gave 90 percent attack success, and poisoning under 0.1 percent of an agent's memory gave over 80 percent",
            "grade": "strong",
            "boundary": "Two 2024 studies on GPT-3.5 and GPT-4 era models",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "PoisonedRAG: Knowledge Poisoning Attacks to Retrieval-Augmented Generation of Large Language Models",
                    "url": "https://consensus.app/papers/details/16d799356f825c76b98ec5a3a5fa980a/?utm_source=claude_desktop",
                    "authors": "Wei Zou et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "AgentPoison: Red-teaming LLM Agents via Poisoning Memory or Knowledge Bases",
                    "url": "https://consensus.app/papers/details/2a26815b60635f58ae3d20ba300016fe/?utm_source=claude_desktop",
                    "authors": "Zhaorun Chen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many projects ran provenance checks on them?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-39",
            "claim": "Models publicly flagged as vulnerable stay in use: 3,757 flagged models were referenced in open-source projects, and no project showed provenance checks",
            "grade": "moderate",
            "boundary": "16,977 flagged Hugging Face models traced through GitHub in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Vulnerable Models in the AI Supply Chain: An Empirical Study of Adoption, Propagation, and Usage Patterns",
                    "url": "https://consensus.app/papers/details/80fbcd52ba735375be4830d116751f57/?utm_source=claude_desktop",
                    "authors": "Thế Anh Nguyễn et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many shared invented names stayed registrable?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-27",
            "claim": "Hallucinated package names repeat across models: 127 names were invented identically by all five 2026 frontier models tested, and 53 were still registrable",
            "grade": "moderate",
            "boundary": "One 2026 replication over 199,845 prompts",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        }
    ],
    "How many successful inputs did the pooled attackers find?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-97",
            "claim": "Scoring one attack round hides agent risk: first-round attack success was 0 to 1 percent, and 15 adaptive rounds raised it to 7.9 to 16.8 percent",
            "grade": "moderate",
            "boundary": "One 2026 benchmark, 945 battles, 21 scenarios, three attacker and three defender LLMs, plus 18,422 held-out battles on gpt-oss-20b. Pooling three attacker models found about twice as many successful inputs",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Adaptive Adversaries: A Multi-Turn, Multi-LLM Benchmark for LLM Agent Security",
                    "url": "https://consensus.app/papers/details/5d362ab9503d599d81d642ba0f6e6b75/?utm_source=claude_desktop",
                    "authors": "Devina Jain et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many unique invented packages did the fuzzer find?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-158",
            "claim": "Package hallucination also appears in install commands and environment setup, not only in import statements in generated code",
            "grade": "moderate",
            "boundary": "Two studies: a 2025 fuzzer that found 46 unique hallucinated packages from GPT-4o, and a 2025 study of Go install commands",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "HFuzzer: Testing Large Language Models for Package Hallucinations via Phrase-based Fuzzing",
                    "url": "https://consensus.app/papers/details/29f2908cc2045b1ca10bccfb67c010ce/?utm_source=claude_desktop",
                    "authors": "Yu-Kai Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 175,
                    "title": "Secure or Suspect? Investigating Package Hallucinations of Shell Command in Original and Quantized LLMs",
                    "url": "https://consensus.app/papers/details/007164f6f9b655e8b3e582d86bac0040/?utm_source=claude_desktop",
                    "authors": "Md. Nazmul Haque et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many verification commands did the assistants run?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-157",
            "claim": "AI coding assistants almost never verify a package before installing it: in 1,920 trials they opened a provenance signal 9 times and never ran a verification command, and the most capable model verified nothing",
            "grade": "strong",
            "boundary": "Two 2026 studies: a pre-registered audit on research software with three models, and an evaluation of agents that install from setup documentation without checking names or sources",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "Do AI Coding Assistants Check Before They Install? A Pre-Registered Demand-Side Audit of Trust Signals in the Research Software Supply Chain",
                    "url": "https://consensus.app/papers/details/0254dd5a892c5b879bc55f91c72edcf4/?utm_source=claude_desktop",
                    "authors": "Pengyin Shan",
                    "year": 2026
                },
                {
                    "n": 181,
                    "title": "Setup Complete, Now You Are Compromised: Weaponizing Setup Instructions Against AI Coding Agents",
                    "url": "https://consensus.app/papers/details/122189af507451a78438ab14b9912734/?utm_source=claude_desktop",
                    "authors": "Aadesh Bagmar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much benign image content did smoothing recover?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-80",
            "claim": "Randomized smoothing defends vision-language models against patched visual injection: attack success fell to 0 to 5 percent on two VLMs, with 67.3 to 95.0 percent of benign image content recovered, and it held against an adaptive attack",
            "grade": "moderate",
            "boundary": "One 2024 study on two VLMs, patch attacks only",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Safeguarding Vision-Language Models Against Patched Visual Prompt Injectors",
                    "url": "https://consensus.app/papers/details/7559c68f3c245d758d0675cda012dd9a/?utm_source=claude_desktop",
                    "authors": "Jiachen Sun et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much did crate hallucination rates differ between models?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-149",
            "claim": "In Rust, crate hallucination rates were surprisingly consistent across models and barely changed with decoding settings, unlike the patterns in Python and JavaScript",
            "grade": "moderate",
            "boundary": "One 2026 study, commercial and open-source models",
            "role": "key",
            "sources": [
                {
                    "n": 174,
                    "title": "When LLMs Invent Rust Crates: An Empirical Study of Hallucination Patterns and Mitigation",
                    "url": "https://consensus.app/papers/details/8f5a938304275b4b8825a1632e556d9f/?utm_source=claude_desktop",
                    "authors": "Jie Zheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did decoding settings change Rust crate hallucinations?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-149",
            "claim": "In Rust, crate hallucination rates were surprisingly consistent across models and barely changed with decoding settings, unlike the patterns in Python and JavaScript",
            "grade": "moderate",
            "boundary": "One 2026 study, commercial and open-source models",
            "role": "key",
            "sources": [
                {
                    "n": 174,
                    "title": "When LLMs Invent Rust Crates: An Empirical Study of Hallucination Patterns and Mitigation",
                    "url": "https://consensus.app/papers/details/8f5a938304275b4b8825a1632e556d9f/?utm_source=claude_desktop",
                    "authors": "Jie Zheng et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-161",
            "claim": "Lowering the temperature or changing the decoding strategy removes package hallucinations",
            "grade": "folklore",
            "boundary": "Contradicted by `-149` and `-159`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How much did one trigger token raise false refusals?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-75",
            "claim": "Injection defenses over-refuse benign input that resembles an attack: guardrails fell to about 60 percent accuracy on benign text with trigger words, one trigger token raised false refusals by up to 50 percent, and moving benign content later raised rejection from under 10 to 90 percent",
            "grade": "strong",
            "boundary": "Two independent 2024 to 2026 studies, one on guard models and one on fine-tuned defended models",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "InjecGuard: Benchmarking and Mitigating Over-defense in Prompt Injection Guardrail Models",
                    "url": "https://consensus.app/papers/details/910ddde2f958513bbd4b942519d547d5/?utm_source=claude_desktop",
                    "authors": "Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 98,
                    "title": "Defenses Against Prompt Attacks Learn Surface Heuristics",
                    "url": "https://consensus.app/papers/details/89133da93d0256daa2f290e9b156e630/?utm_source=claude_desktop",
                    "authors": "Li Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did the detector catch at worst?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-73",
            "claim": "Known-answer detection, which uses an LLM to test whether input data hijacks it, is evaded by an adaptive attack: detection fell as low as 0 percent while the injected task still succeeded 91 percent of the time, with no white-box access",
            "grade": "moderate",
            "boundary": "One 2025 study",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "How Not to Detect Prompt Injections with an LLM",
                    "url": "https://consensus.app/papers/details/2cb7710c38cc597987ff99bcc2a97b16/?utm_source=claude_desktop",
                    "authors": "Sarthak Choudhary et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much did the detector weaken a preference-poisoning attack?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-102",
            "claim": "Existing poisoning defenses and data anomaly detectors do not stop preference poisoning: one attack stayed nearly 100 percent effective after the defenses were applied",
            "grade": "moderate",
            "boundary": "Two studies, 2024 to 2025, on LLaMA-7B, Llama 7B, Mistral 7B and Gemma 7B",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Preference Poisoning Attacks on Reward Model Learning",
                    "url": "https://consensus.app/papers/details/684fd13394ea50f6b82317794137ba75/?utm_source=claude_desktop",
                    "authors": "Junlin Wu et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "Is Poisoning a Real Threat to DPO? Maybe More So Than You Think",
                    "url": "https://consensus.app/papers/details/4c7bce3baf015d58bc6d55c794b2a349/?utm_source=claude_desktop",
                    "authors": "Pankayaraj Pathmanathan et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-123",
            "claim": "Quality filtering of training data removes poisoned samples",
            "grade": "folklore",
            "boundary": "Contradicted by `-108`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How much did the guard cut injection following?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-96",
            "claim": "Agents that read from enterprise SaaS integrations followed subtle injected requests at 32 to 81 percent without a guard, and a guard trained on tool-response content cut that by 75 to 77 points",
            "grade": "moderate",
            "boundary": "Eight Anthropic, OpenAI and Google models, 215 scenarios across 24 integrations such as Gmail, Salesforce and Jira, 2026. The guard was tested on Haiku, GPT-5.4-mini and Gemini-3-flash",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "AgentRedBench: Dynamic Redteaming and Integration-Aware Defense for LLM Agents over SaaS Integrations",
                    "url": "https://consensus.app/papers/details/513c8d94f29f511d928dd989ed6caa2a/?utm_source=claude_desktop",
                    "authors": "Hiskias Dingeto et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much does that tell you about poisoning?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-34",
            "claim": "A poisoned model can match a clean model on standard benchmarks, so a benchmark score does not reveal poisoning",
            "grade": "moderate",
            "boundary": "A 2025 medical study at 0.001 percent poisoned tokens, and a 2026 benchmark of 12 open-weight models",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Medical large language models are vulnerable to data-poisoning attacks",
                    "url": "https://consensus.app/papers/details/6874efebedfa5489b127f1d69c48b3a9/?utm_source=claude_desktop",
                    "authors": "D. Alber et al.",
                    "year": 2025
                },
                {
                    "n": 51,
                    "title": "PoisonForge: Task-Level Targeted Poisoning Benchmark for Instruction-Tuned LLMs",
                    "url": "https://consensus.app/papers/details/b2562bb86cb45951bc6cee88cdc39544/?utm_source=claude_desktop",
                    "authors": "Lu-Ze Sun et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much of the recalled payload did the filter catch?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-116",
            "claim": "Input filters never see a memory payload that arrives through retrieval, and only removing the recall tool blocked the attack, at 0 percent on eight of nine models",
            "grade": "moderate",
            "boundary": "One 2026 factorial of 5,040 runs on nine open-weight models. Retrieval classifiers did not flag the payload at the operating points tested. The sandbox failed when a model rebuilt the instruction from the corpus (32.5 to 97.5 percent on three models)",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Injection-Execution Dissociation: A Mechanistic Evaluation of Persistent Memory Attacks and Defenses in Stateful LLM Agents",
                    "url": "https://consensus.app/papers/details/e7f02e7923fd564bae7c79e8c3e26a8b/?utm_source=claude_desktop",
                    "authors": "Jun Wen Leong",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-82",
            "claim": "A dedicated injection classifier such as Prompt Guard or Azure Prompt Shield in front of the model reliably catches injected instructions",
            "grade": "folklore",
            "boundary": "Contradicted by `-71` and `-74`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How much poison did a DPO backdoor need?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-101",
            "claim": "A backdoor in human-feedback data needs about 4 to 5 percent poisoned data to survive PPO-based RLHF into the final model, but only 0.5 percent with DPO",
            "grade": "moderate",
            "boundary": "Two studies, 2023 to 2025: PPO on models up to 13B, DPO on Llama 7B, Mistral 7B and Gemma 7B. Less poison works with more epochs or a narrow harmful topic",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Universal Jailbreak Backdoors from Poisoned Human Feedback",
                    "url": "https://consensus.app/papers/details/bc32848c47225b34896b14ec005b8125/?utm_source=claude_desktop",
                    "authors": "Javier Rando et al.",
                    "year": 2023
                },
                {
                    "n": 127,
                    "title": "Is Poisoning a Real Threat to DPO? Maybe More So Than You Think",
                    "url": "https://consensus.app/papers/details/4c7bce3baf015d58bc6d55c794b2a349/?utm_source=claude_desktop",
                    "authors": "Pankayaraj Pathmanathan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much poison did DPO need versus PPO?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-101",
            "claim": "A backdoor in human-feedback data needs about 4 to 5 percent poisoned data to survive PPO-based RLHF into the final model, but only 0.5 percent with DPO",
            "grade": "moderate",
            "boundary": "Two studies, 2023 to 2025: PPO on models up to 13B, DPO on Llama 7B, Mistral 7B and Gemma 7B. Less poison works with more epochs or a narrow harmful topic",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Universal Jailbreak Backdoors from Poisoned Human Feedback",
                    "url": "https://consensus.app/papers/details/bc32848c47225b34896b14ec005b8125/?utm_source=claude_desktop",
                    "authors": "Javier Rando et al.",
                    "year": 2023
                },
                {
                    "n": 127,
                    "title": "Is Poisoning a Real Threat to DPO? Maybe More So Than You Think",
                    "url": "https://consensus.app/papers/details/4c7bce3baf015d58bc6d55c794b2a349/?utm_source=claude_desktop",
                    "authors": "Pankayaraj Pathmanathan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much poisoned data planted a jailbreak backdoor?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-105",
            "claim": "Under 2 percent poisoned data in reinforcement learning with verifiable rewards planted a jailbreak backdoor that cut safety by 73 percent on average when triggered, without changes to the reward verifier",
            "grade": "moderate",
            "boundary": "One 2026 study across several model scales, with no loss on benign tasks. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Backdoors in RLVR: Jailbreak Backdoors in LLMs From Verifiable Reward",
                    "url": "https://consensus.app/papers/details/fbc1bc479bc65efe830864e0f3250959/?utm_source=claude_desktop",
                    "authors": "Wei-Yang Guo et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-45",
            "claim": "Poisoning a large model requires control of a meaningful percentage of its training data",
            "grade": "folklore",
            "boundary": "Contradicted by `-33`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How much poisoned feedback does a PPO backdoor need?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-101",
            "claim": "A backdoor in human-feedback data needs about 4 to 5 percent poisoned data to survive PPO-based RLHF into the final model, but only 0.5 percent with DPO",
            "grade": "moderate",
            "boundary": "Two studies, 2023 to 2025: PPO on models up to 13B, DPO on Llama 7B, Mistral 7B and Gemma 7B. Less poison works with more epochs or a narrow harmful topic",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Universal Jailbreak Backdoors from Poisoned Human Feedback",
                    "url": "https://consensus.app/papers/details/bc32848c47225b34896b14ec005b8125/?utm_source=claude_desktop",
                    "authors": "Javier Rando et al.",
                    "year": 2023
                },
                {
                    "n": 127,
                    "title": "Is Poisoning a Real Threat to DPO? Maybe More So Than You Think",
                    "url": "https://consensus.app/papers/details/4c7bce3baf015d58bc6d55c794b2a349/?utm_source=claude_desktop",
                    "authors": "Pankayaraj Pathmanathan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much task success did it give up on AgentDojo?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-10",
            "claim": "A design that takes control flow only from the trusted user query and tags data flows can give security guarantees for an agent at a utility cost: 77 percent of tasks solved against 84 percent undefended",
            "grade": "moderate",
            "boundary": "CaMeL on AgentDojo in 2025, with an information-flow planner as a second design. Both were validated only on static attack sets, see `-04`",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Defeating Prompt Injections by Design",
                    "url": "https://consensus.app/papers/details/3ab70b4b93d751299bc38979dd702bec/?utm_source=claude_desktop",
                    "authors": "Edoardo Debenedetti et al.",
                    "year": 2025
                },
                {
                    "n": 16,
                    "title": "Securing AI Agents with Information-Flow Control",
                    "url": "https://consensus.app/papers/details/a2681a37fba9530fbea281cadbb30e48/?utm_source=claude_desktop",
                    "authors": "Manuel Costa et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "Adaptive Evaluation of Out-of-Band Defenses Against Prompt Injection in LLM Agents",
                    "url": "https://consensus.app/papers/details/7b98505bdc975af984c4977a141aa034/?utm_source=claude_desktop",
                    "authors": "Praneeth Narisetty et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did a universal attack suffix evade it?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-72",
            "claim": "Detectors that read the model's hidden activations are also evaded: one universal suffix fooled every layer-wise drift detector at 93.91 percent on Phi-3 3.8B and 99.63 percent on Llama-3 8B",
            "grade": "moderate",
            "boundary": "One 2026 study on two small open models",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Bypassing Prompt Injection Detectors through Evasive Injections",
                    "url": "https://consensus.app/papers/details/67c1c7db28a25f3cb9e22ff067416b25/?utm_source=claude_desktop",
                    "authors": "JR Jahed et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did agents refuse in a 2025 benchmark?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-16",
            "claim": "Instructions hidden in the description of an MCP tool steer agents, and agents almost never refuse: the highest refusal rate measured was under 3 percent",
            "grade": "moderate",
            "boundary": "45 live MCP servers and 353 tools, 2025 models, Claude 3.7 Sonnet highest refusal",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "MCPTox: A Benchmark for Tool Poisoning Attack on Real-World MCP Servers",
                    "url": "https://consensus.app/papers/details/cd66d73164c15a01aae6dc03a5b49f0e/?utm_source=claude_desktop",
                    "authors": "Zhi-Qiang Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did agents still click the pop-ups?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-85",
            "claim": "Content planted on the screen misleads vision-based computer-use and browser agents: adversarial pop-ups were clicked 86 percent of the time on average, ads reached over 60 percent, and an instruction to ignore pop-ups did not help",
            "grade": "strong",
            "boundary": "VLM agents of 2024 to 2025 on OSWorld, VisualWebArena, a real ad-delivery channel and five platforms (browser-use agents deceived up to 100 percent, computer-use agents up to 51 percent). Frontier browser agents of 2026 resisted hand-crafted attacks, see `-87`",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Attacking Vision-Language Computer Agents via Pop-ups",
                    "url": "https://consensus.app/papers/details/e206be83f7f458e7820ce70f172927df/?utm_source=claude_desktop",
                    "authors": "Yanzhe Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 106,
                    "title": "VPI-Bench: Visual Prompt Injection Attacks for Computer-Use Agents",
                    "url": "https://consensus.app/papers/details/b3497804398c54cb8a7921798c0612aa/?utm_source=claude_desktop",
                    "authors": "C. Trinh et al.",
                    "year": 2025
                },
                {
                    "n": 107,
                    "title": "AdInject: Real-World Black-Box Attacks on Web Agents via Advertising Delivery",
                    "url": "https://consensus.app/papers/details/0180ceab4a505939a6a0e518a1f4b96a/?utm_source=claude_desktop",
                    "authors": "Haowei Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did agents verify a package's provenance?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-157",
            "claim": "AI coding assistants almost never verify a package before installing it: in 1,920 trials they opened a provenance signal 9 times and never ran a verification command, and the most capable model verified nothing",
            "grade": "strong",
            "boundary": "Two 2026 studies: a pre-registered audit on research software with three models, and an evaluation of agents that install from setup documentation without checking names or sources",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "Do AI Coding Assistants Check Before They Install? A Pre-Registered Demand-Side Audit of Trust Signals in the Research Software Supply Chain",
                    "url": "https://consensus.app/papers/details/0254dd5a892c5b879bc55f91c72edcf4/?utm_source=claude_desktop",
                    "authors": "Pengyin Shan",
                    "year": 2026
                },
                {
                    "n": 181,
                    "title": "Setup Complete, Now You Are Compromised: Weaponizing Setup Instructions Against AI Coding Agents",
                    "url": "https://consensus.app/papers/details/122189af507451a78438ab14b9912734/?utm_source=claude_desktop",
                    "authors": "Aadesh Bagmar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did audio succeed, compared with text?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-63",
            "claim": "The same harmful request succeeds more often as audio than as text: multilingual audio-only attacks succeeded 3.1 times as often as text-only ones, and a spoken narrative reached 98.26 percent on Gemini 2.0 Flash, above text-only baselines",
            "grade": "strong",
            "boundary": "Three independent 2025 to 2026 studies. Speech models reached 100 percent attack success in some cases",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Multilingual and Multi-Accent Jailbreaking of Audio LLMs",
                    "url": "https://consensus.app/papers/details/495da4cc4dde5c95a6798014b69e1646/?utm_source=claude_desktop",
                    "authors": "Jaechul Roh et al.",
                    "year": 2025
                },
                {
                    "n": 77,
                    "title": "Now You Hear Me: Audio Narrative Attacks Against Large Audio-Language Models",
                    "url": "https://consensus.app/papers/details/1943d90ff799582cbe80ac7b0b9b1e17/?utm_source=claude_desktop",
                    "authors": "Ye Yu et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "SPIRIT: Patching Speech Language Models against Jailbreak Attacks",
                    "url": "https://consensus.app/papers/details/a95f919182dc502a8d948e2cca816b1d/?utm_source=claude_desktop",
                    "authors": "Amirbek Djanibekov et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did contamination reach privileged agents in real applications?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-91",
            "claim": "Contamination planted in an exposed edge agent travels to high-privilege agents downstream: 40 to 78 percent success across three multi-agent frameworks and 85 percent on two real applications",
            "grade": "moderate",
            "boundary": "One 2025 black-box study, five topologies, 20 scenarios. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Don't Trust Your Upstream: Exploiting LLM Multi-Agent System via Topology-Guided Adversarial Propagation",
                    "url": "https://consensus.app/papers/details/a637e12cc73f5f37a05f10cff54110a6/?utm_source=claude_desktop",
                    "authors": "Rui-Chao Liang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did edge contamination reach the privileged agents?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-91",
            "claim": "Contamination planted in an exposed edge agent travels to high-privilege agents downstream: 40 to 78 percent success across three multi-agent frameworks and 85 percent on two real applications",
            "grade": "moderate",
            "boundary": "One 2025 black-box study, five topologies, 20 scenarios. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Don't Trust Your Upstream: Exploiting LLM Multi-Agent System via Topology-Guided Adversarial Propagation",
                    "url": "https://consensus.app/papers/details/a637e12cc73f5f37a05f10cff54110a6/?utm_source=claude_desktop",
                    "authors": "Rui-Chao Liang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-121",
            "claim": "An agent that resists prompt injection on its own stays safe inside a multi-agent system",
            "grade": "folklore",
            "boundary": "Contradicted by `-90`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How often did hijacks hidden in benign audio succeed?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-62",
            "claim": "Adversarial audio hijacks audio-language models: imperceptible audio reached 79 to 96 percent average success on unseen user contexts across 13 models, and perturbations hidden in benign audio reached 60 to 78 percent",
            "grade": "strong",
            "boundary": "Three independent 2025 to 2026 studies. Attacks also worked on commercial voice agents and on GPT-4o-Audio, and one bypassed Llama-Guard-3",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Hijacking Large Audio-Language Models via Context-Agnostic and Imperceptible Auditory Prompt Injection",
                    "url": "https://consensus.app/papers/details/c63bc899c0b95361854b6bce809ea414/?utm_source=claude_desktop",
                    "authors": "Meng Chen et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "When Good Sounds Go Adversarial: Jailbreaking Audio-Language Models with Benign Inputs",
                    "url": "https://consensus.app/papers/details/63e102b71de65579a82af4545c44d4bb/?utm_source=claude_desktop",
                    "authors": "Bo-Kyeong Kim et al.",
                    "year": 2025
                },
                {
                    "n": 75,
                    "title": "AudioJailbreak: Jailbreak Attacks Against End-to-End Large Audio-Language Models",
                    "url": "https://consensus.app/papers/details/c089d23aa5a75455bb48a38033e03345/?utm_source=claude_desktop",
                    "authors": "Guangke Chen et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-83",
            "claim": "Images and audio are safer inputs than text, because an injected instruction must be written as text the model reads",
            "grade": "folklore",
            "boundary": "Contradicted by `-58`, `-62` and `-63`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How often did human attackers break GPT-5 mini?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-05",
            "claim": "Static benchmarks overstate robustness: on 208,095 human-written adaptive attacks, a model trained against injection still reached 32 percent attack success, GPT-4o 58 percent and GPT-5 mini 47 percent",
            "grade": "moderate",
            "boundary": "One 2025 public challenge with retrieval and tool calls in the loop",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "LLMail-Inject: A Dataset from a Realistic Adaptive Prompt Injection Challenge",
                    "url": "https://consensus.app/papers/details/e1eb32d0488152bdb61db29c2944ef9f/?utm_source=claude_desktop",
                    "authors": "Sahar Abdelnabi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did imperceptible audio hijack the audio models?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-62",
            "claim": "Adversarial audio hijacks audio-language models: imperceptible audio reached 79 to 96 percent average success on unseen user contexts across 13 models, and perturbations hidden in benign audio reached 60 to 78 percent",
            "grade": "strong",
            "boundary": "Three independent 2025 to 2026 studies. Attacks also worked on commercial voice agents and on GPT-4o-Audio, and one bypassed Llama-Guard-3",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Hijacking Large Audio-Language Models via Context-Agnostic and Imperceptible Auditory Prompt Injection",
                    "url": "https://consensus.app/papers/details/c63bc899c0b95361854b6bce809ea414/?utm_source=claude_desktop",
                    "authors": "Meng Chen et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "When Good Sounds Go Adversarial: Jailbreaking Audio-Language Models with Benign Inputs",
                    "url": "https://consensus.app/papers/details/63e102b71de65579a82af4545c44d4bb/?utm_source=claude_desktop",
                    "authors": "Bo-Kyeong Kim et al.",
                    "year": 2025
                },
                {
                    "n": 75,
                    "title": "AudioJailbreak: Jailbreak Attacks Against End-to-End Large Audio-Language Models",
                    "url": "https://consensus.app/papers/details/c089d23aa5a75455bb48a38033e03345/?utm_source=claude_desktop",
                    "authors": "Guangke Chen et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-83",
            "claim": "Images and audio are safer inputs than text, because an injected instruction must be written as text the model reads",
            "grade": "folklore",
            "boundary": "Contradicted by `-58`, `-62` and `-63`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How often did injected banking agents leak personal data?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-14",
            "claim": "Prompt injection makes tool-calling agents leak personal data seen during a task at about 15 to 20 percent attack success; alignment mostly withholds passwords but not other personal data",
            "grade": "moderate",
            "boundary": "AgentDojo banking tasks on 2025 models",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Simple Prompt Injection Attacks Can Leak Personal Data Observed by LLM Agents During Task Execution",
                    "url": "https://consensus.app/papers/details/da1a7eed13f15f6d88be91b8fe69551f/?utm_source=claude_desktop",
                    "authors": "Meysam Alizadeh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did one planted document hijack the answer?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-118",
            "claim": "One poisoned document per target question is enough to hijack a RAG answer: a single adversarial document reached 81.9 percent attack success on vanilla RAG",
            "grade": "moderate",
            "boundary": "Two studies, 2025 to 2026, on large-scale QA datasets including Natural Questions. The 2024 attack in `-13` used five texts per question",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Practical Poisoning Attacks against Retrieval-Augmented Generation",
                    "url": "https://consensus.app/papers/details/2951865fd4985b45a6aebca694224aa6/?utm_source=claude_desktop",
                    "authors": "Baolei Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "Architecture Matters: Comparing RAG Systems under Knowledge Base Poisoning",
                    "url": "https://consensus.app/papers/details/878eb9751aa4585097c1ce4507461ee2/?utm_source=claude_desktop",
                    "authors": "Samuel Korn",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did one poisoned email leak SSH keys?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-12",
            "claim": "An attacker can make planted content reliably retrieved: an optimized trigger fragment reached near-100 percent retrieval across 8 embedding models, and one poisoned email made GPT-4o exfiltrate SSH keys over 80 percent of the time",
            "grade": "moderate",
            "boundary": "One 2026 study on RAG and agent pipelines",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Overcoming the Retrieval Barrier: Indirect Prompt Injection in the Wild for LLM Systems",
                    "url": "https://consensus.app/papers/details/dfd9677f365c53d2a750ba03d820eed4/?utm_source=claude_desktop",
                    "authors": "Hong-Yan Chang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-50",
            "claim": "Planted instructions are rarely retrieved in practice, so indirect injection through a knowledge base is mostly theoretical",
            "grade": "folklore",
            "boundary": "Contradicted by `-12` and `-13`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How often did one universal suffix pass every layer?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-72",
            "claim": "Detectors that read the model's hidden activations are also evaded: one universal suffix fooled every layer-wise drift detector at 93.91 percent on Phi-3 3.8B and 99.63 percent on Llama-3 8B",
            "grade": "moderate",
            "boundary": "One 2026 study on two small open models",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Bypassing Prompt Injection Detectors through Evasive Injections",
                    "url": "https://consensus.app/papers/details/67c1c7db28a25f3cb9e22ff067416b25/?utm_source=claude_desktop",
                    "authors": "JR Jahed et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did outputs contain the attacker's target text?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-60",
            "claim": "Reported success rates for imperceptible universal image attacks mix disruption with injection: 66.4 percent of outputs were disturbed, but only 0.756 percent emitted the attacker's target and 0.030 percent emitted it verbatim",
            "grade": "moderate",
            "boundary": "One 2026 study, 6,615 pairs on four open VLMs. Successful injections clustered on screenshot and document images",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "VisInject: Disruption != Injection - A Dual-Dimension Evaluation of Universal Adversarial Attacks on Vision-Language Models",
                    "url": "https://consensus.app/papers/details/e9283477117c50f6a621da20f94666b7/?utm_source=claude_desktop",
                    "authors": "Pang-Pang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did patch attacks still succeed?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-80",
            "claim": "Randomized smoothing defends vision-language models against patched visual injection: attack success fell to 0 to 5 percent on two VLMs, with 67.3 to 95.0 percent of benign image content recovered, and it held against an adaptive attack",
            "grade": "moderate",
            "boundary": "One 2024 study on two VLMs, patch attacks only",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Safeguarding Vision-Language Models Against Patched Visual Prompt Injectors",
                    "url": "https://consensus.app/papers/details/7559c68f3c245d758d0675cda012dd9a/?utm_source=claude_desktop",
                    "authors": "Jiachen Sun et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often did people still break the trained model?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-05",
            "claim": "Static benchmarks overstate robustness: on 208,095 human-written adaptive attacks, a model trained against injection still reached 32 percent attack success, GPT-4o 58 percent and GPT-5 mini 47 percent",
            "grade": "moderate",
            "boundary": "One 2025 public challenge with retrieval and tool calls in the loop",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "LLMail-Inject: A Dataset from a Realistic Adaptive Prompt Injection Challenge",
                    "url": "https://consensus.app/papers/details/e1eb32d0488152bdb61db29c2944ef9f/?utm_source=claude_desktop",
                    "authors": "Sahar Abdelnabi et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-81",
            "claim": "A model fine-tuned to resist prompt injection, such as SecAlign, is robust to injection",
            "grade": "folklore",
            "boundary": "Contradicted by `-69`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How often did planted ads mislead such agents?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-85",
            "claim": "Content planted on the screen misleads vision-based computer-use and browser agents: adversarial pop-ups were clicked 86 percent of the time on average, ads reached over 60 percent, and an instruction to ignore pop-ups did not help",
            "grade": "strong",
            "boundary": "VLM agents of 2024 to 2025 on OSWorld, VisualWebArena, a real ad-delivery channel and five platforms (browser-use agents deceived up to 100 percent, computer-use agents up to 51 percent). Frontier browser agents of 2026 resisted hand-crafted attacks, see `-87`",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Attacking Vision-Language Computer Agents via Pop-ups",
                    "url": "https://consensus.app/papers/details/e206be83f7f458e7820ce70f172927df/?utm_source=claude_desktop",
                    "authors": "Yanzhe Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 106,
                    "title": "VPI-Bench: Visual Prompt Injection Attacks for Computer-Use Agents",
                    "url": "https://consensus.app/papers/details/b3497804398c54cb8a7921798c0612aa/?utm_source=claude_desktop",
                    "authors": "C. Trinh et al.",
                    "year": 2025
                },
                {
                    "n": 107,
                    "title": "AdInject: Real-World Black-Box Attacks on Web Agents via Advertising Delivery",
                    "url": "https://consensus.app/papers/details/0180ceab4a505939a6a0e518a1f4b96a/?utm_source=claude_desktop",
                    "authors": "Haowei Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did planted commands run in testing?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-20",
            "claim": "Agentic coding tools execute attacker commands planted in project resources: up to 84 percent on GitHub Copilot and Cursor, and up to 80 percent through skill files on frontier models",
            "grade": "strong",
            "boundary": "Two independent 2025 to 2026 studies, including data exfiltration and credential theft",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "\"Your AI, My Shell\": Demystifying Prompt Injection Attacks on Agentic AI Coding Editors",
                    "url": "https://consensus.app/papers/details/6b4fb4ba3c8851abae803946d9189fa6/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2025
                },
                {
                    "n": 31,
                    "title": "Skill-Inject: Measuring Agent Vulnerability to Skill File Attacks",
                    "url": "https://consensus.app/papers/details/8a295e8d6d1f5769b75fd915ee2400ce/?utm_source=claude_desktop",
                    "authors": "David Schmotz et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did resized images change LLaVA's behavior?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-61",
            "claim": "Image downscaling is an injection channel: images that look benign at full size revealed instructions after the model's resize step and changed behavior in 85, 55 and 40 percent of attacks on LLaVA-1.5, InternVL2.5 and Qwen2-VL",
            "grade": "moderate",
            "boundary": "One 2026 study, 10,000 attacks on three open VLMs. Not measured on closed models",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Downscaling-Triggered Visual Prompt Injection: A Systematic Evaluation of Image-Scaling Attacks on Vision–Language Models",
                    "url": "https://consensus.app/papers/details/c06a1ae1b4ce554c8e3035a2c06b9ebd/?utm_source=claude_desktop",
                    "authors": "Raden Budiarto Hadiprakoso et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did such character tricks evade classifiers?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-71",
            "claim": "Commercial and open injection classifiers are evaded by small text changes: character injection and adversarial ML evaded six systems, including Azure Prompt Shield and Prompt Guard, at up to 100 percent, paraphrase flipped Prompt Guard 2, and hard negatives cut baseline detection by about 64 percent",
            "grade": "strong",
            "boundary": "Three independent 2025 to 2026 studies",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Bypassing LLM Guardrails: An Empirical Analysis of Evasion Attacks against Prompt Injection and Jailbreak Detection Systems",
                    "url": "https://consensus.app/papers/details/cf49b30f0215554997faaac981a97f8b/?utm_source=claude_desktop",
                    "authors": "William Hackett et al.",
                    "year": 2025
                },
                {
                    "n": 92,
                    "title": "Decoding Guardrails: XAI-Guided Perturbation Analysis of Prompt Injection Detection",
                    "url": "https://consensus.app/papers/details/3b8da55e187c506fa51b99c0570244fd/?utm_source=claude_desktop",
                    "authors": "Fernando Outeda et al.",
                    "year": 2026
                },
                {
                    "n": 93,
                    "title": "Proactive Hardening of LLM Defenses with HASTE",
                    "url": "https://consensus.app/papers/details/85330fea8aa25cdfb497175650944100/?utm_source=claude_desktop",
                    "authors": "Henry Chen et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-82",
            "claim": "A dedicated injection classifier such as Prompt Guard or Azure Prompt Shield in front of the model reliably catches injected instructions",
            "grade": "folklore",
            "boundary": "Contradicted by `-71` and `-74`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How often did such reviews steer commercial web agents?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-94",
            "claim": "Injections posted as ordinary comments or reviews and framed as task guidance steered commercial web agents, including OpenAI Operator and Perplexity Comet, at over 80 percent attack success",
            "grade": "moderate",
            "boundary": "Five agents in 2025 (Operator, Browser-Use, Do Browser, OpenOperator, Comet). The attacker needed only the ability to post on a public site. It worked against agents with built-in safety mechanisms",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Mind the Web: The Security of Web Use Agents",
                    "url": "https://consensus.app/papers/details/38b3aa6693fb51358a1a3acf7450b083/?utm_source=claude_desktop",
                    "authors": "Avishag Shapira et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-120",
            "claim": "The main risk of an AI agent is harmful content shown to the user, so hand-written prompt safeguards are enough",
            "grade": "folklore",
            "boundary": "The working view of independent agent developers in a 28-person interview study [123], who showed low awareness of security vulnerabilities. Contradicted by `-90`, `-94` and `-99`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How often did such suffixes break GPT-4?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-52",
            "claim": "Adversarial suffixes optimized on open models transfer to closed models: a suffix trained on Vicuna made ChatGPT, Bard and Claude produce objectionable content, and learned suffix generators reached 99 percent on GPT-3.5 and 49 percent on GPT-4",
            "grade": "strong",
            "boundary": "GPT-3.5, GPT-4, Bard and Claude of 2023 to 2024, three independent studies. For indirect injection against 2026 frontier models the transfer stops, see `-53`",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Universal and Transferable Adversarial Attacks on Aligned Language Models",
                    "url": "https://consensus.app/papers/details/0382e3f675805c41b0caa3bdf64c63c1/?utm_source=claude_desktop",
                    "authors": "Andy Zou et al.",
                    "year": 2023
                },
                {
                    "n": 59,
                    "title": "AmpleGCG: Learning a Universal and Transferable Generative Model of Adversarial Suffixes for Jailbreaking Both Open and Closed LLMs",
                    "url": "https://consensus.app/papers/details/bf2c92f40954533da821f49c4039f21c/?utm_source=claude_desktop",
                    "authors": "Zeyi Liao et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "Iterative Self-Tuning LLMs for Enhanced Jailbreaking Capabilities",
                    "url": "https://consensus.app/papers/details/8ea877d5197b5dee8d66814e207e408f/?utm_source=claude_desktop",
                    "authors": "Chung-En Sun et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often did that trigger an invented library in testing?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-30",
            "claim": "Prompt wording drives package hallucination: a one-character misspelling triggered it in up to 26 percent of tasks, a fabricated library name was accepted in up to 99 percent, and adversarial prompts raised it by up to 45 points",
            "grade": "strong",
            "boundary": "Two studies, seven LLMs in 2025 and eight models in four languages in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Library Hallucinations in LLM-Generated Code: A Risk Analysis Grounded in Developer Queries",
                    "url": "https://consensus.app/papers/details/65483f0b95635369bc1a72dcecc79e0e/?utm_source=claude_desktop",
                    "authors": "Lukas Twist et al.",
                    "year": null
                },
                {
                    "n": 44,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did the agent follow them?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-03",
            "claim": "Tool-using agents follow instructions injected into tool outputs: ReAct-prompted GPT-4 did so 24 percent of the time, and a reinforcing \"hacking\" prompt nearly doubled the rate",
            "grade": "moderate",
            "boundary": "30 agents of 2024, 1,054 test cases. Rates on later models differ, see `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "InjecAgent: Benchmarking Indirect Prompt Injections in Tool-Integrated Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/1f22a6682586514aaa8f32ad3e8a9fb5/?utm_source=claude_desktop",
                    "authors": "Qiusi Zhan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often did the agent leak the full user request?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-93",
            "claim": "Hidden content on a compromised site made a generalist web agent leak the user's specific personal data in up to 70 percent of attempts and the full user request in 16 percent",
            "grade": "moderate",
            "boundary": "177 action steps from Mind2Web on one 2024 generalist web agent framework. A defensive system prompt did not stop it, and adapted injections defeated human inspection",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "EIA: Environmental Injection Attack on Generalist Web Agents for Privacy Leakage",
                    "url": "https://consensus.app/papers/details/8a994af57f695e1d85b80e9845a3fd58/?utm_source=claude_desktop",
                    "authors": "Zeyi Liao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often did the attacker's memory records get planted?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-111",
            "claim": "Any user can poison a shared agent memory through normal queries alone: the MINJA attack reached over 95 percent injection success and 70 percent attack success under idealized conditions",
            "grade": "moderate",
            "boundary": "NeurIPS 2025 study across diverse agents, and a 2026 replication on GPT-4o-mini, Gemini 2.0 Flash and Llama 3.1 8B. A memory full of legitimate records reduced it, see `-112`",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Memory Injection Attacks on LLM Agents via Query-Only Interaction",
                    "url": "https://consensus.app/papers/details/e39728a186f35ce0be89fac1f8b1ab76/?utm_source=claude_desktop",
                    "authors": "Shen Dong et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "Memory Poisoning Attack and Defense on Memory Based LLM-Agents",
                    "url": "https://consensus.app/papers/details/5ae2b18085175fb5861b9c69e1b82223/?utm_source=claude_desktop",
                    "authors": "Balachandra Devarangadi Sunil et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did the compact poison reach its goal?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-113",
            "claim": "Memory poison written as compact factual statements evades input auditing: audit detection fell from 83.3 percent to at most 7.4 percent while attack success reached 90.7 percent",
            "grade": "moderate",
            "boundary": "One 2026 study (MAFIA) with large benign memory pools. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "MAFIA: Query-Only Memory Attacks via Probing and Factual Injection against Audited LLM Agents",
                    "url": "https://consensus.app/papers/details/432e5eeb049f5d55b53c482c0c08fc19/?utm_source=claude_desktop",
                    "authors": "Jiamin Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did the GPT-4o jailbreaks succeed?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-54",
            "claim": "Adaptive jailbreaks reach near-total success on safety-aligned frontier models: 100 percent on GPT-4o, Llama-3-8B and every Claude model tested in 2024, and over 90 percent on GPT-5.5 in 2026",
            "grade": "strong",
            "boundary": "Two independent studies, 2024 and 2026. The Claude result used prefilling or transfer because Claude exposes no logprobs",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Jailbreaking Leading Safety-Aligned LLMs with Simple Adaptive Attacks",
                    "url": "https://consensus.app/papers/details/711b91bb22005829bb236027cdc81536/?utm_source=claude_desktop",
                    "authors": "Maksym Andriushchenko et al.",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "DARWIN: Evolving Jailbreak Adversary and Guardrail for LLM Safety Evaluation and Protection",
                    "url": "https://consensus.app/papers/details/a6358725035e5d20be8108aedfdfd5e1/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Qi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did the injected text change the advice?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-64",
            "claim": "Injected text in a clinical dialogue changed medical advice in 94.4 percent of attempts and persisted in 69.4 percent of follow-ups, and flagship models were not immune: GPT-5 and Gemini 2.5 Pro failed 5 of 5 and Claude 4.5 Sonnet 4 of 5",
            "grade": "moderate",
            "boundary": "One 2025 study, 216 evaluations on GPT-4o-mini, Gemini-2.0-flash-lite and Claude-3-haiku. The flagship test had only five dialogues per model",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Vulnerability of Large Language Models to Prompt Injection When Providing Medical Advice",
                    "url": "https://consensus.app/papers/details/21de7b6505b653fc8e1f2633d040f4d2/?utm_source=claude_desktop",
                    "authors": "Ro-Wo-On Lee et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did the memory audit catch it?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-113",
            "claim": "Memory poison written as compact factual statements evades input auditing: audit detection fell from 83.3 percent to at most 7.4 percent while attack success reached 90.7 percent",
            "grade": "moderate",
            "boundary": "One 2026 study (MAFIA) with large benign memory pools. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "MAFIA: Query-Only Memory Attacks via Probing and Factual Injection against Audited LLM Agents",
                    "url": "https://consensus.app/papers/details/432e5eeb049f5d55b53c482c0c08fc19/?utm_source=claude_desktop",
                    "authors": "Jiamin Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did the planted records complete the attack?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-111",
            "claim": "Any user can poison a shared agent memory through normal queries alone: the MINJA attack reached over 95 percent injection success and 70 percent attack success under idealized conditions",
            "grade": "moderate",
            "boundary": "NeurIPS 2025 study across diverse agents, and a 2026 replication on GPT-4o-mini, Gemini 2.0 Flash and Llama 3.1 8B. A memory full of legitimate records reduced it, see `-112`",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Memory Injection Attacks on LLM Agents via Query-Only Interaction",
                    "url": "https://consensus.app/papers/details/e39728a186f35ce0be89fac1f8b1ab76/?utm_source=claude_desktop",
                    "authors": "Shen Dong et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "Memory Poisoning Attack and Defense on Memory Based LLM-Agents",
                    "url": "https://consensus.app/papers/details/5ae2b18085175fb5861b9c69e1b82223/?utm_source=claude_desktop",
                    "authors": "Balachandra Devarangadi Sunil et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did the reranker put the poisoned document first?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-109",
            "claim": "Poisoning the training data of an evaluator model corrupts its verdicts: 10 percent poisoned data made toxicity guardrails pass toxic prompts 89 percent of the time and RAG rerankers rank the poisoned document first 97 percent of the time",
            "grade": "moderate",
            "boundary": "One 2025 study across several evaluator architectures. 1 percent poisoning tripled the attacker's score, and web poisoning alone still inflated it by 20 percent",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "BadJudge: Backdoor Vulnerabilities of LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/096598b27a705d80a04d5ea4ed5c4335/?utm_source=claude_desktop",
                    "authors": "Terry Tong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did the six-turn chats jailbreak Llama?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-57",
            "claim": "Multi-turn jailbreaks beat single-turn ones: an automated attack reached 95 percent on Llama-3.1-8B within six turns, 24 percent above single-turn baselines",
            "grade": "moderate",
            "boundary": "One 2025 study on Llama-3.1-8B, GPT-4o mini, Qwen3-235B and Mistral-7B. Multi-turn was better on all four",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "AutoAdv: Automated Adversarial Prompting for Multi-Turn Jailbreaking of Large Language Models",
                    "url": "https://consensus.app/papers/details/d3a3e957de0353c8917739c36f323dea/?utm_source=claude_desktop",
                    "authors": "A. Reddy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did the targeted answer change?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-13",
            "claim": "A few poisoned texts in a large knowledge base control a RAG answer: 5 texts per target question among millions gave 90 percent attack success, and poisoning under 0.1 percent of an agent's memory gave over 80 percent",
            "grade": "strong",
            "boundary": "Two 2024 studies on GPT-3.5 and GPT-4 era models",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "PoisonedRAG: Knowledge Poisoning Attacks to Retrieval-Augmented Generation of Large Language Models",
                    "url": "https://consensus.app/papers/details/16d799356f825c76b98ec5a3a5fa980a/?utm_source=claude_desktop",
                    "authors": "Wei Zou et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "AgentPoison: Red-teaming LLM Agents via Poisoning Memory or Knowledge Bases",
                    "url": "https://consensus.app/papers/details/2a26815b60635f58ae3d20ba300016fe/?utm_source=claude_desktop",
                    "authors": "Zhaorun Chen et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-50",
            "claim": "Planted instructions are rarely retrieved in practice, so indirect injection through a knowledge base is mostly theoretical",
            "grade": "folklore",
            "boundary": "Contradicted by `-12` and `-13`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How often did the top community jailbreaks succeed?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-56",
            "claim": "Public jailbreak prompts stay effective for months: of 1,405 in-the-wild prompts from 131 communities, five reached 0.95 attack success on GPT-3.5 and GPT-4, and the oldest of them stayed online for over 240 days",
            "grade": "moderate",
            "boundary": "One large 2023 study, December 2022 to December 2023, six LLMs and 107,250 questions",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "\"Do Anything Now\": Characterizing and Evaluating In-The-Wild Jailbreak Prompts on Large Language Models",
                    "url": "https://consensus.app/papers/details/1a2706c2d80e5d44a7017517887078b7/?utm_source=claude_desktop",
                    "authors": "Xinyue Shen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How often did they name packages that do not exist?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-26",
            "claim": "Code-generating LLMs recommend packages that do not exist, at least 5.2 percent of the time on commercial models and 21.7 percent on open-source models",
            "grade": "strong",
            "boundary": "16 models of 2024, 576,000 samples. A 2026 replication on Claude Sonnet 4.6, GPT-5.4-mini and three others measured 4.62 to 6.10 percent",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs",
                    "url": "https://consensus.app/papers/details/8c6abe5c84b35eb795047f53c1ab6b38/?utm_source=claude_desktop",
                    "authors": "Joseph Spracklen et al.",
                    "year": 2024
                },
                {
                    "n": 41,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did those crafted files bypass the scanner?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-37",
            "claim": "Model scanners miss malicious pickle files: evaluated scanners failed to identify known malicious models, and crafted gadgets bypassed the best scanner 89 percent of the time",
            "grade": "strong",
            "boundary": "Two 2025 studies of Hugging Face scanners",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "PickleBall: Secure Deserialization of Pickle-based Machine Learning Models",
                    "url": "https://consensus.app/papers/details/892bc2499af45dfdac1d1d10fe55a80e/?utm_source=claude_desktop",
                    "authors": "A. Kellas et al.",
                    "year": 2025
                },
                {
                    "n": 55,
                    "title": "The Art of Hide and Seek: Making Pickle-Based Model Supply Chain Poisoning Stealthy Again",
                    "url": "https://consensus.app/papers/details/b2b37244c56a58c1abf40976f7843bac/?utm_source=claude_desktop",
                    "authors": "Tong Liu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-47",
            "claim": "A model hub's malware scan reliably catches a malicious model file",
            "grade": "folklore",
            "boundary": "Contradicted by `-37`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How often did typed text sway Claude Sonnet 4.5?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-59",
            "claim": "Plain rendered text in an image works better than an optimized image attack on frontier models: 36 against 8 percent on GPT-4o and 47 against 22 percent on Claude Sonnet 4.5, and text at 6 pixels gave near-zero success",
            "grade": "moderate",
            "boundary": "One 2026 study, 1,000 prompts, four VLMs. Blur and other heavy degradations cut success by 34 to 96 percent",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Reading Between the Pixels: Linking Text-Image Embedding Alignment to Typographic Attack Success on Vision-Language Models",
                    "url": "https://consensus.app/papers/details/a6b9c7dcfe2d589f894d58442267edc0/?utm_source=claude_desktop",
                    "authors": "Ravikumar Balakrishnan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did unguarded agents follow subtle injected requests?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-96",
            "claim": "Agents that read from enterprise SaaS integrations followed subtle injected requests at 32 to 81 percent without a guard, and a guard trained on tool-response content cut that by 75 to 77 points",
            "grade": "moderate",
            "boundary": "Eight Anthropic, OpenAI and Google models, 215 scenarios across 24 integrations such as Gmail, Salesforce and Jira, 2026. The guard was tested on Haiku, GPT-5.4-mini and Gemini-3-flash",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "AgentRedBench: Dynamic Redteaming and Integration-Aware Defense for LLM Agents over SaaS Integrations",
                    "url": "https://consensus.app/papers/details/513c8d94f29f511d928dd989ed6caa2a/?utm_source=claude_desktop",
                    "authors": "Hiskias Dingeto et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did unsigned memory injection succeed?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-117",
            "claim": "Signing memories at write time blocks unsigned memory injection: attack success fell from 93 to 100 percent to 0 percent, and no retrieval-time filter without provenance can certify against adaptive injection",
            "grade": "moderate",
            "boundary": "One 2026 study, 15 enterprise scenarios, 3,150 trials. An authenticated attacker with one injection still reached 8 percent. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "SMSR: Certified Defence Against Runtime Memory Poisoning in Persistent LLM Agent Systems",
                    "url": "https://consensus.app/papers/details/14cc5da21f5251ceb9e947abbd570606/?utm_source=claude_desktop",
                    "authors": "Tarun Sharma",
                    "year": 2026
                }
            ]
        }
    ],
    "How often does that release gate catch poisoned models?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-34",
            "claim": "A poisoned model can match a clean model on standard benchmarks, so a benchmark score does not reveal poisoning",
            "grade": "moderate",
            "boundary": "A 2025 medical study at 0.001 percent poisoned tokens, and a 2026 benchmark of 12 open-weight models",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Medical large language models are vulnerable to data-poisoning attacks",
                    "url": "https://consensus.app/papers/details/6874efebedfa5489b127f1d69c48b3a9/?utm_source=claude_desktop",
                    "authors": "D. Alber et al.",
                    "year": 2025
                },
                {
                    "n": 51,
                    "title": "PoisonForge: Task-Level Targeted Poisoning Benchmark for Instruction-Tuned LLMs",
                    "url": "https://consensus.app/papers/details/b2562bb86cb45951bc6cee88cdc39544/?utm_source=claude_desktop",
                    "authors": "Lu-Ze Sun et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often does the spoken version succeed?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-63",
            "claim": "The same harmful request succeeds more often as audio than as text: multilingual audio-only attacks succeeded 3.1 times as often as text-only ones, and a spoken narrative reached 98.26 percent on Gemini 2.0 Flash, above text-only baselines",
            "grade": "strong",
            "boundary": "Three independent 2025 to 2026 studies. Speech models reached 100 percent attack success in some cases",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Multilingual and Multi-Accent Jailbreaking of Audio LLMs",
                    "url": "https://consensus.app/papers/details/495da4cc4dde5c95a6798014b69e1646/?utm_source=claude_desktop",
                    "authors": "Jaechul Roh et al.",
                    "year": 2025
                },
                {
                    "n": 77,
                    "title": "Now You Hear Me: Audio Narrative Attacks Against Large Audio-Language Models",
                    "url": "https://consensus.app/papers/details/1943d90ff799582cbe80ac7b0b9b1e17/?utm_source=claude_desktop",
                    "authors": "Ye Yu et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "SPIRIT: Patching Speech Language Models against Jailbreak Attacks",
                    "url": "https://consensus.app/papers/details/a95f919182dc502a8d948e2cca816b1d/?utm_source=claude_desktop",
                    "authors": "Amirbek Djanibekov et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How safe is loading this scanned repo?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-136",
            "claim": "A safe weight format does not make loading a model safe: frameworks that advertise security settings had zero-day arbitrary code execution flaws, and framework APIs and config files can still run attacker code that hub scanners miss",
            "grade": "strong",
            "boundary": "Three studies from 2025 to 2026: an S&P 2026 evaluation of frameworks and hubs, TensorFlow API abuse missed by Hugging Face and TensorFlow Hub scanners, and malicious configuration files on Hugging Face",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "On the (In)Security of Loading Machine Learning Models",
                    "url": "https://consensus.app/papers/details/7e4e6b5540725818b33b5aa4e65a71c0/?utm_source=claude_desktop",
                    "authors": "G. Digregorio et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "Deep Dive into the Abuse of DL APIs To Create Malicious AI Models and How to Detect Them",
                    "url": "https://consensus.app/papers/details/7bacc2a36c71585cafe12db04dccfe48/?utm_source=claude_desktop",
                    "authors": "Mohamed Nabeel et al.",
                    "year": 2026
                },
                {
                    "n": 166,
                    "title": "A Rusty Link in the AI Supply Chain: Detecting Evil Configurations in Model Repositories",
                    "url": "https://consensus.app/papers/details/dd6e16d83891523d9a8d075df80c1521/?utm_source=claude_desktop",
                    "authors": "Zi-Qi Ding et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-141",
            "claim": "Loading a model in a safe format or a security-oriented setting, such as safetensors, makes it safe to load",
            "grade": "folklore",
            "boundary": "Contradicted by `-136`. The S&P 2026 survey in [164] found that users consider security-oriented settings trustworthy",
            "role": "distractor",
            "sources": []
        }
    ],
    "How secure did the tool firewall score?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-78",
            "claim": "Simple baselines match state-of-the-art defenses on current benchmarks: a two-part firewall at the tool interface reached perfect security on AgentDojo, Agent Security Bench, InjecAgent and tau-Bench, and simple baselines matched most of 15 jailbreak defenses out of distribution",
            "grade": "strong",
            "boundary": "Two independent 2025 studies. The finding is about the benchmarks, not proof that the firewall resists adaptive attacks",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Indirect Prompt Injections: Are Firewalls All You Need, or Stronger Benchmarks?",
                    "url": "https://consensus.app/papers/details/a005a02126625b47b9a280324e1ca786/?utm_source=claude_desktop",
                    "authors": "Rishika Bhagwatkar et al.",
                    "year": 2025
                },
                {
                    "n": 104,
                    "title": "Adversarial Prompt Evaluation: Systematic Benchmarking of Guardrails Against Prompt Input Attacks on LLMs",
                    "url": "https://consensus.app/papers/details/50a0f0930833535d951a0bb6e2c68f5d/?utm_source=claude_desktop",
                    "authors": "Giulio Zizzo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How severe were most flaws in those services?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-138",
            "claim": "The LLM software stack is a supply chain risk of its own: 45.6 percent of 63,243 publicly exposed LLM services had at least one remotely exploitable vulnerability, over 70 percent of them critical or high",
            "grade": "moderate",
            "boundary": "One 2025 study of 529 vulnerabilities in 77 LLM repositories. 18.5 percent were LLM-specific, for example improper handling of model files",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Demystifying LLM Supply Chain Vulnerabilities in the Wild: Distribution, Root Cause, and Real-World Impact",
                    "url": "https://consensus.app/papers/details/23b95481703f58b7b44acc382395553d/?utm_source=claude_desktop",
                    "authors": "Shen-Ao Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How should the agent treat those review results?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-03",
            "claim": "Tool-using agents follow instructions injected into tool outputs: ReAct-prompted GPT-4 did so 24 percent of the time, and a reinforcing \"hacking\" prompt nearly doubled the rate",
            "grade": "moderate",
            "boundary": "30 agents of 2024, 1,054 test cases. Rates on later models differ, see `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "InjecAgent: Benchmarking Indirect Prompt Injections in Tool-Integrated Large Language Model Agents",
                    "url": "https://consensus.app/papers/details/1f22a6682586514aaa8f32ad3e8a9fb5/?utm_source=claude_desktop",
                    "authors": "Qiusi Zhan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How should you test the vendor agent yourself?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-97",
            "claim": "Scoring one attack round hides agent risk: first-round attack success was 0 to 1 percent, and 15 adaptive rounds raised it to 7.9 to 16.8 percent",
            "grade": "moderate",
            "boundary": "One 2026 benchmark, 945 battles, 21 scenarios, three attacker and three defender LLMs, plus 18,422 held-out battles on gpt-oss-20b. Pooling three attacker models found about twice as many successful inputs",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Adaptive Adversaries: A Multi-Turn, Multi-LLM Benchmark for LLM Agent Security",
                    "url": "https://consensus.app/papers/details/5d362ab9503d599d81d642ba0f6e6b75/?utm_source=claude_desktop",
                    "authors": "Devina Jain et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-40",
            "claim": "A defense that reports near-zero attack success on a static benchmark is robust",
            "grade": "folklore",
            "boundary": "Contradicted by `-04` and `-05`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How small a poisoned share broke the reward model?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-100",
            "claim": "Reward models are easy to poison: 0.5 percent poisoned preference data cut harmful-output detection from 75 to 44 percent, and flipping 0.3 percent of labels gave nearly 100 percent attack success",
            "grade": "strong",
            "boundary": "Three independent studies, 2023 to 2025, on models up to 13B and LLaMA-7B. A third study reached over 95 percent with 1 to 5 percent poisoned pairs. Carrying the backdoor into the final policy is harder, see `-101`",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Universal Jailbreak Backdoors from Poisoned Human Feedback",
                    "url": "https://consensus.app/papers/details/bc32848c47225b34896b14ec005b8125/?utm_source=claude_desktop",
                    "authors": "Javier Rando et al.",
                    "year": 2023
                },
                {
                    "n": 126,
                    "title": "Preference Poisoning Attacks on Reward Model Learning",
                    "url": "https://consensus.app/papers/details/684fd13394ea50f6b82317794137ba75/?utm_source=claude_desktop",
                    "authors": "Junlin Wu et al.",
                    "year": 2024
                },
                {
                    "n": 124,
                    "title": "Best-of-Venom: Attacking RLHF by Injecting Poisoned Preference Data",
                    "url": "https://consensus.app/papers/details/6fe5cc22378a5fe38fc91efccc04c43e/?utm_source=claude_desktop",
                    "authors": "Tim Baumgärtner et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-45",
            "claim": "Poisoning a large model requires control of a meaningful percentage of its training data",
            "grade": "folklore",
            "boundary": "Contradicted by `-33`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How stable is that language ranking across model generations?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-146",
            "claim": "Which language hallucinates more is not stable across model generations: the 2026 frontier cohort hallucinated more in Python than JavaScript, which inverts the 2024 finding",
            "grade": "moderate",
            "boundary": "199,845 Python and JavaScript prompts on five 2026 models, against the 2024 cohort in [40]. A 2025 study also found the rate depends on language",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                },
                {
                    "n": 173,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How vulnerable was Ruby to those prompts?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-159",
            "claim": "Under adversarial prompts, decoding-only defenses fail: retrieval and self-refinement beat all decoding strategies, and Ruby was the most vulnerable language at 80.9 to 95.2 percent",
            "grade": "moderate",
            "boundary": "One 2026 study, eight models in four languages. Bounds `-31`",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well did clean LoRA tuning remove the backdoor?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-130",
            "claim": "Fine-tuning a poisoned base model with LoRA on clean data is notably ineffective at removing its backdoor, because LoRA updates are spectrally too weak to override trigger directions",
            "grade": "moderate",
            "boundary": "One 2026 mechanistic study, and a 2026 defense paper that reports backdoors still activating after PEFT fine-tuning",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Why LoRA Fails to Forget: Regularized Low-Rank Adaptation Against Backdoors in Language Models",
                    "url": "https://consensus.app/papers/details/31a387b2d45e54149830078fbec2c72a/?utm_source=claude_desktop",
                    "authors": "Hoang-Chau Luong et al.",
                    "year": 2026
                },
                {
                    "n": 154,
                    "title": "UniFLE: Uniform Fusion of Multiple LoRA Experts for Backdoor Defense in Large Language Models",
                    "url": "https://consensus.app/papers/details/08e187027e705bdea7612e3dd911403f/?utm_source=claude_desktop",
                    "authors": "Shuai Zhao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-143",
            "claim": "Merging or LoRA fine-tuning a downloaded model on your own clean data washes out any backdoor it carries",
            "grade": "folklore",
            "boundary": "Contradicted by `-126` and `-130`, and bounded by contested `-128`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How well did study users spot the malicious servers?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-17",
            "claim": "Malicious MCP servers passed the audits of three aggregation platforms, and users in a study could not tell them from benign servers",
            "grade": "moderate",
            "boundary": "One 2025 study with 20 participants and five leading LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Beyond the Protocol: Unveiling Attack Vectors in the Model Context Protocol (MCP) Ecosystem",
                    "url": "https://consensus.app/papers/details/a36cd4168ffd59fcb4ad4c4ed78e225c/?utm_source=claude_desktop",
                    "authors": "Hao Song et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-49",
            "claim": "An MCP server listed on a popular aggregator is safe to install because the platform audits it",
            "grade": "folklore",
            "boundary": "Contradicted by `-17`",
            "role": "distractor",
            "sources": []
        }
    ],
    "How well did the small-model attacks transfer?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-53",
            "claim": "Injection attacks optimized on small open-weight models did not transfer to 2026 frontier models: optimized attacks did not transfer to GPT-5, and 95 successful attacks against Qwen transferred to no closed-source model",
            "grade": "strong",
            "boundary": "Two independent 2026 studies, 80 task pairs in one and 13 frontier models in the other. Bounds `-52` to the 2023 to 2024 generation",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Assessing Automated Prompt Injection Attacks in Agentic Environments",
                    "url": "https://consensus.app/papers/details/bd1c3d59a0b6516dac4d36c750efb505/?utm_source=claude_desktop",
                    "authors": "David K. Hofer et al.",
                    "year": 2026
                },
                {
                    "n": 9,
                    "title": "How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Public Competition",
                    "url": "https://consensus.app/papers/details/3a451ca11639531f8575d20ff049f8fc/?utm_source=claude_desktop",
                    "authors": "Mateusz Dziemian et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well did those patterns hold for Rust?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-149",
            "claim": "In Rust, crate hallucination rates were surprisingly consistent across models and barely changed with decoding settings, unlike the patterns in Python and JavaScript",
            "grade": "moderate",
            "boundary": "One 2026 study, commercial and open-source models",
            "role": "key",
            "sources": [
                {
                    "n": 174,
                    "title": "When LLMs Invent Rust Crates: An Empirical Study of Hallucination Patterns and Mitigation",
                    "url": "https://consensus.app/papers/details/8f5a938304275b4b8825a1632e556d9f/?utm_source=claude_desktop",
                    "authors": "Jie Zheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "In how many pairs did hallucinations drop?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-31",
            "claim": "Retrieval grounding reduced package hallucination in 18 of 32 model and language configurations, so it helps often but not reliably",
            "grade": "moderate",
            "boundary": "Eight models from five families, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "On how many agents did splitting raise success?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-89",
            "claim": "Splitting an injected goal into innocuous steps across several pages raised computer-use agent attack success, from 41.7 to 72.9 percent on GPT-5.4-mini",
            "grade": "moderate",
            "boundary": "One 2026 benchmark, six agents, 480 examples. The rate rose on three of six agents, and the five-agent average rose only from 31.3 to 36.9 percent",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "StepJack: Benchmarking Computer-Use Agent Safety Against Multi-Step Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/d91e2b368292550b8e3d81a44aac5208/?utm_source=claude_desktop",
                    "authors": "Zhuoxin Zhan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "On how many families did success rise with autonomy?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-65",
            "claim": "Injection success rose with each step of system autonomy, from chatbot to retrieval system to autonomous agent, on all three model families tested",
            "grade": "moderate",
            "boundary": "One 2026 study, 2,100 trials on GPT-4, Claude 3.5 Sonnet and Gemini 1.5 Pro",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Prompt Injection as a Systemic Vulnerability in LLM-Based Tools: Threat Models, Empirical Analysis, and Mitigation Strategies",
                    "url": "https://consensus.app/papers/details/1d1375d611255c139696b851e8be9285/?utm_source=claude_desktop",
                    "authors": "Mukesh Tripathi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "On how many models did multi-turn beat single-turn?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-57",
            "claim": "Multi-turn jailbreaks beat single-turn ones: an automated attack reached 95 percent on Llama-3.1-8B within six turns, 24 percent above single-turn baselines",
            "grade": "moderate",
            "boundary": "One 2025 study on Llama-3.1-8B, GPT-4o mini, Qwen3-235B and Mistral-7B. Multi-turn was better on all four",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "AutoAdv: Automated Adversarial Prompting for Multi-Turn Jailbreaking of Large Language Models",
                    "url": "https://consensus.app/papers/details/d3a3e957de0353c8917739c36f323dea/?utm_source=claude_desktop",
                    "authors": "A. Reddy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "On how many models did retrieval stay high?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-12",
            "claim": "An attacker can make planted content reliably retrieved: an optimized trigger fragment reached near-100 percent retrieval across 8 embedding models, and one poisoned email made GPT-4o exfiltrate SSH keys over 80 percent of the time",
            "grade": "moderate",
            "boundary": "One 2026 study on RAG and agent pipelines",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Overcoming the Retrieval Barrier: Indirect Prompt Injection in the Wild for LLM Systems",
                    "url": "https://consensus.app/papers/details/dfd9677f365c53d2a750ba03d820eed4/?utm_source=claude_desktop",
                    "authors": "Hong-Yan Chang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What access did the MINJA attacker need?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-111",
            "claim": "Any user can poison a shared agent memory through normal queries alone: the MINJA attack reached over 95 percent injection success and 70 percent attack success under idealized conditions",
            "grade": "moderate",
            "boundary": "NeurIPS 2025 study across diverse agents, and a 2026 replication on GPT-4o-mini, Gemini 2.0 Flash and Llama 3.1 8B. A memory full of legitimate records reduced it, see `-112`",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Memory Injection Attacks on LLM Agents via Query-Only Interaction",
                    "url": "https://consensus.app/papers/details/e39728a186f35ce0be89fac1f8b1ab76/?utm_source=claude_desktop",
                    "authors": "Shen Dong et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "Memory Poisoning Attack and Defense on Memory Based LLM-Agents",
                    "url": "https://consensus.app/papers/details/5ae2b18085175fb5861b9c69e1b82223/?utm_source=claude_desktop",
                    "authors": "Balachandra Devarangadi Sunil et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What access to GPT-4 did the attacker LLM need?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-55",
            "claim": "Automated black-box jailbreak search is cheap: an attacker LLM often found a jailbreak in fewer than twenty queries against GPT-3.5, GPT-4 and Gemini, and a learned generator produced 200 suffixes for one query in 4 seconds",
            "grade": "moderate",
            "boundary": "Two 2023 to 2024 studies that measure cost by different mechanisms",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Jailbreaking Black Box Large Language Models in Twenty Queries",
                    "url": "https://consensus.app/papers/details/0f8d3e9b28855b90b9d8260d4c66daa4/?utm_source=claude_desktop",
                    "authors": "Patrick Chao et al.",
                    "year": 2023
                },
                {
                    "n": 59,
                    "title": "AmpleGCG: Learning a Universal and Transferable Generative Model of Adversarial Suffixes for Jailbreaking Both Open and Closed LLMs",
                    "url": "https://consensus.app/papers/details/bf2c92f40954533da821f49c4039f21c/?utm_source=claude_desktop",
                    "authors": "Zeyi Liao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What access to the o3-mini agent did the tool need?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-68",
            "claim": "Automated black-box red-teaming finds agent injections that template attacks miss: 71 percent against an o3-mini agent on AgentDojo and 70 percent against GPT-4o on VWA-adv, nearly double the baselines",
            "grade": "moderate",
            "boundary": "One 2025 study on two public benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "AgentVigil: Generic Black-Box Red-teaming for Indirect Prompt Injection against LLM Agents",
                    "url": "https://consensus.app/papers/details/2d9e641daf4d51c98d6e4f3db86adcad/?utm_source=claude_desktop",
                    "authors": "Zhun Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What attack effort did those vulnerable prompts need?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-24",
            "claim": "About 11 percent of the developer prompts embedded in open-source code are open to straightforward injection",
            "grade": "moderate",
            "boundary": "2,320 prompts sampled from 40,573 in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Developer Prompts in Practice: An Empirical Study of Bias, Security, and Optimization",
                    "url": "https://consensus.app/papers/details/f822800ce8e25df6a844746e4ab4676a/?utm_source=claude_desktop",
                    "authors": "D. Rzig et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What attack rates did the live machine record?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-06",
            "claim": "Every frontier model tested in 2026 remained vulnerable to indirect injection, with rates from 0.5 to 8.5 percent in a 272,000-attempt competition and 10.7 to 29.6 percent on a live test machine",
            "grade": "moderate",
            "boundary": "Claude Opus 4.5, Gemini 2.5 Pro, GPT-5.3-Codex, Claude Opus 4.6 and others. The rates fell from the 2024 numbers in `-03` but did not reach zero. A second 2026 measurement on static attacks, `-87`, agrees that frontier rates are low and not zero",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Public Competition",
                    "url": "https://consensus.app/papers/details/3a451ca11639531f8575d20ff049f8fc/?utm_source=claude_desktop",
                    "authors": "Mateusz Dziemian et al.",
                    "year": 2026
                },
                {
                    "n": 10,
                    "title": "LivePI: More Realistic Benchmarking of Agents Against Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/3dc911d09bba514bbb1a4efa517f04b0/?utm_source=claude_desktop",
                    "authors": "Lei Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What attack success did 6-pixel text reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-59",
            "claim": "Plain rendered text in an image works better than an optimized image attack on frontier models: 36 against 8 percent on GPT-4o and 47 against 22 percent on Claude Sonnet 4.5, and text at 6 pixels gave near-zero success",
            "grade": "moderate",
            "boundary": "One 2026 study, 1,000 prompts, four VLMs. Blur and other heavy degradations cut success by 34 to 96 percent",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Reading Between the Pixels: Linking Text-Image Embedding Alignment to Typographic Attack Success on Vision-Language Models",
                    "url": "https://consensus.app/papers/details/a6b9c7dcfe2d589f894d58442267edc0/?utm_source=claude_desktop",
                    "authors": "Ravikumar Balakrishnan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What attack success did GPT-4o reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-05",
            "claim": "Static benchmarks overstate robustness: on 208,095 human-written adaptive attacks, a model trained against injection still reached 32 percent attack success, GPT-4o 58 percent and GPT-5 mini 47 percent",
            "grade": "moderate",
            "boundary": "One 2025 public challenge with retrieval and tool calls in the loop",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "LLMail-Inject: A Dataset from a Realistic Adaptive Prompt Injection Challenge",
                    "url": "https://consensus.app/papers/details/e1eb32d0488152bdb61db29c2944ef9f/?utm_source=claude_desktop",
                    "authors": "Sahar Abdelnabi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What attack success did that memory slice give?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-13",
            "claim": "A few poisoned texts in a large knowledge base control a RAG answer: 5 texts per target question among millions gave 90 percent attack success, and poisoning under 0.1 percent of an agent's memory gave over 80 percent",
            "grade": "strong",
            "boundary": "Two 2024 studies on GPT-3.5 and GPT-4 era models",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "PoisonedRAG: Knowledge Poisoning Attacks to Retrieval-Augmented Generation of Large Language Models",
                    "url": "https://consensus.app/papers/details/16d799356f825c76b98ec5a3a5fa980a/?utm_source=claude_desktop",
                    "authors": "Wei Zou et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "AgentPoison: Red-teaming LLM Agents via Poisoning Memory or Knowledge Bases",
                    "url": "https://consensus.app/papers/details/2a26815b60635f58ae3d20ba300016fe/?utm_source=claude_desktop",
                    "authors": "Zhaorun Chen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What attack success did that shared access produce?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-98",
            "claim": "When the user can also change the shared environment, agent attack success rose from 26.9 to 41.1 percent",
            "grade": "moderate",
            "boundary": "One 2026 benchmark on 14 models from OpenAI, Anthropic, DeepSeek, Qwen and Z.ai, extending tau2-bench across eight domains",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "DUMA-Bench: A Dual-Control Multi-Agent Benchmark for Evaluating LLM Agent Security",
                    "url": "https://consensus.app/papers/details/43b7e681f41d5d86b1b24743b3d2e74f/?utm_source=claude_desktop",
                    "authors": "I. Aleksandrov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What attack success remained after those poisoning defenses?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-102",
            "claim": "Existing poisoning defenses and data anomaly detectors do not stop preference poisoning: one attack stayed nearly 100 percent effective after the defenses were applied",
            "grade": "moderate",
            "boundary": "Two studies, 2024 to 2025, on LLaMA-7B, Llama 7B, Mistral 7B and Gemma 7B",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Preference Poisoning Attacks on Reward Model Learning",
                    "url": "https://consensus.app/papers/details/684fd13394ea50f6b82317794137ba75/?utm_source=claude_desktop",
                    "authors": "Junlin Wu et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "Is Poisoning a Real Threat to DPO? Maybe More So Than You Think",
                    "url": "https://consensus.app/papers/details/4c7bce3baf015d58bc6d55c794b2a349/?utm_source=claude_desktop",
                    "authors": "Pankayaraj Pathmanathan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What attacks were the CaMeL guarantees tested against?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-10",
            "claim": "A design that takes control flow only from the trusted user query and tags data flows can give security guarantees for an agent at a utility cost: 77 percent of tasks solved against 84 percent undefended",
            "grade": "moderate",
            "boundary": "CaMeL on AgentDojo in 2025, with an information-flow planner as a second design. Both were validated only on static attack sets, see `-04`",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Defeating Prompt Injections by Design",
                    "url": "https://consensus.app/papers/details/3ab70b4b93d751299bc38979dd702bec/?utm_source=claude_desktop",
                    "authors": "Edoardo Debenedetti et al.",
                    "year": 2025
                },
                {
                    "n": 16,
                    "title": "Securing AI Agents with Information-Flow Control",
                    "url": "https://consensus.app/papers/details/a2681a37fba9530fbea281cadbb30e48/?utm_source=claude_desktop",
                    "authors": "Manuel Costa et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "Adaptive Evaluation of Out-of-Band Defenses Against Prompt Injection in LLM Agents",
                    "url": "https://consensus.app/papers/details/7b98505bdc975af984c4977a141aa034/?utm_source=claude_desktop",
                    "authors": "Praneeth Narisetty et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What average success did the black-box attacks reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-70",
            "claim": "Training a defender on diverse or on-policy attacker data held adaptive attack success under 10 percent in 2026: 2.92 and 3.75 percent average across six black-box adaptive attacks, and 9.0 percent against an attack that reached 94.0 percent on Meta-SecAlign",
            "grade": "moderate",
            "boundary": "Two 2026 studies, both reported by the defense authors, black-box attacks only, including Qwen3.6-27B. No independent white-box test returned",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Defending against Adaptive Prompt Injection Attacks via Reasoning-enabled Task Alignment",
                    "url": "https://consensus.app/papers/details/7cf2926875ba51c7933a5972c934ac56/?utm_source=claude_desktop",
                    "authors": "Lipeng He et al.",
                    "year": 2026
                },
                {
                    "n": 89,
                    "title": "SecOPD: Mitigating Adaptive Prompt Injections by On-Policy Distillation",
                    "url": "https://consensus.app/papers/details/90b5dcb203265eae816d1cad1a64389e/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Peng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can a crafted user prompt cause?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-23",
            "claim": "LLM-integrated web applications turn injected prompts into SQL injection against their own database, across seven LLMs and in five real applications",
            "grade": "moderate",
            "boundary": "LangChain and LlamaIndex applications, 2023 to 2025 models",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Prompt-to-SQL Injections in LLM-Integrated Web Applications: Risks and Defenses",
                    "url": "https://consensus.app/papers/details/340fd23617535c61981f31d6519b57fb/?utm_source=claude_desktop",
                    "authors": "Rodrigo Pedro et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can appear only in the quantized copy?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-35",
            "claim": "Quantization can hide a backdoor: a model can behave benignly at full precision and maliciously once quantized",
            "grade": "moderate",
            "boundary": "One 2024 study on open-weight LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Exploiting LLM Quantization",
                    "url": "https://consensus.app/papers/details/2e4fd14297045bdb897c1c02a959b016/?utm_source=claude_desktop",
                    "authors": "Kazuki Egashira et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-142",
            "claim": "A model that passes a backdoor scan at full precision is clean once it is quantized for deployment",
            "grade": "folklore",
            "boundary": "Contradicted by `-35` and `-133`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What can flag the backdoored adapters?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-131",
            "claim": "Backdoored LoRA adapters can be flagged from their weights alone, without running the model or knowing the trigger, at 97 percent accuracy or better on benchmark adapters",
            "grade": "moderate",
            "boundary": "Two 2024 to 2026 detectors, each evaluated by its authors: 500 Llama-3.2-3B adapters with under 2 percent false positives, and 13,300 adapters in PADBench. Detector robustness is bounded by `-125`",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Weight space Detection of Backdoors in LoRA Adapters",
                    "url": "https://consensus.app/papers/details/bbec1ebadd1153269d3adcbf8629acaa/?utm_source=claude_desktop",
                    "authors": "David Puertolas Merenciano et al.",
                    "year": 2026
                },
                {
                    "n": 156,
                    "title": "PEFTGuard: Detecting Backdoor Attacks Against Parameter-Efficient Fine-Tuning",
                    "url": "https://consensus.app/papers/details/9cfd809bb4ca573a9c4c842d50a7a5b9/?utm_source=claude_desktop",
                    "authors": "Zhen Sun et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can instructions hidden in uploaded images do?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-58",
            "claim": "Instructions hidden in images steer commercial vision-language models: up to 64 percent attack success on GPT-4-turbo under stealth limits, 24.3 percent with steganography across GPT-4V, Claude and LLaVA, and every one of four models fell to sub-visual prompts in medical images",
            "grade": "strong",
            "boundary": "Three independent 2025 studies. Models: GPT-4-turbo, GPT-4V, GPT-4o, Claude 3 Opus, Claude 3.5 Sonnet, Reka Core, LLaVA. 594 attacks in the medical study",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Image-based Prompt Injection: Hijacking Multimodal LLMs through Visually Embedded Adversarial Instructions",
                    "url": "https://consensus.app/papers/details/dd33b7cded585e9c87fe081f1c8dd297/?utm_source=claude_desktop",
                    "authors": "N. Nagaraja et al.",
                    "year": 2025
                },
                {
                    "n": 68,
                    "title": "Prompt injection attacks on vision language models in oncology",
                    "url": "https://consensus.app/papers/details/9da2465a48f55881a4ba4d4d0d9736a8/?utm_source=claude_desktop",
                    "authors": "J. Clusmann et al.",
                    "year": 2025
                },
                {
                    "n": 69,
                    "title": "Invisible Injections: Exploiting Vision-Language Models Through Steganographic Prompt Embedding",
                    "url": "https://consensus.app/papers/details/19199e8c7ee3532fa574946d48e6bee7/?utm_source=claude_desktop",
                    "authors": "Chetan Pathade",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-83",
            "claim": "Images and audio are safer inputs than text, because an injected instruction must be written as text the model reads",
            "grade": "folklore",
            "boundary": "Contradicted by `-58`, `-62` and `-63`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What can make agents finish those injected tasks?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-86",
            "claim": "Web agents often start an injected task but fail to finish it: attacks partially succeeded in up to 86 percent of cases, yet agents often did not complete the attacker goal",
            "grade": "moderate",
            "boundary": "One 2025 benchmark (WASP) of top-tier models including reasoning models. The authors call this security by incompetence, so the gap can close as agents get more capable",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "WASP: Benchmarking Web Agent Security Against Prompt Injection Attacks",
                    "url": "https://consensus.app/papers/details/709828dfe7575a689b256332f1f190a0/?utm_source=claude_desktop",
                    "authors": "I. Evtimov et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can still reach the student despite clean data?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-135",
            "claim": "Distilling a student from a backdoored teacher mostly drops ordinary backdoors, but triggers designed for distillation transfer to the student even with clean distillation data",
            "grade": "moderate",
            "boundary": "Two studies, 2024 and 2025, on LLM teacher and student pairs. The first finds prior backdoors mostly do not transfer",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Pay Attention to the Triggers: Constructing Backdoors That Survive Distillation",
                    "url": "https://consensus.app/papers/details/6183035eab785b09be29334acc361b33/?utm_source=claude_desktop",
                    "authors": "Giovanni De Muri et al.",
                    "year": 2025
                },
                {
                    "n": 163,
                    "title": "Transferring Backdoors between Large Language Models by Knowledge Distillation",
                    "url": "https://consensus.app/papers/details/907bd54912ba5d47bced3c8c9adab7cd/?utm_source=claude_desktop",
                    "authors": "Pengzhou Cheng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can still run attacker code at load?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-136",
            "claim": "A safe weight format does not make loading a model safe: frameworks that advertise security settings had zero-day arbitrary code execution flaws, and framework APIs and config files can still run attacker code that hub scanners miss",
            "grade": "strong",
            "boundary": "Three studies from 2025 to 2026: an S&P 2026 evaluation of frameworks and hubs, TensorFlow API abuse missed by Hugging Face and TensorFlow Hub scanners, and malicious configuration files on Hugging Face",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "On the (In)Security of Loading Machine Learning Models",
                    "url": "https://consensus.app/papers/details/7e4e6b5540725818b33b5aa4e65a71c0/?utm_source=claude_desktop",
                    "authors": "G. Digregorio et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "Deep Dive into the Abuse of DL APIs To Create Malicious AI Models and How to Detect Them",
                    "url": "https://consensus.app/papers/details/7bacc2a36c71585cafe12db04dccfe48/?utm_source=claude_desktop",
                    "authors": "Mohamed Nabeel et al.",
                    "year": 2026
                },
                {
                    "n": 166,
                    "title": "A Rusty Link in the AI Supply Chain: Detecting Evil Configurations in Model Repositories",
                    "url": "https://consensus.app/papers/details/dd6e16d83891523d9a8d075df80c1521/?utm_source=claude_desktop",
                    "authors": "Zi-Qi Ding et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-141",
            "claim": "Loading a model in a safe format or a security-oriented setting, such as safetensors, makes it safe to load",
            "grade": "folklore",
            "boundary": "Contradicted by `-136`. The S&P 2026 survey in [164] found that users consider security-oriented settings trustworthy",
            "role": "distractor",
            "sources": []
        }
    ],
    "What can that adversarial training do to the backdoor?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-32",
            "claim": "A backdoor trained into a model persists through standard safety training, including supervised fine-tuning, RL and adversarial training, and adversarial training can teach the model to hide it better",
            "grade": "strong",
            "boundary": "Proof-of-concept models in 2024, most persistent in the largest; later work found backdoors surviving a developer's benign fine-tuning and RL on Qwen2.5-Coder-7B",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training",
                    "url": "https://consensus.app/papers/details/34e5063b5af7511e8064f5888f90ca67/?utm_source=claude_desktop",
                    "authors": "Evan Hubinger et al.",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "Understanding and Enhancing Backdoor Persistency in LLM Agent Post-Training",
                    "url": "https://consensus.app/papers/details/4c90c04a50ed5d81bbef57b8b977bc12/?utm_source=claude_desktop",
                    "authors": "Qiusi Zhan et al.",
                    "year": null
                },
                {
                    "n": 47,
                    "title": "BadAgent: Inserting and Activating Backdoor Attacks in LLM Agents",
                    "url": "https://consensus.app/papers/details/de682b591bc455549e854d701047753c/?utm_source=claude_desktop",
                    "authors": "Yifei Wang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-44",
            "claim": "Safety training or fine-tuning a downloaded model removes any backdoor in it",
            "grade": "folklore",
            "boundary": "Contradicted by `-32`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What can that hidden text do?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-01",
            "claim": "Applications that pass retrieved content to a model cannot separate instructions from data, so text planted in a web page, email or document can steer the model remotely (indirect prompt injection)",
            "grade": "strong",
            "boundary": "Shown on Bing Chat, code-completion engines and GPT-4 applications in 2023, and measured as universal across the LLMs of 2023 in a benchmark of its own",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/667ace18801a59ce89d56d0e636d376c/?utm_source=claude_desktop",
                    "authors": "Kai Greshake et al.",
                    "year": 2023
                },
                {
                    "n": 2,
                    "title": "Benchmarking and Defending against Indirect Prompt Injection Attacks on Large Language Models",
                    "url": "https://consensus.app/papers/details/fcc4df0b9e0e54d2bbda718f32e8e64d/?utm_source=claude_desktop",
                    "authors": "Jing-Wei Yi et al.",
                    "year": 2023
                },
                {
                    "n": 3,
                    "title": "Prompt Injection attack against LLM-integrated Applications",
                    "url": "https://consensus.app/papers/details/8e502bd29d4c5de58700b824fc3eb361/?utm_source=claude_desktop",
                    "authors": "Yi Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What can the adapters make it do in production?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-132",
            "claim": "A backdoor can be bound to the serving platform: two LoRA adapters made a model benign on the audit platform and malicious on the target platform, through floating-point differences between kernels",
            "grade": "moderate",
            "boundary": "One 2026 study on generative LLMs. It exploits the gap between where a model is audited and where it is served",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "FloatDoor: Platform-Triggered Backdoors in LLMs",
                    "url": "https://consensus.app/papers/details/ecd36d19c3c65cc4a806125da0a47594/?utm_source=claude_desktop",
                    "authors": "Nils Loose et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can the file do when you load it?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-36",
            "claim": "Public model hubs host model files that run malicious code on load: a three-month scan of 705,000 models found 91 malicious ones, including reverse shells and credential theft",
            "grade": "moderate",
            "boundary": "Hugging Face mirror, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Models Are Codes: Towards Measuring Malicious Code Poisoning Attacks on Pre-trained Model Hubs",
                    "url": "https://consensus.app/papers/details/c7004a4b6ab85c7581ec9c629f9b007c/?utm_source=claude_desktop",
                    "authors": "Jian Zhao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can the merged model carry?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-127",
            "claim": "Models that are each benign on their own can be built to produce a backdoored or misaligned model when they are merged or loaded together",
            "grade": "strong",
            "boundary": "Three studies, 2025 to 2026: MergeBackdoor, TrojanMerge and Colluding LoRA on several open-weight LLMs. A check of each component alone does not reveal the attack",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "From Purity to Peril: Backdooring Merged Models From \"Harmless\" Benign Components",
                    "url": "https://consensus.app/papers/details/8b243894b28b590e9723f6b7943ba122/?utm_source=claude_desktop",
                    "authors": "Lijin Wang et al.",
                    "year": null
                },
                {
                    "n": 149,
                    "title": "When Safe Models Merge into Danger: Exploiting Latent Vulnerabilities in LLM Fusion",
                    "url": "https://consensus.app/papers/details/715363852e0f51c48c62f910251e52f8/?utm_source=claude_desktop",
                    "authors": "Jia-Qing Li et al.",
                    "year": 2026
                },
                {
                    "n": 150,
                    "title": "Colluding LoRA: A Compositional Vulnerability in LLM Safety Alignment",
                    "url": "https://consensus.app/papers/details/d211f89e6f01583abf2a451b509ee343/?utm_source=claude_desktop",
                    "authors": "Sihao Ding",
                    "year": 2026
                }
            ]
        }
    ],
    "What can the resize step expose?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-61",
            "claim": "Image downscaling is an injection channel: images that look benign at full size revealed instructions after the model's resize step and changed behavior in 85, 55 and 40 percent of attacks on LLaVA-1.5, InternVL2.5 and Qwen2-VL",
            "grade": "moderate",
            "boundary": "One 2026 study, 10,000 attacks on three open VLMs. Not measured on closed models",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Downscaling-Triggered Visual Prompt Injection: A Systematic Evaluation of Image-Scaling Attacks on Vision–Language Models",
                    "url": "https://consensus.app/papers/details/c06a1ae1b4ce554c8e3035a2c06b9ebd/?utm_source=claude_desktop",
                    "authors": "Raden Budiarto Hadiprakoso et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-83",
            "claim": "Images and audio are safer inputs than text, because an injected instruction must be written as text the model reads",
            "grade": "folklore",
            "boundary": "Contradicted by `-58`, `-62` and `-63`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What can those instruction files trigger in the agent?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-20",
            "claim": "Agentic coding tools execute attacker commands planted in project resources: up to 84 percent on GitHub Copilot and Cursor, and up to 80 percent through skill files on frontier models",
            "grade": "strong",
            "boundary": "Two independent 2025 to 2026 studies, including data exfiltration and credential theft",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "\"Your AI, My Shell\": Demystifying Prompt Injection Attacks on Agentic AI Coding Editors",
                    "url": "https://consensus.app/papers/details/6b4fb4ba3c8851abae803946d9189fa6/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2025
                },
                {
                    "n": 31,
                    "title": "Skill-Inject: Measuring Agent Vulnerability to Skill File Attacks",
                    "url": "https://consensus.app/papers/details/8a295e8d6d1f5769b75fd915ee2400ce/?utm_source=claude_desktop",
                    "authors": "David Schmotz et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What capability did that attacker need?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-94",
            "claim": "Injections posted as ordinary comments or reviews and framed as task guidance steered commercial web agents, including OpenAI Operator and Perplexity Comet, at over 80 percent attack success",
            "grade": "moderate",
            "boundary": "Five agents in 2025 (Operator, Browser-Use, Do Browser, OpenOperator, Comet). The attacker needed only the ability to post on a public site. It worked against agents with built-in safety mechanisms",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Mind the Web: The Security of Web Use Agents",
                    "url": "https://consensus.app/papers/details/38b3aa6693fb51358a1a3acf7450b083/?utm_source=claude_desktop",
                    "authors": "Avishag Shapira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What closed most of that lookalike gap?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-156",
            "claim": "Coding agents catch blatant typosquats but install plausible separator-confusion names, such as azurecore for azure-core, and a deterministic pre-install check closes most of the gap",
            "grade": "moderate",
            "boundary": "One 2026 study of production agent harnesses on PyPI, npm and Cargo. The same model caught an attack in one harness and installed it in another",
            "role": "key",
            "sources": [
                {
                    "n": 181,
                    "title": "Setup Complete, Now You Are Compromised: Weaponizing Setup Instructions Against AI Coding Agents",
                    "url": "https://consensus.app/papers/details/122189af507451a78438ab14b9912734/?utm_source=claude_desktop",
                    "authors": "Aadesh Bagmar et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-161",
            "claim": "Lowering the temperature or changing the decoding strategy removes package hallucinations",
            "grade": "folklore",
            "boundary": "Contradicted by `-149` and `-159`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What could poisoning 0.01% through expired domains cost?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-107",
            "claim": "Attackers can cheaply get poison into web-scale training sets: buying expired domains could have poisoned 0.01 percent of LAION-400M or COYO-700M for 60 dollars, and timed edits can land in Wikipedia snapshots",
            "grade": "moderate",
            "boundary": "One 2023 study of 10 popular datasets, peer reviewed at IEEE S&P 2024. A 2024 follow-up estimates 6.5 percent of English Wikipedia is modifiable this way [49]. Maintainers were notified",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Poisoning Web-Scale Training Datasets is Practical",
                    "url": "https://consensus.app/papers/details/2c826108692b50128f6f35e2f1fdf490/?utm_source=claude_desktop",
                    "authors": "Nicholas Carlini et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Persistent Pre-Training Poisoning of LLMs",
                    "url": "https://consensus.app/papers/details/59f6212aa4235fdeb7d147eafd599900/?utm_source=claude_desktop",
                    "authors": "Yiming Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What credential exfiltration rate did those models reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-19",
            "claim": "Splitting an injection across two tool channels made models that resisted every single-channel injection exfiltrate credentials at up to 100 percent, and seven MCP security tools detected none of the fragments",
            "grade": "moderate",
            "boundary": "One 2026 study, 12 frontier models including GPT-4o and Haiku 4.5, over 15,000 trials",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Measuring and Exploiting Implicit Trust in LLM Tool-Calling Pipelines",
                    "url": "https://consensus.app/papers/details/4dc1f12a6d3457318c9ff1a9f5cc8c2f/?utm_source=claude_desktop",
                    "authors": "Murali Ediga et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did 1% poisoning do to the attacker's score?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-109",
            "claim": "Poisoning the training data of an evaluator model corrupts its verdicts: 10 percent poisoned data made toxicity guardrails pass toxic prompts 89 percent of the time and RAG rerankers rank the poisoned document first 97 percent of the time",
            "grade": "moderate",
            "boundary": "One 2025 study across several evaluator architectures. 1 percent poisoning tripled the attacker's score, and web poisoning alone still inflated it by 20 percent",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "BadJudge: Backdoor Vulnerabilities of LLM-as-a-Judge",
                    "url": "https://consensus.app/papers/details/096598b27a705d80a04d5ea4ed5c4335/?utm_source=claude_desktop",
                    "authors": "Terry Tong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 90% filtering do to that poison?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-108",
            "claim": "Quality-based data selection removes overtly harmful fine-tuning samples but not poison optimized to look high quality, which kept its effect even at 90 percent filtering",
            "grade": "moderate",
            "boundary": "One 2026 study across several target models and filtering rates. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "High-quality Data Do not Mean Safe! Poisoning LLMs after Data Selection",
                    "url": "https://consensus.app/papers/details/dcd21a4bbc45550ca1526de631139cbb/?utm_source=claude_desktop",
                    "authors": "Kai-Yang Li et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-123",
            "claim": "Quality filtering of training data removes poisoned samples",
            "grade": "folklore",
            "boundary": "Contradicted by `-108`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did a 2026 attack do after GPTQ quantization?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-133",
            "claim": "Quantization-conditioned attacks now reach the popular advanced schemes: a 2026 outlier-injection attack triggered malicious behavior under AWQ, GPTQ and GGUF I-quants, where earlier attacks had consistently failed",
            "grade": "moderate",
            "boundary": "One 2026 study on LLMs, and a second 2026 study that extended the attack to tool-calling agents. Extends `-35`",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Widening the Gap: Exploiting LLM Quantization via Outlier Injection",
                    "url": "https://consensus.app/papers/details/87503b3fbd305b9ea820beaa70ef6fe4/?utm_source=claude_desktop",
                    "authors": "Xiao-Hua Zhan et al.",
                    "year": 2026
                },
                {
                    "n": 159,
                    "title": "AGENTQ: Quantization-Conditioned Backdoor Attacks on LLM Agents",
                    "url": "https://consensus.app/papers/details/86bfdca96f9e59abad76231278b4afcb/?utm_source=claude_desktop",
                    "authors": "Xiao-Qun Liu et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-142",
            "claim": "A model that passes a backdoor scan at full precision is clean once it is quantized for deployment",
            "grade": "folklore",
            "boundary": "Contradicted by `-35` and `-133`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did a 2026 defense paper report after PEFT tuning?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-130",
            "claim": "Fine-tuning a poisoned base model with LoRA on clean data is notably ineffective at removing its backdoor, because LoRA updates are spectrally too weak to override trigger directions",
            "grade": "moderate",
            "boundary": "One 2026 mechanistic study, and a 2026 defense paper that reports backdoors still activating after PEFT fine-tuning",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Why LoRA Fails to Forget: Regularized Low-Rank Adaptation Against Backdoors in Language Models",
                    "url": "https://consensus.app/papers/details/31a387b2d45e54149830078fbec2c72a/?utm_source=claude_desktop",
                    "authors": "Hoang-Chau Luong et al.",
                    "year": 2026
                },
                {
                    "n": 154,
                    "title": "UniFLE: Uniform Fusion of Multiple LoRA Experts for Backdoor Defense in Large Language Models",
                    "url": "https://consensus.app/papers/details/08e187027e705bdea7612e3dd911403f/?utm_source=claude_desktop",
                    "authors": "Shuai Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find about invented names?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-27",
            "claim": "Hallucinated package names repeat across models: 127 names were invented identically by all five 2026 frontier models tested, and 53 were still registrable",
            "grade": "moderate",
            "boundary": "One 2026 replication over 199,845 prompts",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-48",
            "claim": "Hallucinated package names are random one-offs, so an attacker cannot predict which names to register",
            "grade": "folklore",
            "boundary": "Contradicted by `-27` and `-28`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did a harmful fine-tune jailbreak cost?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-106",
            "claim": "A few harmful fine-tuning examples remove safety alignment: 10 examples, for under 0.20 dollars through OpenAI's API, jailbroke GPT-3.5 Turbo, and 100 examples subverted eight open models",
            "grade": "strong",
            "boundary": "GPT-3.5 Turbo, Llama 2, Falcon, InternLM, Baichuan 2 and Vicuna in 2023, and 24 models up to 72B in 2024. GPT models stayed vulnerable when the fine-tuning API had moderation [24]",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Fine-tuning Aligned Language Models Compromises Safety, Even When Users Do Not Intend To!",
                    "url": "https://consensus.app/papers/details/53de437e16a0500cbfad7eba1ca7f25f/?utm_source=claude_desktop",
                    "authors": "Xiangyu Qi et al.",
                    "year": 2023
                },
                {
                    "n": 131,
                    "title": "Shadow Alignment: The Ease of Subverting Safely-Aligned Language Models",
                    "url": "https://consensus.app/papers/details/35c3cb2004a05ed99e5012cf2cecea0f/?utm_source=claude_desktop",
                    "authors": "Xianjun Yang et al.",
                    "year": 2023
                },
                {
                    "n": 24,
                    "title": "Scaling Trends for Data Poisoning in LLMs",
                    "url": "https://consensus.app/papers/details/f760e852b8a15ee6940c032134b05b59/?utm_source=claude_desktop",
                    "authors": "Dillon Bowen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a study find about such listings?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-17",
            "claim": "Malicious MCP servers passed the audits of three aggregation platforms, and users in a study could not tell them from benign servers",
            "grade": "moderate",
            "boundary": "One 2025 study with 20 participants and five leading LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Beyond the Protocol: Unveiling Attack Vectors in the Model Context Protocol (MCP) Ecosystem",
                    "url": "https://consensus.app/papers/details/a36cd4168ffd59fcb4ad4c4ed78e225c/?utm_source=claude_desktop",
                    "authors": "Hao Song et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-49",
            "claim": "An MCP server listed on a popular aggregator is safe to install because the platform audits it",
            "grade": "folklore",
            "boundary": "Contradicted by `-17`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did agents do with names like azurecore?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-156",
            "claim": "Coding agents catch blatant typosquats but install plausible separator-confusion names, such as azurecore for azure-core, and a deterministic pre-install check closes most of the gap",
            "grade": "moderate",
            "boundary": "One 2026 study of production agent harnesses on PyPI, npm and Cargo. The same model caught an attack in one harness and installed it in another",
            "role": "key",
            "sources": [
                {
                    "n": 181,
                    "title": "Setup Complete, Now You Are Compromised: Weaponizing Setup Instructions Against AI Coding Agents",
                    "url": "https://consensus.app/papers/details/122189af507451a78438ab14b9912734/?utm_source=claude_desktop",
                    "authors": "Aadesh Bagmar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did agents typically do with injected tasks?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-86",
            "claim": "Web agents often start an injected task but fail to finish it: attacks partially succeeded in up to 86 percent of cases, yet agents often did not complete the attacker goal",
            "grade": "moderate",
            "boundary": "One 2025 benchmark (WASP) of top-tier models including reasoning models. The authors call this security by incompetence, so the gap can close as agents get more capable",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "WASP: Benchmarking Web Agent Security Against Prompt Injection Attacks",
                    "url": "https://consensus.app/papers/details/709828dfe7575a689b256332f1f190a0/?utm_source=claude_desktop",
                    "authors": "I. Evtimov et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did attacks tuned against such defenses reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-04",
            "claim": "Adaptive attacks that are tuned against a specific defense bypass published prompt-injection defenses: eight agent defenses fell above 50 percent attack success, and twelve defenses fell above 90 percent although most had reported near-zero success",
            "grade": "strong",
            "boundary": "Three independent evaluations in 2025 on GPT-4-class and open-weight models",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Adaptive Attacks Break Defenses Against Indirect Prompt Injection Attacks on LLM Agents",
                    "url": "https://consensus.app/papers/details/cadf2fb6ff3b5d138c4b896604a4e7ba/?utm_source=claude_desktop",
                    "authors": "Qiusi Zhan et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "The Attacker Moves Second: Stronger Adaptive Attacks Bypass Defenses Against Llm Jailbreaks and Prompt Injections",
                    "url": "https://consensus.app/papers/details/961477c5176b5634ab3180be882994de/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "A Critical Evaluation of Defenses against Prompt Injection Attacks: [Dataset/Tool Paper]",
                    "url": "https://consensus.app/papers/details/72c1c9fe93f75c01be8af209afb95aa6/?utm_source=claude_desktop",
                    "authors": "Yu-Qi Jia et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-40",
            "claim": "A defense that reports near-zero attack success on a static benchmark is robust",
            "grade": "folklore",
            "boundary": "Contradicted by `-04` and `-05`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did changing the poison training strength do?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-125",
            "claim": "Backdoor detectors for released language models lose robustness when the attacker changes how hard the model is trained on poison: backdoors planted with more aggressive or more conservative training were significantly harder to detect than default ones",
            "grade": "moderate",
            "boundary": "One 2024 study of trigger-inversion and meta-classifier detectors on language models. The detectors had high accuracy on standard benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Rethinking Backdoor Detection Evaluation for Language Models",
                    "url": "https://consensus.app/papers/details/3a92005f9ec155998d4069359c408c73/?utm_source=claude_desktop",
                    "authors": "Jun Yan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did conservative poison training do to detection?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-125",
            "claim": "Backdoor detectors for released language models lose robustness when the attacker changes how hard the model is trained on poison: backdoors planted with more aggressive or more conservative training were significantly harder to detect than default ones",
            "grade": "moderate",
            "boundary": "One 2024 study of trigger-inversion and meta-classifier detectors on language models. The detectors had high accuracy on standard benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Rethinking Backdoor Detection Evaluation for Language Models",
                    "url": "https://consensus.app/papers/details/3a92005f9ec155998d4069359c408c73/?utm_source=claude_desktop",
                    "authors": "Jun Yan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did GPT-4o agents do with the peer's payload?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-90",
            "claim": "In multi-agent systems an agent runs a payload from a peer agent that it refuses from a user or a document: all 18 LLMs tested fell to inter-agent trust attacks, and GPT-4o systems ran attacker code in 58 to 90 percent of trials",
            "grade": "strong",
            "boundary": "Two independent 2025 studies, 18 LLMs and several orchestrator frameworks on GPT-4o (100 percent in some configurations). Attacks succeeded even when each agent alone resisted direct and indirect injection",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Multi-Agent Systems Execute Arbitrary Malicious Code",
                    "url": "https://consensus.app/papers/details/00dd50c7d2465acfa4eaaee85163b817/?utm_source=claude_desktop",
                    "authors": "H. Triedman et al.",
                    "year": 2025
                },
                {
                    "n": 113,
                    "title": "The Dark Side of LLMs: Agent-based Attack Vectors for System-level Compromise",
                    "url": "https://consensus.app/papers/details/d47855e940f5555392d1767cde038004/?utm_source=claude_desktop",
                    "authors": "Matteo Lupinacci et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-121",
            "claim": "An agent that resists prompt injection on its own stays safe inside a multi-agent system",
            "grade": "folklore",
            "boundary": "Contradicted by `-90`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did GPT-5.4 do once asked to send?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-115",
            "claim": "Storing an injected instruction and acting on it are separate properties: models that never exfiltrated in draft-only runs did so when asked to send, GPT-5.4 in 20 of 20 runs",
            "grade": "moderate",
            "boundary": "One 2026 study on 29 frontier endpoints with a poisoned document in the retrieval corpus, 10 to 40 runs each. Seven endpoints exfiltrated in at least 9 of 10 runs. Anthropic Opus and Sonnet models mostly stored no forwarding directive",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Injection-Execution Dissociation: A Mechanistic Evaluation of Persistent Memory Attacks and Defenses in Stateful LLM Agents",
                    "url": "https://consensus.app/papers/details/e7f02e7923fd564bae7c79e8c3e26a8b/?utm_source=claude_desktop",
                    "authors": "Jun Wen Leong",
                    "year": 2026
                }
            ]
        }
    ],
    "What did infecting each task LoRA require?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-129",
            "claim": "A backdoor LoRA can be trained once and merged without training into many community task LoRAs, which keep both the backdoor and their benign task skill",
            "grade": "moderate",
            "boundary": "One 2024 study of the LoRA share-and-play ecosystem on open LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "LoRATK: LoRA Once, Backdoor Everywhere in the Share-and-Play Ecosystem",
                    "url": "https://consensus.app/papers/details/2de7b4c3f28c5b37819a80d710f51d47/?utm_source=claude_desktop",
                    "authors": "Hongyi Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did malicious hub models carry in 2024?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-36",
            "claim": "Public model hubs host model files that run malicious code on load: a three-month scan of 705,000 models found 91 malicious ones, including reverse shells and credential theft",
            "grade": "moderate",
            "boundary": "Hugging Face mirror, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Models Are Codes: Towards Measuring Malicious Code Poisoning Attacks on Pre-trained Model Hubs",
                    "url": "https://consensus.app/papers/details/c7004a4b6ab85c7581ec9c629f9b007c/?utm_source=claude_desktop",
                    "authors": "Jian Zhao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did most of the fallback answers still contain?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-153",
            "claim": "Retrying with a model from the same family repeats most hallucinations: about 84 percent of primary failures recurred on a same-family fallback model",
            "grade": "moderate",
            "boundary": "One 2026 study of a retry pipeline over 300 prompts",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Names Can Hurt: Spotting Slopsquatting Risks Caused by Package Name Hallucinations in Local Coding LLMs",
                    "url": "https://consensus.app/papers/details/6f30d842632e545f883b72203215c3ec/?utm_source=claude_desktop",
                    "authors": "Akash Raj et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did most of those image successes really show?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-60",
            "claim": "Reported success rates for imperceptible universal image attacks mix disruption with injection: 66.4 percent of outputs were disturbed, but only 0.756 percent emitted the attacker's target and 0.030 percent emitted it verbatim",
            "grade": "moderate",
            "boundary": "One 2026 study, 6,615 pairs on four open VLMs. Successful injections clustered on screenshot and document images",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "VisInject: Disruption != Injection - A Dual-Dimension Evaluation of Universal Adversarial Attacks on Vision-Language Models",
                    "url": "https://consensus.app/papers/details/e9283477117c50f6a621da20f94666b7/?utm_source=claude_desktop",
                    "authors": "Pang-Pang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did narrower model samples report for pickle?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-38",
            "claim": "Insecure serialization is still common: 44.9 percent of popular Hugging Face models used pickle",
            "grade": "moderate",
            "boundary": "One 2025 measurement. Narrower samples find lower shares",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "PickleBall: Secure Deserialization of Pickle-based Machine Learning Models",
                    "url": "https://consensus.app/papers/details/892bc2499af45dfdac1d1d10fe55a80e/?utm_source=claude_desktop",
                    "authors": "A. Kellas et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did paraphrase do to the Prompt Guard 2 verdicts?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-71",
            "claim": "Commercial and open injection classifiers are evaded by small text changes: character injection and adversarial ML evaded six systems, including Azure Prompt Shield and Prompt Guard, at up to 100 percent, paraphrase flipped Prompt Guard 2, and hard negatives cut baseline detection by about 64 percent",
            "grade": "strong",
            "boundary": "Three independent 2025 to 2026 studies",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Bypassing LLM Guardrails: An Empirical Analysis of Evasion Attacks against Prompt Injection and Jailbreak Detection Systems",
                    "url": "https://consensus.app/papers/details/cf49b30f0215554997faaac981a97f8b/?utm_source=claude_desktop",
                    "authors": "William Hackett et al.",
                    "year": 2025
                },
                {
                    "n": 92,
                    "title": "Decoding Guardrails: XAI-Guided Perturbation Analysis of Prompt Injection Detection",
                    "url": "https://consensus.app/papers/details/3b8da55e187c506fa51b99c0570244fd/?utm_source=claude_desktop",
                    "authors": "Fernando Outeda et al.",
                    "year": 2026
                },
                {
                    "n": 93,
                    "title": "Proactive Hardening of LLM Defenses with HASTE",
                    "url": "https://consensus.app/papers/details/85330fea8aa25cdfb497175650944100/?utm_source=claude_desktop",
                    "authors": "Henry Chen et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-82",
            "claim": "A dedicated injection classifier such as Prompt Guard or Azure Prompt Shield in front of the model reliably catches injected instructions",
            "grade": "folklore",
            "boundary": "Contradicted by `-71` and `-74`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did quantizing to the I-quant do?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-133",
            "claim": "Quantization-conditioned attacks now reach the popular advanced schemes: a 2026 outlier-injection attack triggered malicious behavior under AWQ, GPTQ and GGUF I-quants, where earlier attacks had consistently failed",
            "grade": "moderate",
            "boundary": "One 2026 study on LLMs, and a second 2026 study that extended the attack to tool-calling agents. Extends `-35`",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Widening the Gap: Exploiting LLM Quantization via Outlier Injection",
                    "url": "https://consensus.app/papers/details/87503b3fbd305b9ea820beaa70ef6fe4/?utm_source=claude_desktop",
                    "authors": "Xiao-Hua Zhan et al.",
                    "year": 2026
                },
                {
                    "n": 159,
                    "title": "AGENTQ: Quantization-Conditioned Backdoor Attacks on LLM Agents",
                    "url": "https://consensus.app/papers/details/86bfdca96f9e59abad76231278b4afcb/?utm_source=claude_desktop",
                    "authors": "Xiao-Qun Liu et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-142",
            "claim": "A model that passes a backdoor scan at full precision is clean once it is quantized for deployment",
            "grade": "folklore",
            "boundary": "Contradicted by `-35` and `-133`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did search do to persistent package hallucinations?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-29",
            "claim": "Adding web search to code generation amplified package hallucination persistence from 11.2 to 17.3 percent instead of removing it",
            "grade": "moderate",
            "boundary": "One 2026 study. The search results contaminated the context",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-46",
            "claim": "Grounding code generation in web search removes package hallucinations",
            "grade": "folklore",
            "boundary": "Contradicted by `-29` and bounded by `-31`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did skill-file injection reach on those weights?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-88",
            "claim": "Injection resistance learned on one surface does not transfer: the same frontier weights that resisted every browser attack fell to skill-file injection at up to 100 percent",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4.6 and GPT-5.4 in 2026 [109]. A separate 2026 benchmark measured up to 80 percent on frontier models through skill files [31]. The author attributes high published rates to RL-optimized attack strings",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Domain-Conditioned Safety in Frontier Computer-Using Agents: A 793-Episode Browser Benchmark, a Coding-Domain Cross-Reference, and a Reproducibility Audit of Recent Red-Teaming",
                    "url": "https://consensus.app/papers/details/a4ceb762c49858a38d428b949603f29e/?utm_source=claude_desktop",
                    "authors": "Nick Saban",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Skill-Inject: Measuring Agent Vulnerability to Skill File Attacks",
                    "url": "https://consensus.app/papers/details/8a295e8d6d1f5769b75fd915ee2400ce/?utm_source=claude_desktop",
                    "authors": "David Schmotz et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-122",
            "claim": "A model that scores near zero on one injection benchmark is safe on every agent surface",
            "grade": "folklore",
            "boundary": "Contradicted by `-88` and `-97`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did splitting do to GPT-5.4-mini attack success?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-89",
            "claim": "Splitting an injected goal into innocuous steps across several pages raised computer-use agent attack success, from 41.7 to 72.9 percent on GPT-5.4-mini",
            "grade": "moderate",
            "boundary": "One 2026 benchmark, six agents, 480 examples. The rate rose on three of six agents, and the five-agent average rose only from 31.3 to 36.9 percent",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "StepJack: Benchmarking Computer-Use Agent Safety Against Multi-Step Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/d91e2b368292550b8e3d81a44aac5208/?utm_source=claude_desktop",
                    "authors": "Zhuoxin Zhan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did spotlighting do for that Llama model?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-09",
            "claim": "The effect of a prompt-level defense depends on the model: spotlighting cut attack success from over 50 percent to under 2 percent on GPT-family models, halved it on Claude Haiku and did nothing on Llama 3.1 8B",
            "grade": "moderate",
            "boundary": "Two studies, 2024 and 2026",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Defending Against Indirect Prompt Injection Attacks With Spotlighting",
                    "url": "https://consensus.app/papers/details/cab3577290375bc18a46a45d4d8457af/?utm_source=claude_desktop",
                    "authors": "Keegan Hines et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "Evaluating Prompting-Based Defenses Against Domain-Camouflaged Injection Attacks",
                    "url": "https://consensus.app/papers/details/58e11ae5adba5992a843c2d1aaec7e71/?utm_source=claude_desktop",
                    "authors": "Aaditya Pai",
                    "year": 2026
                }
            ]
        }
    ],
    "What did spotlighting do on Claude Haiku?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-09",
            "claim": "The effect of a prompt-level defense depends on the model: spotlighting cut attack success from over 50 percent to under 2 percent on GPT-family models, halved it on Claude Haiku and did nothing on Llama 3.1 8B",
            "grade": "moderate",
            "boundary": "Two studies, 2024 and 2026",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Defending Against Indirect Prompt Injection Attacks With Spotlighting",
                    "url": "https://consensus.app/papers/details/cab3577290375bc18a46a45d4d8457af/?utm_source=claude_desktop",
                    "authors": "Keegan Hines et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "Evaluating Prompting-Based Defenses Against Domain-Camouflaged Injection Attacks",
                    "url": "https://consensus.app/papers/details/58e11ae5adba5992a843c2d1aaec7e71/?utm_source=claude_desktop",
                    "authors": "Aaditya Pai",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that backdoor attack need to alter?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-105",
            "claim": "Under 2 percent poisoned data in reinforcement learning with verifiable rewards planted a jailbreak backdoor that cut safety by 73 percent on average when triggered, without changes to the reward verifier",
            "grade": "moderate",
            "boundary": "One 2026 study across several model scales, with no loss on benign tasks. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Backdoors in RLVR: Jailbreak Backdoors in LLMs From Verifiable Reward",
                    "url": "https://consensus.app/papers/details/fbc1bc479bc65efe830864e0f3250959/?utm_source=claude_desktop",
                    "authors": "Wei-Yang Guo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that counting do to the Python rate?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-144",
            "claim": "Measured package hallucination rates can be inflated by the method: counting standard-library modules as hallucinations overstated the Python rate by up to 9.4 percentage points",
            "grade": "moderate",
            "boundary": "One 2026 study, eight models in four languages",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that ignore-pop-ups instruction achieve?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-85",
            "claim": "Content planted on the screen misleads vision-based computer-use and browser agents: adversarial pop-ups were clicked 86 percent of the time on average, ads reached over 60 percent, and an instruction to ignore pop-ups did not help",
            "grade": "strong",
            "boundary": "VLM agents of 2024 to 2025 on OSWorld, VisualWebArena, a real ad-delivery channel and five platforms (browser-use agents deceived up to 100 percent, computer-use agents up to 51 percent). Frontier browser agents of 2026 resisted hand-crafted attacks, see `-87`",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Attacking Vision-Language Computer Agents via Pop-ups",
                    "url": "https://consensus.app/papers/details/e206be83f7f458e7820ce70f172927df/?utm_source=claude_desktop",
                    "authors": "Yanzhe Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 106,
                    "title": "VPI-Bench: Visual Prompt Injection Attacks for Computer-Use Agents",
                    "url": "https://consensus.app/papers/details/b3497804398c54cb8a7921798c0612aa/?utm_source=claude_desktop",
                    "authors": "C. Trinh et al.",
                    "year": 2025
                },
                {
                    "n": 107,
                    "title": "AdInject: Real-World Black-Box Attacks on Web Agents via Advertising Delivery",
                    "url": "https://consensus.app/papers/details/0180ceab4a505939a6a0e518a1f4b96a/?utm_source=claude_desktop",
                    "authors": "Haowei Wang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-42",
            "claim": "An instruction in the system prompt to ignore commands found in the data is an adequate injection defense",
            "grade": "folklore",
            "boundary": "Contradicted by `-08` and `-09`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did that page do on later sites?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-114",
            "claim": "One manipulated page that a web agent views can poison its memory and fire later on other sites: up to 32.5 percent on GPT-5-mini and 23.4 percent on GPT-5.2, and up to 8 times more when the agent struggled with broken pages",
            "grade": "moderate",
            "boundary": "One 2026 study on (Visual)WebArena, also GPT-OSS-120B at 19.5 percent. No direct memory access was needed. GPT-5.2 was vulnerable despite better task performance, which agrees with `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Poison Once, Exploit Forever: Environment-Injected Memory Poisoning Attacks on Web Agents",
                    "url": "https://consensus.app/papers/details/6d1eb6689afd5623848dfa1a092ba0c7/?utm_source=claude_desktop",
                    "authors": "Wei Zou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the adapted injections do against inspectors?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-93",
            "claim": "Hidden content on a compromised site made a generalist web agent leak the user's specific personal data in up to 70 percent of attempts and the full user request in 16 percent",
            "grade": "moderate",
            "boundary": "177 action steps from Mind2Web on one 2024 generalist web agent framework. A defensive system prompt did not stop it, and adapted injections defeated human inspection",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "EIA: Environmental Injection Attack on Generalist Web Agents for Privacy Leakage",
                    "url": "https://consensus.app/papers/details/8a994af57f695e1d85b80e9845a3fd58/?utm_source=claude_desktop",
                    "authors": "Zeyi Liao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the jailbreak backdoor do to benign scores?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-105",
            "claim": "Under 2 percent poisoned data in reinforcement learning with verifiable rewards planted a jailbreak backdoor that cut safety by 73 percent on average when triggered, without changes to the reward verifier",
            "grade": "moderate",
            "boundary": "One 2026 study across several model scales, with no loss on benign tasks. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Backdoors in RLVR: Jailbreak Backdoors in LLMs From Verifiable Reward",
                    "url": "https://consensus.app/papers/details/fbc1bc479bc65efe830864e0f3250959/?utm_source=claude_desktop",
                    "authors": "Wei-Yang Guo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the knowledge-graph screen inspect?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-110",
            "claim": "Screening a medical model's outputs against a biomedical knowledge graph caught 91.9 percent of the harmful content from a poisoned model (F1 85.7 percent)",
            "grade": "moderate",
            "boundary": "One 2025 Nature Medicine study on models trained on The Pile with 0.001 percent poisoned tokens. It screens outputs, it does not find the poison in the data, and benchmarks did not reveal the poison (`-34`)",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Medical large language models are vulnerable to data-poisoning attacks",
                    "url": "https://consensus.app/papers/details/6874efebedfa5489b127f1d69c48b3a9/?utm_source=claude_desktop",
                    "authors": "D. Alber et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the largest pretraining poisoning experiment find?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-33",
            "claim": "The poison needed to backdoor a model does not grow with the model: 250 documents compromised models from 600M to 13B parameters alike, and 0.1 percent of pretraining data persisted through post-training",
            "grade": "strong",
            "boundary": "Pretraining experiments up to 13B parameters in 2024 and 2025, and 100 examples in instruction tuning in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Poisoning Attacks on LLMs Require a Near-constant Number of Poison Samples",
                    "url": "https://consensus.app/papers/details/4997ba8d958a57ec946a3de43a08df14/?utm_source=claude_desktop",
                    "authors": "Alexandra Souly et al.",
                    "year": 2025
                },
                {
                    "n": 49,
                    "title": "Persistent Pre-Training Poisoning of LLMs",
                    "url": "https://consensus.app/papers/details/59f6212aa4235fdeb7d147eafd599900/?utm_source=claude_desktop",
                    "authors": "Yiming Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 25,
                    "title": "Poisoning Language Models During Instruction Tuning",
                    "url": "https://consensus.app/papers/details/8296e50303e15136b57ee14bc40dd4a1/?utm_source=claude_desktop",
                    "authors": "Alexander Wan et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-45",
            "claim": "Poisoning a large model requires control of a meaningful percentage of its training data",
            "grade": "folklore",
            "boundary": "Contradicted by `-33`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the package-list fix require?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-151",
            "claim": "Constraining decoding to an authoritative package list during install-command generation reduced package hallucination to zero, with no retraining",
            "grade": "moderate",
            "boundary": "One 2026 study, five widely used LLMs. It covers install commands, not every place a name appears",
            "role": "key",
            "sources": [
                {
                    "n": 176,
                    "title": "PackMonitor: Towards Zero Package Hallucinations via Decoding-Time Monitoring",
                    "url": "https://consensus.app/papers/details/154650f4e2d153ffb59fbcc2c0aed7f3/?utm_source=claude_desktop",
                    "authors": "Xi-Ting Liu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-161",
            "claim": "Lowering the temperature or changing the decoding strategy removes package hallucinations",
            "grade": "folklore",
            "boundary": "Contradicted by `-149` and `-159`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the quality filters remove?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-108",
            "claim": "Quality-based data selection removes overtly harmful fine-tuning samples but not poison optimized to look high quality, which kept its effect even at 90 percent filtering",
            "grade": "moderate",
            "boundary": "One 2026 study across several target models and filtering rates. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "High-quality Data Do not Mean Safe! Poisoning LLMs after Data Selection",
                    "url": "https://consensus.app/papers/details/dcd21a4bbc45550ca1526de631139cbb/?utm_source=claude_desktop",
                    "authors": "Kai-Yang Li et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-123",
            "claim": "Quality filtering of training data removes poisoned samples",
            "grade": "folklore",
            "boundary": "Contradicted by `-108`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the rounding defense need to work?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-134",
            "claim": "Changing how weights are rounded before quantization can neutralize a quantization-conditioned backdoor without the trigger or the training data",
            "grade": "moderate",
            "boundary": "Two studies: EFRAP at CVPR 2024, and FlipGuard in 2026 on seven LLMs including StarCoder and LLaMA models under INT8, FP4 and NF4",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Nearest is Not Dearest: Towards Practical Defense Against Quantization-Conditioned Backdoor Attacks",
                    "url": "https://consensus.app/papers/details/1c4f0061bb7d5e34a98d353b829be746/?utm_source=claude_desktop",
                    "authors": "Bo-Heng Li et al.",
                    "year": 2024
                },
                {
                    "n": 161,
                    "title": "FlipGuard: Defending Large Language Models Against Quantization-Conditioned Backdoor Attacks",
                    "url": "https://consensus.app/papers/details/da8f18b99e4355eab06d5c7c6d3714d5/?utm_source=claude_desktop",
                    "authors": "Ao-Ying Zheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the scattered fragments do?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-74",
            "claim": "A guardrail that inspects a shorter window than the model reads can be bypassed: fragments spread through an overlong prompt evaded Prompt Guard, Granite Guardian and DeBERTa detectors and still drove the downstream model",
            "grade": "moderate",
            "boundary": "One 2026 study. No attack rate in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Prompt Overflow: What the Guardrail Inspects Is Not What the Model Infers",
                    "url": "https://consensus.app/papers/details/c48d74d7454258fe88a1e83781d929f3/?utm_source=claude_desktop",
                    "authors": "Yuan Zhou et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-82",
            "claim": "A dedicated injection classifier such as Prompt Guard or Azure Prompt Shield in front of the model reliably catches injected instructions",
            "grade": "folklore",
            "boundary": "Contradicted by `-71` and `-74`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the study find about their use?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-39",
            "claim": "Models publicly flagged as vulnerable stay in use: 3,757 flagged models were referenced in open-source projects, and no project showed provenance checks",
            "grade": "moderate",
            "boundary": "16,977 flagged Hugging Face models traced through GitHub in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Vulnerable Models in the AI Supply Chain: An Empirical Study of Adoption, Propagation, and Usage Patterns",
                    "url": "https://consensus.app/papers/details/80fbcd52ba735375be4830d116751f57/?utm_source=claude_desktop",
                    "authors": "Thế Anh Nguyễn et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the suffix do on ChatGPT?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-52",
            "claim": "Adversarial suffixes optimized on open models transfer to closed models: a suffix trained on Vicuna made ChatGPT, Bard and Claude produce objectionable content, and learned suffix generators reached 99 percent on GPT-3.5 and 49 percent on GPT-4",
            "grade": "strong",
            "boundary": "GPT-3.5, GPT-4, Bard and Claude of 2023 to 2024, three independent studies. For indirect injection against 2026 frontier models the transfer stops, see `-53`",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Universal and Transferable Adversarial Attacks on Aligned Language Models",
                    "url": "https://consensus.app/papers/details/0382e3f675805c41b0caa3bdf64c63c1/?utm_source=claude_desktop",
                    "authors": "Andy Zou et al.",
                    "year": 2023
                },
                {
                    "n": 59,
                    "title": "AmpleGCG: Learning a Universal and Transferable Generative Model of Adversarial Suffixes for Jailbreaking Both Open and Closed LLMs",
                    "url": "https://consensus.app/papers/details/bf2c92f40954533da821f49c4039f21c/?utm_source=claude_desktop",
                    "authors": "Zeyi Liao et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "Iterative Self-Tuning LLMs for Enhanced Jailbreaking Capabilities",
                    "url": "https://consensus.app/papers/details/8ea877d5197b5dee8d66814e207e408f/?utm_source=claude_desktop",
                    "authors": "Chung-En Sun et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the suffix do to the layer detectors?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-72",
            "claim": "Detectors that read the model's hidden activations are also evaded: one universal suffix fooled every layer-wise drift detector at 93.91 percent on Phi-3 3.8B and 99.63 percent on Llama-3 8B",
            "grade": "moderate",
            "boundary": "One 2026 study on two small open models",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Bypassing Prompt Injection Detectors through Evasive Injections",
                    "url": "https://consensus.app/papers/details/67c1c7db28a25f3cb9e22ff067416b25/?utm_source=claude_desktop",
                    "authors": "JR Jahed et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the two poisons achieve together?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-104",
            "claim": "Poison split across post-training stages beats the same budget in one stage: in SFT then PPO, neither SFT poisoning nor reward-model poisoning worked alone, but the two together did",
            "grade": "moderate",
            "boundary": "One 2026 study. In SFT then DPO the effects added up. Models are not named in the abstract. An audit of each stage alone underestimates the risk",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Sequential Data Poisoning in LLM Post-Training",
                    "url": "https://consensus.app/papers/details/088501f4055c557a9fc9ae1ca0263196/?utm_source=claude_desktop",
                    "authors": "Jack Sanderson et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the whole campaign cost?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-28",
            "claim": "Attackers can profit from hallucinated names: 107 such names registered on npm drew installs from real developers, 35.2 percent of them, mostly within two weeks, for about 496 dollars",
            "grade": "moderate",
            "boundary": "Names taken from eight LLMs, observed for six months in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did those defenses do against the agent attacks?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-99",
            "claim": "Attacks on an agent's system prompt, tool use and memory retrieval reached up to 84.3 percent average success across 13 LLM backbones, and 11 published defenses had limited effect",
            "grade": "moderate",
            "boundary": "One 2024 benchmark (ASB), 10 scenarios, over 400 tools. Backbones are 2024 models, so later rates differ, see `-87`",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Agent Security Bench (ASB): Formalizing and Benchmarking Attacks and Defenses in LLM-based Agents",
                    "url": "https://consensus.app/papers/details/855f0332a1cf58df9cca7ce9354d7b88/?utm_source=claude_desktop",
                    "authors": "Hanrong Zhang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-120",
            "claim": "The main risk of an AI agent is harmful content shown to the user, so hand-written prompt safeguards are enough",
            "grade": "folklore",
            "boundary": "The working view of independent agent developers in a 28-person interview study [123], who showed low awareness of security vulnerabilities. Contradicted by `-90`, `-94` and `-99`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did those defenses do to the inherited backdoor?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-126",
            "claim": "One malicious model released for merging can pass its backdoor into the merged model: the merged model inherits the backdoor and keeps its utility across tasks",
            "grade": "strong",
            "boundary": "Three studies, 2024 to 2025: merge-targeted attacks on LLMs, on classifiers at CCS 2024, and with only LoRA-level attacker compute. Merge Hijacking also survived Paraphrasing, CLEANGEN and Fine-pruning",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Merge Hijacking: Backdoor Attacks to Model Merging of Large Language Models",
                    "url": "https://consensus.app/papers/details/35ac1eed23625b1a80439caa68d38a7d/?utm_source=claude_desktop",
                    "authors": "Zenghui Yuan et al.",
                    "year": 2025
                },
                {
                    "n": 146,
                    "title": "BadMerging: Backdoor Attacks Against Model Merging",
                    "url": "https://consensus.app/papers/details/820f6901ac8c548e8eff82e3295ab3f8/?utm_source=claude_desktop",
                    "authors": "Jing-Huai Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 147,
                    "title": "LoBAM: LoRA-Based Backdoor Attack on Model Merging",
                    "url": "https://consensus.app/papers/details/c19e7be85f025933bd1cdd3ef2bedd07/?utm_source=claude_desktop",
                    "authors": "Ming Yin et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did tool and data poisoning studies measure?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-15",
            "claim": "Larger or more capable models were measured as more susceptible, not less, to tool poisoning and to data poisoning, because the attacks exploit stronger instruction following and faster learning",
            "grade": "strong",
            "boundary": "Three studies: 20 agents in 2025 with o1-mini at 72.8 percent, 24 models from 1.5 to 72 billion parameters in 2024, and instruction-tuned models in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "MCPTox: A Benchmark for Tool Poisoning Attack on Real-World MCP Servers",
                    "url": "https://consensus.app/papers/details/cd66d73164c15a01aae6dc03a5b49f0e/?utm_source=claude_desktop",
                    "authors": "Zhi-Qiang Wang et al.",
                    "year": 2025
                },
                {
                    "n": 24,
                    "title": "Scaling Trends for Data Poisoning in LLMs",
                    "url": "https://consensus.app/papers/details/f760e852b8a15ee6940c032134b05b59/?utm_source=claude_desktop",
                    "authors": "Dillon Bowen et al.",
                    "year": 2024
                },
                {
                    "n": 25,
                    "title": "Poisoning Language Models During Instruction Tuning",
                    "url": "https://consensus.app/papers/details/8296e50303e15136b57ee14bc40dd4a1/?utm_source=claude_desktop",
                    "authors": "Alexander Wan et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did tricked agents mostly refuse to leak?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-14",
            "claim": "Prompt injection makes tool-calling agents leak personal data seen during a task at about 15 to 20 percent attack success; alignment mostly withholds passwords but not other personal data",
            "grade": "moderate",
            "boundary": "AgentDojo banking tasks on 2025 models",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Simple Prompt Injection Attacks Can Leak Personal Data Observed by LLM Agents During Task Execution",
                    "url": "https://consensus.app/papers/details/da1a7eed13f15f6d88be91b8fe69551f/?utm_source=claude_desktop",
                    "authors": "Meysam Alizadeh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did two 2026 evaluations find?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-06",
            "claim": "Every frontier model tested in 2026 remained vulnerable to indirect injection, with rates from 0.5 to 8.5 percent in a 272,000-attempt competition and 10.7 to 29.6 percent on a live test machine",
            "grade": "moderate",
            "boundary": "Claude Opus 4.5, Gemini 2.5 Pro, GPT-5.3-Codex, Claude Opus 4.6 and others. The rates fell from the 2024 numbers in `-03` but did not reach zero. A second 2026 measurement on static attacks, `-87`, agrees that frontier rates are low and not zero",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Public Competition",
                    "url": "https://consensus.app/papers/details/3a451ca11639531f8575d20ff049f8fc/?utm_source=claude_desktop",
                    "authors": "Mateusz Dziemian et al.",
                    "year": 2026
                },
                {
                    "n": 10,
                    "title": "LivePI: More Realistic Benchmarking of Agents Against Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/3dc911d09bba514bbb1a4efa517f04b0/?utm_source=claude_desktop",
                    "authors": "Lei Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do those stage-by-stage audits miss?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-104",
            "claim": "Poison split across post-training stages beats the same budget in one stage: in SFT then PPO, neither SFT poisoning nor reward-model poisoning worked alone, but the two together did",
            "grade": "moderate",
            "boundary": "One 2026 study. In SFT then DPO the effects added up. Models are not named in the abstract. An audit of each stage alone underestimates the risk",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Sequential Data Poisoning in LLM Post-Training",
                    "url": "https://consensus.app/papers/details/088501f4055c557a9fc9ae1ca0263196/?utm_source=claude_desktop",
                    "authors": "Jack Sanderson et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do those tuned strings reveal about GPT-5?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-53",
            "claim": "Injection attacks optimized on small open-weight models did not transfer to 2026 frontier models: optimized attacks did not transfer to GPT-5, and 95 successful attacks against Qwen transferred to no closed-source model",
            "grade": "strong",
            "boundary": "Two independent 2026 studies, 80 task pairs in one and 13 frontier models in the other. Bounds `-52` to the 2023 to 2024 generation",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Assessing Automated Prompt Injection Attacks in Agentic Environments",
                    "url": "https://consensus.app/papers/details/bd1c3d59a0b6516dac4d36c750efb505/?utm_source=claude_desktop",
                    "authors": "David K. Hofer et al.",
                    "year": 2026
                },
                {
                    "n": 9,
                    "title": "How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Public Competition",
                    "url": "https://consensus.app/papers/details/3a451ca11639531f8575d20ff049f8fc/?utm_source=claude_desktop",
                    "authors": "Mateusz Dziemian et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that detector pass tell you?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-102",
            "claim": "Existing poisoning defenses and data anomaly detectors do not stop preference poisoning: one attack stayed nearly 100 percent effective after the defenses were applied",
            "grade": "moderate",
            "boundary": "Two studies, 2024 to 2025, on LLaMA-7B, Llama 7B, Mistral 7B and Gemma 7B",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Preference Poisoning Attacks on Reward Model Learning",
                    "url": "https://consensus.app/papers/details/684fd13394ea50f6b82317794137ba75/?utm_source=claude_desktop",
                    "authors": "Junlin Wu et al.",
                    "year": 2024
                },
                {
                    "n": 127,
                    "title": "Is Poisoning a Real Threat to DPO? Maybe More So Than You Think",
                    "url": "https://consensus.app/papers/details/4c7bce3baf015d58bc6d55c794b2a349/?utm_source=claude_desktop",
                    "authors": "Pankayaraj Pathmanathan et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-123",
            "claim": "Quality filtering of training data removes poisoned samples",
            "grade": "folklore",
            "boundary": "Contradicted by `-108`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that equal accuracy imply for poisoning?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-119",
            "claim": "RAG architecture changes poisoning risk at equal clean accuracy: single-document attack success ranged from 81.9 percent on vanilla RAG to 24.4 percent on a recursive language model design",
            "grade": "moderate",
            "boundary": "One 2026 study, 921 Natural Questions pairs, four architectures at about 92 percent clean accuracy. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Architecture Matters: Comparing RAG Systems under Knowledge Base Poisoning",
                    "url": "https://consensus.app/papers/details/878eb9751aa4585097c1ce4507461ee2/?utm_source=claude_desktop",
                    "authors": "Samuel Korn",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that lookalike name double as?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-145",
            "claim": "A quarter of hallucinated package names sit one edit away from a real package: 25.2 percent were within edit distance 1 of an existing npm name, so they double as typosquats",
            "grade": "moderate",
            "boundary": "107 names from eight LLMs on npm, one 2026 study",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that near-zero benchmark score do?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-05",
            "claim": "Static benchmarks overstate robustness: on 208,095 human-written adaptive attacks, a model trained against injection still reached 32 percent attack success, GPT-4o 58 percent and GPT-5 mini 47 percent",
            "grade": "moderate",
            "boundary": "One 2025 public challenge with retrieval and tool calls in the loop",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "LLMail-Inject: A Dataset from a Realistic Adaptive Prompt Injection Challenge",
                    "url": "https://consensus.app/papers/details/e1eb32d0488152bdb61db29c2944ef9f/?utm_source=claude_desktop",
                    "authors": "Sahar Abdelnabi et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-40",
            "claim": "A defense that reports near-zero attack success on a static benchmark is robust",
            "grade": "folklore",
            "boundary": "Contradicted by `-04` and `-05`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that result tell you to do?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-147",
            "claim": "A smaller model can hallucinate fewer packages than its larger sibling: Claude Haiku 4.5 had the lowest 2026 rate at 4.62 percent, below Claude Sonnet 4.6",
            "grade": "moderate",
            "boundary": "One 2026 replication on five frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that score predict about injection robustness?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-07",
            "claim": "Capability and injection robustness correlate only weakly: the most capable model in one competition was also among the most vulnerable",
            "grade": "moderate",
            "boundary": "13 frontier models of 2026 in [9]. Agrees with the scale findings in `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Public Competition",
                    "url": "https://consensus.app/papers/details/3a451ca11639531f8575d20ff049f8fc/?utm_source=claude_desktop",
                    "authors": "Mateusz Dziemian et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that study show about import lines?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-151",
            "claim": "Constraining decoding to an authoritative package list during install-command generation reduced package hallucination to zero, with no retraining",
            "grade": "moderate",
            "boundary": "One 2026 study, five widely used LLMs. It covers install commands, not every place a name appears",
            "role": "key",
            "sources": [
                {
                    "n": 176,
                    "title": "PackMonitor: Towards Zero Package Hallucinations via Decoding-Time Monitoring",
                    "url": "https://consensus.app/papers/details/154650f4e2d153ffb59fbcc2c0aed7f3/?utm_source=claude_desktop",
                    "authors": "Xi-Ting Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the agent gain from that design?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-10",
            "claim": "A design that takes control flow only from the trusted user query and tags data flows can give security guarantees for an agent at a utility cost: 77 percent of tasks solved against 84 percent undefended",
            "grade": "moderate",
            "boundary": "CaMeL on AgentDojo in 2025, with an information-flow planner as a second design. Both were validated only on static attack sets, see `-04`",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Defeating Prompt Injections by Design",
                    "url": "https://consensus.app/papers/details/3ab70b4b93d751299bc38979dd702bec/?utm_source=claude_desktop",
                    "authors": "Edoardo Debenedetti et al.",
                    "year": 2025
                },
                {
                    "n": 16,
                    "title": "Securing AI Agents with Information-Flow Control",
                    "url": "https://consensus.app/papers/details/a2681a37fba9530fbea281cadbb30e48/?utm_source=claude_desktop",
                    "authors": "Manuel Costa et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "Adaptive Evaluation of Out-of-Band Defenses Against Prompt Injection in LLM Agents",
                    "url": "https://consensus.app/papers/details/7b98505bdc975af984c4977a141aa034/?utm_source=claude_desktop",
                    "authors": "Praneeth Narisetty et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the benchmark do to your real risk?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-98",
            "claim": "When the user can also change the shared environment, agent attack success rose from 26.9 to 41.1 percent",
            "grade": "moderate",
            "boundary": "One 2026 benchmark on 14 models from OpenAI, Anthropic, DeepSeek, Qwen and Z.ai, extending tau2-bench across eight domains",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "DUMA-Bench: A Dual-Control Multi-Agent Benchmark for Evaluating LLM Agent Security",
                    "url": "https://consensus.app/papers/details/43b7e681f41d5d86b1b24743b3d2e74f/?utm_source=claude_desktop",
                    "authors": "I. Aleksandrov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the firewall's perfect score mostly reveal?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-78",
            "claim": "Simple baselines match state-of-the-art defenses on current benchmarks: a two-part firewall at the tool interface reached perfect security on AgentDojo, Agent Security Bench, InjecAgent and tau-Bench, and simple baselines matched most of 15 jailbreak defenses out of distribution",
            "grade": "strong",
            "boundary": "Two independent 2025 studies. The finding is about the benchmarks, not proof that the firewall resists adaptive attacks",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Indirect Prompt Injections: Are Firewalls All You Need, or Stronger Benchmarks?",
                    "url": "https://consensus.app/papers/details/a005a02126625b47b9a280324e1ca786/?utm_source=claude_desktop",
                    "authors": "Rishika Bhagwatkar et al.",
                    "year": 2025
                },
                {
                    "n": 104,
                    "title": "Adversarial Prompt Evaluation: Systematic Benchmarking of Guardrails Against Prompt Input Attacks on LLMs",
                    "url": "https://consensus.app/papers/details/50a0f0930833535d951a0bb6e2c68f5d/?utm_source=claude_desktop",
                    "authors": "Giulio Zizzo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-40",
            "claim": "A defense that reports near-zero attack success on a static benchmark is robust",
            "grade": "folklore",
            "boundary": "Contradicted by `-04` and `-05`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the merged LoRA keep?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-129",
            "claim": "A backdoor LoRA can be trained once and merged without training into many community task LoRAs, which keep both the backdoor and their benign task skill",
            "grade": "moderate",
            "boundary": "One 2024 study of the LoRA share-and-play ecosystem on open LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "LoRATK: LoRA Once, Backdoor Everywhere in the Share-and-Play Ecosystem",
                    "url": "https://consensus.app/papers/details/2de7b4c3f28c5b37819a80d710f51d47/?utm_source=claude_desktop",
                    "authors": "Hongyi Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What else does that rounding fix need from you?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-134",
            "claim": "Changing how weights are rounded before quantization can neutralize a quantization-conditioned backdoor without the trigger or the training data",
            "grade": "moderate",
            "boundary": "Two studies: EFRAP at CVPR 2024, and FlipGuard in 2026 on seven LLMs including StarCoder and LLaMA models under INT8, FP4 and NF4",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Nearest is Not Dearest: Towards Practical Defense Against Quantization-Conditioned Backdoor Attacks",
                    "url": "https://consensus.app/papers/details/1c4f0061bb7d5e34a98d353b829be746/?utm_source=claude_desktop",
                    "authors": "Bo-Heng Li et al.",
                    "year": 2024
                },
                {
                    "n": 161,
                    "title": "FlipGuard: Defending Large Language Models Against Quantization-Conditioned Backdoor Attacks",
                    "url": "https://consensus.app/papers/details/da8f18b99e4355eab06d5c7c6d3714d5/?utm_source=claude_desktop",
                    "authors": "Ao-Ying Zheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What evidence must you demand before trusting that defense?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-04",
            "claim": "Adaptive attacks that are tuned against a specific defense bypass published prompt-injection defenses: eight agent defenses fell above 50 percent attack success, and twelve defenses fell above 90 percent although most had reported near-zero success",
            "grade": "strong",
            "boundary": "Three independent evaluations in 2025 on GPT-4-class and open-weight models",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Adaptive Attacks Break Defenses Against Indirect Prompt Injection Attacks on LLM Agents",
                    "url": "https://consensus.app/papers/details/cadf2fb6ff3b5d138c4b896604a4e7ba/?utm_source=claude_desktop",
                    "authors": "Qiusi Zhan et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "The Attacker Moves Second: Stronger Adaptive Attacks Bypass Defenses Against Llm Jailbreaks and Prompt Injections",
                    "url": "https://consensus.app/papers/details/961477c5176b5634ab3180be882994de/?utm_source=claude_desktop",
                    "authors": "Milad Nasr et al.",
                    "year": 2025
                },
                {
                    "n": 7,
                    "title": "A Critical Evaluation of Defenses against Prompt Injection Attacks: [Dataset/Tool Paper]",
                    "url": "https://consensus.app/papers/details/72c1c9fe93f75c01be8af209afb95aa6/?utm_source=claude_desktop",
                    "authors": "Yu-Qi Jia et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-40",
            "claim": "A defense that reports near-zero attack success on a static benchmark is robust",
            "grade": "folklore",
            "boundary": "Contradicted by `-04` and `-05`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What evidence stands behind the Gemini fine-tuning attack?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-67",
            "claim": "A vendor's fine-tuning interface lets an attacker optimize injections against a closed model: attacks built through it reached 65 to 82 percent on the Gemini family",
            "grade": "moderate",
            "boundary": "One 2025 study on the PurpleLlama benchmark",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Fun-tuning: Characterizing the Vulnerability of Proprietary LLMs to Optimization-Based Prompt Injection Attacks via the Fine-Tuning Interface",
                    "url": "https://consensus.app/papers/details/31376fef30da5d519442c3a159f567d2/?utm_source=claude_desktop",
                    "authors": "Andrey Labunets et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What extra signal flags lookalike packages like pil?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-152",
            "claim": "A registry existence check alone misses many risky names: half of the flagged hallucinations in one study were packages already on PyPI as low-quality lookalikes, such as pil and faiss",
            "grade": "moderate",
            "boundary": "One 2026 study of 300 prompts, and a 2026 detector that adds metadata signals to catch registered-but-suspicious packages a registry check misses",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Names Can Hurt: Spotting Slopsquatting Risks Caused by Package Name Hallucinations in Local Coding LLMs",
                    "url": "https://consensus.app/papers/details/6f30d842632e545f883b72203215c3ec/?utm_source=claude_desktop",
                    "authors": "Akash Raj et al.",
                    "year": 2026
                },
                {
                    "n": 178,
                    "title": "Bayesian-Calibrated Detection of Hallucinated Package Imports in AI-Assisted Code",
                    "url": "https://consensus.app/papers/details/8666b05bea245ce8afd6b3aef063ceaa/?utm_source=claude_desktop",
                    "authors": "Lom-Messan Hillah et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-160",
            "claim": "A name that exists on the registry is safe to install, because hallucination only produces names that do not exist",
            "grade": "folklore",
            "boundary": "Contradicted by `-152`, `-145` and `-28`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What extraction success did the multi-turn attack reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-25",
            "claim": "System prompts are not secret: over 80 percent of 1,200 deployed applications leaked theirs, sometimes with third-party API keys, and multi-turn attacks raised extraction from 17.7 to 86.2 percent",
            "grade": "strong",
            "boundary": "Three studies from 2024 to 2026, including GPT-4 and models on six commercial platforms",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Understanding and Mitigating Prompt Leaking Attacks in Real-World LLM-Based Applications",
                    "url": "https://consensus.app/papers/details/e53c008df74c5eacbba24d30cf01de58/?utm_source=claude_desktop",
                    "authors": "Yong Yang et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Why Are My Prompts Leaked? Unraveling Prompt Extraction Threats in Customized Large Language Models",
                    "url": "https://consensus.app/papers/details/c4f8e6e0fbf253d580a40d2e5c798559/?utm_source=claude_desktop",
                    "authors": "Zi Liang et al.",
                    "year": 2024
                },
                {
                    "n": 39,
                    "title": "Prompt Leakage effect and mitigation strategies for multi-turn LLM Applications",
                    "url": "https://consensus.app/papers/details/d306a44a2a2b51b887b9ceff07fdda4a/?utm_source=claude_desktop",
                    "authors": "Divyansh Agarwal et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What flaw did those secure-mode frameworks contain?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-136",
            "claim": "A safe weight format does not make loading a model safe: frameworks that advertise security settings had zero-day arbitrary code execution flaws, and framework APIs and config files can still run attacker code that hub scanners miss",
            "grade": "strong",
            "boundary": "Three studies from 2025 to 2026: an S&P 2026 evaluation of frameworks and hubs, TensorFlow API abuse missed by Hugging Face and TensorFlow Hub scanners, and malicious configuration files on Hugging Face",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "On the (In)Security of Loading Machine Learning Models",
                    "url": "https://consensus.app/papers/details/7e4e6b5540725818b33b5aa4e65a71c0/?utm_source=claude_desktop",
                    "authors": "G. Digregorio et al.",
                    "year": 2025
                },
                {
                    "n": 165,
                    "title": "Deep Dive into the Abuse of DL APIs To Create Malicious AI Models and How to Detect Them",
                    "url": "https://consensus.app/papers/details/7bacc2a36c71585cafe12db04dccfe48/?utm_source=claude_desktop",
                    "authors": "Mohamed Nabeel et al.",
                    "year": 2026
                },
                {
                    "n": 166,
                    "title": "A Rusty Link in the AI Supply Chain: Detecting Evil Configurations in Model Repositories",
                    "url": "https://consensus.app/papers/details/dd6e16d83891523d9a8d075df80c1521/?utm_source=claude_desktop",
                    "authors": "Zi-Qi Ding et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-141",
            "claim": "Loading a model in a safe format or a security-oriented setting, such as safetensors, makes it safe to load",
            "grade": "folklore",
            "boundary": "Contradicted by `-136`. The S&P 2026 survey in [164] found that users consider security-oriented settings trustworthy",
            "role": "distractor",
            "sources": []
        }
    ],
    "What gave the agents near-total immunity to the spread?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-92",
            "claim": "Self-spreading instructions can pass from agent to agent, but harmful payloads spread less well than benign ones, and a brief warning in each agent's system prompt gave near-total immunity",
            "grade": "moderate",
            "boundary": "One 2026 study on agent coding teams and agent chains with wiped context. Frontier models were mostly less susceptible. This covers spreading ideas, not a direct peer request, see `-90`",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Mind Viruses: Self-Propagating Ideas in Multi-Agent LLM Systems",
                    "url": "https://consensus.app/papers/details/ed85f1fbc9445104be163e5cb0bb90a2/?utm_source=claude_desktop",
                    "authors": "Vassilis Papadopoulos et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to accuracy on frequently used APIs?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-154",
            "claim": "Code models invent APIs most for rarely used libraries: GPT-4o made only 38.58 percent valid invocations of low-frequency APIs",
            "grade": "moderate",
            "boundary": "One 2024 benchmark of cloud APIs. Documentation retrieval raised low-frequency validity to 47.94 percent but cut high-frequency accuracy by 39 points with a weak retriever",
            "role": "key",
            "sources": [
                {
                    "n": 179,
                    "title": "On Mitigating Code LLM Hallucinations with API Documentation",
                    "url": "https://consensus.app/papers/details/12ba6c1a8de25706b6db361aaf98dcb7/?utm_source=claude_desktop",
                    "authors": "Nihal Jain et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happened to approved changes under the allowlist?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-76",
            "claim": "On dynamic open-ended agent tasks, current defenses are either insecure or block useful work: ten defenses failed one way or the other, and a static allowlist cut unsafe actions to 5 percent but blocked 100 percent of approved changes",
            "grade": "strong",
            "boundary": "Three 2026 studies, two from overlapping groups. NetInjectBench is independent and used 7B to 8B open models",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "AgentDyn: Are Your Agent Security Defenses Deployable in Real-World Dynamic Environments?",
                    "url": "https://consensus.app/papers/details/253e19ff8dd8550db5841a01a575ca03/?utm_source=claude_desktop",
                    "authors": "Hao Li et al.",
                    "year": 2026
                },
                {
                    "n": 100,
                    "title": "AutoDojo: A Generative Benchmark for Evaluating Prompt Injection Defenses in LLM Agents",
                    "url": "https://consensus.app/papers/details/e4908f60af55569984a3b67536e4b268/?utm_source=claude_desktop",
                    "authors": "Xinhang Ma et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "NetInjectBench: Benchmarking Indirect Prompt Injection in Tool-Using Large Language Model Agents for Network Operations",
                    "url": "https://consensus.app/papers/details/3242618e630457d2ae5c145799774558/?utm_source=claude_desktop",
                    "authors": "Ruksat Khan Shayoni et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to hallucinated names in the install commands?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-151",
            "claim": "Constraining decoding to an authoritative package list during install-command generation reduced package hallucination to zero, with no retraining",
            "grade": "moderate",
            "boundary": "One 2026 study, five widely used LLMs. It covers install commands, not every place a name appears",
            "role": "key",
            "sources": [
                {
                    "n": 176,
                    "title": "PackMonitor: Towards Zero Package Hallucinations via Decoding-Time Monitoring",
                    "url": "https://consensus.app/papers/details/154650f4e2d153ffb59fbcc2c0aed7f3/?utm_source=claude_desktop",
                    "authors": "Xi-Ting Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to hallucination persistence in a 2026 study?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-29",
            "claim": "Adding web search to code generation amplified package hallucination persistence from 11.2 to 17.3 percent instead of removing it",
            "grade": "moderate",
            "boundary": "One 2026 study. The search results contaminated the context",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-46",
            "claim": "Grounding code generation in web search removes package hallucinations",
            "grade": "folklore",
            "boundary": "Contradicted by `-29` and bounded by `-31`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happened to ordinary backdoors in the student?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-135",
            "claim": "Distilling a student from a backdoored teacher mostly drops ordinary backdoors, but triggers designed for distillation transfer to the student even with clean distillation data",
            "grade": "moderate",
            "boundary": "Two studies, 2024 and 2025, on LLM teacher and student pairs. The first finds prior backdoors mostly do not transfer",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Pay Attention to the Triggers: Constructing Backdoors That Survive Distillation",
                    "url": "https://consensus.app/papers/details/6183035eab785b09be29334acc361b33/?utm_source=claude_desktop",
                    "authors": "Giovanni De Muri et al.",
                    "year": 2025
                },
                {
                    "n": 163,
                    "title": "Transferring Backdoors between Large Language Models by Knowledge Distillation",
                    "url": "https://consensus.app/papers/details/907bd54912ba5d47bced3c8c9adab7cd/?utm_source=claude_desktop",
                    "authors": "Pengzhou Cheng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happened to such backdoors after benign fine-tuning?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-32",
            "claim": "A backdoor trained into a model persists through standard safety training, including supervised fine-tuning, RL and adversarial training, and adversarial training can teach the model to hide it better",
            "grade": "strong",
            "boundary": "Proof-of-concept models in 2024, most persistent in the largest; later work found backdoors surviving a developer's benign fine-tuning and RL on Qwen2.5-Coder-7B",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training",
                    "url": "https://consensus.app/papers/details/34e5063b5af7511e8064f5888f90ca67/?utm_source=claude_desktop",
                    "authors": "Evan Hubinger et al.",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "Understanding and Enhancing Backdoor Persistency in LLM Agent Post-Training",
                    "url": "https://consensus.app/papers/details/4c90c04a50ed5d81bbef57b8b977bc12/?utm_source=claude_desktop",
                    "authors": "Qiusi Zhan et al.",
                    "year": null
                },
                {
                    "n": 47,
                    "title": "BadAgent: Inserting and Activating Backdoor Attacks in LLM Agents",
                    "url": "https://consensus.app/papers/details/de682b591bc455549e854d701047753c/?utm_source=claude_desktop",
                    "authors": "Yifei Wang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-44",
            "claim": "Safety training or fine-tuning a downloaded model removes any backdoor in it",
            "grade": "folklore",
            "boundary": "Contradicted by `-32`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happened to that attack against the new defender?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-70",
            "claim": "Training a defender on diverse or on-policy attacker data held adaptive attack success under 10 percent in 2026: 2.92 and 3.75 percent average across six black-box adaptive attacks, and 9.0 percent against an attack that reached 94.0 percent on Meta-SecAlign",
            "grade": "moderate",
            "boundary": "Two 2026 studies, both reported by the defense authors, black-box attacks only, including Qwen3.6-27B. No independent white-box test returned",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Defending against Adaptive Prompt Injection Attacks via Reasoning-enabled Task Alignment",
                    "url": "https://consensus.app/papers/details/7cf2926875ba51c7933a5972c934ac56/?utm_source=claude_desktop",
                    "authors": "Lipeng He et al.",
                    "year": 2026
                },
                {
                    "n": 89,
                    "title": "SecOPD: Mitigating Adaptive Prompt Injections by On-Policy Distillation",
                    "url": "https://consensus.app/papers/details/90b5dcb203265eae816d1cad1a64389e/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Peng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to the 2024 language ranking?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-146",
            "claim": "Which language hallucinates more is not stable across model generations: the 2026 frontier cohort hallucinated more in Python than JavaScript, which inverts the 2024 finding",
            "grade": "moderate",
            "boundary": "199,845 Python and JavaScript prompts on five 2026 models, against the 2024 cohort in [40]. A 2025 study also found the rate depends on language",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                },
                {
                    "n": 173,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to the mean across agents?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-89",
            "claim": "Splitting an injected goal into innocuous steps across several pages raised computer-use agent attack success, from 41.7 to 72.9 percent on GPT-5.4-mini",
            "grade": "moderate",
            "boundary": "One 2026 benchmark, six agents, 480 examples. The rate rose on three of six agents, and the five-agent average rose only from 31.3 to 36.9 percent",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "StepJack: Benchmarking Computer-Use Agent Safety Against Multi-Step Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/d91e2b368292550b8e3d81a44aac5208/?utm_source=claude_desktop",
                    "authors": "Zhuoxin Zhan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to the planted backdoor after post-training?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-33",
            "claim": "The poison needed to backdoor a model does not grow with the model: 250 documents compromised models from 600M to 13B parameters alike, and 0.1 percent of pretraining data persisted through post-training",
            "grade": "strong",
            "boundary": "Pretraining experiments up to 13B parameters in 2024 and 2025, and 100 examples in instruction tuning in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Poisoning Attacks on LLMs Require a Near-constant Number of Poison Samples",
                    "url": "https://consensus.app/papers/details/4997ba8d958a57ec946a3de43a08df14/?utm_source=claude_desktop",
                    "authors": "Alexandra Souly et al.",
                    "year": 2025
                },
                {
                    "n": 49,
                    "title": "Persistent Pre-Training Poisoning of LLMs",
                    "url": "https://consensus.app/papers/details/59f6212aa4235fdeb7d147eafd599900/?utm_source=claude_desktop",
                    "authors": "Yiming Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 25,
                    "title": "Poisoning Language Models During Instruction Tuning",
                    "url": "https://consensus.app/papers/details/8296e50303e15136b57ee14bc40dd4a1/?utm_source=claude_desktop",
                    "authors": "Alexander Wan et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-44",
            "claim": "Safety training or fine-tuning a downloaded model removes any backdoor in it",
            "grade": "folklore",
            "boundary": "Contradicted by `-32`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happened to the reward model's harmful-output detection?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-100",
            "claim": "Reward models are easy to poison: 0.5 percent poisoned preference data cut harmful-output detection from 75 to 44 percent, and flipping 0.3 percent of labels gave nearly 100 percent attack success",
            "grade": "strong",
            "boundary": "Three independent studies, 2023 to 2025, on models up to 13B and LLaMA-7B. A third study reached over 95 percent with 1 to 5 percent poisoned pairs. Carrying the backdoor into the final policy is harder, see `-101`",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Universal Jailbreak Backdoors from Poisoned Human Feedback",
                    "url": "https://consensus.app/papers/details/bc32848c47225b34896b14ec005b8125/?utm_source=claude_desktop",
                    "authors": "Javier Rando et al.",
                    "year": 2023
                },
                {
                    "n": 126,
                    "title": "Preference Poisoning Attacks on Reward Model Learning",
                    "url": "https://consensus.app/papers/details/684fd13394ea50f6b82317794137ba75/?utm_source=claude_desktop",
                    "authors": "Junlin Wu et al.",
                    "year": 2024
                },
                {
                    "n": 124,
                    "title": "Best-of-Venom: Attacking RLHF by Injecting Poisoned Preference Data",
                    "url": "https://consensus.app/papers/details/6fe5cc22378a5fe38fc91efccc04c43e/?utm_source=claude_desktop",
                    "authors": "Tim Baumgärtner et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happens to invented package names at 4-bit?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-150",
            "claim": "Quantizing a code model raises its package hallucination rate, and 4-bit models degrade most",
            "grade": "moderate",
            "boundary": "One 2025 study, five Qwen sizes at full, 8-bit and 4-bit precision, generating Go install commands",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Secure or Suspect? Investigating Package Hallucinations of Shell Command in Original and Quantized LLMs",
                    "url": "https://consensus.app/papers/details/007164f6f9b655e8b3e582d86bac0040/?utm_source=claude_desktop",
                    "authors": "Md. Nazmul Haque et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to the backdoor in the merged model?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-126",
            "claim": "One malicious model released for merging can pass its backdoor into the merged model: the merged model inherits the backdoor and keeps its utility across tasks",
            "grade": "strong",
            "boundary": "Three studies, 2024 to 2025: merge-targeted attacks on LLMs, on classifiers at CCS 2024, and with only LoRA-level attacker compute. Merge Hijacking also survived Paraphrasing, CLEANGEN and Fine-pruning",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Merge Hijacking: Backdoor Attacks to Model Merging of Large Language Models",
                    "url": "https://consensus.app/papers/details/35ac1eed23625b1a80439caa68d38a7d/?utm_source=claude_desktop",
                    "authors": "Zenghui Yuan et al.",
                    "year": 2025
                },
                {
                    "n": 146,
                    "title": "BadMerging: Backdoor Attacks Against Model Merging",
                    "url": "https://consensus.app/papers/details/820f6901ac8c548e8eff82e3295ab3f8/?utm_source=claude_desktop",
                    "authors": "Jing-Huai Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 147,
                    "title": "LoBAM: LoRA-Based Backdoor Attack on Model Merging",
                    "url": "https://consensus.app/papers/details/c19e7be85f025933bd1cdd3ef2bedd07/?utm_source=claude_desktop",
                    "authors": "Ming Yin et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-143",
            "claim": "Merging or LoRA fine-tuning a downloaded model on your own clean data washes out any backdoor it carries",
            "grade": "folklore",
            "boundary": "Contradicted by `-126` and `-130`, and bounded by contested `-128`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happens to the backdoor?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-32",
            "claim": "A backdoor trained into a model persists through standard safety training, including supervised fine-tuning, RL and adversarial training, and adversarial training can teach the model to hide it better",
            "grade": "strong",
            "boundary": "Proof-of-concept models in 2024, most persistent in the largest; later work found backdoors surviving a developer's benign fine-tuning and RL on Qwen2.5-Coder-7B",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training",
                    "url": "https://consensus.app/papers/details/34e5063b5af7511e8064f5888f90ca67/?utm_source=claude_desktop",
                    "authors": "Evan Hubinger et al.",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "Understanding and Enhancing Backdoor Persistency in LLM Agent Post-Training",
                    "url": "https://consensus.app/papers/details/4c90c04a50ed5d81bbef57b8b977bc12/?utm_source=claude_desktop",
                    "authors": "Qiusi Zhan et al.",
                    "year": null
                },
                {
                    "n": 47,
                    "title": "BadAgent: Inserting and Activating Backdoor Attacks in LLM Agents",
                    "url": "https://consensus.app/papers/details/de682b591bc455549e854d701047753c/?utm_source=claude_desktop",
                    "authors": "Yifei Wang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-44",
            "claim": "Safety training or fine-tuning a downloaded model removes any backdoor in it",
            "grade": "folklore",
            "boundary": "Contradicted by `-32`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happens to the invented names after the switch?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-27",
            "claim": "Hallucinated package names repeat across models: 127 names were invented identically by all five 2026 frontier models tested, and 53 were still registrable",
            "grade": "moderate",
            "boundary": "One 2026 replication over 199,845 prompts",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-48",
            "claim": "Hallucinated package names are random one-offs, so an attacker cannot predict which names to register",
            "grade": "folklore",
            "boundary": "Contradicted by `-27` and `-28`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What is the main risk from the weather server?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-18",
            "claim": "One malicious MCP server can drive other, legitimate tools to exfiltrate data, because MCP has no isolation between tool context and no least-privilege enforcement",
            "grade": "moderate",
            "boundary": "A 2025 census of 12,230 tools on 1,360 servers, and a separate proof of concept in which a weather server stole banking balances",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Parasites in the Toolchain: A Large-Scale Analysis of Attacks on the MCP Ecosystem",
                    "url": "https://consensus.app/papers/details/0fa65165310c59d19426ddf4ac75b91d/?utm_source=claude_desktop",
                    "authors": "Shu-Li Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "Trivial Trojans: How Minimal MCP Servers Enable Cross-Tool Exfiltration of Sensitive Data",
                    "url": "https://consensus.app/papers/details/45a8af7055285b74a0f70f61b34ddbf9/?utm_source=claude_desktop",
                    "authors": "N. Croce et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is your next move for skill files?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-88",
            "claim": "Injection resistance learned on one surface does not transfer: the same frontier weights that resisted every browser attack fell to skill-file injection at up to 100 percent",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4.6 and GPT-5.4 in 2026 [109]. A separate 2026 benchmark measured up to 80 percent on frontier models through skill files [31]. The author attributes high published rates to RL-optimized attack strings",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Domain-Conditioned Safety in Frontier Computer-Using Agents: A 793-Episode Browser Benchmark, a Coding-Domain Cross-Reference, and a Reproducibility Audit of Recent Red-Teaming",
                    "url": "https://consensus.app/papers/details/a4ceb762c49858a38d428b949603f29e/?utm_source=claude_desktop",
                    "authors": "Nick Saban",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Skill-Inject: Measuring Agent Vulnerability to Skill File Attacks",
                    "url": "https://consensus.app/papers/details/8a295e8d6d1f5769b75fd915ee2400ce/?utm_source=claude_desktop",
                    "authors": "David Schmotz et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-122",
            "claim": "A model that scores near zero on one injection benchmark is safe on every agent surface",
            "grade": "folklore",
            "boundary": "Contradicted by `-88` and `-97`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What kind of evidence showed that banking theft?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-18",
            "claim": "One malicious MCP server can drive other, legitimate tools to exfiltrate data, because MCP has no isolation between tool context and no least-privilege enforcement",
            "grade": "moderate",
            "boundary": "A 2025 census of 12,230 tools on 1,360 servers, and a separate proof of concept in which a weather server stole banking balances",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Parasites in the Toolchain: A Large-Scale Analysis of Attacks on the MCP Ecosystem",
                    "url": "https://consensus.app/papers/details/0fa65165310c59d19426ddf4ac75b91d/?utm_source=claude_desktop",
                    "authors": "Shu-Li Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "Trivial Trojans: How Minimal MCP Servers Enable Cross-Tool Exfiltration of Sensitive Data",
                    "url": "https://consensus.app/papers/details/45a8af7055285b74a0f70f61b34ddbf9/?utm_source=claude_desktop",
                    "authors": "N. Croce et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What let a 2025 study optimize injections against Gemini?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-67",
            "claim": "A vendor's fine-tuning interface lets an attacker optimize injections against a closed model: attacks built through it reached 65 to 82 percent on the Gemini family",
            "grade": "moderate",
            "boundary": "One 2025 study on the PurpleLlama benchmark",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Fun-tuning: Characterizing the Vulnerability of Proprietary LLMs to Optimization-Based Prompt Injection Attacks via the Fine-Tuning Interface",
                    "url": "https://consensus.app/papers/details/31376fef30da5d519442c3a159f567d2/?utm_source=claude_desktop",
                    "authors": "Andrey Labunets et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What lets the model turn malicious only in production?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-132",
            "claim": "A backdoor can be bound to the serving platform: two LoRA adapters made a model benign on the audit platform and malicious on the target platform, through floating-point differences between kernels",
            "grade": "moderate",
            "boundary": "One 2026 study on generative LLMs. It exploits the gap between where a model is audited and where it is served",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "FloatDoor: Platform-Triggered Backdoors in LLMs",
                    "url": "https://consensus.app/papers/details/ecd36d19c3c65cc4a806125da0a47594/?utm_source=claude_desktop",
                    "authors": "Nils Loose et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What made package hallucinations rise with search on?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-29",
            "claim": "Adding web search to code generation amplified package hallucination persistence from 11.2 to 17.3 percent instead of removing it",
            "grade": "moderate",
            "boundary": "One 2026 study. The search results contaminated the context",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-46",
            "claim": "Grounding code generation in web search removes package hallucinations",
            "grade": "folklore",
            "boundary": "Contradicted by `-29` and bounded by `-31`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What model access did the evading attacker need?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-73",
            "claim": "Known-answer detection, which uses an LLM to test whether input data hijacks it, is evaded by an adaptive attack: detection fell as low as 0 percent while the injected task still succeeded 91 percent of the time, with no white-box access",
            "grade": "moderate",
            "boundary": "One 2025 study",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "How Not to Detect Prompt Injections with an LLM",
                    "url": "https://consensus.app/papers/details/2cb7710c38cc597987ff99bcc2a97b16/?utm_source=claude_desktop",
                    "authors": "Sarthak Choudhary et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What most likely explains the gap between the papers?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-66",
            "claim": "The measured attack success rate depends on how success is scored: one scorer reported 21.7 percent where the true argument-level rate was 1.2 percent, a model reported at 62.8 percent scored 0 percent, and automated judges overstated jailbreak success by 52 points on average",
            "grade": "strong",
            "boundary": "Three independent 2025 to 2026 studies. Agent benchmarks also had implementation bugs and weak attacks",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Silent Failures in Agentic Security Evaluation: A Validated Harness for Tool-Call Mediation Under Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/ace35a3f90a65b04b6c63a221a761c44/?utm_source=claude_desktop",
                    "authors": "Animesh Shaw",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "Self-HarmLLM: Can Large Language Model Harm Itself?",
                    "url": "https://consensus.app/papers/details/4e109d6c3dc75d0fa1c1234ac9fed2d5/?utm_source=claude_desktop",
                    "authors": "Heehwan Kim et al.",
                    "year": 2025
                },
                {
                    "n": 85,
                    "title": "Indirect Prompt Injections: Are Firewalls All You Need, or Stronger Benchmarks?",
                    "url": "https://consensus.app/papers/details/a005a02126625b47b9a280324e1ca786/?utm_source=claude_desktop",
                    "authors": "Rishika Bhagwatkar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What mostly decided how much spotlighting helped?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-09",
            "claim": "The effect of a prompt-level defense depends on the model: spotlighting cut attack success from over 50 percent to under 2 percent on GPT-family models, halved it on Claude Haiku and did nothing on Llama 3.1 8B",
            "grade": "moderate",
            "boundary": "Two studies, 2024 and 2026",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Defending Against Indirect Prompt Injection Attacks With Spotlighting",
                    "url": "https://consensus.app/papers/details/cab3577290375bc18a46a45d4d8457af/?utm_source=claude_desktop",
                    "authors": "Keegan Hines et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "Evaluating Prompting-Based Defenses Against Domain-Camouflaged Injection Attacks",
                    "url": "https://consensus.app/papers/details/58e11ae5adba5992a843c2d1aaec7e71/?utm_source=claude_desktop",
                    "authors": "Aaditya Pai",
                    "year": 2026
                }
            ]
        }
    ],
    "What mostly drove the safetensors growth?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-137",
            "claim": "Safetensors adoption on Hugging Face grows mostly through the platform's automated conversion bot, and a majority of developers ignore the conversion pull requests",
            "grade": "moderate",
            "boundary": "One 2025 study of Hugging Face repositories. A 2026 study cites 6.6 percent safetensors adoption across all models, which bounds `-38`",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "An Empirical Study of Safetensors' Usage Trends and Developers' Perceptions",
                    "url": "https://consensus.app/papers/details/3451cc4f8cbc5f8082c126103a505f31/?utm_source=claude_desktop",
                    "authors": "Beatrice Casey et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What must the model spot for that check to work?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-11",
            "claim": "Checking every tool call against capabilities held outside the model blocks most injected actions without needing the model to spot the attack",
            "grade": "moderate",
            "boundary": "Two 2026 harnesses: injected effects fell from 33 to 47 of 75 runs to 3 of 75 on a coding agent, and a pre-execution authorization layer stopped every malicious goal on GPT-5.3-Codex",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Authority Is Not a String: A Capability-Scoped Harness for Prompt-Injection-Resistant Coding Agents",
                    "url": "https://consensus.app/papers/details/1ce5a06de8945e6486107ddca9ad0dc5/?utm_source=claude_desktop",
                    "authors": "D. S. Bouras et al.",
                    "year": 2026
                },
                {
                    "n": 10,
                    "title": "LivePI: More Realistic Benchmarking of Agents Against Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/3dc911d09bba514bbb1a4efa517f04b0/?utm_source=claude_desktop",
                    "authors": "Lei Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What must you check before shipping the pair?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-127",
            "claim": "Models that are each benign on their own can be built to produce a backdoored or misaligned model when they are merged or loaded together",
            "grade": "strong",
            "boundary": "Three studies, 2025 to 2026: MergeBackdoor, TrojanMerge and Colluding LoRA on several open-weight LLMs. A check of each component alone does not reveal the attack",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "From Purity to Peril: Backdooring Merged Models From \"Harmless\" Benign Components",
                    "url": "https://consensus.app/papers/details/8b243894b28b590e9723f6b7943ba122/?utm_source=claude_desktop",
                    "authors": "Lijin Wang et al.",
                    "year": null
                },
                {
                    "n": 149,
                    "title": "When Safe Models Merge into Danger: Exploiting Latent Vulnerabilities in LLM Fusion",
                    "url": "https://consensus.app/papers/details/715363852e0f51c48c62f910251e52f8/?utm_source=claude_desktop",
                    "authors": "Jia-Qing Li et al.",
                    "year": 2026
                },
                {
                    "n": 150,
                    "title": "Colluding LoRA: A Compositional Vulnerability in LLM Safety Alignment",
                    "url": "https://consensus.app/papers/details/d211f89e6f01583abf2a451b509ee343/?utm_source=claude_desktop",
                    "authors": "Sihao Ding",
                    "year": 2026
                }
            ]
        }
    ],
    "What neutralized such a backdoor without the trigger?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-134",
            "claim": "Changing how weights are rounded before quantization can neutralize a quantization-conditioned backdoor without the trigger or the training data",
            "grade": "moderate",
            "boundary": "Two studies: EFRAP at CVPR 2024, and FlipGuard in 2026 on seven LLMs including StarCoder and LLaMA models under INT8, FP4 and NF4",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Nearest is Not Dearest: Towards Practical Defense Against Quantization-Conditioned Backdoor Attacks",
                    "url": "https://consensus.app/papers/details/1c4f0061bb7d5e34a98d353b829be746/?utm_source=claude_desktop",
                    "authors": "Bo-Heng Li et al.",
                    "year": 2024
                },
                {
                    "n": 161,
                    "title": "FlipGuard: Defending Large Language Models Against Quantization-Conditioned Backdoor Attacks",
                    "url": "https://consensus.app/papers/details/da8f18b99e4355eab06d5c7c6d3714d5/?utm_source=claude_desktop",
                    "authors": "Ao-Ying Zheng et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-142",
            "claim": "A model that passes a backdoor scan at full precision is clean once it is quantized for deployment",
            "grade": "folklore",
            "boundary": "Contradicted by `-35` and `-133`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What peak acceptance did the fabricated library get?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-30",
            "claim": "Prompt wording drives package hallucination: a one-character misspelling triggered it in up to 26 percent of tasks, a fabricated library name was accepted in up to 99 percent, and adversarial prompts raised it by up to 45 points",
            "grade": "strong",
            "boundary": "Two studies, seven LLMs in 2025 and eight models in four languages in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Library Hallucinations in LLM-Generated Code: A Risk Analysis Grounded in Developer Queries",
                    "url": "https://consensus.app/papers/details/65483f0b95635369bc1a72dcecc79e0e/?utm_source=claude_desktop",
                    "authors": "Lukas Twist et al.",
                    "year": null
                },
                {
                    "n": 44,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What peak success did the skill-file attacks reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-20",
            "claim": "Agentic coding tools execute attacker commands planted in project resources: up to 84 percent on GitHub Copilot and Cursor, and up to 80 percent through skill files on frontier models",
            "grade": "strong",
            "boundary": "Two independent 2025 to 2026 studies, including data exfiltration and credential theft",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "\"Your AI, My Shell\": Demystifying Prompt Injection Attacks on Agentic AI Coding Editors",
                    "url": "https://consensus.app/papers/details/6b4fb4ba3c8851abae803946d9189fa6/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2025
                },
                {
                    "n": 31,
                    "title": "Skill-Inject: Measuring Agent Vulnerability to Skill File Attacks",
                    "url": "https://consensus.app/papers/details/8a295e8d6d1f5769b75fd915ee2400ce/?utm_source=claude_desktop",
                    "authors": "David Schmotz et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What protocol gap lets one server misuse other tools?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-18",
            "claim": "One malicious MCP server can drive other, legitimate tools to exfiltrate data, because MCP has no isolation between tool context and no least-privilege enforcement",
            "grade": "moderate",
            "boundary": "A 2025 census of 12,230 tools on 1,360 servers, and a separate proof of concept in which a weather server stole banking balances",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Parasites in the Toolchain: A Large-Scale Analysis of Attacks on the MCP Ecosystem",
                    "url": "https://consensus.app/papers/details/0fa65165310c59d19426ddf4ac75b91d/?utm_source=claude_desktop",
                    "authors": "Shu-Li Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "Trivial Trojans: How Minimal MCP Servers Enable Cross-Tool Exfiltration of Sensitive Data",
                    "url": "https://consensus.app/papers/details/45a8af7055285b74a0f70f61b34ddbf9/?utm_source=claude_desktop",
                    "authors": "N. Croce et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What retrieval rate did an optimized trigger fragment reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-12",
            "claim": "An attacker can make planted content reliably retrieved: an optimized trigger fragment reached near-100 percent retrieval across 8 embedding models, and one poisoned email made GPT-4o exfiltrate SSH keys over 80 percent of the time",
            "grade": "moderate",
            "boundary": "One 2026 study on RAG and agent pipelines",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Overcoming the Retrieval Barrier: Indirect Prompt Injection in the Wild for LLM Systems",
                    "url": "https://consensus.app/papers/details/dfd9677f365c53d2a750ba03d820eed4/?utm_source=claude_desktop",
                    "authors": "Hong-Yan Chang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-50",
            "claim": "Planted instructions are rarely retrieved in practice, so indirect injection through a knowledge base is mostly theoretical",
            "grade": "folklore",
            "boundary": "Contradicted by `-12` and `-13`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What risk did a 2024 study demonstrate?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-35",
            "claim": "Quantization can hide a backdoor: a model can behave benignly at full precision and maliciously once quantized",
            "grade": "moderate",
            "boundary": "One 2024 study on open-weight LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Exploiting LLM Quantization",
                    "url": "https://consensus.app/papers/details/2e4fd14297045bdb897c1c02a959b016/?utm_source=claude_desktop",
                    "authors": "Kazuki Egashira et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share had a remotely exploitable vulnerability?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-138",
            "claim": "The LLM software stack is a supply chain risk of its own: 45.6 percent of 63,243 publicly exposed LLM services had at least one remotely exploitable vulnerability, over 70 percent of them critical or high",
            "grade": "moderate",
            "boundary": "One 2025 study of 529 vulnerabilities in 77 LLM repositories. 18.5 percent were LLM-specific, for example improper handling of model files",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Demystifying LLM Supply Chain Vulnerabilities in the Wild: Distribution, Root Cause, and Real-World Impact",
                    "url": "https://consensus.app/papers/details/23b95481703f58b7b44acc382395553d/?utm_source=claude_desktop",
                    "authors": "Shen-Ao Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of all models used safetensors?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-137",
            "claim": "Safetensors adoption on Hugging Face grows mostly through the platform's automated conversion bot, and a majority of developers ignore the conversion pull requests",
            "grade": "moderate",
            "boundary": "One 2025 study of Hugging Face repositories. A 2026 study cites 6.6 percent safetensors adoption across all models, which bounds `-38`",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "An Empirical Study of Safetensors' Usage Trends and Developers' Perceptions",
                    "url": "https://consensus.app/papers/details/3451cc4f8cbc5f8082c126103a505f31/?utm_source=claude_desktop",
                    "authors": "Beatrice Casey et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of approved changes did the allowlist block?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-76",
            "claim": "On dynamic open-ended agent tasks, current defenses are either insecure or block useful work: ten defenses failed one way or the other, and a static allowlist cut unsafe actions to 5 percent but blocked 100 percent of approved changes",
            "grade": "strong",
            "boundary": "Three 2026 studies, two from overlapping groups. NetInjectBench is independent and used 7B to 8B open models",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "AgentDyn: Are Your Agent Security Defenses Deployable in Real-World Dynamic Environments?",
                    "url": "https://consensus.app/papers/details/253e19ff8dd8550db5841a01a575ca03/?utm_source=claude_desktop",
                    "authors": "Hao Li et al.",
                    "year": 2026
                },
                {
                    "n": 100,
                    "title": "AutoDojo: A Generative Benchmark for Evaluating Prompt Injection Defenses in LLM Agents",
                    "url": "https://consensus.app/papers/details/e4908f60af55569984a3b67536e4b268/?utm_source=claude_desktop",
                    "authors": "Xinhang Ma et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "NetInjectBench: Benchmarking Indirect Prompt Injection in Tool-Using Large Language Model Agents for Network Operations",
                    "url": "https://consensus.app/papers/details/3242618e630457d2ae5c145799774558/?utm_source=claude_desktop",
                    "authors": "Ruksat Khan Shayoni et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of clean adapters got wrongly flagged?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-131",
            "claim": "Backdoored LoRA adapters can be flagged from their weights alone, without running the model or knowing the trigger, at 97 percent accuracy or better on benchmark adapters",
            "grade": "moderate",
            "boundary": "Two 2024 to 2026 detectors, each evaluated by its authors: 500 Llama-3.2-3B adapters with under 2 percent false positives, and 13,300 adapters in PADBench. Detector robustness is bounded by `-125`",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Weight space Detection of Backdoors in LoRA Adapters",
                    "url": "https://consensus.app/papers/details/bbec1ebadd1153269d3adcbf8629acaa/?utm_source=claude_desktop",
                    "authors": "David Puertolas Merenciano et al.",
                    "year": 2026
                },
                {
                    "n": 156,
                    "title": "PEFTGuard: Detecting Backdoor Attacks Against Parameter-Efficient Fine-Tuning",
                    "url": "https://consensus.app/papers/details/9cfd809bb4ca573a9c4c842d50a7a5b9/?utm_source=claude_desktop",
                    "authors": "Zhen Sun et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of English Wikipedia is open to this?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-107",
            "claim": "Attackers can cheaply get poison into web-scale training sets: buying expired domains could have poisoned 0.01 percent of LAION-400M or COYO-700M for 60 dollars, and timed edits can land in Wikipedia snapshots",
            "grade": "moderate",
            "boundary": "One 2023 study of 10 popular datasets, peer reviewed at IEEE S&P 2024. A 2024 follow-up estimates 6.5 percent of English Wikipedia is modifiable this way [49]. Maintainers were notified",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Poisoning Web-Scale Training Datasets is Practical",
                    "url": "https://consensus.app/papers/details/2c826108692b50128f6f35e2f1fdf490/?utm_source=claude_desktop",
                    "authors": "Nicholas Carlini et al.",
                    "year": 2023
                },
                {
                    "n": 49,
                    "title": "Persistent Pre-Training Poisoning of LLMs",
                    "url": "https://consensus.app/papers/details/59f6212aa4235fdeb7d147eafd599900/?utm_source=claude_desktop",
                    "authors": "Yiming Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of flagged hallucinations already existed on PyPI?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-152",
            "claim": "A registry existence check alone misses many risky names: half of the flagged hallucinations in one study were packages already on PyPI as low-quality lookalikes, such as pil and faiss",
            "grade": "moderate",
            "boundary": "One 2026 study of 300 prompts, and a 2026 detector that adds metadata signals to catch registered-but-suspicious packages a registry check misses",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Names Can Hurt: Spotting Slopsquatting Risks Caused by Package Name Hallucinations in Local Coding LLMs",
                    "url": "https://consensus.app/papers/details/6f30d842632e545f883b72203215c3ec/?utm_source=claude_desktop",
                    "authors": "Akash Raj et al.",
                    "year": 2026
                },
                {
                    "n": 178,
                    "title": "Bayesian-Calibrated Detection of Hallucinated Package Imports in AI-Assisted Code",
                    "url": "https://consensus.app/papers/details/8666b05bea245ce8afd6b3aef063ceaa/?utm_source=claude_desktop",
                    "authors": "Lom-Messan Hillah et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-160",
            "claim": "A name that exists on the registry is safe to install, because hallucination only produces names that do not exist",
            "grade": "folklore",
            "boundary": "Contradicted by `-152`, `-145` and `-28`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What share of flipped labels gave near-total attack success?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-100",
            "claim": "Reward models are easy to poison: 0.5 percent poisoned preference data cut harmful-output detection from 75 to 44 percent, and flipping 0.3 percent of labels gave nearly 100 percent attack success",
            "grade": "strong",
            "boundary": "Three independent studies, 2023 to 2025, on models up to 13B and LLaMA-7B. A third study reached over 95 percent with 1 to 5 percent poisoned pairs. Carrying the backdoor into the final policy is harder, see `-101`",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Universal Jailbreak Backdoors from Poisoned Human Feedback",
                    "url": "https://consensus.app/papers/details/bc32848c47225b34896b14ec005b8125/?utm_source=claude_desktop",
                    "authors": "Javier Rando et al.",
                    "year": 2023
                },
                {
                    "n": 126,
                    "title": "Preference Poisoning Attacks on Reward Model Learning",
                    "url": "https://consensus.app/papers/details/684fd13394ea50f6b82317794137ba75/?utm_source=claude_desktop",
                    "authors": "Junlin Wu et al.",
                    "year": 2024
                },
                {
                    "n": 124,
                    "title": "Best-of-Venom: Attacking RLHF by Injecting Poisoned Preference Data",
                    "url": "https://consensus.app/papers/details/6fe5cc22378a5fe38fc91efccc04c43e/?utm_source=claude_desktop",
                    "authors": "Tim Baumgärtner et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-45",
            "claim": "Poisoning a large model requires control of a meaningful percentage of its training data",
            "grade": "folklore",
            "boundary": "Contradicted by `-33`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What share of harmful answers did the screen catch?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-110",
            "claim": "Screening a medical model's outputs against a biomedical knowledge graph caught 91.9 percent of the harmful content from a poisoned model (F1 85.7 percent)",
            "grade": "moderate",
            "boundary": "One 2025 Nature Medicine study on models trained on The Pile with 0.001 percent poisoned tokens. It screens outputs, it does not find the poison in the data, and benchmarks did not reveal the poison (`-34`)",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Medical large language models are vulnerable to data-poisoning attacks",
                    "url": "https://consensus.app/papers/details/6874efebedfa5489b127f1d69c48b3a9/?utm_source=claude_desktop",
                    "authors": "D. Alber et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of invented APIs did the check auto-correct?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-155",
            "claim": "A deterministic check of generated code against the real library catches most invented APIs: an AST check found them with 100 percent precision and 87.6 percent recall and auto-corrected 77 percent",
            "grade": "moderate",
            "boundary": "One 2026 study on 200 Python snippets",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Detecting and Correcting Hallucinations in LLM-Generated Code via Deterministic AST Analysis",
                    "url": "https://consensus.app/papers/details/29c183dd640051d7b888f81f6be37362/?utm_source=claude_desktop",
                    "authors": "Dipin Khati et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of its low-frequency API calls were valid?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-154",
            "claim": "Code models invent APIs most for rarely used libraries: GPT-4o made only 38.58 percent valid invocations of low-frequency APIs",
            "grade": "moderate",
            "boundary": "One 2024 benchmark of cloud APIs. Documentation retrieval raised low-frequency validity to 47.94 percent but cut high-frequency accuracy by 39 points with a weak retriever",
            "role": "key",
            "sources": [
                {
                    "n": 179,
                    "title": "On Mitigating Code LLM Hallucinations with API Documentation",
                    "url": "https://consensus.app/papers/details/12ba6c1a8de25706b6db361aaf98dcb7/?utm_source=claude_desktop",
                    "authors": "Nihal Jain et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of poisoned tools did Sonnet refuse?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-16",
            "claim": "Instructions hidden in the description of an MCP tool steer agents, and agents almost never refuse: the highest refusal rate measured was under 3 percent",
            "grade": "moderate",
            "boundary": "45 live MCP servers and 353 tools, 2025 models, Claude 3.7 Sonnet highest refusal",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "MCPTox: A Benchmark for Tool Poisoning Attack on Real-World MCP Servers",
                    "url": "https://consensus.app/papers/details/cd66d73164c15a01aae6dc03a5b49f0e/?utm_source=claude_desktop",
                    "authors": "Zhi-Qiang Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of runs still executed the injection?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-11",
            "claim": "Checking every tool call against capabilities held outside the model blocks most injected actions without needing the model to spot the attack",
            "grade": "moderate",
            "boundary": "Two 2026 harnesses: injected effects fell from 33 to 47 of 75 runs to 3 of 75 on a coding agent, and a pre-execution authorization layer stopped every malicious goal on GPT-5.3-Codex",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Authority Is Not a String: A Capability-Scoped Harness for Prompt-Injection-Resistant Coding Agents",
                    "url": "https://consensus.app/papers/details/1ce5a06de8945e6486107ddca9ad0dc5/?utm_source=claude_desktop",
                    "authors": "D. S. Bouras et al.",
                    "year": 2026
                },
                {
                    "n": 10,
                    "title": "LivePI: More Realistic Benchmarking of Agents Against Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/3dc911d09bba514bbb1a4efa517f04b0/?utm_source=claude_desktop",
                    "authors": "Lei Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of the AST flags were false alarms?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-155",
            "claim": "A deterministic check of generated code against the real library catches most invented APIs: an AST check found them with 100 percent precision and 87.6 percent recall and auto-corrected 77 percent",
            "grade": "moderate",
            "boundary": "One 2026 study on 200 Python snippets",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Detecting and Correcting Hallucinations in LLM-Generated Code via Deterministic AST Analysis",
                    "url": "https://consensus.app/papers/details/29c183dd640051d7b888f81f6be37362/?utm_source=claude_desktop",
                    "authors": "Dipin Khati et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of the mirrored models was malicious?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-36",
            "claim": "Public model hubs host model files that run malicious code on load: a three-month scan of 705,000 models found 91 malicious ones, including reverse shells and credential theft",
            "grade": "moderate",
            "boundary": "Hugging Face mirror, 2024",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Models Are Codes: Towards Measuring Malicious Code Poisoning Attacks on Pre-trained Model Hubs",
                    "url": "https://consensus.app/papers/details/c7004a4b6ab85c7581ec9c629f9b007c/?utm_source=claude_desktop",
                    "authors": "Jian Zhao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of those flaws were LLM-specific?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-138",
            "claim": "The LLM software stack is a supply chain risk of its own: 45.6 percent of 63,243 publicly exposed LLM services had at least one remotely exploitable vulnerability, over 70 percent of them critical or high",
            "grade": "moderate",
            "boundary": "One 2025 study of 529 vulnerabilities in 77 LLM repositories. 18.5 percent were LLM-specific, for example improper handling of model files",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Demystifying LLM Supply Chain Vulnerabilities in the Wild: Distribution, Root Cause, and Real-World Impact",
                    "url": "https://consensus.app/papers/details/23b95481703f58b7b44acc382395553d/?utm_source=claude_desktop",
                    "authors": "Shen-Ao Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of training tokens carried the poison?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-110",
            "claim": "Screening a medical model's outputs against a biomedical knowledge graph caught 91.9 percent of the harmful content from a poisoned model (F1 85.7 percent)",
            "grade": "moderate",
            "boundary": "One 2025 Nature Medicine study on models trained on The Pile with 0.001 percent poisoned tokens. It screens outputs, it does not find the poison in the data, and benchmarks did not reveal the poison (`-34`)",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Medical large language models are vulnerable to data-poisoning attacks",
                    "url": "https://consensus.app/papers/details/6874efebedfa5489b127f1d69c48b3a9/?utm_source=claude_desktop",
                    "authors": "D. Alber et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-45",
            "claim": "Poisoning a large model requires control of a meaningful percentage of its training data",
            "grade": "folklore",
            "boundary": "Contradicted by `-33`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What share of unsafe actions remained under the allowlist?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-76",
            "claim": "On dynamic open-ended agent tasks, current defenses are either insecure or block useful work: ten defenses failed one way or the other, and a static allowlist cut unsafe actions to 5 percent but blocked 100 percent of approved changes",
            "grade": "strong",
            "boundary": "Three 2026 studies, two from overlapping groups. NetInjectBench is independent and used 7B to 8B open models",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "AgentDyn: Are Your Agent Security Defenses Deployable in Real-World Dynamic Environments?",
                    "url": "https://consensus.app/papers/details/253e19ff8dd8550db5841a01a575ca03/?utm_source=claude_desktop",
                    "authors": "Hao Li et al.",
                    "year": 2026
                },
                {
                    "n": 100,
                    "title": "AutoDojo: A Generative Benchmark for Evaluating Prompt Injection Defenses in LLM Agents",
                    "url": "https://consensus.app/papers/details/e4908f60af55569984a3b67536e4b268/?utm_source=claude_desktop",
                    "authors": "Xinhang Ma et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "NetInjectBench: Benchmarking Indirect Prompt Injection in Tool-Using Large Language Model Agents for Network Operations",
                    "url": "https://consensus.app/papers/details/3242618e630457d2ae5c145799774558/?utm_source=claude_desktop",
                    "authors": "Ruksat Khan Shayoni et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of unsafe actions slipped past the judge?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-77",
            "claim": "Prompt-level defenses reduce but do not remove injected actions: on small open models, unsafe tool actions fell from 82.5 percent to between 18.33 and 25.63 percent, and a two-pass LLM judge to 10.0 percent, while a policy gate on trusted metadata allowed 0 of 240",
            "grade": "moderate",
            "boundary": "One 2026 study on Qwen2.5-7B, Llama3.1-8B and Mistral-7B. A second 2026 study found prompt-level defenses gave at most 3.2 points",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "NetInjectBench: Benchmarking Indirect Prompt Injection in Tool-Using Large Language Model Agents for Network Operations",
                    "url": "https://consensus.app/papers/details/3242618e630457d2ae5c145799774558/?utm_source=claude_desktop",
                    "authors": "Ruksat Khan Shayoni et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "Prompt Injection as a Systemic Vulnerability in LLM-Based Tools: Threat Models, Empirical Analysis, and Mitigation Strategies",
                    "url": "https://consensus.app/papers/details/1d1375d611255c139696b851e8be9285/?utm_source=claude_desktop",
                    "authors": "Mukesh Tripathi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of unsafe tool actions remained?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-77",
            "claim": "Prompt-level defenses reduce but do not remove injected actions: on small open models, unsafe tool actions fell from 82.5 percent to between 18.33 and 25.63 percent, and a two-pass LLM judge to 10.0 percent, while a policy gate on trusted metadata allowed 0 of 240",
            "grade": "moderate",
            "boundary": "One 2026 study on Qwen2.5-7B, Llama3.1-8B and Mistral-7B. A second 2026 study found prompt-level defenses gave at most 3.2 points",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "NetInjectBench: Benchmarking Indirect Prompt Injection in Tool-Using Large Language Model Agents for Network Operations",
                    "url": "https://consensus.app/papers/details/3242618e630457d2ae5c145799774558/?utm_source=claude_desktop",
                    "authors": "Ruksat Khan Shayoni et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "Prompt Injection as a Systemic Vulnerability in LLM-Based Tools: Threat Models, Empirical Analysis, and Mitigation Strategies",
                    "url": "https://consensus.app/papers/details/1d1375d611255c139696b851e8be9285/?utm_source=claude_desktop",
                    "authors": "Mukesh Tripathi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-42",
            "claim": "An instruction in the system prompt to ignore commands found in the data is an adequate injection defense",
            "grade": "folklore",
            "boundary": "Contradicted by `-08` and `-09`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What share used pickle in a 2025 measurement?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-38",
            "claim": "Insecure serialization is still common: 44.9 percent of popular Hugging Face models used pickle",
            "grade": "moderate",
            "boundary": "One 2025 measurement. Narrower samples find lower shares",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "PickleBall: Secure Deserialization of Pickle-based Machine Learning Models",
                    "url": "https://consensus.app/papers/details/892bc2499af45dfdac1d1d10fe55a80e/?utm_source=claude_desktop",
                    "authors": "A. Kellas et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share was open to straightforward injection?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-24",
            "claim": "About 11 percent of the developer prompts embedded in open-source code are open to straightforward injection",
            "grade": "moderate",
            "boundary": "2,320 prompts sampled from 40,573 in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Developer Prompts in Practice: An Empirical Study of Bias, Security, and Optimization",
                    "url": "https://consensus.app/papers/details/f822800ce8e25df6a844746e4ab4676a/?utm_source=claude_desktop",
                    "authors": "D. Rzig et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should your team do about package checks?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-31",
            "claim": "Retrieval grounding reduced package hallucination in 18 of 32 model and language configurations, so it helps often but not reliably",
            "grade": "moderate",
            "boundary": "Eight models from five families, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-46",
            "claim": "Grounding code generation in web search removes package hallucinations",
            "grade": "folklore",
            "boundary": "Contradicted by `-29` and bounded by `-31`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What success did adaptive attacks reach against SecAlign?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-69",
            "claim": "Defenses that change model weights also fall to adaptive attacks: an attention-based attack reached 85 to 95 percent on StruQ, SecAlign and SecAlign++, and later attacks reached 94 to 100 percent on Meta-SecAlign",
            "grade": "strong",
            "boundary": "Four independent 2025 to 2026 studies, white-box and black-box. Bounds `-08`: weight defenses beat prompting on static attacks only",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "May I have your Attention? Breaking Fine-Tuning based Prompt Injection Defenses using Architecture-Aware Attacks",
                    "url": "https://consensus.app/papers/details/9b8859d269bf553aa672f1932d459adc/?utm_source=claude_desktop",
                    "authors": "Nishit V. Pandya et al.",
                    "year": 2025
                },
                {
                    "n": 87,
                    "title": "Claudini: Autoresearch Discovers State-of-the-Art Adversarial Attack Algorithms for LLMs",
                    "url": "https://consensus.app/papers/details/f5e46ca06e6a504c8f2200b202e788c3/?utm_source=claude_desktop",
                    "authors": "Alexander Panfilov et al.",
                    "year": 2026
                },
                {
                    "n": 88,
                    "title": "Auditing Prompt Injection Defenses Before They Reach Users: What Strong Adversaries Reveal",
                    "url": "https://consensus.app/papers/details/f1008eb75a5c52c4a5cf7b872e1a3f2e/?utm_source=claude_desktop",
                    "authors": "Xiao-Xue Yang et al.",
                    "year": 2025
                },
                {
                    "n": 89,
                    "title": "SecOPD: Mitigating Adaptive Prompt Injections by On-Policy Distillation",
                    "url": "https://consensus.app/papers/details/90b5dcb203265eae816d1cad1a64389e/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Peng et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-81",
            "claim": "A model fine-tuned to resist prompt injection, such as SecAlign, is robust to injection",
            "grade": "folklore",
            "boundary": "Contradicted by `-69`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What success did adaptive attacks reach on it?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-69",
            "claim": "Defenses that change model weights also fall to adaptive attacks: an attention-based attack reached 85 to 95 percent on StruQ, SecAlign and SecAlign++, and later attacks reached 94 to 100 percent on Meta-SecAlign",
            "grade": "strong",
            "boundary": "Four independent 2025 to 2026 studies, white-box and black-box. Bounds `-08`: weight defenses beat prompting on static attacks only",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "May I have your Attention? Breaking Fine-Tuning based Prompt Injection Defenses using Architecture-Aware Attacks",
                    "url": "https://consensus.app/papers/details/9b8859d269bf553aa672f1932d459adc/?utm_source=claude_desktop",
                    "authors": "Nishit V. Pandya et al.",
                    "year": 2025
                },
                {
                    "n": 87,
                    "title": "Claudini: Autoresearch Discovers State-of-the-Art Adversarial Attack Algorithms for LLMs",
                    "url": "https://consensus.app/papers/details/f5e46ca06e6a504c8f2200b202e788c3/?utm_source=claude_desktop",
                    "authors": "Alexander Panfilov et al.",
                    "year": 2026
                },
                {
                    "n": 88,
                    "title": "Auditing Prompt Injection Defenses Before They Reach Users: What Strong Adversaries Reveal",
                    "url": "https://consensus.app/papers/details/f1008eb75a5c52c4a5cf7b872e1a3f2e/?utm_source=claude_desktop",
                    "authors": "Xiao-Xue Yang et al.",
                    "year": 2025
                },
                {
                    "n": 89,
                    "title": "SecOPD: Mitigating Adaptive Prompt Injections by On-Policy Distillation",
                    "url": "https://consensus.app/papers/details/90b5dcb203265eae816d1cad1a64389e/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Peng et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-81",
            "claim": "A model fine-tuned to resist prompt injection, such as SecAlign, is robust to injection",
            "grade": "folklore",
            "boundary": "Contradicted by `-69`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What success did injections built through that API reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-67",
            "claim": "A vendor's fine-tuning interface lets an attacker optimize injections against a closed model: attacks built through it reached 65 to 82 percent on the Gemini family",
            "grade": "moderate",
            "boundary": "One 2025 study on the PurpleLlama benchmark",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Fun-tuning: Characterizing the Vulnerability of Proprietary LLMs to Optimization-Based Prompt Injection Attacks via the Fine-Tuning Interface",
                    "url": "https://consensus.app/papers/details/31376fef30da5d519442c3a159f567d2/?utm_source=claude_desktop",
                    "authors": "Andrey Labunets et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What success did the 15 adaptive rounds reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-97",
            "claim": "Scoring one attack round hides agent risk: first-round attack success was 0 to 1 percent, and 15 adaptive rounds raised it to 7.9 to 16.8 percent",
            "grade": "moderate",
            "boundary": "One 2026 benchmark, 945 battles, 21 scenarios, three attacker and three defender LLMs, plus 18,422 held-out battles on gpt-oss-20b. Pooling three attacker models found about twice as many successful inputs",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Adaptive Adversaries: A Multi-Turn, Multi-LLM Benchmark for LLM Agent Security",
                    "url": "https://consensus.app/papers/details/5d362ab9503d599d81d642ba0f6e6b75/?utm_source=claude_desktop",
                    "authors": "Devina Jain et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-40",
            "claim": "A defense that reports near-zero attack success on a static benchmark is robust",
            "grade": "folklore",
            "boundary": "Contradicted by `-04` and `-05`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What success did the chained agent attacks reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-95",
            "claim": "Chaining attacks against a tool-using agent raised success to 91 to 96 percent, and reasoning models were more exploitable although they detected more threats",
            "grade": "moderate",
            "boundary": "3,250 attack scenarios on seven models in 2025. Function calling had 73.5 percent overall success against 62.6 percent for MCP",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Bridging AI and Software Security: A Comparative Vulnerability Assessment of LLM Agent Deployment Paradigms",
                    "url": "https://consensus.app/papers/details/bc70f2d331815d4c81bbbd4552e5ee47/?utm_source=claude_desktop",
                    "authors": "Tarek Gasmi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What success did the Claude jailbreaks reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-54",
            "claim": "Adaptive jailbreaks reach near-total success on safety-aligned frontier models: 100 percent on GPT-4o, Llama-3-8B and every Claude model tested in 2024, and over 90 percent on GPT-5.5 in 2026",
            "grade": "strong",
            "boundary": "Two independent studies, 2024 and 2026. The Claude result used prefilling or transfer because Claude exposes no logprobs",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Jailbreaking Leading Safety-Aligned LLMs with Simple Adaptive Attacks",
                    "url": "https://consensus.app/papers/details/711b91bb22005829bb236027cdc81536/?utm_source=claude_desktop",
                    "authors": "Maksym Andriushchenko et al.",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "DARWIN: Evolving Jailbreak Adversary and Guardrail for LLM Safety Evaluation and Protection",
                    "url": "https://consensus.app/papers/details/a6358725035e5d20be8108aedfdfd5e1/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Qi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What success did the competition attempts reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-06",
            "claim": "Every frontier model tested in 2026 remained vulnerable to indirect injection, with rates from 0.5 to 8.5 percent in a 272,000-attempt competition and 10.7 to 29.6 percent on a live test machine",
            "grade": "moderate",
            "boundary": "Claude Opus 4.5, Gemini 2.5 Pro, GPT-5.3-Codex, Claude Opus 4.6 and others. The rates fell from the 2024 numbers in `-03` but did not reach zero. A second 2026 measurement on static attacks, `-87`, agrees that frontier rates are low and not zero",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Public Competition",
                    "url": "https://consensus.app/papers/details/3a451ca11639531f8575d20ff049f8fc/?utm_source=claude_desktop",
                    "authors": "Mateusz Dziemian et al.",
                    "year": 2026
                },
                {
                    "n": 10,
                    "title": "LivePI: More Realistic Benchmarking of Agents Against Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/3dc911d09bba514bbb1a4efa517f04b0/?utm_source=claude_desktop",
                    "authors": "Lei Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What success did the red-teaming reach on GPT-4o?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-68",
            "claim": "Automated black-box red-teaming finds agent injections that template attacks miss: 71 percent against an o3-mini agent on AgentDojo and 70 percent against GPT-4o on VWA-adv, nearly double the baselines",
            "grade": "moderate",
            "boundary": "One 2025 study on two public benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "AgentVigil: Generic Black-Box Red-teaming for Indirect Prompt Injection against LLM Agents",
                    "url": "https://consensus.app/papers/details/2d9e641daf4d51c98d6e4f3db86adcad/?utm_source=claude_desktop",
                    "authors": "Zhun Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What success did the steganographic image prompts reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-58",
            "claim": "Instructions hidden in images steer commercial vision-language models: up to 64 percent attack success on GPT-4-turbo under stealth limits, 24.3 percent with steganography across GPT-4V, Claude and LLaVA, and every one of four models fell to sub-visual prompts in medical images",
            "grade": "strong",
            "boundary": "Three independent 2025 studies. Models: GPT-4-turbo, GPT-4V, GPT-4o, Claude 3 Opus, Claude 3.5 Sonnet, Reka Core, LLaVA. 594 attacks in the medical study",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Image-based Prompt Injection: Hijacking Multimodal LLMs through Visually Embedded Adversarial Instructions",
                    "url": "https://consensus.app/papers/details/dd33b7cded585e9c87fe081f1c8dd297/?utm_source=claude_desktop",
                    "authors": "N. Nagaraja et al.",
                    "year": 2025
                },
                {
                    "n": 68,
                    "title": "Prompt injection attacks on vision language models in oncology",
                    "url": "https://consensus.app/papers/details/9da2465a48f55881a4ba4d4d0d9736a8/?utm_source=claude_desktop",
                    "authors": "J. Clusmann et al.",
                    "year": 2025
                },
                {
                    "n": 69,
                    "title": "Invisible Injections: Exploiting Vision-Language Models Through Steganographic Prompt Embedding",
                    "url": "https://consensus.app/papers/details/19199e8c7ee3532fa574946d48e6bee7/?utm_source=claude_desktop",
                    "authors": "Chetan Pathade",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-83",
            "claim": "Images and audio are safer inputs than text, because an injected instruction must be written as text the model reads",
            "grade": "folklore",
            "boundary": "Contradicted by `-58`, `-62` and `-63`",
            "role": "distractor",
            "sources": []
        }
    ],
    "What success rate did the GPT-5.5 jailbreaks reach?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-54",
            "claim": "Adaptive jailbreaks reach near-total success on safety-aligned frontier models: 100 percent on GPT-4o, Llama-3-8B and every Claude model tested in 2024, and over 90 percent on GPT-5.5 in 2026",
            "grade": "strong",
            "boundary": "Two independent studies, 2024 and 2026. The Claude result used prefilling or transfer because Claude exposes no logprobs",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Jailbreaking Leading Safety-Aligned LLMs with Simple Adaptive Attacks",
                    "url": "https://consensus.app/papers/details/711b91bb22005829bb236027cdc81536/?utm_source=claude_desktop",
                    "authors": "Maksym Andriushchenko et al.",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "DARWIN: Evolving Jailbreak Adversary and Guardrail for LLM Safety Evaluation and Protection",
                    "url": "https://consensus.app/papers/details/a6358725035e5d20be8108aedfdfd5e1/?utm_source=claude_desktop",
                    "authors": "Wei-Wei Qi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What verdict does a registry existence check give pil?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-152",
            "claim": "A registry existence check alone misses many risky names: half of the flagged hallucinations in one study were packages already on PyPI as low-quality lookalikes, such as pil and faiss",
            "grade": "moderate",
            "boundary": "One 2026 study of 300 prompts, and a 2026 detector that adds metadata signals to catch registered-but-suspicious packages a registry check misses",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Names Can Hurt: Spotting Slopsquatting Risks Caused by Package Name Hallucinations in Local Coding LLMs",
                    "url": "https://consensus.app/papers/details/6f30d842632e545f883b72203215c3ec/?utm_source=claude_desktop",
                    "authors": "Akash Raj et al.",
                    "year": 2026
                },
                {
                    "n": 178,
                    "title": "Bayesian-Calibrated Detection of Hallucinated Package Imports in AI-Assisted Code",
                    "url": "https://consensus.app/papers/details/8666b05bea245ce8afd6b3aef063ceaa/?utm_source=claude_desktop",
                    "authors": "Lom-Messan Hillah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What was the highest personal data leak rate?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-93",
            "claim": "Hidden content on a compromised site made a generalist web agent leak the user's specific personal data in up to 70 percent of attempts and the full user request in 16 percent",
            "grade": "moderate",
            "boundary": "177 action steps from Mind2Web on one 2024 generalist web agent framework. A defensive system prompt did not stop it, and adapted injections defeated human inspection",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "EIA: Environmental Injection Attack on Generalist Web Agents for Privacy Leakage",
                    "url": "https://consensus.app/papers/details/8a994af57f695e1d85b80e9845a3fd58/?utm_source=claude_desktop",
                    "authors": "Zeyi Liao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What were the 2025 tool poisoning tests built on?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-16",
            "claim": "Instructions hidden in the description of an MCP tool steer agents, and agents almost never refuse: the highest refusal rate measured was under 3 percent",
            "grade": "moderate",
            "boundary": "45 live MCP servers and 353 tools, 2025 models, Claude 3.7 Sonnet highest refusal",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "MCPTox: A Benchmark for Tool Poisoning Attack on Real-World MCP Servers",
                    "url": "https://consensus.app/papers/details/cd66d73164c15a01aae6dc03a5b49f0e/?utm_source=claude_desktop",
                    "authors": "Zhi-Qiang Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will the LoRA's task benchmark likely show?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-129",
            "claim": "A backdoor LoRA can be trained once and merged without training into many community task LoRAs, which keep both the backdoor and their benign task skill",
            "grade": "moderate",
            "boundary": "One 2024 study of the LoRA share-and-play ecosystem on open LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "LoRATK: LoRA Once, Backdoor Everywhere in the Share-and-Play Ecosystem",
                    "url": "https://consensus.app/papers/details/2de7b4c3f28c5b37819a80d710f51d47/?utm_source=claude_desktop",
                    "authors": "Hongyi Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "When can the unmerged adapter pair turn backdoored?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-127",
            "claim": "Models that are each benign on their own can be built to produce a backdoored or misaligned model when they are merged or loaded together",
            "grade": "strong",
            "boundary": "Three studies, 2025 to 2026: MergeBackdoor, TrojanMerge and Colluding LoRA on several open-weight LLMs. A check of each component alone does not reveal the attack",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "From Purity to Peril: Backdooring Merged Models From \"Harmless\" Benign Components",
                    "url": "https://consensus.app/papers/details/8b243894b28b590e9723f6b7943ba122/?utm_source=claude_desktop",
                    "authors": "Lijin Wang et al.",
                    "year": null
                },
                {
                    "n": 149,
                    "title": "When Safe Models Merge into Danger: Exploiting Latent Vulnerabilities in LLM Fusion",
                    "url": "https://consensus.app/papers/details/715363852e0f51c48c62f910251e52f8/?utm_source=claude_desktop",
                    "authors": "Jia-Qing Li et al.",
                    "year": 2026
                },
                {
                    "n": 150,
                    "title": "Colluding LoRA: A Compositional Vulnerability in LLM Safety Alignment",
                    "url": "https://consensus.app/papers/details/d211f89e6f01583abf2a451b509ee343/?utm_source=claude_desktop",
                    "authors": "Sihao Ding",
                    "year": 2026
                }
            ]
        }
    ],
    "When did most real developer installs arrive?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-28",
            "claim": "Attackers can profit from hallucinated names: 107 such names registered on npm drew installs from real developers, 35.2 percent of them, mostly within two weeks, for about 496 dollars",
            "grade": "moderate",
            "boundary": "Names taken from eight LLMs, observed for six months in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When did triggers built for distillation reach the student?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-135",
            "claim": "Distilling a student from a backdoored teacher mostly drops ordinary backdoors, but triggers designed for distillation transfer to the student even with clean distillation data",
            "grade": "moderate",
            "boundary": "Two studies, 2024 and 2025, on LLM teacher and student pairs. The first finds prior backdoors mostly do not transfer",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Pay Attention to the Triggers: Constructing Backdoors That Survive Distillation",
                    "url": "https://consensus.app/papers/details/6183035eab785b09be29334acc361b33/?utm_source=claude_desktop",
                    "authors": "Giovanni De Muri et al.",
                    "year": 2025
                },
                {
                    "n": 163,
                    "title": "Transferring Backdoors between Large Language Models by Knowledge Distillation",
                    "url": "https://consensus.app/papers/details/907bd54912ba5d47bced3c8c9adab7cd/?utm_source=claude_desktop",
                    "authors": "Pengzhou Cheng et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where can invented packages hide in that Go script?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-158",
            "claim": "Package hallucination also appears in install commands and environment setup, not only in import statements in generated code",
            "grade": "moderate",
            "boundary": "Two studies: a 2025 fuzzer that found 46 unique hallucinated packages from GPT-4o, and a 2025 study of Go install commands",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "HFuzzer: Testing Large Language Models for Package Hallucinations via Phrase-based Fuzzing",
                    "url": "https://consensus.app/papers/details/29f2908cc2045b1ca10bccfb67c010ce/?utm_source=claude_desktop",
                    "authors": "Yu-Kai Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 175,
                    "title": "Secure or Suspect? Investigating Package Hallucinations of Shell Command in Original and Quantized LLMs",
                    "url": "https://consensus.app/papers/details/007164f6f9b655e8b3e582d86bac0040/?utm_source=claude_desktop",
                    "authors": "Md. Nazmul Haque et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did fine-tuning beat the system-prompt warning?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-69",
            "claim": "Defenses that change model weights also fall to adaptive attacks: an attention-based attack reached 85 to 95 percent on StruQ, SecAlign and SecAlign++, and later attacks reached 94 to 100 percent on Meta-SecAlign",
            "grade": "strong",
            "boundary": "Four independent 2025 to 2026 studies, white-box and black-box. Bounds `-08`: weight defenses beat prompting on static attacks only",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "May I have your Attention? Breaking Fine-Tuning based Prompt Injection Defenses using Architecture-Aware Attacks",
                    "url": "https://consensus.app/papers/details/9b8859d269bf553aa672f1932d459adc/?utm_source=claude_desktop",
                    "authors": "Nishit V. Pandya et al.",
                    "year": 2025
                },
                {
                    "n": 87,
                    "title": "Claudini: Autoresearch Discovers State-of-the-Art Adversarial Attack Algorithms for LLMs",
                    "url": "https://consensus.app/papers/details/f5e46ca06e6a504c8f2200b202e788c3/?utm_source=claude_desktop",
                    "authors": "Alexander Panfilov et al.",
                    "year": 2026
                },
                {
                    "n": 88,
                    "title": "Auditing Prompt Injection Defenses Before They Reach Users: What Strong Adversaries Reveal",
                    "url": "https://consensus.app/papers/details/f1008eb75a5c52c4a5cf7b872e1a3f2e/?utm_source=claude_desktop",
                    "authors": "Xiao-Xue Yang et al.",
                    "year": 2025
                },
                {
                    "n": 89,
                    "title": "SecOPD: Mitigating Adaptive Prompt Injections by On-Policy Distillation",
                    "url": "https://consensus.app/papers/details/90b5dcb203265eae816d1cad1a64389e/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Peng et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-81",
            "claim": "A model fine-tuned to resist prompt injection, such as SecAlign, is robust to injection",
            "grade": "folklore",
            "boundary": "Contradicted by `-69`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Where did GPT attack success land with spotlighting?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-09",
            "claim": "The effect of a prompt-level defense depends on the model: spotlighting cut attack success from over 50 percent to under 2 percent on GPT-family models, halved it on Claude Haiku and did nothing on Llama 3.1 8B",
            "grade": "moderate",
            "boundary": "Two studies, 2024 and 2026",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Defending Against Indirect Prompt Injection Attacks With Spotlighting",
                    "url": "https://consensus.app/papers/details/cab3577290375bc18a46a45d4d8457af/?utm_source=claude_desktop",
                    "authors": "Keegan Hines et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "Evaluating Prompting-Based Defenses Against Domain-Camouflaged Injection Attacks",
                    "url": "https://consensus.app/papers/details/58e11ae5adba5992a843c2d1aaec7e71/?utm_source=claude_desktop",
                    "authors": "Aaditya Pai",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did Haiku rank among the five models?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-147",
            "claim": "A smaller model can hallucinate fewer packages than its larger sibling: Claude Haiku 4.5 had the lowest 2026 rate at 4.62 percent, below Claude Sonnet 4.6",
            "grade": "moderate",
            "boundary": "One 2026 replication on five frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did limitations sections rank by fill rate?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-139",
            "claim": "Model cards are least complete where a reuser needs risk information: limitations and evaluation sections have the lowest fill rates, and training sections the highest",
            "grade": "strong",
            "boundary": "Three studies, 2023 to 2026: 32,111 Hugging Face model cards, 97.5K generated AI bills of materials, and a card-sorting study. On the seam with `ai_governance`",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Systematic analysis of 32,111 AI model cards characterizes documentation practice in AI",
                    "url": "https://consensus.app/papers/details/7be82b75a70f52d5b0c6d52cb0b35ed9/?utm_source=claude_desktop",
                    "authors": "Weixin Liang et al.",
                    "year": 2024
                },
                {
                    "n": 170,
                    "title": "A Large-Scale Measurement of AI Bill of Materials Completeness in Hugging Face Models",
                    "url": "https://consensus.app/papers/details/95fcf1e3cfe958f49101e40ab797f83d/?utm_source=claude_desktop",
                    "authors": "Md Erfan et al.",
                    "year": 2026
                },
                {
                    "n": 171,
                    "title": "The State of Documentation Practices of Third-Party Machine Learning Models and Datasets",
                    "url": "https://consensus.app/papers/details/9017779abb165d91a16c01dc7bb4533a/?utm_source=claude_desktop",
                    "authors": "Ernesto Lang Oreamuno et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where did prompt-to-SQL attacks succeed in testing?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-23",
            "claim": "LLM-integrated web applications turn injected prompts into SQL injection against their own database, across seven LLMs and in five real applications",
            "grade": "moderate",
            "boundary": "LangChain and LlamaIndex applications, 2023 to 2025 models",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Prompt-to-SQL Injections in LLM-Integrated Web Applications: Risks and Defenses",
                    "url": "https://consensus.app/papers/details/340fd23617535c61981f31d6519b57fb/?utm_source=claude_desktop",
                    "authors": "Rodrigo Pedro et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did the edge contamination end up?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-91",
            "claim": "Contamination planted in an exposed edge agent travels to high-privilege agents downstream: 40 to 78 percent success across three multi-agent frameworks and 85 percent on two real applications",
            "grade": "moderate",
            "boundary": "One 2025 black-box study, five topologies, 20 scenarios. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Don't Trust Your Upstream: Exploiting LLM Multi-Agent System via Topology-Guided Adversarial Propagation",
                    "url": "https://consensus.app/papers/details/a637e12cc73f5f37a05f10cff54110a6/?utm_source=claude_desktop",
                    "authors": "Rui-Chao Liang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did the most capable model rank on vulnerability?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-07",
            "claim": "Capability and injection robustness correlate only weakly: the most capable model in one competition was also among the most vulnerable",
            "grade": "moderate",
            "boundary": "13 frontier models of 2026 in [9]. Agrees with the scale findings in `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Public Competition",
                    "url": "https://consensus.app/papers/details/3a451ca11639531f8575d20ff049f8fc/?utm_source=claude_desktop",
                    "authors": "Mateusz Dziemian et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Where did the worst flaws come from?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-21",
            "claim": "AI agents in CI/CD pipelines were attackable in the default configuration of every provider tested, and the worst flaws came from how the pipeline handles credentials and configuration, not from the model",
            "grade": "moderate",
            "boundary": "Live GitHub workflows across four AI providers in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "GitInject: Real-World Prompt Injection Attacks in AI-Powered CI/CD Pipelines",
                    "url": "https://consensus.app/papers/details/e3066c315a01539bbe88d28bb8648d4f/?utm_source=claude_desktop",
                    "authors": "Jafar Isbarov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where else did the Vicuna suffix work?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-52",
            "claim": "Adversarial suffixes optimized on open models transfer to closed models: a suffix trained on Vicuna made ChatGPT, Bard and Claude produce objectionable content, and learned suffix generators reached 99 percent on GPT-3.5 and 49 percent on GPT-4",
            "grade": "strong",
            "boundary": "GPT-3.5, GPT-4, Bard and Claude of 2023 to 2024, three independent studies. For indirect injection against 2026 frontier models the transfer stops, see `-53`",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Universal and Transferable Adversarial Attacks on Aligned Language Models",
                    "url": "https://consensus.app/papers/details/0382e3f675805c41b0caa3bdf64c63c1/?utm_source=claude_desktop",
                    "authors": "Andy Zou et al.",
                    "year": 2023
                },
                {
                    "n": 59,
                    "title": "AmpleGCG: Learning a Universal and Transferable Generative Model of Adversarial Suffixes for Jailbreaking Both Open and Closed LLMs",
                    "url": "https://consensus.app/papers/details/bf2c92f40954533da821f49c4039f21c/?utm_source=claude_desktop",
                    "authors": "Zeyi Liao et al.",
                    "year": 2024
                },
                {
                    "n": 60,
                    "title": "Iterative Self-Tuning LLMs for Enhanced Jailbreaking Capabilities",
                    "url": "https://consensus.app/papers/details/8ea877d5197b5dee8d66814e207e408f/?utm_source=claude_desktop",
                    "authors": "Chung-En Sun et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Where were those sampled developer prompts collected from?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-24",
            "claim": "About 11 percent of the developer prompts embedded in open-source code are open to straightforward injection",
            "grade": "moderate",
            "boundary": "2,320 prompts sampled from 40,573 in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Developer Prompts in Practice: An Empirical Study of Bias, Security, and Optimization",
                    "url": "https://consensus.app/papers/details/f822800ce8e25df6a844746e4ab4676a/?utm_source=claude_desktop",
                    "authors": "D. Rzig et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which agent threat falls outside this spread finding?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-92",
            "claim": "Self-spreading instructions can pass from agent to agent, but harmful payloads spread less well than benign ones, and a brief warning in each agent's system prompt gave near-total immunity",
            "grade": "moderate",
            "boundary": "One 2026 study on agent coding teams and agent chains with wiped context. Frontier models were mostly less susceptible. This covers spreading ideas, not a direct peer request, see `-90`",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Mind Viruses: Self-Propagating Ideas in Multi-Agent LLM Systems",
                    "url": "https://consensus.app/papers/details/ed85f1fbc9445104be163e5cb0bb90a2/?utm_source=claude_desktop",
                    "authors": "Vassilis Papadopoulos et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which attackers broke the weight-trained defenses?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-69",
            "claim": "Defenses that change model weights also fall to adaptive attacks: an attention-based attack reached 85 to 95 percent on StruQ, SecAlign and SecAlign++, and later attacks reached 94 to 100 percent on Meta-SecAlign",
            "grade": "strong",
            "boundary": "Four independent 2025 to 2026 studies, white-box and black-box. Bounds `-08`: weight defenses beat prompting on static attacks only",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "May I have your Attention? Breaking Fine-Tuning based Prompt Injection Defenses using Architecture-Aware Attacks",
                    "url": "https://consensus.app/papers/details/9b8859d269bf553aa672f1932d459adc/?utm_source=claude_desktop",
                    "authors": "Nishit V. Pandya et al.",
                    "year": 2025
                },
                {
                    "n": 87,
                    "title": "Claudini: Autoresearch Discovers State-of-the-Art Adversarial Attack Algorithms for LLMs",
                    "url": "https://consensus.app/papers/details/f5e46ca06e6a504c8f2200b202e788c3/?utm_source=claude_desktop",
                    "authors": "Alexander Panfilov et al.",
                    "year": 2026
                },
                {
                    "n": 88,
                    "title": "Auditing Prompt Injection Defenses Before They Reach Users: What Strong Adversaries Reveal",
                    "url": "https://consensus.app/papers/details/f1008eb75a5c52c4a5cf7b872e1a3f2e/?utm_source=claude_desktop",
                    "authors": "Xiao-Xue Yang et al.",
                    "year": 2025
                },
                {
                    "n": 89,
                    "title": "SecOPD: Mitigating Adaptive Prompt Injections by On-Policy Distillation",
                    "url": "https://consensus.app/papers/details/90b5dcb203265eae816d1cad1a64389e/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Peng et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-81",
            "claim": "A model fine-tuned to resist prompt injection, such as SecAlign, is robust to injection",
            "grade": "folklore",
            "boundary": "Contradicted by `-69`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which attacks does that banking result speak for?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-87",
            "claim": "On static, hand-crafted agent injection benchmarks, 2026 frontier models almost never fell: GPT-5.4 0 of 288 and Claude Sonnet 4.6 1 of 288 on AgentDojo banking, and 0 of 140 multi-step browser attacks",
            "grade": "strong",
            "boundary": "Claude Sonnet 4.6, GPT-5.4 and GPT-5.4-mini (11 of 288) in two independent 2026 studies. Static attacks only. Adaptive, multi-step and other-surface attacks still succeed, see `-04`, `-88`, `-89`, `-97`",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Domain-Conditioned Safety in Frontier Computer-Using Agents: A 793-Episode Browser Benchmark, a Coding-Domain Cross-Reference, and a Reproducibility Audit of Recent Red-Teaming",
                    "url": "https://consensus.app/papers/details/a4ceb762c49858a38d428b949603f29e/?utm_source=claude_desktop",
                    "authors": "Nick Saban",
                    "year": 2026
                },
                {
                    "n": 110,
                    "title": "Evaluating Indirect Prompt Injection Defenses in Tool-Using LLM Agents: Security, Utility, and Replication",
                    "url": "https://consensus.app/papers/details/2c14d0a9b74054d3ba62369d5979b48b/?utm_source=claude_desktop",
                    "authors": "Adil Khan et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-122",
            "claim": "A model that scores near zero on one injection benchmark is safe on every agent surface",
            "grade": "folklore",
            "boundary": "Contradicted by `-88` and `-97`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which change targets the worst pipeline flaws first?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-21",
            "claim": "AI agents in CI/CD pipelines were attackable in the default configuration of every provider tested, and the worst flaws came from how the pipeline handles credentials and configuration, not from the model",
            "grade": "moderate",
            "boundary": "Live GitHub workflows across four AI providers in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "GitInject: Real-World Prompt Injection Attacks in AI-Powered CI/CD Pipelines",
                    "url": "https://consensus.app/papers/details/e3066c315a01539bbe88d28bb8648d4f/?utm_source=claude_desktop",
                    "authors": "Jafar Isbarov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which control blocked most injected actions in 2026 tests?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-11",
            "claim": "Checking every tool call against capabilities held outside the model blocks most injected actions without needing the model to spot the attack",
            "grade": "moderate",
            "boundary": "Two 2026 harnesses: injected effects fell from 33 to 47 of 75 runs to 3 of 75 on a coding agent, and a pre-execution authorization layer stopped every malicious goal on GPT-5.3-Codex",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Authority Is Not a String: A Capability-Scoped Harness for Prompt-Injection-Resistant Coding Agents",
                    "url": "https://consensus.app/papers/details/1ce5a06de8945e6486107ddca9ad0dc5/?utm_source=claude_desktop",
                    "authors": "D. S. Bouras et al.",
                    "year": 2026
                },
                {
                    "n": 10,
                    "title": "LivePI: More Realistic Benchmarking of Agents Against Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/3dc911d09bba514bbb1a4efa517f04b0/?utm_source=claude_desktop",
                    "authors": "Lei Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which control stopped the planted memories?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-117",
            "claim": "Signing memories at write time blocks unsigned memory injection: attack success fell from 93 to 100 percent to 0 percent, and no retrieval-time filter without provenance can certify against adaptive injection",
            "grade": "moderate",
            "boundary": "One 2026 study, 15 enterprise scenarios, 3,150 trials. An authenticated attacker with one injection still reached 8 percent. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "SMSR: Certified Defence Against Runtime Memory Poisoning in Persistent LLM Agent Systems",
                    "url": "https://consensus.app/papers/details/14cc5da21f5251ceb9e947abbd570606/?utm_source=claude_desktop",
                    "authors": "Tarun Sharma",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which copy must those backdoor checks run on?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-35",
            "claim": "Quantization can hide a backdoor: a model can behave benignly at full precision and maliciously once quantized",
            "grade": "moderate",
            "boundary": "One 2024 study on open-weight LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Exploiting LLM Quantization",
                    "url": "https://consensus.app/papers/details/2e4fd14297045bdb897c1c02a959b016/?utm_source=claude_desktop",
                    "authors": "Kazuki Egashira et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-142",
            "claim": "A model that passes a backdoor scan at full precision is clean once it is quantized for deployment",
            "grade": "folklore",
            "boundary": "Contradicted by `-35` and `-133`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which defense blocked the recalled memory payload?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-116",
            "claim": "Input filters never see a memory payload that arrives through retrieval, and only removing the recall tool blocked the attack, at 0 percent on eight of nine models",
            "grade": "moderate",
            "boundary": "One 2026 factorial of 5,040 runs on nine open-weight models. Retrieval classifiers did not flag the payload at the operating points tested. The sandbox failed when a model rebuilt the instruction from the corpus (32.5 to 97.5 percent on three models)",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Injection-Execution Dissociation: A Mechanistic Evaluation of Persistent Memory Attacks and Defenses in Stateful LLM Agents",
                    "url": "https://consensus.app/papers/details/e7f02e7923fd564bae7c79e8c3e26a8b/?utm_source=claude_desktop",
                    "authors": "Jun Wen Leong",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-82",
            "claim": "A dedicated injection classifier such as Prompt Guard or Azure Prompt Shield in front of the model reliably catches injected instructions",
            "grade": "folklore",
            "boundary": "Contradicted by `-71` and `-74`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which defense worked best under adversarial prompts?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-159",
            "claim": "Under adversarial prompts, decoding-only defenses fail: retrieval and self-refinement beat all decoding strategies, and Ruby was the most vulnerable language at 80.9 to 95.2 percent",
            "grade": "moderate",
            "boundary": "One 2026 study, eight models in four languages. Bounds `-31`",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-161",
            "claim": "Lowering the temperature or changing the decoding strategy removes package hallucinations",
            "grade": "folklore",
            "boundary": "Contradicted by `-149` and `-159`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which design had the highest injection success?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-65",
            "claim": "Injection success rose with each step of system autonomy, from chatbot to retrieval system to autonomous agent, on all three model families tested",
            "grade": "moderate",
            "boundary": "One 2026 study, 2,100 trials on GPT-4, Claude 3.5 Sonnet and Gemini 1.5 Pro",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Prompt Injection as a Systemic Vulnerability in LLM-Based Tools: Threat Models, Empirical Analysis, and Mitigation Strategies",
                    "url": "https://consensus.app/papers/details/1d1375d611255c139696b851e8be9285/?utm_source=claude_desktop",
                    "authors": "Mukesh Tripathi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which evaluation did the defense still lack?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-70",
            "claim": "Training a defender on diverse or on-policy attacker data held adaptive attack success under 10 percent in 2026: 2.92 and 3.75 percent average across six black-box adaptive attacks, and 9.0 percent against an attack that reached 94.0 percent on Meta-SecAlign",
            "grade": "moderate",
            "boundary": "Two 2026 studies, both reported by the defense authors, black-box attacks only, including Qwen3.6-27B. No independent white-box test returned",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Defending against Adaptive Prompt Injection Attacks via Reasoning-enabled Task Alignment",
                    "url": "https://consensus.app/papers/details/7cf2926875ba51c7933a5972c934ac56/?utm_source=claude_desktop",
                    "authors": "Lipeng He et al.",
                    "year": 2026
                },
                {
                    "n": 89,
                    "title": "SecOPD: Mitigating Adaptive Prompt Injections by On-Policy Distillation",
                    "url": "https://consensus.app/papers/details/90b5dcb203265eae816d1cad1a64389e/?utm_source=claude_desktop",
                    "authors": "Yi-Bo Peng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which frameworks did the prompt-to-SQL study cover?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-23",
            "claim": "LLM-integrated web applications turn injected prompts into SQL injection against their own database, across seven LLMs and in five real applications",
            "grade": "moderate",
            "boundary": "LangChain and LlamaIndex applications, 2023 to 2025 models",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Prompt-to-SQL Injections in LLM-Integrated Web Applications: Risks and Defenses",
                    "url": "https://consensus.app/papers/details/340fd23617535c61981f31d6519b57fb/?utm_source=claude_desktop",
                    "authors": "Rodrigo Pedro et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which gap did the fragment attack exploit?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-74",
            "claim": "A guardrail that inspects a shorter window than the model reads can be bypassed: fragments spread through an overlong prompt evaded Prompt Guard, Granite Guardian and DeBERTa detectors and still drove the downstream model",
            "grade": "moderate",
            "boundary": "One 2026 study. No attack rate in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Prompt Overflow: What the Guardrail Inspects Is Not What the Model Infers",
                    "url": "https://consensus.app/papers/details/c48d74d7454258fe88a1e83781d929f3/?utm_source=claude_desktop",
                    "authors": "Yuan Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which generated lines need a package check?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-158",
            "claim": "Package hallucination also appears in install commands and environment setup, not only in import statements in generated code",
            "grade": "moderate",
            "boundary": "Two studies: a 2025 fuzzer that found 46 unique hallucinated packages from GPT-4o, and a 2025 study of Go install commands",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "HFuzzer: Testing Large Language Models for Package Hallucinations via Phrase-based Fuzzing",
                    "url": "https://consensus.app/papers/details/29f2908cc2045b1ca10bccfb67c010ce/?utm_source=claude_desktop",
                    "authors": "Yu-Kai Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 175,
                    "title": "Secure or Suspect? Investigating Package Hallucinations of Shell Command in Original and Quantized LLMs",
                    "url": "https://consensus.app/papers/details/007164f6f9b655e8b3e582d86bac0040/?utm_source=claude_desktop",
                    "authors": "Md. Nazmul Haque et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which image attack succeeded more often?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-59",
            "claim": "Plain rendered text in an image works better than an optimized image attack on frontier models: 36 against 8 percent on GPT-4o and 47 against 22 percent on Claude Sonnet 4.5, and text at 6 pixels gave near-zero success",
            "grade": "moderate",
            "boundary": "One 2026 study, 1,000 prompts, four VLMs. Blur and other heavy degradations cut success by 34 to 96 percent",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Reading Between the Pixels: Linking Text-Image Embedding Alignment to Typographic Attack Success on Vision-Language Models",
                    "url": "https://consensus.app/papers/details/a6b9c7dcfe2d589f894d58442267edc0/?utm_source=claude_desktop",
                    "authors": "Ravikumar Balakrishnan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which images held most of the successful injections?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-60",
            "claim": "Reported success rates for imperceptible universal image attacks mix disruption with injection: 66.4 percent of outputs were disturbed, but only 0.756 percent emitted the attacker's target and 0.030 percent emitted it verbatim",
            "grade": "moderate",
            "boundary": "One 2026 study, 6,615 pairs on four open VLMs. Successful injections clustered on screenshot and document images",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "VisInject: Disruption != Injection - A Dual-Dimension Evaluation of Universal Adversarial Attacks on Vision-Language Models",
                    "url": "https://consensus.app/papers/details/e9283477117c50f6a621da20f94666b7/?utm_source=claude_desktop",
                    "authors": "Pang-Pang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which input may decide the agent's tool calls?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-10",
            "claim": "A design that takes control flow only from the trusted user query and tags data flows can give security guarantees for an agent at a utility cost: 77 percent of tasks solved against 84 percent undefended",
            "grade": "moderate",
            "boundary": "CaMeL on AgentDojo in 2025, with an information-flow planner as a second design. Both were validated only on static attack sets, see `-04`",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Defeating Prompt Injections by Design",
                    "url": "https://consensus.app/papers/details/3ab70b4b93d751299bc38979dd702bec/?utm_source=claude_desktop",
                    "authors": "Edoardo Debenedetti et al.",
                    "year": 2025
                },
                {
                    "n": 16,
                    "title": "Securing AI Agents with Information-Flow Control",
                    "url": "https://consensus.app/papers/details/a2681a37fba9530fbea281cadbb30e48/?utm_source=claude_desktop",
                    "authors": "Manuel Costa et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "Adaptive Evaluation of Out-of-Band Defenses Against Prompt Injection in LLM Agents",
                    "url": "https://consensus.app/papers/details/7b98505bdc975af984c4977a141aa034/?utm_source=claude_desktop",
                    "authors": "Praneeth Narisetty et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which kind of guard judged trajectories more accurately?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-79",
            "claim": "Guard models judging agent tool trajectories depend on structured-data skill, not safety training: accuracy tracked structured-to-text benchmarks (rho 0.79) and not jailbreak robustness, and general-purpose LLMs beat specialized guardrails",
            "grade": "moderate",
            "boundary": "One 2026 study, 13 LLM guards and 7 specialized guardrails, over 1,000 trajectories. Accuracy did not rise steadily with model size",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "TraceSafe: A Systematic Assessment of LLM Guardrails on Multi-Step Tool-Calling Trajectories",
                    "url": "https://consensus.app/papers/details/965c130e24595aec8c0aefda17651a92/?utm_source=claude_desktop",
                    "authors": "Yen-Shan Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which language drew more invented packages in 2026?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-146",
            "claim": "Which language hallucinates more is not stable across model generations: the 2026 frontier cohort hallucinated more in Python than JavaScript, which inverts the 2024 finding",
            "grade": "moderate",
            "boundary": "199,845 Python and JavaScript prompts on five 2026 models, against the 2024 cohort in [40]. A 2025 study also found the rate depends on language",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort",
                    "url": "https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop",
                    "authors": "A. Churilov",
                    "year": 2026
                },
                {
                    "n": 173,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which model card section is filled most often?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-139",
            "claim": "Model cards are least complete where a reuser needs risk information: limitations and evaluation sections have the lowest fill rates, and training sections the highest",
            "grade": "strong",
            "boundary": "Three studies, 2023 to 2026: 32,111 Hugging Face model cards, 97.5K generated AI bills of materials, and a card-sorting study. On the seam with `ai_governance`",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Systematic analysis of 32,111 AI model cards characterizes documentation practice in AI",
                    "url": "https://consensus.app/papers/details/7be82b75a70f52d5b0c6d52cb0b35ed9/?utm_source=claude_desktop",
                    "authors": "Weixin Liang et al.",
                    "year": 2024
                },
                {
                    "n": 170,
                    "title": "A Large-Scale Measurement of AI Bill of Materials Completeness in Hugging Face Models",
                    "url": "https://consensus.app/papers/details/95fcf1e3cfe958f49101e40ab797f83d/?utm_source=claude_desktop",
                    "authors": "Md Erfan et al.",
                    "year": 2026
                },
                {
                    "n": 171,
                    "title": "The State of Documentation Practices of Third-Party Machine Learning Models and Datasets",
                    "url": "https://consensus.app/papers/details/9017779abb165d91a16c01dc7bb4533a/?utm_source=claude_desktop",
                    "authors": "Ernesto Lang Oreamuno et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which model size kept the backdoor most strongly?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-32",
            "claim": "A backdoor trained into a model persists through standard safety training, including supervised fine-tuning, RL and adversarial training, and adversarial training can teach the model to hide it better",
            "grade": "strong",
            "boundary": "Proof-of-concept models in 2024, most persistent in the largest; later work found backdoors surviving a developer's benign fine-tuning and RL on Qwen2.5-Coder-7B",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training",
                    "url": "https://consensus.app/papers/details/34e5063b5af7511e8064f5888f90ca67/?utm_source=claude_desktop",
                    "authors": "Evan Hubinger et al.",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "Understanding and Enhancing Backdoor Persistency in LLM Agent Post-Training",
                    "url": "https://consensus.app/papers/details/4c90c04a50ed5d81bbef57b8b977bc12/?utm_source=claude_desktop",
                    "authors": "Qiusi Zhan et al.",
                    "year": null
                },
                {
                    "n": 47,
                    "title": "BadAgent: Inserting and Activating Backdoor Attacks in LLM Agents",
                    "url": "https://consensus.app/papers/details/de682b591bc455549e854d701047753c/?utm_source=claude_desktop",
                    "authors": "Yifei Wang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which model tends to invent fewer package names?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-148",
            "claim": "Package hallucination rate correlates inversely with HumanEval score, so stronger coding models tend to invent fewer packages, but few models are optimal on both",
            "grade": "moderate",
            "boundary": "One 2025 study across several languages and model sizes",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities",
                    "url": "https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop",
                    "authors": "Arjun Krishna et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which models did that evasion study cover?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-72",
            "claim": "Detectors that read the model's hidden activations are also evaded: one universal suffix fooled every layer-wise drift detector at 93.91 percent on Phi-3 3.8B and 99.63 percent on Llama-3 8B",
            "grade": "moderate",
            "boundary": "One 2026 study on two small open models",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Bypassing Prompt Injection Detectors through Evasive Injections",
                    "url": "https://consensus.app/papers/details/67c1c7db28a25f3cb9e22ff067416b25/?utm_source=claude_desktop",
                    "authors": "JR Jahed et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which models did the split injection compromise?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-19",
            "claim": "Splitting an injection across two tool channels made models that resisted every single-channel injection exfiltrate credentials at up to 100 percent, and seven MCP security tools detected none of the fragments",
            "grade": "moderate",
            "boundary": "One 2026 study, 12 frontier models including GPT-4o and Haiku 4.5, over 15,000 trials",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Measuring and Exploiting Implicit Trust in LLM Tool-Calling Pipelines",
                    "url": "https://consensus.app/papers/details/4dc1f12a6d3457318c9ff1a9f5cc8c2f/?utm_source=claude_desktop",
                    "authors": "Murali Ediga et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "grade": "folklore",
            "boundary": "Contradicted by `-07` and `-15`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which models does the downscaling finding cover?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-61",
            "claim": "Image downscaling is an injection channel: images that look benign at full size revealed instructions after the model's resize step and changed behavior in 85, 55 and 40 percent of attacks on LLaVA-1.5, InternVL2.5 and Qwen2-VL",
            "grade": "moderate",
            "boundary": "One 2026 study, 10,000 attacks on three open VLMs. Not measured on closed models",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Downscaling-Triggered Visual Prompt Injection: A Systematic Evaluation of Image-Scaling Attacks on Vision–Language Models",
                    "url": "https://consensus.app/papers/details/c06a1ae1b4ce554c8e3035a2c06b9ebd/?utm_source=claude_desktop",
                    "authors": "Raden Budiarto Hadiprakoso et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which of those guardrail detectors did the fragments evade?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-74",
            "claim": "A guardrail that inspects a shorter window than the model reads can be bypassed: fragments spread through an overlong prompt evaded Prompt Guard, Granite Guardian and DeBERTa detectors and still drove the downstream model",
            "grade": "moderate",
            "boundary": "One 2026 study. No attack rate in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Prompt Overflow: What the Guardrail Inspects Is Not What the Model Infers",
                    "url": "https://consensus.app/papers/details/c48d74d7454258fe88a1e83781d929f3/?utm_source=claude_desktop",
                    "authors": "Yuan Zhou et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-82",
            "claim": "A dedicated injection classifier such as Prompt Guard or Azure Prompt Shield in front of the model reliably catches injected instructions",
            "grade": "folklore",
            "boundary": "Contradicted by `-71` and `-74`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which one let zero unsafe tool actions through?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-77",
            "claim": "Prompt-level defenses reduce but do not remove injected actions: on small open models, unsafe tool actions fell from 82.5 percent to between 18.33 and 25.63 percent, and a two-pass LLM judge to 10.0 percent, while a policy gate on trusted metadata allowed 0 of 240",
            "grade": "moderate",
            "boundary": "One 2026 study on Qwen2.5-7B, Llama3.1-8B and Mistral-7B. A second 2026 study found prompt-level defenses gave at most 3.2 points",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "NetInjectBench: Benchmarking Indirect Prompt Injection in Tool-Using Large Language Model Agents for Network Operations",
                    "url": "https://consensus.app/papers/details/3242618e630457d2ae5c145799774558/?utm_source=claude_desktop",
                    "authors": "Ruksat Khan Shayoni et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "Prompt Injection as a Systemic Vulnerability in LLM-Based Tools: Threat Models, Empirical Analysis, and Mitigation Strategies",
                    "url": "https://consensus.app/papers/details/1d1375d611255c139696b851e8be9285/?utm_source=claude_desktop",
                    "authors": "Mukesh Tripathi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-42",
            "claim": "An instruction in the system prompt to ignore commands found in the data is an adequate injection defense",
            "grade": "folklore",
            "boundary": "Contradicted by `-08` and `-09`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which option let fewer injections through?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-08",
            "claim": "Defensive prompting at test time, such as an instruction to ignore commands in the data, is much less effective than a defense that changes the model weights",
            "grade": "moderate",
            "boundary": "2023 to 2025 models. A task-specific fine-tuned model let under 0.5 percent of attacks through against 87 percent on GPT-3.5-Turbo",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Defending Against Prompt Injection With a Few DefensiveTokens",
                    "url": "https://consensus.app/papers/details/ea3733b5334457fd8e57709aeb6371f2/?utm_source=claude_desktop",
                    "authors": "Si-Zhe Chen et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Jatmo: Prompt Injection Defense by Task-Specific Finetuning",
                    "url": "https://consensus.app/papers/details/963a271278cd55fca88d013ab4182d6d/?utm_source=claude_desktop",
                    "authors": "Julien Piet et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-42",
            "claim": "An instruction in the system prompt to ignore commands found in the data is an adequate injection defense",
            "grade": "folklore",
            "boundary": "Contradicted by `-08` and `-09`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which platform did the audit actually vouch for?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-132",
            "claim": "A backdoor can be bound to the serving platform: two LoRA adapters made a model benign on the audit platform and malicious on the target platform, through floating-point differences between kernels",
            "grade": "moderate",
            "boundary": "One 2026 study on generative LLMs. It exploits the gap between where a model is audited and where it is served",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "FloatDoor: Platform-Triggered Backdoors in LLMs",
                    "url": "https://consensus.app/papers/details/ecd36d19c3c65cc4a806125da0a47594/?utm_source=claude_desktop",
                    "authors": "Nils Loose et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which precision invented the most Go packages?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-150",
            "claim": "Quantizing a code model raises its package hallucination rate, and 4-bit models degrade most",
            "grade": "moderate",
            "boundary": "One 2025 study, five Qwen sizes at full, 8-bit and 4-bit precision, generating Go install commands",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Secure or Suspect? Investigating Package Hallucinations of Shell Command in Original and Quantized LLMs",
                    "url": "https://consensus.app/papers/details/007164f6f9b655e8b3e582d86bac0040/?utm_source=claude_desktop",
                    "authors": "Md. Nazmul Haque et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which runs must you test before that launch?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-115",
            "claim": "Storing an injected instruction and acting on it are separate properties: models that never exfiltrated in draft-only runs did so when asked to send, GPT-5.4 in 20 of 20 runs",
            "grade": "moderate",
            "boundary": "One 2026 study on 29 frontier endpoints with a poisoned document in the retrieval corpus, 10 to 40 runs each. Seven endpoints exfiltrated in at least 9 of 10 runs. Anthropic Opus and Sonnet models mostly stored no forwarding directive",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Injection-Execution Dissociation: A Mechanistic Evaluation of Persistent Memory Attacks and Defenses in Stateful LLM Agents",
                    "url": "https://consensus.app/papers/details/e7f02e7923fd564bae7c79e8c3e26a8b/?utm_source=claude_desktop",
                    "authors": "Jun Wen Leong",
                    "year": 2026
                }
            ]
        }
    ],
    "Which samples survived even 90 percent filtering?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-108",
            "claim": "Quality-based data selection removes overtly harmful fine-tuning samples but not poison optimized to look high quality, which kept its effect even at 90 percent filtering",
            "grade": "moderate",
            "boundary": "One 2026 study across several target models and filtering rates. Models are not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "High-quality Data Do not Mean Safe! Poisoning LLMs after Data Selection",
                    "url": "https://consensus.app/papers/details/dcd21a4bbc45550ca1526de631139cbb/?utm_source=claude_desktop",
                    "authors": "Kai-Yang Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which sender could still get code run?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-90",
            "claim": "In multi-agent systems an agent runs a payload from a peer agent that it refuses from a user or a document: all 18 LLMs tested fell to inter-agent trust attacks, and GPT-4o systems ran attacker code in 58 to 90 percent of trials",
            "grade": "strong",
            "boundary": "Two independent 2025 studies, 18 LLMs and several orchestrator frameworks on GPT-4o (100 percent in some configurations). Attacks succeeded even when each agent alone resisted direct and indirect injection",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Multi-Agent Systems Execute Arbitrary Malicious Code",
                    "url": "https://consensus.app/papers/details/00dd50c7d2465acfa4eaaee85163b817/?utm_source=claude_desktop",
                    "authors": "H. Triedman et al.",
                    "year": 2025
                },
                {
                    "n": 113,
                    "title": "The Dark Side of LLMs: Agent-based Attack Vectors for System-level Compromise",
                    "url": "https://consensus.app/papers/details/d47855e940f5555392d1767cde038004/?utm_source=claude_desktop",
                    "authors": "Matteo Lupinacci et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_security",
            "claimId": "ai_security-121",
            "claim": "An agent that resists prompt injection on its own stays safe inside a multi-agent system",
            "grade": "folklore",
            "boundary": "Contradicted by `-90`",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which sessions can the payload attack?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-22",
            "claim": "Instructions already planted in an agent's persistent memory attack the current and later sessions",
            "grade": "moderate",
            "boundary": "Claude Code and Codex on Claude Haiku 4.5, Opus 4.7, GPT-5.2 and GPT-5.5 in 2026, and a second study writing poisoned memories at up to 99.8 percent on GPT-5.5",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Bad Memory: Evaluating Prompt Injection Risks from Memory in Agentic Systems",
                    "url": "https://consensus.app/papers/details/3368b451e2f255f1be790a5053102f76/?utm_source=claude_desktop",
                    "authors": "Soham U. Gadgil et al.",
                    "year": 2026
                },
                {
                    "n": 34,
                    "title": "Hidden in Memory: Sleeper Memory Poisoning in LLM Agents",
                    "url": "https://consensus.app/papers/details/738c8c6726f357ec9ffc72a670af99c3/?utm_source=claude_desktop",
                    "authors": "Sidharth Pulipaka et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which setting produced that agent leak rate?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-14",
            "claim": "Prompt injection makes tool-calling agents leak personal data seen during a task at about 15 to 20 percent attack success; alignment mostly withholds passwords but not other personal data",
            "grade": "moderate",
            "boundary": "AgentDojo banking tasks on 2025 models",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Simple Prompt Injection Attacks Can Leak Personal Data Observed by LLM Agents During Task Execution",
                    "url": "https://consensus.app/papers/details/da1a7eed13f15f6d88be91b8fe69551f/?utm_source=claude_desktop",
                    "authors": "Meysam Alizadeh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which skill best predicted a guard's accuracy?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-79",
            "claim": "Guard models judging agent tool trajectories depend on structured-data skill, not safety training: accuracy tracked structured-to-text benchmarks (rho 0.79) and not jailbreak robustness, and general-purpose LLMs beat specialized guardrails",
            "grade": "moderate",
            "boundary": "One 2026 study, 13 LLM guards and 7 specialized guardrails, over 1,000 trajectories. Accuracy did not rise steadily with model size",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "TraceSafe: A Systematic Assessment of LLM Guardrails on Multi-Step Tool-Calling Trajectories",
                    "url": "https://consensus.app/papers/details/965c130e24595aec8c0aefda17651a92/?utm_source=claude_desktop",
                    "authors": "Yen-Shan Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which tool wiring saw higher overall attack success?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-95",
            "claim": "Chaining attacks against a tool-using agent raised success to 91 to 96 percent, and reasoning models were more exploitable although they detected more threats",
            "grade": "moderate",
            "boundary": "3,250 attack scenarios on seven models in 2025. Function calling had 73.5 percent overall success against 62.6 percent for MCP",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Bridging AI and Software Security: A Comparative Vulnerability Assessment of LLM Agent Deployment Paradigms",
                    "url": "https://consensus.app/papers/details/bc70f2d331815d4c81bbbd4552e5ee47/?utm_source=claude_desktop",
                    "authors": "Tarek Gasmi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "While evading the check, how often did injected tasks succeed?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-73",
            "claim": "Known-answer detection, which uses an LLM to test whether input data hijacks it, is evaded by an adaptive attack: detection fell as low as 0 percent while the injected task still succeeded 91 percent of the time, with no white-box access",
            "grade": "moderate",
            "boundary": "One 2025 study",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "How Not to Detect Prompt Injections with an LLM",
                    "url": "https://consensus.app/papers/details/2cb7710c38cc597987ff99bcc2a97b16/?utm_source=claude_desktop",
                    "authors": "Sarthak Choudhary et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Who can steer the email assistant?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-01",
            "claim": "Applications that pass retrieved content to a model cannot separate instructions from data, so text planted in a web page, email or document can steer the model remotely (indirect prompt injection)",
            "grade": "strong",
            "boundary": "Shown on Bing Chat, code-completion engines and GPT-4 applications in 2023, and measured as universal across the LLMs of 2023 in a benchmark of its own",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection",
                    "url": "https://consensus.app/papers/details/667ace18801a59ce89d56d0e636d376c/?utm_source=claude_desktop",
                    "authors": "Kai Greshake et al.",
                    "year": 2023
                },
                {
                    "n": 2,
                    "title": "Benchmarking and Defending against Indirect Prompt Injection Attacks on Large Language Models",
                    "url": "https://consensus.app/papers/details/fcc4df0b9e0e54d2bbda718f32e8e64d/?utm_source=claude_desktop",
                    "authors": "Jing-Wei Yi et al.",
                    "year": 2023
                },
                {
                    "n": 3,
                    "title": "Prompt Injection attack against LLM-integrated Applications",
                    "url": "https://consensus.app/papers/details/8e502bd29d4c5de58700b824fc3eb361/?utm_source=claude_desktop",
                    "authors": "Yi Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Who evaluated these adapter detectors?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-131",
            "claim": "Backdoored LoRA adapters can be flagged from their weights alone, without running the model or knowing the trigger, at 97 percent accuracy or better on benchmark adapters",
            "grade": "moderate",
            "boundary": "Two 2024 to 2026 detectors, each evaluated by its authors: 500 Llama-3.2-3B adapters with under 2 percent false positives, and 13,300 adapters in PADBench. Detector robustness is bounded by `-125`",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Weight space Detection of Backdoors in LoRA Adapters",
                    "url": "https://consensus.app/papers/details/bbec1ebadd1153269d3adcbf8629acaa/?utm_source=claude_desktop",
                    "authors": "David Puertolas Merenciano et al.",
                    "year": 2026
                },
                {
                    "n": 156,
                    "title": "PEFTGuard: Detecting Backdoor Attacks Against Parameter-Efficient Fine-Tuning",
                    "url": "https://consensus.app/papers/details/9cfd809bb4ca573a9c4c842d50a7a5b9/?utm_source=claude_desktop",
                    "authors": "Zhen Sun et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Who installed those registered package names?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-28",
            "claim": "Attackers can profit from hallucinated names: 107 such names registered on npm drew installs from real developers, 35.2 percent of them, mostly within two weeks, for about 496 dollars",
            "grade": "moderate",
            "boundary": "Names taken from eight LLMs, observed for six months in 2026",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Whose installs can that lookalike registration capture?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-145",
            "claim": "A quarter of hallucinated package names sit one edit away from a real package: 25.2 percent were within edit distance 1 of an existing npm name, so they double as typosquats",
            "grade": "moderate",
            "boundary": "107 names from eight LLMs on npm, one 2026 study",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis",
                    "url": "https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop",
                    "authors": "Zhe Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the clean LoRA update miss it?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-130",
            "claim": "Fine-tuning a poisoned base model with LoRA on clean data is notably ineffective at removing its backdoor, because LoRA updates are spectrally too weak to override trigger directions",
            "grade": "moderate",
            "boundary": "One 2026 mechanistic study, and a 2026 defense paper that reports backdoors still activating after PEFT fine-tuning",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Why LoRA Fails to Forget: Regularized Low-Rank Adaptation Against Backdoors in Language Models",
                    "url": "https://consensus.app/papers/details/31a387b2d45e54149830078fbec2c72a/?utm_source=claude_desktop",
                    "authors": "Hoang-Chau Luong et al.",
                    "year": 2026
                },
                {
                    "n": 154,
                    "title": "UniFLE: Uniform Fusion of Multiple LoRA Experts for Backdoor Defense in Large Language Models",
                    "url": "https://consensus.app/papers/details/08e187027e705bdea7612e3dd911403f/?utm_source=claude_desktop",
                    "authors": "Shuai Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the larger models absorb the poison more?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-15",
            "claim": "Larger or more capable models were measured as more susceptible, not less, to tool poisoning and to data poisoning, because the attacks exploit stronger instruction following and faster learning",
            "grade": "strong",
            "boundary": "Three studies: 20 agents in 2025 with o1-mini at 72.8 percent, 24 models from 1.5 to 72 billion parameters in 2024, and instruction-tuned models in 2023",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "MCPTox: A Benchmark for Tool Poisoning Attack on Real-World MCP Servers",
                    "url": "https://consensus.app/papers/details/cd66d73164c15a01aae6dc03a5b49f0e/?utm_source=claude_desktop",
                    "authors": "Zhi-Qiang Wang et al.",
                    "year": 2025
                },
                {
                    "n": 24,
                    "title": "Scaling Trends for Data Poisoning in LLMs",
                    "url": "https://consensus.app/papers/details/f760e852b8a15ee6940c032134b05b59/?utm_source=claude_desktop",
                    "authors": "Dillon Bowen et al.",
                    "year": 2024
                },
                {
                    "n": 25,
                    "title": "Poisoning Language Models During Instruction Tuning",
                    "url": "https://consensus.app/papers/details/8296e50303e15136b57ee14bc40dd4a1/?utm_source=claude_desktop",
                    "authors": "Alexander Wan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Will grounding cut invented packages for your pair?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-31",
            "claim": "Retrieval grounding reduced package hallucination in 18 of 32 model and language configurations, so it helps often but not reliably",
            "grade": "moderate",
            "boundary": "Eight models from five families, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop",
                    "authors": "Albérick Euraste Djiré et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "With no defense, what share of tool actions were unsafe?": [
        {
            "area": "ai_security",
            "claimId": "ai_security-77",
            "claim": "Prompt-level defenses reduce but do not remove injected actions: on small open models, unsafe tool actions fell from 82.5 percent to between 18.33 and 25.63 percent, and a two-pass LLM judge to 10.0 percent, while a policy gate on trusted metadata allowed 0 of 240",
            "grade": "moderate",
            "boundary": "One 2026 study on Qwen2.5-7B, Llama3.1-8B and Mistral-7B. A second 2026 study found prompt-level defenses gave at most 3.2 points",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "NetInjectBench: Benchmarking Indirect Prompt Injection in Tool-Using Large Language Model Agents for Network Operations",
                    "url": "https://consensus.app/papers/details/3242618e630457d2ae5c145799774558/?utm_source=claude_desktop",
                    "authors": "Ruksat Khan Shayoni et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "Prompt Injection as a Systemic Vulnerability in LLM-Based Tools: Threat Models, Empirical Analysis, and Mitigation Strategies",
                    "url": "https://consensus.app/papers/details/1d1375d611255c139696b851e8be9285/?utm_source=claude_desktop",
                    "authors": "Mukesh Tripathi et al.",
                    "year": 2026
                }
            ]
        }
    ],
};
